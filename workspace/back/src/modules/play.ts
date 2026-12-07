import Container from '../toolbox/container/Container.js'
import { Router } from 'express'
import { create, object, string } from 'superstruct'
import Data from '../transversal/data/Data.js'
import createAdapter from '@gommettesparty/toolbox/adapter/createAdapter.js'
import { ParticipationRow, UserRow } from '../transversal/data/SchemaType.js'
import { Player } from '@gommettesparty/front/models/Player.js'
import { searchUserAndSession } from './auth.js'
import { v4 } from 'uuid'

export default async function play(
  container: Container<{
    PlayApi: Router
    Data: Data
  }>,
) {
  const api = await container.get('PlayApi')
  const data = await container.get('Data')

  api.get('/players', async (req, res) => {
    const params = create(req.query, object({ code: string() }))
    const game = await data.selectGameByCode(params.code)
    const participations = await data.selectParticipationsByGame(game.id)
    const players = participations.filter(
      (participation) => participation.role === 'Player',
    )
    res.json(toPlayer.all(players))
  })

  api.post('/players/:player/link', async (req, res) => {
    const { player: playerId } = create(
      req.params,
      object({ player: string() }),
    )
    const { code } = create(req.query, object({ code: string() }))
    const game = await data.selectGameByCode(code)
    const participation = await data.selectParticipationById(playerId)
    if (participation.game !== game.id) throw new Error('Player not in game')
    if (participation.user) throw new Error('Player already linked')
    const login = await searchUserAndSession(data, req)
    if (login) {
      await data.updateParticipation(playerId, { user: login.user.id })
    } else {
      const userId = v4()
      const user: UserRow = {
        id: userId,
        email: null,
        createdAt: new Date(),
        name: participation.name,
      }
      await data.insertUser(user)
      await data.updateParticipation(playerId, { user: userId })
    }
    res.send()
  })
}

const toPlayer = createAdapter<ParticipationRow, Player>((ps) => {
  return ps.map((p) => {
    const player: Player = {
      id: p.id,
      name: p.name,
      isBookable: p.user === null,
      createdAt: p.createdAt.toISOString(),
    }
    return player
  })
})
