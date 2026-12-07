import { Router } from 'express'
import Container from '../toolbox/container/Container.js'
import { create, object, string } from 'superstruct'
import { v4 } from 'uuid'
import { customAlphabet } from 'nanoid'
import { emailSchema } from '../toolbox/schema/email.js'
import Data from '../transversal/data/Data.js'
import { AuthService } from '../transversal/auth/getAuthContainer.js'
import createAdapter from '@gommettesparty/toolbox/adapter/createAdapter.js'
import { UserRow } from '../transversal/data/SchemaType.js'
import type { User } from '@gommettesparty/front/models/User.js'

type AuthDependencies = {
  Data: Data
  PlayApi: Router
  AuthService: AuthService
}

export default async function auth(container: Container<AuthDependencies>) {
  const api = await container.get('PlayApi')
  const data = await container.get('Data')
  const auth = await container.get('AuthService')

  api.get('/me', async (req, res) => {
    const user = await auth.searchUser(req)
    if (!user) {
      res.status(204).end()
      return
    }
    res.json(toUser.one(user))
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
    const id = v4()
    await data.createLoginSession({ id, email, code })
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
          color: '#4D8AF3',
          initial: session.email.charAt(0),
        })

    await auth.loginUser(user.id, res)
    res.status(204).end()
  })

  api.post('/logout', async (req, res) => {
    const login = await auth.findUserAndSession(req)
    await data.deleteUserSessionById(login.session.id)
    await auth.logoutUser(res)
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

const toUser = createAdapter<UserRow, User>((rows) => {
  return rows.map((row) => {
    const user: User = {
      id: row.id,
      email: row.email,
      name: row.name,
      color: row.color,
      initial: row.initial,
    }
    return user
  })
})
