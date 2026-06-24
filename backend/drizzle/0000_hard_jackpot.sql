CREATE TABLE `benchmarks` (
	`id` text PRIMARY KEY NOT NULL,
	`stage` text,
	`business_model` text,
	`metric_key` text,
	`p25` real,
	`p50` real,
	`p75` real,
	`source` text,
	`updated_at` text DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint
CREATE TABLE `memory` (
	`id` text PRIMARY KEY NOT NULL,
	`startup_id` text,
	`key` text NOT NULL,
	`value` text NOT NULL,
	`confidence` text DEFAULT 'stated',
	`updated_at` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`startup_id`) REFERENCES `startups`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` text PRIMARY KEY NOT NULL,
	`session_id` text,
	`startup_id` text,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`startup_id`) REFERENCES `startups`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `metrics` (
	`id` text PRIMARY KEY NOT NULL,
	`startup_id` text,
	`key` text NOT NULL,
	`value` real NOT NULL,
	`note` text,
	`recorded_at` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`startup_id`) REFERENCES `startups`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`startup_id` text,
	`user_id` text,
	`guest_id` text,
	`title` text,
	`topic` text,
	`message_count` integer DEFAULT 0,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`startup_id`) REFERENCES `startups`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `startups` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`guest_id` text,
	`name` text,
	`stage` text,
	`business_model` text,
	`icp` text,
	`problem` text,
	`solution` text,
	`competitors` text,
	`revenue_model` text,
	`geography` text,
	`team_size` integer DEFAULT 1,
	`onboarded` integer DEFAULT false,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`created_at` text DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);