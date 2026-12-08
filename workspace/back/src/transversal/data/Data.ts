import { and, asc, count, desc, eq, max, sql } from 'drizzle-orm'
import oneOrFail from '../../toolbox/drizzle/oneOrFail.js'
import oneOrNull from '../../toolbox/drizzle/oneOrNull.js'
import type { Database } from './getDataContainer.js'
import {
  LoginRow,
  ManagerRow,
  PlayerRow,
  SchemaType,
  SubplayerRow,
  UserRow,
} from './SchemaType.js'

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

  async insertLogin(row: LoginRow) {
    return await this.db
      .insert(this.schema.UserSession)
      .values(row)
      .returning()
      .then(oneOrFail)
  }

  deleteUserSessionById(id: string) {
    return this.db
      .delete(this.schema.UserSession)
      .where(eq(this.schema.UserSession.id, id))
  }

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
    placesToRummageThrough: string | null
    placesToAvoid: string | null
  }) {
    return this.db
      .insert(this.schema.Game)
      .values(values)
      .returning()
      .then(oneOrFail)
  }

  updateGame(
    id: string,
    values: {
      label?: string
      placesToRummageThrough?: string | null
      placesToAvoid?: string | null
    },
  ) {
    return this.db
      .update(this.schema.Game)
      .set(values)
      .where(eq(this.schema.Game.id, id))
      .returning()
      .then(oneOrFail)
  }

  selectPlayerById(id: string) {
    return this.db
      .select()
      .from(this.schema.Player)
      .where(eq(this.schema.Player.id, id))
      .then(oneOrFail)
  }

  selectPlayerByGameAndUser(game: string, user: string) {
    return this.db
      .select()
      .from(this.schema.Player)
      .where(
        and(
          eq(this.schema.Player.game, game),
          eq(this.schema.Player.user, user),
        ),
      )
      .then(oneOrFail)
  }

  selectPlayersByGame(game: string) {
    return this.db
      .select()
      .from(this.schema.Player)
      .where(eq(this.schema.Player.game, game))
      .orderBy(asc(this.schema.Player.createdAt))
  }

  insertPlayer(row: PlayerRow) {
    return this.db
      .insert(this.schema.Player)
      .values(row)
      .returning()
      .then(oneOrFail)
  }

  updatePlayer(id: string, updates: Partial<PlayerRow>) {
    return this.db
      .update(this.schema.Player)
      .set(updates)
      .where(eq(this.schema.Player.id, id))
      .returning()
      .then(oneOrFail)
  }

  selectSubplayerById(id: string) {
    return this.db
      .select()
      .from(this.schema.Subplayer)
      .where(eq(this.schema.Subplayer.id, id))
      .then(oneOrFail)
  }

  selectSubplayersByGame(game: string) {
    return this.db
      .select()
      .from(this.schema.Subplayer)
      .where(eq(this.schema.Subplayer.game, game))
      .orderBy(asc(this.schema.Subplayer.createdAt))
  }

  insertSubplayer(row: SubplayerRow) {
    return this.db
      .insert(this.schema.Subplayer)
      .values(row)
      .returning()
      .then(oneOrFail)
  }

  updateSubplayer(id: string, updates: Partial<SubplayerRow>) {
    return this.db
      .update(this.schema.Subplayer)
      .set(updates)
      .where(eq(this.schema.Subplayer.id, id))
      .returning()
      .then(oneOrFail)
  }

  selectManagerById(id: string) {
    return this.db
      .select()
      .from(this.schema.Manager)
      .where(eq(this.schema.Manager.id, id))
      .then(oneOrFail)
  }

  selectManagersByGame(game: string) {
    return this.db
      .select()
      .from(this.schema.Manager)
      .where(eq(this.schema.Manager.game, game))
      .orderBy(asc(this.schema.Manager.createdAt))
  }

  insertManager(row: ManagerRow) {
    return this.db
      .insert(this.schema.Manager)
      .values(row)
      .returning()
      .then(oneOrFail)
  }

  updateManager(id: string, updates: Partial<ManagerRow>) {
    return this.db
      .update(this.schema.Manager)
      .set(updates)
      .where(eq(this.schema.Manager.id, id))
      .returning()
      .then(oneOrFail)
  }

  selectStickersByGame(game: string) {
    return this.db
      .select({
        id: this.schema.Sticker.id,
        code: this.schema.Sticker.code,
        color: this.schema.Sticker.color,
        order: this.schema.Sticker.order,
        points: this.schema.Sticker.points,
        location: this.schema.Sticker.location,
        discoveredAt: this.schema.Sticker.discoveredAt,
      })
      .from(this.schema.Sticker)
      .where(eq(this.schema.Sticker.game, game))
      .orderBy(asc(this.schema.Sticker.order))
  }

  selectStickerTotals(game: string) {
    return this.db
      .select({
        nbOfStickers: count(),
        nbOfPoints: sql<number>`coalesce(sum(${this.schema.Sticker.points}), 0)::int`,
      })
      .from(this.schema.Sticker)
      .where(eq(this.schema.Sticker.game, game))
      .then((rows) => {
        const row = oneOrFail(rows)
        return {
          nbOfStickers: Number(row.nbOfStickers),
          nbOfPoints: Number(row.nbOfPoints),
        }
      })
  }

  createStickers(
    game: string,
    stickers: { id: string; code: string; color: string; points: number }[],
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
            points: sticker.points,
            location: null,
            discoveredAt: null,
            discoveredByPlayer: null,
            discoveredBySubplayer: null,
          })),
        )
        .returning({
          id: this.schema.Sticker.id,
          code: this.schema.Sticker.code,
          color: this.schema.Sticker.color,
          order: this.schema.Sticker.order,
          points: this.schema.Sticker.points,
          location: this.schema.Sticker.location,
        })
    })
  }

  updateSticker(
    game: string,
    id: string,
    values: { code: string; color: string; location: string | null },
  ) {
    return this.db
      .update(this.schema.Sticker)
      .set(values)
      .where(
        and(eq(this.schema.Sticker.id, id), eq(this.schema.Sticker.game, game)),
      )
      .returning({
        id: this.schema.Sticker.id,
        code: this.schema.Sticker.code,
        color: this.schema.Sticker.color,
        order: this.schema.Sticker.order,
        points: this.schema.Sticker.points,
        location: this.schema.Sticker.location,
      })
      .then(oneOrFail)
  }
}
