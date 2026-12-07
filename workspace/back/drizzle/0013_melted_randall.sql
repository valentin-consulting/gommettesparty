ALTER TABLE "sticker" ADD COLUMN "points" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "sticker" ALTER COLUMN "points" DROP DEFAULT;
