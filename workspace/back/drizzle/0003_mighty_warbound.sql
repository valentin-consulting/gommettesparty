CREATE TYPE "public"."participation_role" AS ENUM('Manager', 'Player', 'Subplayer');--> statement-breakpoint
CREATE TABLE "game" (
	"id" uuid PRIMARY KEY NOT NULL,
	"label" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "participation" (
	"id" uuid PRIMARY KEY NOT NULL,
	"game" uuid NOT NULL,
	"user" uuid NOT NULL,
	"role" "participation_role" NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sticker" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"location" text,
	"discovered_at" timestamp with time zone,
	"discovered_by" uuid
);
--> statement-breakpoint
ALTER TABLE "participation" ADD CONSTRAINT "participation_game_game_id_fk" FOREIGN KEY ("game") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "participation" ADD CONSTRAINT "participation_user_user_id_fk" FOREIGN KEY ("user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sticker" ADD CONSTRAINT "sticker_discovered_by_participation_id_fk" FOREIGN KEY ("discovered_by") REFERENCES "public"."participation"("id") ON DELETE no action ON UPDATE no action;