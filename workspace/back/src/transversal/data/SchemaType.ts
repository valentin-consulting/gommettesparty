import * as schema from '../../database/schema.js'

export type SchemaType = typeof schema

export type ParticipationRow = typeof schema.Participation.$inferSelect
export type UserRow = typeof schema.User.$inferSelect
