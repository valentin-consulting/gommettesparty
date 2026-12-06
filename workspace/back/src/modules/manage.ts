import { AdminApi, Data } from '../index.js'
import Container from '../toolbox/container/Container.js'
import { Environment } from '../toolbox/environment/Environement.js'

type AuthDependencies = {
  Environment: Environment
  Data: Data
  AdminApi: AdminApi
}

export default async function manage(container: Container<AuthDependencies>) {
  const router = await container.get('AdminApi')
  const data = await container.get('Data')

  router.get('/games', async (req, res) => {
    const games = await getGames(data)
    res.send(games)
  })
}

function getGames(data: Data) {
  const games = data.db.select().from(data.schema.Game)
  return games
}
