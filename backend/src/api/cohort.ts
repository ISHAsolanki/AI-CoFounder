import { db } from '../db';
import { cohortSignals, cohortBenchmarksLive, metrics } from '../db/schema';
import { sql, and, eq, gte } from 'drizzle-orm';
import crypto from 'crypto';

// Helper to get current week's Monday as a string YYYY-MM-DD
function getCurrentWeek(): string {
  const d = new Date();
  const day = d.getDay() || 7; 
  d.setDate(d.getDate() - day + 1);
  return d.toISOString().split('T')[0];
}

export async function recordCohortSignal(stage: string, businessModel: string, topic: string) {
  try {
    const weekOf = getCurrentWeek();
    
    const existing = await db.all(sql`
      SELECT id FROM cohort_signals 
      WHERE stage = ${stage} AND business_model = ${businessModel} AND topic = ${topic} AND week_of = ${weekOf}
    `);

    if (existing && existing.length > 0) {
      const id = (existing[0] as any).id;
      await db.run(sql`UPDATE cohort_signals SET count = count + 1 WHERE id = ${id}`);
    } else {
      await db.run(sql`
        INSERT INTO cohort_signals (id, stage, business_model, topic, week_of, count)
        VALUES (${crypto.randomUUID()}, ${stage}, ${businessModel}, ${topic}, ${weekOf}, 1)
      `);
    }
  } catch (error) {
    console.error('Failed to record cohort signal:', error);
  }
}

export async function getCohortContext(stage: string, businessModel: string): Promise<string> {
  const weekOf = getCurrentWeek();
  
  const signals = await db.all(sql`
    SELECT topic, count 
    FROM cohort_signals 
    WHERE stage = ${stage} AND business_model = ${businessModel} AND week_of = ${weekOf}
    ORDER BY count DESC 
    LIMIT 3
  `);

  if (!signals || signals.length === 0) return '';

  const totalFounders = (signals as any[]).reduce((sum, s) => sum + s.count, 0);
  if (totalFounders < 10) return ''; // Only show if we have enough data

  const topicsStr = (signals as any[]).map(s => `${s.topic} (${s.count} founders)`).join(', ');
  return `This week among ${stage}-stage ${businessModel} founders: top concerns are ${topicsStr}.`;
}

export async function aggregateLiveMetricBenchmarks() {
  console.log('Running weekly live metric benchmark aggregation...');
  const weekOf = getCurrentWeek();

  // We need to group by stage, businessModel, and metricKey and find avg value
  const aggregated = await db.all(sql`
    SELECT s.stage, s.business_model, m.key as metric_key, AVG(m.value) as avg_val, COUNT(DISTINCT m.startup_id) as sample_size
    FROM metrics m
    JOIN startups s ON m.startup_id = s.id
    WHERE m.recorded_at >= datetime('now', '-7 days')
      AND s.stage IS NOT NULL 
      AND s.business_model IS NOT NULL
    GROUP BY s.stage, s.business_model, m.key
  `);

  for (const row of aggregated as any[]) {
    const existing = await db.all(sql`
      SELECT id FROM cohort_benchmarks_live
      WHERE stage = ${row.stage} AND business_model = ${row.business_model} AND metric_key = ${row.metric_key} AND week_of = ${weekOf}
    `);

    if (existing && existing.length > 0) {
      const id = (existing[0] as any).id;
      await db.run(sql`
        UPDATE cohort_benchmarks_live 
        SET avg_value = ${row.avg_val}, sample_size = ${row.sample_size}
        WHERE id = ${id}
      `);
    } else {
      await db.run(sql`
        INSERT INTO cohort_benchmarks_live (id, stage, business_model, metric_key, avg_value, sample_size, week_of)
        VALUES (${crypto.randomUUID()}, ${row.stage}, ${row.business_model}, ${row.metric_key}, ${row.avg_val}, ${row.sample_size}, ${weekOf})
      `);
    }
  }
  console.log('Live metrics aggregation complete.');
}

export async function getLiveBenchmarks(stage: string, businessModel: string): Promise<string> {
  const weekOf = getCurrentWeek();
  
  const liveData = await db.all(sql`
    SELECT metric_key, avg_value, sample_size 
    FROM cohort_benchmarks_live 
    WHERE stage = ${stage} AND business_model = ${businessModel} AND week_of = ${weekOf}
  `);

  if (!liveData || liveData.length === 0) return '';

  // Check sample size (if any is < 5, we skip live data for that metric, but we can aggregate what's available)
  const validData = (liveData as any[]).filter(d => d.sample_size >= 5);
  if (validData.length === 0) return '';

  const sampleSize = validData[0].sample_size; // Rough proxy
  
  const metricsStr = validData.map(d => {
    let formattedVal = Number(d.avg_value).toFixed(1);
    if (d.metric_key === 'arr' || d.metric_key === 'mrr') formattedVal = `$${Math.round(Number(d.avg_value))}`;
    if (d.metric_key === 'churn_rate') formattedVal = `${formattedVal}%`;
    return `avg ${d.metric_key.replace('_', ' ')} ${formattedVal}`;
  }).join(' · ');

  return `Live from founders like you (n=${sampleSize}): ${metricsStr}`;
}
