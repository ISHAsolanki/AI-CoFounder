import { db } from '../db';
import { metrics as metricsTable, benchmarks } from '../db/schema';
import { eq, and, sql } from 'drizzle-orm';

export async function getMetricsWithBenchmarks(startupId: string, stage: string, businessModel: string): Promise<string> {
  // Load the startup's latest metrics
  const latestMetrics = await db.all(sql`
    SELECT key, value, recorded_at 
    FROM metrics 
    WHERE startup_id = ${startupId}
    GROUP BY key 
    HAVING recorded_at = MAX(recorded_at)
  `);

  if (!latestMetrics || latestMetrics.length === 0) {
    return 'No metrics recorded yet.';
  }

  // Load the relevant benchmarks
  const relevantBenchmarks = await db.all(sql`
    SELECT metric_key, p25, p50, p75, unit 
    FROM benchmarks 
    WHERE stage = ${stage} AND business_model = ${businessModel}
  `);

  const benchmarkMap = new Map();
  for (const b of relevantBenchmarks) {
    benchmarkMap.set(b.metric_key, b);
  }

  const lines = [];
  for (const metric of latestMetrics as any[]) {
    const val = Number(metric.value);
    const key = metric.key;
    const b = benchmarkMap.get(key);

    if (!b) {
      lines.push(`${key.toUpperCase()}: ${val}`);
      continue;
    }

    const unit = b.unit || '';
    const median = Number(b.p50);
    const p25 = Number(b.p25);
    const p75 = Number(b.p75);

    let comparison = '';
    // For churn and burn, lower is better. For MRR, higher is better.
    const isLowerBetter = key.includes('churn') || key.includes('burn') || key.includes('cac');

    if (val === median) {
      comparison = 'exactly at median';
    } else if (isLowerBetter) {
      if (val < p25) comparison = 'top quartile (excellent)';
      else if (val < median) comparison = 'above median (good)';
      else if (val < p75) comparison = 'below median (needs work)';
      else comparison = 'bottom quartile (critical)';
    } else {
      // Higher is better
      if (val > p75) comparison = 'top quartile (excellent)';
      else if (val > median) comparison = 'above median (good)';
      else if (val > p25) comparison = 'below median (needs work)';
      else comparison = 'bottom quartile (critical)';
    }

    lines.push(`${key.toUpperCase()}: ${val}${unit} — ${comparison} (median: ${median}${unit})`);
  }

  return lines.join('\n');
}
