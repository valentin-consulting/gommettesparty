import { Router } from 'express'
import { Database, Schema } from '../index.js'
import Container from '../toolbox/container/Container.js'
import { Environment } from '../toolbox/environment/Environement.js'
import { create, object, string } from 'superstruct'
import { asc, eq } from 'drizzle-orm'
import oneOrNull from '../toolbox/drizzle/oneOrNull.js'
import { v4 } from 'uuid'
import oneOrFail from '../toolbox/drizzle/oneOrFail.js'
import { customAlphabet } from 'nanoid'
import { emailSchema } from '../toolbox/schema/email.js'
import { Request } from 'express'

type AuthDependencies = {
  Environment: Environment
  Api: Router
  Database: Database
  Schema: Schema
}

export default async function auth(container: Container<AuthDependencies>) {
  const api = await container.get('Api')
  const database = await container.get('Database')
  const schema = await container.get('Schema')
  const environment = await container.get('Environment')
  const secure = !environment.findBoolean('USE_UNSECURE_AUTH_COOKIES')

  api.get('/me', async (req, res) => {
    const login = await searchUserAndSession(container, req)

    if (!login) {
      res.status(204).end()
      return
    }
    res.json(login.user)
  })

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

    const code = await createUniqueLoginCode(database, schema)
    console.log(code)
    const id = v4()
    await database.insert(schema.LoginSession).values({ id, email, code })
    res.json({ id, email })
  })

  api.post('/logout', async (req, res) => {
    const login = await findUserAndSession(container, req)
    await database
      .delete(schema.UserSession)
      .where(eq(schema.UserSession.id, login.session.id))

    res.cookie('gommettesparty-session', '', {
      httpOnly: true,
      secure,
      sameSite: 'lax',
    })
    res.cookie('gommettesparty-loggedin', '', {
      httpOnly: false,
      secure,
      sameSite: 'lax',
    })

    res.status(204).end()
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
      .orderBy(asc(schema.User.createdAt))
      .limit(1)
      .then(oneOrNull)

    const user = existingUser
      ? existingUser
      : await database
          .insert(schema.User)
          .values({ id: v4(), email: session.email })
          .returning()
          .then(oneOrFail)

    const userSessionId = v4()
    await database.insert(schema.UserSession).values({
      id: userSessionId,
      user: user.id,
    })

    res.cookie('gommettesparty-session', userSessionId, {
      httpOnly: true,
      secure,
      sameSite: 'lax',
    })
    res.cookie('gommettesparty-loggedin', '1', {
      httpOnly: false,
      secure,
      sameSite: 'lax',
    })
    res.status(204).end()
  })
}

const generateLoginCode = customAlphabet('0123456789', 6)

async function createUniqueLoginCode(database: Database, schema: Schema) {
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

export async function searchUserAndSession(
  container: Container<AuthDependencies>,
  req: Request,
) {
  const database = await container.get('Database')
  const schema = await container.get('Schema')

  const sessionId = req.cookies['gommettesparty-session']
  if (!sessionId) return null

  const session = await database
    .select()
    .from(schema.UserSession)
    .where(eq(schema.UserSession.id, sessionId))
    .then(oneOrFail)

  const user = await database
    .select()
    .from(schema.User)
    .where(eq(schema.User.id, session.user))
    .then(oneOrFail)

  return { session, user }
}

export async function findUserAndSession(
  container: Container<AuthDependencies>,
  req: Request,
) {
  const search = await searchUserAndSession(container, req)
  if (!search) throw new Error('User not found')
  return search
}
