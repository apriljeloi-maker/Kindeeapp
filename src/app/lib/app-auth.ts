import 'server-only'
import { cookies } from 'next/headers'
import { createLocalReq, getPayload, logoutOperation } from 'payload'
import config from '@payload-config'

const cookieName = 'app-session'
const duration = 30 * 24 * 60 * 60
export const loadPayload = () => getPayload({ config })

export function createAppAuth(collection: 'users') {
  async function currentUser() {
    const token = (await cookies()).get(cookieName)?.value
    if (!token) return null
    const payload = await loadPayload()
    const { user } = await payload.auth({ headers: new Headers({ Authorization: `JWT ${token}` }) })
    return user?.collection === collection ? user : null
  }
  return {
    currentUser,
    async login(email: string, password: string) {
      const payload = await loadPayload()
      const { token } = await payload.login({ collection, data: { email, password }, overrideAccess: false })
      if (!token) throw new Error('No session')
      ;(await cookies()).set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' || Boolean(process.env.FIGMA_PUBLIC_URL?.startsWith('https://')), sameSite: 'lax', path: '/', maxAge: duration })
    },
    async logout() {
      const user = await currentUser()
      if (user) {
        const payload = await loadPayload()
        const req = await createLocalReq({ user }, payload)
        await logoutOperation({ req, collection: payload.collections[collection] })
      }
      ;(await cookies()).delete(cookieName)
    },
  }
}
export const appAuth = createAppAuth('users')
