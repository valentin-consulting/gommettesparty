import { eq } from 'drizzle-orm'
import { customAlphabet } from 'nanoid'
import { coerce, create, object, refine, string } from 'superstruct'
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

const generatePlayerCode = customAlphabet(
  '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  10,
)

export default async function manage(container: Container<AuthDependencies>) {
  const router = await container.get('AdminApi')
  const data = await container.get('Data')

  router.get('/games', async (req, res) => {
    const games = await getGames(data)
    res.send(games)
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
    res.json(game)
  })

  router.get('/games/:game', async (req, res) => {
    const game = await findGame(data, req.params.game)
    res.json(game)
  })

  router.patch('/games/:game', async (req, res) => {
    const payload = create(req.body, object({ label: labelSchema }))
    const game = await data.db
      .update(data.schema.Game)
      .set({ label: payload.label })
      .where(eq(data.schema.Game.id, req.params.game))
      .returning()
      .then(oneOrFail)
    res.json(game)
  })
}

async function findGame(data: Data, id: string) {
  return data.db
    .select()
    .from(data.schema.Game)
    .where(eq(data.schema.Game.id, id))
    .then(oneOrFail)
}

function getGames(data: Data) {
  const games = data.db.select().from(data.schema.Game)
  return games
}
