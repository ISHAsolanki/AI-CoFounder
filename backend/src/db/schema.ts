import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(), // Clerk user_id
  email: text('email').unique().notNull(),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const startups = sqliteTable('startups', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text('user_id').references(() => users.id),
  guestId: text('guest_id'),
  name: text('name'),
  stage: text('stage'),
  businessModel: text('business_model'),
  icp: text('icp'),
  problem: text('problem'),
  solution: text('solution'),
  competitors: text('competitors'),
  revenueModel: text('revenue_model'),
  geography: text('geography'),
  teamSize: integer('team_size').default(1),
  onboarded: integer('onboarded', { mode: 'boolean' }).default(false),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const memory = sqliteTable('memory', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  startupId: text('startup_id').references(() => startups.id, { onDelete: 'cascade' }),
  key: text('key').notNull(),
  value: text('value').notNull(),
  confidence: text('confidence').default('stated'),
  updatedAt: text('updated_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  startupId: text('startup_id').references(() => startups.id, { onDelete: 'cascade' }),
  userId: text('user_id'),
  guestId: text('guest_id'),
  title: text('title'),
  topic: text('topic'),
  messageCount: integer('message_count').default(0),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const messages = sqliteTable('messages', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text('session_id').references(() => sessions.id, { onDelete: 'cascade' }),
  startupId: text('startup_id').references(() => startups.id),
  role: text('role').notNull(), // 'user' | 'assistant'
  content: text('content').notNull(),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const metrics = sqliteTable('metrics', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  startupId: text('startup_id').references(() => startups.id, { onDelete: 'cascade' }),
  key: text('key').notNull(),
  value: real('value').notNull(),
  note: text('note'),
  recordedAt: text('recorded_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const benchmarks = sqliteTable('benchmarks', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  stage: text('stage'),
  businessModel: text('business_model'),
  metricKey: text('metric_key'),
  p25: real('p25'),
  p50: real('p50'),
  p75: real('p75'),
  unit: text('unit'),
  source: text('source'),
  updatedAt: text('updated_at').default(sql`(CURRENT_TIMESTAMP)`),
});

export const knowledge = sqliteTable('knowledge', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  category: text('category'),
  stage: text('stage'),
  title: text('title'),
  content: text('content'),
  tags: text('tags', { mode: 'json' }).$type<string[]>(),
  source: text('source'),
});

export const cohortSignals = sqliteTable('cohort_signals', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  stage: text('stage').notNull(),
  businessModel: text('business_model').notNull(),
  topic: text('topic').notNull(),
  weekOf: text('week_of').notNull(),
  count: integer('count').default(1),
});

export const cohortBenchmarksLive = sqliteTable('cohort_benchmarks_live', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  stage: text('stage'),
  businessModel: text('business_model'),
  metricKey: text('metric_key'),
  avgValue: real('avg_value'),
  sampleSize: integer('sample_size'),
  weekOf: text('week_of'),
});
