import { sql } from 'drizzle-orm'
import {
  boolean,
  check,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

export const LoginSession = pgTable('login_session', {
  id: uuid().notNull().primaryKey(),
  email: text().notNull(),
  code: text().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const User = pgTable('user', {
  id: uuid().notNull().primaryKey(),
  email: text(),
  name: text(),
  color: text().notNull(),
  initial: text().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const UserSession = pgTable('user_session', {
  id: uuid().notNull().primaryKey(),
  user: uuid()
    .notNull()
    .references(() => User.id),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Game = pgTable('game', {
  id: uuid().notNull().primaryKey(),
  label: text().notNull(),
  playerCode: text('player_code').notNull(),
  placesToRummageThrough: text('places_to_rummage_through'),
  placesToAvoid: text('places_to_avoid'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Player = pgTable('player', {
  id: uuid().notNull().primaryKey(),
  name: text().notNull(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  user: uuid().references(() => User.id),
  color: text().notNull(),
  initial: text().notNull(),
  joinedAt: timestamp('joined_at', { withTimezone: true }),
  hasSeenInstructions: boolean('has_seen_instructions')
    .notNull()
    .default(false),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Subplayer = pgTable('subplayer', {
  id: uuid().notNull().primaryKey(),
  name: text().notNull(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  joinedAt: timestamp('joined_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Manager = pgTable('manager', {
  id: uuid().notNull().primaryKey(),
  name: text().notNull(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  user: uuid().references(() => User.id),
  joinedAt: timestamp('joined_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Sticker = pgTable(
  'sticker',
  {
    id: uuid().notNull().primaryKey(),
    game: uuid()
      .notNull()
      .references(() => Game.id),
    code: text().notNull(),
    color: text().notNull(),
    order: integer().notNull(),
    points: integer().notNull(),
    location: text(),
    discoveredAt: timestamp('discovered_at', { withTimezone: true }),
    discoveredByPlayer: uuid('discovered_by_player').references(
      () => Player.id,
    ),
    discoveredBySubplayer: uuid('discovered_by_subplayer').references(
      () => Subplayer.id,
    ),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check(
      'sticker_single_discoverer',
      sql`${table.discoveredByPlayer} IS NULL OR ${table.discoveredBySubplayer} IS NULL`,
    ),
  ],
)
