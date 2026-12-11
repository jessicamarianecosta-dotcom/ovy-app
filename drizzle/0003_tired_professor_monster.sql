CREATE TABLE `app_settings` (
	`id` text PRIMARY KEY NOT NULL,
	`free_plan_minutes` integer NOT NULL,
	`pro_plan_minutes` integer NOT NULL,
	`pro_plan_price_brl` real NOT NULL,
	`pro_plan_stripe_price_id` text,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE `users` ADD `api_key_hash` text;--> statement-breakpoint
ALTER TABLE `users` ADD `api_key_last_four` text;--> statement-breakpoint
CREATE UNIQUE INDEX `users_api_key_hash_unique` ON `users` (`api_key_hash`);