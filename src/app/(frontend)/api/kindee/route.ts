import { appAuth, loadPayload } from '@/lib/app-auth'
import { cleanFood, cleanMeal, cleanProfile, isLang, object } from '@/kindee/account-data'

const reply = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'private, no-store' },
})
const fail = (error: string, status: number) => reply({ error }, status)
const mutationContext = { kindeeAccountMutation: true }

export async function GET() {
  try {
    const user = await appAuth.currentUser()
    if (!user) return fail('signedOut', 401)
    const payload = await loadPayload()
    const options = { overrideAccess: false as const, user, depth: 0, pagination: false as const, where: { owner: { equals: user.id } } }
    const [foods, history, account] = await Promise.all([
      payload.find({ collection: 'fridge-foods', ...options, sort: 'createdAt' }),
      payload.find({ collection: 'meal-history', ...options, sort: '-createdAt' }),
      payload.findByID({ collection: 'users', id: user.id, user, overrideAccess: false, depth: 0 }),
    ])
    return reply({
      email: account.email, profile: cleanProfile(account.profile), lang: account.language ?? null, music: Boolean(account.music),
      foods: foods.docs.map(doc => ({ ...cleanFood(doc.record), id: String(doc.id) })),
      history: history.docs.map(doc => ({ ...cleanMeal(doc.record), id: String(doc.id) })),
    })
  } catch { return fail('unavailable', 503) }
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site' || !request.headers.get('content-type')?.startsWith('application/json')) return fail('invalid', 400)
  const raw = await request.text()
  if (raw.length > 16000) return fail('invalid', 400)
  let body: Record<string, unknown>
  try { body = object(JSON.parse(raw)) } catch { return fail('invalid', 400) }
  const action = body.action
  try {
    if (action === 'login' || action === 'signup') {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
      const password = typeof body.password === 'string' ? body.password : ''
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length > 128 || (action === 'signup' && password.length < 10)) return fail('invalid', 400)
      if (action === 'signup') {
        const payload = await loadPayload()
        await payload.create({ collection: 'users', data: { email, password }, overrideAccess: false, context: { kindeeSignup: true } })
      }
      await appAuth.login(email, password)
      return reply({ ok: true })
    }
    if (action === 'logout') { await appAuth.logout(); return reply({ ok: true }) }
    const user = await appAuth.currentUser()
    if (!user) return fail('signedOut', 401)
    const payload = await loadPayload()
    const options = { overrideAccess: false as const, user, depth: 0, context: mutationContext }
    if (action === 'profile' || action === 'language' || action === 'music') {
      const data = action === 'profile' ? { profile: cleanProfile(body.value) }
        : action === 'language' && isLang(body.value) ? { language: body.value }
          : action === 'music' && typeof body.value === 'boolean' ? { music: body.value } : null
      if (!data) return fail('invalid', 400)
      await payload.update({ collection: 'users', id: user.id, data, ...options })
      return reply({ ok: true })
    }
    if (action === 'saveFood' || action === 'deleteFood' || action === 'logMeal' || action === 'deleteMeal') {
      const collection = action === 'saveFood' || action === 'deleteFood' ? 'fridge-foods' : 'meal-history'
      const key = typeof body.id === 'string' && body.id.length <= 100 ? body.id : ''
      const existing = key ? (await payload.find({ collection, ...options, where: { id: { equals: key }, owner: { equals: user.id } }, limit: 1 })).docs[0] : null
      if (key && !existing) return fail('missing', 404)
      if (action === 'deleteFood' || action === 'deleteMeal') {
        if (!existing) return fail('missing', 404)
        await payload.delete({ collection, id: existing.id, ...options })
        return reply({ ok: true })
      }
      const record = action === 'saveFood' ? cleanFood(body.value) : cleanMeal(body.value)
      if (!record.name || ('day' in record && !record.day)) return fail('invalid', 400)
      const doc = existing ? await payload.update({ collection, id: existing.id, data: { record }, ...options })
        : await payload.create({ collection, data: { owner: user.id, record }, ...options })
      return reply({ ...record, id: String(doc.id) })
    }
    return fail('invalid', 400)
  } catch {
    return action === 'login' ? fail('loginFailed', 401) : action === 'signup' ? fail('signupFailed', 400) : fail('unavailable', 503)
  }
}
