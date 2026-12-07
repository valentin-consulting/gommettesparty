import { Environment } from '../../toolbox/environment/Environement.js'
import Container from '../../toolbox/container/Container.js'
import express, { Application, Router } from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
export default function getServerContainer() {
  return new Container()
    .needs<'Environment', Environment>()
    .register('Server', async (c) => {
      const environment = await c.get('Environment')
      const frontUrl = environment.findString('FRONT_URL')
      const consoleUrl = environment.findString('CONSOLE_URL')
      const app = express()
      app.use(cors({ origin: [frontUrl, consoleUrl], credentials: true }))
      app.use(cookieParser())
      app.use(express.json())
      return app
    })
    .register('PlayApi', async (c) => {
      const app = await c.get('Server')
      const router = Router()
      app.use('/play-api', router)
      return router
    })
    .register('ManageApi', async (c) => {
      const app = await c.get('Server')
      const router = Router()
      app.use('/manage-api', router)
      return router
    })
}

export type Server = Application
