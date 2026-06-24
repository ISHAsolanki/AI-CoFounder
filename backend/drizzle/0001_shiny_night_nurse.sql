CREATE TABLE `cohort_benchmarks_live` (
	`id` text PRIMARY KEY NOT NULL,
	`stage` text,
	`business_model` text,
	`metric_key` text,
	`avg_value` real,
	`sample_size` integer,
	`week_of` text
);
--> statement-breakpoint
CREATE TABLE `cohort_signals` (
	`id` text PRIMARY KEY NOT NULL,
	`stage` text NOT NULL,
	`business_model` text NOT NULL,
	`topic` text NOT NULL,
	`week_of` text NOT NULL,
	`count` integer DEFAULT 1
);
--> statement-breakpoint
CREATE TABLE `knowledge` (
	`id` text PRIMARY KEY NOT NULL,
	`category` text,
	`stage` text,
	`title` text,
	`content` text,
	`tags` text,
	`source` text
);
--> statement-breakpoint
ALTER TABLE `benchmarks` ADD `unit` text;