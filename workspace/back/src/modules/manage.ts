import { customAlphabet } from 'nanoid'
import {
  coerce,
  create,
  integer,
  literal,
  min,
  nullable,
  object,
  optional,
  refine,
  string,
  union,
} from 'superstruct'
import { v4 } from 'uuid'
import Container from '../toolbox/container/Container.js'
import { Environment } from '../toolbox/environment/Environement.js'
import { Router } from 'express'
import createAdapter from '@gommettesparty/toolbox/adapter/createAdapter.js'
import { allColorsList } from '@gommettesparty/toolbox/theme/colors.js'
import pickFromString from '@gommettesparty/toolbox/adaptation/pickFromString.js'
import type { Game } from '@gommettesparty/console/models/Game.js'
import type { Manager } from '@gommettesparty/console/models/Manager.js'
import type { Player } from '@gommettesparty/console/models/Player.js'
import type { Sticker } from '@gommettesparty/console/models/Sticker.js'
import type { Subplayer } from '@gommettesparty/console/models/Subplayer.js'
import Data from '../transversal/data/Data.js'
import {
  GameRow,
  ManagerRow,
  PlayerRow,
  StickerRow,
  SubplayerRow,
} from '../transversal/data/SchemaType.js'

type AuthDependencies = {
  Environment: Environment
  Data: Data
  ManageApi: Router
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

const freeTextSchema = coerce(
  nullable(string()),
  union([string(), literal(null)]),
  (value) => {
    if (value === null) return null
    const trimmed = value.trim()
    return trimmed.length === 0 ? null : trimmed
  },
)

const generatePlayerCode = customAlphabet(
  '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  10,
)

const colorSchema = coerce(
  refine(string(), 'Color', (value) => /^#[0-9A-F]{6}$/.test(value)),
  string(),
  (value) => value.trim().toUpperCase(),
)

const stickerCodeSchema = coerce(
  refine(string(), 'Code', (value) => /^[A-Z]{3}$/.test(value)),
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
  const router = await container.get('ManageApi')
  const data = await container.get('Data')
  const environment = await container.get('Environment')
  const frontUrl = environment.findString('FRONT_URL')

  router.get('/games', async (req, res) => {
    const games = await data.selectGames()
    res.json(toGame.all(games, frontUrl))
  })

  router.post('/games', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.createGame({
      id: v4(),
      label: payload.label,
      playerCode: generatePlayerCode(),
      placesToRummageThrough: null,
      placesToAvoid: null,
    })
    res.json(toGame.one(game, frontUrl))
  })

  router.get('/games/:game', async (req, res) => {
    const game = await data.selectGameById(req.params.game)
    res.json(toGame.one(game, frontUrl))
  })

  router.patch('/games/:game', async (req, res) => {
    const payload = create(
      req.body,
      object({
        label: optional(labelSchema),
        placesToRummageThrough: optional(freeTextSchema),
        placesToAvoid: optional(freeTextSchema),
      }),
    )
    const game = await data.updateGame(req.params.game, payload)
    res.json(toGame.one(game, frontUrl))
  })

  router.get('/games/:game/players', async (req, res) => {
    await data.selectGameById(req.params.game)
    const players = await data.selectPlayersByGame(req.params.game)
    res.json(toPlayer.all(players))
  })

  router.post('/games/:game/players', async (req, res) => {
    const payload = create(req.body, object({ name: nameSchema }))
    await data.selectGameById(req.params.game)
    const player = await data.insertPlayer({
      id: v4(),
      game: req.params.game,
      user: null,
      name: payload.name,
      color: pickFromString(payload.name, allColorsList),
      initial: payload.name.charAt(0),
      joinedAt: null,
      hasSeenInstructions: false,
      createdAt: new Date(),
    })
    res.json(toPlayer.one(player))
  })

  router.get('/games/:game/subplayers', async (req, res) => {
    await data.selectGameById(req.params.game)
    const subplayers = await data.selectSubplayersByGame(req.params.game)
    res.json(toSubplayer.all(subplayers))
  })

  router.post('/games/:game/subplayers', async (req, res) => {
    const payload = create(req.body, object({ name: nameSchema }))
    await data.selectGameById(req.params.game)
    const subplayer = await data.insertSubplayer({
      id: v4(),
      game: req.params.game,
      name: payload.name,
      joinedAt: null,
      createdAt: new Date(),
    })
    res.json(toSubplayer.one(subplayer))
  })

  router.get('/games/:game/managers', async (req, res) => {
    await data.selectGameById(req.params.game)
    const managers = await data.selectManagersByGame(req.params.game)
    res.json(toManager.all(managers))
  })

  router.post('/games/:game/managers', async (req, res) => {
    const payload = create(req.body, object({ name: nameSchema }))
    await data.selectGameById(req.params.game)
    const manager = await data.insertManager({
      id: v4(),
      game: req.params.game,
      user: null,
      name: payload.name,
      joinedAt: null,
      createdAt: new Date(),
    })
    res.json(toManager.one(manager))
  })

  router.get('/games/:game/stickers', async (req, res) => {
    await data.selectGameById(req.params.game)
    const stickers = await data.selectStickersByGame(req.params.game)
    res.json(toSticker.all(stickers))
  })

  router.post('/games/:game/stickers', async (req, res) => {
    const payload = create(
      req.body,
      object({ count: countSchema, color: colorSchema, points: countSchema }),
    )
    await data.selectGameById(req.params.game)
    const stickers = await data.createStickers(
      req.params.game,
      Array.from({ length: payload.count }, () => ({
        id: v4(),
        code: generateStickerCode(),
        color: payload.color,
        points: payload.points,
      })),
    )
    res.json(toSticker.all(stickers))
  })

  router.patch('/games/:game/stickers/:sticker', async (req, res) => {
    const payload = create(
      req.body,
      object({
        code: stickerCodeSchema,
        color: colorSchema,
        location: freeTextSchema,
      }),
    )
    await data.selectGameById(req.params.game)
    const sticker = await data.updateSticker(
      req.params.game,
      req.params.sticker,
      payload,
    )
    res.json(toSticker.one(sticker))
  })
}

const toGame = createAdapter<GameRow, Game, string>((rows, frontUrl) => {
  return rows.map((row) => {
    const game: Game = {
      id: row.id,
      label: row.label,
      url: `${frontUrl}/jouer/${row.playerCode}`,
      placesToRummageThrough: row.placesToRummageThrough,
      placesToAvoid: row.placesToAvoid,
    }
    return game
  })
})

const toPlayer = createAdapter<PlayerRow, Player>((rows) => {
  return rows.map((row) => {
    const player: Player = {
      id: row.id,
      name: row.name,
      hasSeenInstructions: row.hasSeenInstructions,
      color: row.color,
      initial: row.initial,
      createdAt: row.createdAt,
    }
    return player
  })
})

const toSubplayer = createAdapter<SubplayerRow, Subplayer>((rows) => {
  return rows.map((row) => {
    const subplayer: Subplayer = {
      id: row.id,
      name: row.name,
      color: pickFromString(row.name, allColorsList),
      initial: row.name.charAt(0),
      createdAt: row.createdAt,
    }
    return subplayer
  })
})

const toManager = createAdapter<ManagerRow, Manager>((rows) => {
  return rows.map((row) => {
    const manager: Manager = {
      id: row.id,
      name: row.name,
      color: pickFromString(row.name, allColorsList),
      initial: row.name.charAt(0),
      createdAt: row.createdAt,
    }
    return manager
  })
})

const toSticker = createAdapter<
  Pick<StickerRow, 'id' | 'code' | 'color' | 'order' | 'points' | 'location'>,
  Sticker
>((rows) => {
  return rows.map((row) => {
    const sticker: Sticker = {
      id: row.id,
      code: row.code,
      color: row.color,
      order: row.order,
      points: row.points,
      location: row.location,
    }
    return sticker
  })
})
