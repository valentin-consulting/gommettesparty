import Container from '../toolbox/container/Container.js'
import { Router } from 'express'
import { create, object, string } from 'superstruct'
import Data from '../transversal/data/Data.js'
import createAdapter from '@gommettesparty/toolbox/adapter/createAdapter.js'
import {
  GameRow,
  PlayerRow,
  StickerRow,
  SubplayerRow,
  UserRow,
} from '../transversal/data/SchemaType.js'
import type { Player } from '@gommettesparty/front/models/Player.js'
import type { Game } from '@gommettesparty/front/models/Game.js'
import type { Sticker } from '@gommettesparty/front/models/Sticker.js'

import type { Subplayer } from '@gommettesparty/front/models/Subplayer.js'
import type { JoiningCode } from '@gommettesparty/front/models/JoiningCode.js'
import { v4 } from 'uuid'
import { AuthService } from '../transversal/auth/getAuthContainer.js'
import type { Request } from 'express'
import sumBy from 'lodash/sumBy.js'

export default async function play(
  container: Container<{
    PlayApi: Router
    Data: Data
    AuthService: AuthService
  }>,
) {
  const api = await container.get('PlayApi')
  const data = await container.get('Data')
  const auth = await container.get('AuthService')

  api.get('/joining-codes/:code', async (req, res) => {
    const user = await auth.searchUser(req)
    const { code } = create(req.params, object({ code: string() }))
    const game = await data.selectGameByCode(code)
    const players = await data.selectPlayersByGame(game.id)
    const subplayers = await data.selectSubplayersByGame(game.id)
    const joiningCode: JoiningCode = {
      game: await toGame.one(game),
      players: toPlayer.all(players, user ? user.id : null),
      subplayers: toSubplayer.all(subplayers),
    }
    res.json(joiningCode)
  })

  api.post('/games/:game/players/:player/link', async (req, res) => {
    const { game: gameId, player: playerId } = create(
      req.params,
      object({ game: string(), player: string() }),
    )
    const { code } = create(req.query, object({ code: string() }))
    const game = await data.selectGameByCode(code)
    if (game.id !== gameId) throw new Error('Game not found')
    const player = await data.selectPlayerById(playerId)
    if (player.game !== game.id) throw new Error('Player not in game')
    if (player.user) throw new Error('Player already linked')
    const login = await auth.searchUserAndSession(req)
    if (login) {
      await data.updatePlayer(playerId, {
        user: login.user.id,
        joinedAt: new Date(),
      })
    } else {
      const userId = v4()
      const user: UserRow = {
        id: userId,
        email: null,
        createdAt: new Date(),
        name: player.name,
        color: player.color,
        initial: player.initial,
      }
      await data.insertUser(user)
      await data.updatePlayer(playerId, {
        user: userId,
        joinedAt: new Date(),
      })
      await auth.loginUser(userId, res)
    }
    res.send()
  })

  api.post('/games/:game/subplayers/:subplayer/link', async (req, res) => {
    const { game: gameId, subplayer: subplayerId } = create(
      req.params,
      object({ game: string(), subplayer: string() }),
    )
    const { code } = create(req.query, object({ code: string() }))
    const game = await data.selectGameByCode(code)
    if (game.id !== gameId) throw new Error('Game not found')
    const subplayer = await data.selectSubplayerById(subplayerId)
    if (subplayer.game !== game.id) throw new Error('Subplayer not in game')
    if (subplayer.joinedAt) throw new Error('Subplayer already linked')
    await data.updateSubplayer(subplayerId, { joinedAt: new Date() })
    res.send()
  })

  api.post('/games/:game/players/mine/instructions_read', async (req, res) => {
    const { user } = await auth.findUserAndSession(req)
    const { game: gameId } = create(req.params, object({ game: string() }))
    const { code } = create(req.query, object({ code: string() }))
    const game = await data.selectGameByCode(code)
    if (game.id !== gameId) throw new Error('Game not found')
    const player = await data.selectPlayerByGameAndUser(game.id, user.id)
    await data.updatePlayer(player.id, { hasSeenInstructions: true })
    res.send()
  })

  api.get('/games/:game', async (req, res) => {
    const { game } = await findGameAndPlayer(req)
    res.json(toGame.one(game))
  })

  api.get('/games/:game/stickers', async (req, res) => {
    const { game } = await findGameAndPlayer(req)
    const stickers = await data.selectStickersByGame(game.id)
    res.json(toSticker.all(stickers))
  })

  async function findGameAndPlayer(req: Request) {
    const { game: gameId } = create(req.params, object({ game: string() }))
    const game = await data.selectGameById(gameId)
    const user = await auth.findUser(req)
    const players = await data.selectPlayersByGame(gameId)
    const player = players.find((p) => p.user === user.id)
    if (!player) throw new Error('Player not found')
    return { game, player }
  }

  const toGame = createAdapter<GameRow, Game>((ps) => {
    return Promise.all(
      ps.map(async (p) => {
        const stickers = await data.selectStickersByGame(p.id)
        const nbOfStickers = stickers.length
        const nbOfPoints = sumBy(stickers, (s) => s.points)
        const game: Game = {
          id: p.id,
          label: p.label,
          nbOfStickers: nbOfStickers,
          nbOfPoints: nbOfPoints,
          placesToRummageThrough: p.placesToRummageThrough,
          placesToAvoid: p.placesToAvoid,
        }
        return game
      }),
    )
  })
}

const toPlayer = createAdapter<PlayerRow, Player, string | null>(
  (ps, currentUser) => {
    return ps.map((p) => {
      const player: Player = {
        id: p.id,
        name: p.name,
        color: p.color,
        initial: p.initial,
        booking:
          p.user === null ? null : p.user === currentUser ? 'me' : 'other',
        hasSeenInstructions: p.hasSeenInstructions,
        createdAt: p.createdAt.toISOString(),
      }
      return player
    })
  },
)
const toSubplayer = createAdapter<SubplayerRow, Subplayer>((ps) => {
  return ps.map((p) => {
    const subplayer: Subplayer = {
      id: p.id,
      name: p.name,
      isBookable: p.joinedAt === null,
      createdAt: p.createdAt.toISOString(),
    }
    return subplayer
  })
})

const toSticker = createAdapter<
  Pick<StickerRow, 'id' | 'code' | 'color' | 'location' | 'discoveredAt'>,
  Sticker
>((rows) => {
  return rows.map((row) => {
    if (row.discoveredAt) {
      const sticker: Sticker = {
        id: row.id,
        discovered: true,
        code: row.code,
        color: row.color,
        location: row.location,
        discoveredAt: row.discoveredAt.toISOString(),
      }
      return sticker
    }
    const sticker: Sticker = {
      id: row.id,
      discovered: false,
      color: row.color,
    }
    return sticker
  })
})
