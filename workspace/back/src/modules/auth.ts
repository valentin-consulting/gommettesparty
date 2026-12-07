import { Router } from 'express'
import Container from '../toolbox/container/Container.js'
import { Environment } from '../toolbox/environment/Environement.js'
import { create, object, string } from 'superstruct'
import { v4 } from 'uuid'
import { customAlphabet } from 'nanoid'
import { emailSchema } from '../toolbox/schema/email.js'
import { Request } from 'express'
import Data from '../transversal/data/Data.js'

type AuthDependencies = {
  Environment: Environment
  Data: Data
  PlayApi: Router
}

export default async function auth(container: Container<AuthDependencies>) {
  const api = await container.get('PlayApi')
  const data = await container.get('Data')
  const environment = await container.get('Environment')
  const secure = !environment.findBoolean('USE_UNSECURE_AUTH_COOKIES')

  api.get('/me', async (req, res) => {
    const login = await searchUserAndSession(data, req)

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

    await data.deleteLoginSessionByEmail(email)

    const code = await createUniqueLoginCode(data)
    console.log(code)
    const id = v4()
    await data.createLoginSession({ id, email, code })
    res.json({ id, email })
  })

  api.post('/logout', async (req, res) => {
    const login = await findUserAndSession(data, req)
    await data.deleteUserSessionById(login.session.id)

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

    const session = await data.selectLoginSessionById(payload.sessionId)

    await data.deleteLoginSessionById(session.id)

    const existingUser = await data.selectUserByEmail(session.email)

    const user = existingUser
      ? existingUser
      : await data.insertUser({
          id: v4(),
          email: session.email,
          createdAt: new Date(),
          name: null,
        })

    const userSessionId = v4()
    await data.createUserSession({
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

async function createUniqueLoginCode(data: Data) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateLoginCode()
    const existing = await data.selectLoginSessionByCode(code)
    if (!existing) return code
  }
  throw new Error('Could not generate a unique login code')
}

export async function searchUserAndSession(data: Data, req: Request) {
  const sessionId = req.cookies['gommettesparty-session']
  if (!sessionId) return null
  const session = await data.selectUserSessionById(sessionId)
  const user = await data.selectUserById(session.user)
  return { session, user }
}

export async function findUserAndSession(data: Data, req: Request) {
  const search = await searchUserAndSession(data, req)
  if (!search) throw new Error('User not found')
  return search
}
