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
import Container from '../toolbox/container/Container.js'
import { Environment } from '../toolbox/environment/Environement.js'
import { Router } from 'express'
import Data from '../transversal/data/Data.js'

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
  const router = await container.get('ManageApi')
  const data = await container.get('Data')
  const environment = await container.get('Environment')
  const frontUrl = environment.findString('FRONT_URL')

  router.get('/games', async (req, res) => {
    const games = await data.selectGames()
    res.json(games.map((game) => presentGame(game, frontUrl)))
  })

  router.post('/games', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.createGame({
      id: v4(),
      label: payload.label,
      playerCode: generatePlayerCode(),
      forbiddenPlaces: null,
    })
    res.json(presentGame(game, frontUrl))
  })

  router.get('/games/:game', async (req, res) => {
    const game = await data.selectGameById(req.params.game)
    res.json(presentGame(game, frontUrl))
  })

  router.patch('/games/:game', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.updateGame(req.params.game, {
      label: payload.label,
    })
    res.json(presentGame(game, frontUrl))
  })

  router.get('/games/:game/participations', async (req, res) => {
    await data.selectGameById(req.params.game)
    const participations = await data.selectParticipationsByGame(
      req.params.game,
    )
    res.json(participations)
  })

  router.post('/games/:game/participations', async (req, res) => {
    const payload = create(
      req.body,
      object({ name: nameSchema, role: participationRoleSchema }),
    )
    await data.selectGameById(req.params.game)
    const participation = await data.createParticipation({
      id: v4(),
      game: req.params.game,
      user: null,
      name: payload.name,
      role: payload.role,
    })
    res.json(participation)
  })

  router.patch(
    '/games/:game/participations/:participation',
    async (req, res) => {
      const payload = create(
        req.body,
        object({ role: participationRoleSchema }),
      )
      await data.selectGameById(req.params.game)
      const participation = await data.updateParticipationRole(
        req.params.game,
        req.params.participation,
        payload.role,
      )
      res.json(participation)
    },
  )

  router.get('/games/:game/stickers', async (req, res) => {
    await data.selectGameById(req.params.game)
    const stickers = await data.selectStickersByGame(req.params.game)
    res.json(stickers)
  })

  router.post('/games/:game/stickers', async (req, res) => {
    const payload = create(
      req.body,
      object({ count: countSchema, color: colorSchema }),
    )
    await data.selectGameById(req.params.game)
    const stickers = await data.createStickers(
      req.params.game,
      Array.from({ length: payload.count }, () => ({
        id: v4(),
        code: generateStickerCode(),
        color: payload.color,
      })),
    )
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
