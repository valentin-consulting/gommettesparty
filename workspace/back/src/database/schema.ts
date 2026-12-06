import {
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
})

export const User = pgTable('user', {
  id: uuid().notNull().primaryKey(),
  email: text().notNull(),
})

export const UserSession = pgTable('user_session', {
  id: uuid().notNull().primaryKey(),
  user: uuid()
    .notNull()
    .references(() => User.id),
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
})

export const Participation = pgTable('participation', {
  id: uuid().notNull().primaryKey(),
  game: uuid()
    .notNull()
    .references(() => Game.id),
  user: uuid()
    .notNull()
    .references(() => User.id),
  role: ParticipationRole().notNull(),
})

export const Sticker = pgTable('sticker', {
  id: uuid().notNull().primaryKey(),
  code: text().notNull(),
  location: text(),
  discoveredAt: timestamp('discovered_at', { withTimezone: true }),
  discoveredBy: uuid('discovered_by').references(() => Participation.id),
})
