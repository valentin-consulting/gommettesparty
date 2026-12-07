import { resolve } from 'node:path'
import { cwd } from 'node:process'
import Container from './toolbox/container/Container.js'
import { Environment } from './toolbox/environment/Environement.js'
import auth from './modules/auth.js'
import manage from './modules/manage.js'
import getDataContainer from './transversal/data/getDataContainer.js'
import getServerContainer from './transversal/server/getServerContainer.js'
import play from './modules/play.js'
import getAuthContainer from './transversal/auth/getAuthContainer.js'

const container = new Container()
  .register('Environment', async () => {
    const environment = new Environment()
    environment.loadFile(resolve(cwd(), '.env'))
    return environment
  })
  .add(getDataContainer())
  .add(getServerContainer())
  .add(getAuthContainer())

await auth(container)
await manage(container)
await play(container)

const environment = await container.get('Environment')
const server = await container.get('Server')
const port = environment.findNumber('PORT')
server.listen(port)
