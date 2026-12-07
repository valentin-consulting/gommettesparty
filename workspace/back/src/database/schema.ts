import {
  integer,
  pgEnum,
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

export const ParticipationRole = pgEnum('participation_role', [
  'Manager',
  'Player',
  'Subplayer',
])

export const Game = pgTable('game', {
  id: uuid().notNull().primaryKey(),
  label: text().notNull(),
  playerCode: text('player_code').notNull(),
  forbiddenPlaces: text('forbidden_places'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Participation = pgTable('participation', {
  id: uuid().notNull().primaryKey(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  user: uuid().references(() => User.id),
  name: text().notNull(),
  role: ParticipationRole().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})

export const Sticker = pgTable('sticker', {
  id: uuid().notNull().primaryKey(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  code: text().notNull(),
  color: text().notNull(),
  order: integer().notNull(),
  location: text(),
  discoveredAt: timestamp('discovered_at', { withTimezone: true }),
  discoveredBy: uuid('discovered_by').references(() => Participation.id),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
})
