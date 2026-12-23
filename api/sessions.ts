import { verifyToken } from '@clerk/backend'
import { createClient } from '@libsql/client'

const db = () => createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

// The user id comes only from the verified token, never from the request body.
async function userId(req: Request) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  if (!token) return null
  try {
    return (await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY })).sub
  } catch {
    return null
  }
}

async function total(id: string) {
  const r = await db().execute({ sql: 'SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?', args: [id] })
  return Number(r.rows[0].n)
}

async function dates(id: string) {
  const r = await db().execute({ sql: 'SELECT created_at FROM sessions WHERE user_id = ?', args: [id] })
  // Stored in UTC. The browser turns these into local days.
  return r.rows.map(row => `${String(row.created_at).replace(' ', 'T')}Z`)
}

export async function GET(req: Request) {
  const id = await userId(req)
  if (!id) return new Response('Unauthorized', { status: 401 })
  return Response.json({ total: await total(id), dates: await dates(id) })
}

export async function POST(req: Request) {
  const id = await userId(req)
  if (!id) return new Response('Unauthorized', { status: 401 })
  const { routine, minutes } = await req.json().catch(() => ({}))
  if (!['flexibility', 'splits'].includes(routine) || ![10, 20, 30].includes(minutes))
    return new Response('Bad request', { status: 400 })
  const done = await total(id)
  const allowed = done >= 24 ? 30 : done >= 12 ? 20 : 10
  if (minutes > allowed) return new Response('Tier locked', { status: 403 })
  await db().execute({ sql: 'INSERT INTO sessions (user_id, routine, minutes) VALUES (?, ?, ?)', args: [id, routine, minutes] })
  return Response.json({ total: done + 1, dates: await dates(id) })
}
