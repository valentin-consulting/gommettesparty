ALTER TABLE "sticker" ADD COLUMN "game" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "sticker" ADD COLUMN "color" text NOT NULL;--> statement-breakpoint
ALTER TABLE "sticker" ADD COLUMN "order" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "sticker" ADD CONSTRAINT "sticker_game_game_id_fk" FOREIGN KEY ("game") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;