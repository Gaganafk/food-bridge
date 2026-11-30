import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'
import type { User } from '@/payload-types'

const SESSION_COOKIE = 'app-session'
const SESSION_MAX_AGE = 60 * 60 * 24 * 7

class AppAuthService {
  constructor(private readonly collection: 'users') {}

  private async storeToken(token: string) {
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      maxAge: SESSION_MAX_AGE,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    })
  }

  async currentUser(): Promise<User | null> {
    const token = (await cookies()).get(SESSION_COOKIE)?.value
    if (!token) return null

    const payload = await getPayload({ config })
    const authHeaders = new Headers({ Authorization: `JWT ${token}` })
    const { user } = await payload.auth({ headers: authHeaders })

    if (!user || user.collection !== this.collection) return null
    return user as User
  }

  async login(email: string, password: string): Promise<User> {
    const payload = await getPayload({ config })
    const result = await payload.login({
      collection: this.collection,
      data: { email, password },
    })

    if (!result.token || !result.user || result.user.status !== 'active') {
      throw new Error('This account is not available.')
    }

    await this.storeToken(result.token)
    return result.user
  }

  async register(input: {
    email: string
    name: string
    organizationName: string
    password: string
    phone?: string
    role: 'donor' | 'acceptor'
    serviceArea?: string
  }): Promise<User> {
    const payload = await getPayload({ config })
    await payload.create({
      collection: this.collection,
      overrideAccess: false,
      data: {
        ...input,
        status: 'active',
      },
    })
    return this.login(input.email, input.password)
  }

  async logout() {
    ;(await cookies()).delete(SESSION_COOKIE)
  }
}

export const createAppAuth = (collection: 'users') => new AppAuthService(collection)
export const appAuth = createAppAuth('users')
