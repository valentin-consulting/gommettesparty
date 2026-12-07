ALTER TABLE "game" ADD COLUMN "places_to_rummage_through" text;--> statement-breakpoint
ALTER TABLE "game" ADD COLUMN "places_to_avoid" text;--> statement-breakpoint
ALTER TABLE "game" DROP COLUMN "forbidden_places";