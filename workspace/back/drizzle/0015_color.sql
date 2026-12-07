ALTER TABLE "player" ADD COLUMN "color" text DEFAULT '#4D8AF3' NOT NULL;--> statement-breakpoint
ALTER TABLE "player" ALTER COLUMN "color" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "color" text DEFAULT '#4D8AF3' NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ALTER COLUMN "color" DROP DEFAULT;