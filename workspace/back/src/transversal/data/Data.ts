import { and, asc, desc, eq, max } from 'drizzle-orm'
import oneOrFail from '../../toolbox/drizzle/oneOrFail.js'
import oneOrNull from '../../toolbox/drizzle/oneOrNull.js'
import type { Database } from './getDataContainer.js'
import { ParticipationRow, SchemaType, UserRow } from './SchemaType.js'

type ParticipationRole = 'Manager' | 'Player' | 'Subplayer'

export default class Data {
  private db: Database
  private schema: SchemaType
  constructor(db: Database, schema: SchemaType) {
    this.db = db
    this.schema = schema
  }

  selectLoginSessionById(id: string) {
    return this.db
      .select()
      .from(this.schema.LoginSession)
      .where(eq(this.schema.LoginSession.id, id))
      .then(oneOrFail)
  }

  selectLoginSessionByCode(code: string) {
    return this.db
      .select()
      .from(this.schema.LoginSession)
      .where(eq(this.schema.LoginSession.code, code))
      .limit(1)
      .then(oneOrNull)
  }

  createLoginSession(values: { id: string; email: string; code: string }) {
    return this.db.insert(this.schema.LoginSession).values(values)
  }

  deleteLoginSessionById(id: string) {
    return this.db
      .delete(this.schema.LoginSession)
      .where(eq(this.schema.LoginSession.id, id))
  }

  deleteLoginSessionByEmail(email: string) {
    return this.db
      .delete(this.schema.LoginSession)
      .where(eq(this.schema.LoginSession.email, email))
  }

  selectUserById(id: string) {
    return this.db
      .select()
      .from(this.schema.User)
      .where(eq(this.schema.User.id, id))
      .then(oneOrFail)
  }

  selectUserByEmail(email: string) {
    return this.db
      .select()
      .from(this.schema.User)
      .where(eq(this.schema.User.email, email))
      .orderBy(asc(this.schema.User.createdAt))
      .limit(1)
      .then(oneOrNull)
  }

  async insertUser(row: UserRow) {
    return await this.db
      .insert(this.schema.User)
      .values(row)
      .returning()
      .then(oneOrFail)
  }

  selectUserSessionById(id: string) {
    return this.db
      .select()
      .from(this.schema.UserSession)
      .where(eq(this.schema.UserSession.id, id))
      .then(oneOrFail)
  }

  createUserSession(values: { id: string; user: string }) {
    return this.db.insert(this.schema.UserSession).values(values)
  }

  deleteUserSessionById(id: string) {
    return this.db
      .delete(this.schema.UserSession)
      .where(eq(this.schema.UserSession.id, id))
  }

  // async selectParticipationByGameAndRole(
  //   game: string,
  //   role: ParticipationRole,
  // ) {
  //   return await this.db
  //     .select()
  //     .from(this.schema.Participation)
  //     .where(
  //       and(
  //         eq(this.schema.Participation.game, game),
  //         eq(this.schema.Participation.role, ParticipationRole),
  //       ),
  //     )
  //     .then(oneOrFail)
  // }

  async selectGameByCode(code: string) {
    return await this.db
      .select()
      .from(this.schema.Game)
      .where(eq(this.schema.Game.playerCode, code))
      .then(oneOrFail)
  }

  selectGames() {
    return this.db
      .select()
      .from(this.schema.Game)
      .orderBy(desc(this.schema.Game.createdAt))
  }

  selectGameById(id: string) {
    return this.db
      .select()
      .from(this.schema.Game)
      .where(eq(this.schema.Game.id, id))
      .then(oneOrFail)
  }

  createGame(values: {
    id: string
    label: string
    playerCode: string
    forbiddenPlaces: string | null
  }) {
    return this.db
      .insert(this.schema.Game)
      .values(values)
      .returning()
      .then(oneOrFail)
  }

  updateGame(id: string, values: { label: string }) {
    return this.db
      .update(this.schema.Game)
      .set(values)
      .where(eq(this.schema.Game.id, id))
      .returning()
      .then(oneOrFail)
  }

  selectParticipationById(id: string) {
    return this.db
      .select()
      .from(this.schema.Participation)
      .where(eq(this.schema.Participation.id, id))
      .then(oneOrFail)
  }

  selectParticipationsByGame(game: string) {
    return this.db
      .select()
      .from(this.schema.Participation)
      .where(eq(this.schema.Participation.game, game))
      .orderBy(asc(this.schema.Participation.createdAt))
  }

  createParticipation(values: {
    id: string
    game: string
    user: string | null
    name: string
    role: ParticipationRole
  }) {
    return this.db
      .insert(this.schema.Participation)
      .values(values)
      .returning({
        id: this.schema.Participation.id,
        role: this.schema.Participation.role,
        name: this.schema.Participation.name,
      })
      .then(oneOrFail)
  }

  updateParticipation(id: string, updates: Partial<ParticipationRow>) {
    return this.db
      .update(this.schema.Participation)
      .set(updates)
      .where(eq(this.schema.Participation.id, id))
      .returning()
      .then(oneOrFail)
  }

  updateParticipationRole(game: string, id: string, role: ParticipationRole) {
    return this.db
      .update(this.schema.Participation)
      .set({ role })
      .where(
        and(
          eq(this.schema.Participation.id, id),
          eq(this.schema.Participation.game, game),
        ),
      )
      .returning({
        id: this.schema.Participation.id,
        role: this.schema.Participation.role,
        name: this.schema.Participation.name,
      })
      .then(oneOrFail)
  }

  selectStickersByGame(game: string) {
    return this.db
      .select({
        id: this.schema.Sticker.id,
        code: this.schema.Sticker.code,
        color: this.schema.Sticker.color,
        order: this.schema.Sticker.order,
      })
      .from(this.schema.Sticker)
      .where(eq(this.schema.Sticker.game, game))
      .orderBy(asc(this.schema.Sticker.order))
  }

  createStickers(
    game: string,
    stickers: { id: string; code: string; color: string }[],
  ) {
    return this.db.transaction(async (tx) => {
      const [row] = await tx
        .select({ value: max(this.schema.Sticker.order) })
        .from(this.schema.Sticker)
        .where(eq(this.schema.Sticker.game, game))
      const start = (row?.value ?? 0) + 1
      return tx
        .insert(this.schema.Sticker)
        .values(
          stickers.map((sticker, index) => ({
            id: sticker.id,
            game,
            code: sticker.code,
            color: sticker.color,
            order: start + index,
            location: null,
            discoveredAt: null,
            discoveredBy: null,
          })),
        )
        .returning({
          id: this.schema.Sticker.id,
          code: this.schema.Sticker.code,
          color: this.schema.Sticker.color,
          order: this.schema.Sticker.order,
        })
    })
  }
}
