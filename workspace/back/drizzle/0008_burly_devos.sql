ALTER TABLE "participation" ALTER COLUMN "user" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "game" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "login_session" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "participation" ADD COLUMN "name" text;--> statement-breakpoint
UPDATE "participation" AS p SET "name" = COALESCE(u."name", '') FROM "user" AS u WHERE p."user" = u."id";--> statement-breakpoint
UPDATE "participation" SET "name" = '' WHERE "name" IS NULL;--> statement-breakpoint
ALTER TABLE "participation" ALTER COLUMN "name" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "participation" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "sticker" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "user_session" ADD COLUMN "created_at" timestamp with time zone DEFAULT now() NOT NULL;