CREATE TABLE "manager" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"game" uuid NOT NULL,
	"user" uuid,
	"joined_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "player" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"game" uuid NOT NULL,
	"user" uuid,
	"joined_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subplayer" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"game" uuid NOT NULL,
	"joined_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
INSERT INTO "player" ("id", "name", "game", "user", "joined_at", "created_at")
SELECT "id", "name", "game", "user", "jointed_at", "created_at"
FROM "participation"
WHERE "role" = 'Player';
--> statement-breakpoint
INSERT INTO "subplayer" ("id", "name", "game", "joined_at", "created_at")
SELECT "id", "name", "game", "jointed_at", "created_at"
FROM "participation"
WHERE "role" = 'Subplayer';
--> statement-breakpoint
INSERT INTO "manager" ("id", "name", "game", "user", "joined_at", "created_at")
SELECT "id", "name", "game", "user", "jointed_at", "created_at"
FROM "participation"
WHERE "role" = 'Manager';
--> statement-breakpoint
ALTER TABLE "sticker" ADD COLUMN "discovered_by_player" uuid;--> statement-breakpoint
ALTER TABLE "sticker" ADD COLUMN "discovered_by_subplayer" uuid;--> statement-breakpoint
UPDATE "sticker" AS s
SET "discovered_by_player" = s."discovered_by"
WHERE s."discovered_by" IN (SELECT "id" FROM "player");
--> statement-breakpoint
UPDATE "sticker" AS s
SET "discovered_by_subplayer" = s."discovered_by"
WHERE s."discovered_by" IN (SELECT "id" FROM "subplayer");
--> statement-breakpoint
ALTER TABLE "sticker" DROP CONSTRAINT "sticker_discovered_by_participation_id_fk";
--> statement-breakpoint
ALTER TABLE "sticker" DROP COLUMN "discovered_by";--> statement-breakpoint
ALTER TABLE "participation" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "participation" CASCADE;--> statement-breakpoint
ALTER TABLE "manager" ADD CONSTRAINT "manager_game_game_id_fk" FOREIGN KEY ("game") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "manager" ADD CONSTRAINT "manager_user_user_id_fk" FOREIGN KEY ("user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "player" ADD CONSTRAINT "player_game_game_id_fk" FOREIGN KEY ("game") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "player" ADD CONSTRAINT "player_user_user_id_fk" FOREIGN KEY ("user") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "subplayer" ADD CONSTRAINT "subplayer_game_game_id_fk" FOREIGN KEY ("game") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sticker" ADD CONSTRAINT "sticker_discovered_by_player_player_id_fk" FOREIGN KEY ("discovered_by_player") REFERENCES "public"."player"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sticker" ADD CONSTRAINT "sticker_discovered_by_subplayer_subplayer_id_fk" FOREIGN KEY ("discovered_by_subplayer") REFERENCES "public"."subplayer"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sticker" ADD CONSTRAINT "sticker_single_discoverer" CHECK ("sticker"."discovered_by_player" IS NULL OR "sticker"."discovered_by_subplayer" IS NULL);--> statement-breakpoint
DROP TYPE "public"."participation_role";
