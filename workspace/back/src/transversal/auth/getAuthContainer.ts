import Container from '../../toolbox/container/Container.js'
import { Environment } from '../../toolbox/environment/Environement.js'
import { Request, Response } from 'express'
import { v4 } from 'uuid'
import Data from '../data/Data.js'

export default function getAuthContainer() {
  return new Container()
    .needs<'Environment', Environment>()
    .needs<'Data', Data>()
    .register('AuthService', async (c) => {
      const data = await c.get('Data')
      const environment = await c.get('Environment')
      const unsecureCookies = environment.findBoolean(
        'USE_UNSECURE_AUTH_COOKIES',
      )
      return new AuthService(data, unsecureCookies)
    })
}

export class AuthService {
  private data: Data
  private unsecureCookies: boolean
  constructor(data: Data, unsecureCookies: boolean) {
    this.data = data
    this.unsecureCookies = unsecureCookies
  }

  async searchUser(req: Request) {
    const userAndSession = await this.searchUserAndSession(req)
    return userAndSession ? userAndSession.user : null
  }

  async findUser(req: Request) {
    const user = await this.searchUser(req)
    if (!user) throw new Error('User not found')
    return user
  }

  async searchUserAndSession(req: Request) {
    const sessionId = req.cookies['gommettesparty-session']
    if (!sessionId) return null
    const session = await this.data.selectUserSessionById(sessionId)
    const user = await this.data.selectUserById(session.user)
    return { session, user }
  }

  async findUserAndSession(req: Request) {
    const search = await this.searchUserAndSession(req)
    if (!search) throw new Error('User not found')
    return search
  }

  async loginUser(userId: string, res: Response) {
    const loginId = v4()

    await this.data.insertLogin({
      id: loginId,
      user: userId,
      createdAt: new Date(),
    })

    res.cookie('gommettesparty-session', loginId, {
      httpOnly: true,
      secure: !this.unsecureCookies,
      sameSite: 'lax',
    })
    res.cookie('gommettesparty-loggedin', '1', {
      httpOnly: false,
      secure: !this.unsecureCookies,
      sameSite: 'lax',
    })
  }

  async logoutUser(res: Response) {
    res.clearCookie('gommettesparty-session')
    res.clearCookie('gommettesparty-loggedin')
  }
}
