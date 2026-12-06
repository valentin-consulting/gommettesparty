import { resolve } from 'node:path'
import { cwd } from 'node:process'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { drizzle } from 'drizzle-orm/node-postgres'
import express, { Router } from 'express'
import { Pool } from 'pg'
import * as schema from './database/schema.js'
import Container from './toolbox/container/Container.js'
import { Environment } from './toolbox/environment/Environement.js'
import auth from './modules/auth.js'
import manage from './modules/manage.js'

// Loading environment
const environment = new Environment()
environment.loadFile(resolve(cwd(), '.env'))

// Database
const databaseUrl = environment.findString('DATABASE_URL')
const pool = new Pool({ connectionString: databaseUrl })
const database = drizzle({ client: pool, schema })
export type Database = typeof database
export type Schema = typeof schema
export type Data = { db: Database; schema: Schema }

// Server
const frontUrl = environment.findString('FRONT_URL')
const consoleUrl = environment.findString('CONSOLE_URL')
const app = express()
app.use(cors({ origin: [frontUrl, consoleUrl], credentials: true }))
app.use(cookieParser())
app.use(express.json())
const port = environment.findNumber('PORT')
app.listen(port)
export type ExpressApp = typeof app

// Router
const api = Router()
app.use('/api', api)
type Router = typeof api

// Router
const admin = Router()
app.use('/admin', admin)
export type AdminApi = typeof admin

// Container
const container = new Container()
  .register('Environment', async () => environment)
  .register('Database', async () => database)
  .register('Server', async () => app)
  .register('Api', async () => api)
  .register('AdminApi', async () => admin)
  .register('Schema', async () => schema)
  .register('Data', async () => ({ db: database, schema: schema }))

await auth(container)
await manage(container)
