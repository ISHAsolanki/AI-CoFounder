import { db } from '../src/db';
import { benchmarks } from '../src/db/schema';
import crypto from 'crypto';

const ycBenchmarks = [
  { stage: 'seed', businessModel: 'B2B SaaS', metricKey: 'arr', p25: 100000, p50: 500000, p75: 1000000, source: 'YC 2023' },
  { stage: 'seed', businessModel: 'B2B SaaS', metricKey: 'churn_rate', p25: 1, p50: 3, p75: 5, source: 'YC 2023' },
  { stage: 'seed', businessModel: 'B2B SaaS', metricKey: 'runway_months', p25: 12, p50: 18, p75: 24, source: 'YC 2023' },
  { stage: 'series-a', businessModel: 'B2B SaaS', metricKey: 'arr', p25: 1500000, p50: 3000000, p75: 5000000, source: 'YC 2023' },
  { stage: 'series-a', businessModel: 'B2B SaaS', metricKey: 'churn_rate', p25: 0.5, p50: 1.5, p75: 3, source: 'YC 2023' },
];

async function seed() {
  console.log('Seeding benchmarks...');
  for (const b of ycBenchmarks) {
    await db.insert(benchmarks).values({
      id: crypto.randomUUID(),
      stage: b.stage,
      businessModel: b.businessModel,
      metricKey: b.metricKey,
      p25: b.p25,
      p50: b.p50,
      p75: b.p75,
      source: b.source,
    });
  }
  console.log('Done!');
}

seed().catch(console.error);
