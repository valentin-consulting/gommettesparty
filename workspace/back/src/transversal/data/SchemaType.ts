import * as schema from '../../database/schema.js'

export type SchemaType = typeof schema

export type PlayerRow = typeof schema.Player.$inferSelect
export type SubplayerRow = typeof schema.Subplayer.$inferSelect
export type ManagerRow = typeof schema.Manager.$inferSelect
export type UserRow = typeof schema.User.$inferSelect
export type LoginRow = typeof schema.UserSession.$inferSelect
export type GameRow = typeof schema.Game.$inferSelect
export type StickerRow = typeof schema.Sticker.$inferSelect
