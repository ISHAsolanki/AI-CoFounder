import { db } from '../src/db';
import { benchmarks } from '../src/db/schema';
import crypto from 'crypto';
import { sql } from 'drizzle-orm';

const additionalBenchmarks = [
  { stage: 'seed', businessModel: 'B2B SaaS', metricKey: 'cac', p25: 200, p50: 500, p75: 1500, unit: '$', source: 'OpenView' },
  { stage: 'seed', businessModel: 'B2B SaaS', metricKey: 'ltv_cac_ratio', p25: 1.5, p50: 3, p75: 6, unit: 'x', source: 'OpenView' },
  { stage: 'series-a', businessModel: 'B2B SaaS', metricKey: 'arr', p25: 80000, p50: 200000, p75: 500000, unit: '$', source: 'SaaStr' },
  { stage: 'series-a', businessModel: 'B2B SaaS', metricKey: 'churn_rate', p25: 1, p50: 2, p75: 4, unit: '%', source: 'SaaStr' },
  { stage: 'seed', businessModel: 'marketplace', metricKey: 'gmv', p25: 20000, p50: 80000, p75: 300000, unit: '$', source: 'a16z' },
  { stage: 'seed', businessModel: 'marketplace', metricKey: 'take_rate', p25: 8, p50: 15, p75: 22, unit: '%', source: 'a16z' }
];

async function seedMoreBenchmarks() {
  console.log('Updating existing benchmarks with units...');
  await db.run(sql`UPDATE benchmarks SET unit = '$' WHERE metric_key = 'arr'`);
  await db.run(sql`UPDATE benchmarks SET unit = '%' WHERE metric_key = 'churn_rate'`);
  await db.run(sql`UPDATE benchmarks SET unit = 'months' WHERE metric_key = 'runway_months'`);

  console.log('Inserting additional benchmarks...');
  for (const b of additionalBenchmarks) {
    await db.insert(benchmarks).values({
      id: crypto.randomUUID(),
      ...b
    });
  }
  console.log('Done seeding additional benchmarks!');
}

seedMoreBenchmarks().catch(console.error);
