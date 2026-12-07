import { and, asc, desc, eq, max } from 'drizzle-orm'
import { customAlphabet } from 'nanoid'
import {
  coerce,
  create,
  enums,
  integer,
  min,
  object,
  refine,
  string,
} from 'superstruct'
import { v4 } from 'uuid'
import { AdminApi, Data } from '../index.js'
import Container from '../toolbox/container/Container.js'
import oneOrFail from '../toolbox/drizzle/oneOrFail.js'
import { Environment } from '../toolbox/environment/Environement.js'

type AuthDependencies = {
  Environment: Environment
  Data: Data
  AdminApi: AdminApi
}

const labelSchema = coerce(
  refine(string(), 'Label', (value) => value.length > 0),
  string(),
  (value) => value.trim(),
)

const nameSchema = coerce(
  refine(string(), 'Name', (value) => value.length > 0),
  string(),
  (value) => value.trim(),
)

const participationRoleSchema = enums(['Manager', 'Player', 'Subplayer'])

const generatePlayerCode = customAlphabet(
  '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  10,
)

const colorSchema = coerce(
  refine(string(), 'Color', (value) => /^#[0-9A-F]{6}$/.test(value)),
  string(),
  (value) => value.trim().toUpperCase(),
)

const countSchema = min(integer(), 1)

function generateStickerCode() {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let code = ''
  for (let i = 0; i < 3; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return code
}

export default async function manage(container: Container<AuthDependencies>) {
  const router = await container.get('AdminApi')
  const data = await container.get('Data')
  const environment = await container.get('Environment')
  const frontUrl = environment.findString('FRONT_URL')

  router.get('/games', async (req, res) => {
    const games = await getGames(data)
    res.json(games.map((game) => presentGame(game, frontUrl)))
  })

  router.post('/games', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.db
      .insert(data.schema.Game)
      .values({
        id: v4(),
        label: payload.label,
        playerCode: generatePlayerCode(),
        forbiddenPlaces: null,
      })
      .returning()
      .then(oneOrFail)
    res.json(presentGame(game, frontUrl))
  })

  router.get('/games/:game', async (req, res) => {
    const game = await findGame(data, req.params.game)
    res.json(presentGame(game, frontUrl))
  })

  router.patch('/games/:game', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.db
      .update(data.schema.Game)
      .set({ label: payload.label })
      .where(eq(data.schema.Game.id, req.params.game))
      .returning()
      .then(oneOrFail)
    res.json(presentGame(game, frontUrl))
  })

  router.get('/games/:game/participations', async (req, res) => {
    await findGame(data, req.params.game)
    const participations = await getParticipations(data, req.params.game)
    res.json(participations)
  })

  router.post('/games/:game/participations', async (req, res) => {
    const payload = create(
      req.body,
      object({ name: nameSchema, role: participationRoleSchema }),
    )
    await findGame(data, req.params.game)
    const participation = await data.db
      .insert(data.schema.Participation)
      .values({
        id: v4(),
        game: req.params.game,
        user: null,
        name: payload.name,
        role: payload.role,
      })
      .returning({
        id: data.schema.Participation.id,
        role: data.schema.Participation.role,
        name: data.schema.Participation.name,
      })
      .then(oneOrFail)
    res.json(participation)
  })

  router.patch(
    '/games/:game/participations/:participation',
    async (req, res) => {
      const payload = create(
        req.body,
        object({ role: participationRoleSchema }),
      )
      await findGame(data, req.params.game)
      const participation = await data.db
        .update(data.schema.Participation)
        .set({ role: payload.role })
        .where(
          and(
            eq(data.schema.Participation.id, req.params.participation),
            eq(data.schema.Participation.game, req.params.game),
          ),
        )
        .returning({
          id: data.schema.Participation.id,
          role: data.schema.Participation.role,
          name: data.schema.Participation.name,
        })
        .then(oneOrFail)
      res.json(participation)
    },
  )

  router.get('/games/:game/stickers', async (req, res) => {
    await findGame(data, req.params.game)
    const stickers = await getStickers(data, req.params.game)
    res.json(stickers)
  })

  router.post('/games/:game/stickers', async (req, res) => {
    const payload = create(
      req.body,
      object({ count: countSchema, color: colorSchema }),
    )
    await findGame(data, req.params.game)
    const stickers = await data.db.transaction(async (tx) => {
      const [row] = await tx
        .select({ value: max(data.schema.Sticker.order) })
        .from(data.schema.Sticker)
        .where(eq(data.schema.Sticker.game, req.params.game))
      const start = (row?.value ?? 0) + 1
      const values = Array.from({ length: payload.count }, (_, index) => ({
        id: v4(),
        game: req.params.game,
        code: generateStickerCode(),
        color: payload.color,
        order: start + index,
        location: null,
        discoveredAt: null,
        discoveredBy: null,
      }))
      return tx.insert(data.schema.Sticker).values(values).returning({
        id: data.schema.Sticker.id,
        code: data.schema.Sticker.code,
        color: data.schema.Sticker.color,
        order: data.schema.Sticker.order,
      })
    })
    res.json(stickers)
  })
}

function presentGame(
  game: { id: string; label: string; playerCode: string },
  frontUrl: string,
) {
  return {
    id: game.id,
    label: game.label,
    url: `${frontUrl}/jouer/${game.playerCode}`,
  }
}

async function findGame(data: Data, id: string) {
  return data.db
    .select()
    .from(data.schema.Game)
    .where(eq(data.schema.Game.id, id))
    .then(oneOrFail)
}

async function getParticipations(data: Data, gameId: string) {
  return data.db
    .select({
      id: data.schema.Participation.id,
      role: data.schema.Participation.role,
      name: data.schema.Participation.name,
    })
    .from(data.schema.Participation)
    .where(eq(data.schema.Participation.game, gameId))
    .orderBy(asc(data.schema.Participation.createdAt))
}

async function getStickers(data: Data, gameId: string) {
  return data.db
    .select({
      id: data.schema.Sticker.id,
      code: data.schema.Sticker.code,
      color: data.schema.Sticker.color,
      order: data.schema.Sticker.order,
    })
    .from(data.schema.Sticker)
    .where(eq(data.schema.Sticker.game, gameId))
    .orderBy(asc(data.schema.Sticker.order))
}

function getGames(data: Data) {
  return data.db
    .select()
    .from(data.schema.Game)
    .orderBy(desc(data.schema.Game.createdAt))
}
