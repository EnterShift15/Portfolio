import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getDb, LIST_COLLECTIONS, META_COLLECTION } from './_lib/db.js'
import { applyCors } from './_lib/auth.js'

/**
 * Public endpoint. Returns all portfolio content from the database.
 * The frontend merges this with its bundled defaults, so missing
 * collections simply fall back to the built-in content.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  try {
    const db = await getDb()
    const out: Record<string, unknown> = {}
    for (const name of LIST_COLLECTIONS) {
      const docs = await db.collection(name).find({}).sort({ order: 1, _id: 1 }).toArray()
      out[name] = docs.map(stripId)
    }
    const meta = await db.collection(META_COLLECTION).find({}).toArray()
    const metaMap: Record<string, unknown> = {}
    for (const m of meta) {
      const { _id, ...rest } = m as any
      metaMap[String(_id)] = rest
    }
    out.about = metaMap['about'] ?? null
    out.contact = metaMap['contact'] ?? null

    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=300')
    res.status(200).json(out)
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Error del servidor' })
  }
}

function stripId(doc: any) {
  const { _id, ...rest } = doc
  return { id: String(_id), ...rest }
}
