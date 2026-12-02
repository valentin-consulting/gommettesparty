import { pgTable, text, uuid } from 'drizzle-orm/pg-core'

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
