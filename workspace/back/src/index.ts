import { resolve } from 'node:path'
import { cwd } from 'node:process'
import cors from 'cors'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import express, { Router } from 'express'
import { customAlphabet } from 'nanoid'
import { Pool } from 'pg'
import { v4 as uuid } from 'uuid'
import validator from 'validator'
import * as schema from './database/schema.js'
import Container from './toolbox/container/Container.js'
import { Environment } from './toolbox/environment/Environement.js'
import { User } from '@gommettesparty/front/models/User.js'
import { coerce, create, object, refine, string } from 'superstruct'
import oneOrFail from './toolbox/drizzle/oneOrFail.js'
import oneOrNull from './toolbox/drizzle/oneOrNull.js'

// Loading environment
const environment = new Environment()
environment.loadFile(resolve(cwd(), '.env'))

// Database
const databaseUrl = environment.findString('DATABASE_URL')
const pool = new Pool({ connectionString: databaseUrl })
const database = drizzle({ client: pool, schema })

// Server
const frontUrl = environment.findString('FRONT_URL')
const app = express()
app.use(cors({ origin: frontUrl, credentials: true }))
app.use(express.json())
const port = environment.findNumber('PORT')
app.listen(port)

const api = Router()
const generateLoginCode = customAlphabet('0123456789', 6)

api.get('/me', (req, res) => {
  const user: User = {
    id: '1',
    email: 'test@test.com',
  }
  res.json(user)
})

const emailSchema = coerce(
  refine(string(), 'Email', (value) => validator.isEmail(value)),
  string(),
  (value) => value.trim().toLowerCase(),
)

api.post('/login', async (req, res) => {
  const payload = create(
    req.body,
    object({
      email: emailSchema,
    }),
  )
  const email = payload.email

  await database
    .delete(schema.LoginSession)
    .where(eq(schema.LoginSession.email, email))

  const code = await createUniqueLoginCode()
  console.log(code)
  const id = uuid()
  await database.insert(schema.LoginSession).values({ id, email, code })
  res.json({ id, email })
})

api.post('/verify-code', async (req, res) => {
  const payload = create(
    req.body,
    object({
      sessionId: string(),
      code: string(),
    }),
  )

  const session = await database
    .select()
    .from(schema.LoginSession)
    .where(eq(schema.LoginSession.id, payload.sessionId))
    .then(oneOrFail)

  await database
    .delete(schema.LoginSession)
    .where(eq(schema.LoginSession.id, session.id))

  const existingUser = await database
    .select()
    .from(schema.User)
    .where(eq(schema.User.email, session.email))
    .limit(1)
    .then(oneOrNull)

  const user = existingUser
    ? existingUser
    : await database
        .insert(schema.User)
        .values({ id: uuid(), email: session.email })
        .returning()
        .then(oneOrFail)

  const userSessionId = uuid()
  await database.insert(schema.UserSession).values({
    id: userSessionId,
    user: user.id,
  })

  res.cookie('session', userSessionId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
  })
  res.status(204).end()
})

async function createUniqueLoginCode() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateLoginCode()
    const existing = await database
      .select({ id: schema.LoginSession.id })
      .from(schema.LoginSession)
      .where(eq(schema.LoginSession.code, code))
      .limit(1)
    if (existing.length === 0) return code
  }
  throw new Error('Could not generate a unique login code')
}

app.use('/api', api)

// Container
const container = new Container()
  .register('Environment', async () => environment)
  .register('Database', async () => database)
  .register('Server', async () => app)
