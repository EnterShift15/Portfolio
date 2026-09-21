import type { VercelRequest, VercelResponse } from '@vercel/node'
import { ObjectId } from 'mongodb'
import { getDb, LIST_COLLECTIONS, META_COLLECTION } from './_lib/db.js'
import { applyCors, requireAuth } from './_lib/auth.js'

const SINGLETONS = ['about', 'contact'] as const

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  const resource = String(req.query.resource || '')
  const isList = (LIST_COLLECTIONS as readonly string[]).includes(resource)
  const isSingleton = (SINGLETONS as readonly string[]).includes(resource)
  if (!isList && !isSingleton) {
    res.status(404).json({ error: 'Recurso no encontrado' })
    return
  }

  try {
    const db = await getDb()

    // ---- Singletons (about, contact): stored in META_COLLECTION by _id ----
    if (isSingleton) {
      const coll = db.collection(META_COLLECTION)
      if (req.method === 'GET') {
        const doc = await coll.findOne({ _id: resource as any })
        const { _id, ...rest } = (doc || {}) as any
        res.status(200).json(doc ? rest : null)
        return
      }
      if (req.method === 'PUT' || req.method === 'POST') {
        if (!requireAuth(req, res)) return
        const body = parseBody(req.body)
        await coll.updateOne({ _id: resource as any }, { $set: body }, { upsert: true })
        res.status(200).json({ ok: true })
        return
      }
      res.status(405).json({ error: 'Método no permitido' })
      return
    }

    // ---- List collections (projects, experience, ...) ----
    const coll = db.collection(resource)
    if (req.method === 'GET') {
      const docs = await coll.find({}).sort({ order: 1, _id: 1 }).toArray()
      res.status(200).json(docs.map((d: any) => ({ id: String(d._id), ...omitId(d) })))
      return
    }
    if (req.method === 'POST') {
      if (!requireAuth(req, res)) return
      const body = parseBody(req.body)
      if (body.order == null) {
        body.order = await coll.countDocuments({})
      }
      const r = await coll.insertOne(body)
      res.status(201).json({ id: String(r.insertedId) })
      return
    }
    if (req.method === 'PUT') {
      if (!requireAuth(req, res)) return
      const id = String(req.query.id || '')
      if (!ObjectId.isValid(id)) { res.status(400).json({ error: 'id inválido' }); return }
      const body = parseBody(req.body)
      delete body.id; delete body._id
      await coll.updateOne({ _id: new ObjectId(id) }, { $set: body })
      res.status(200).json({ ok: true })
      return
    }
    if (req.method === 'DELETE') {
      if (!requireAuth(req, res)) return
      const id = String(req.query.id || '')
      if (!ObjectId.isValid(id)) { res.status(400).json({ error: 'id inválido' }); return }
      await coll.deleteOne({ _id: new ObjectId(id) })
      res.status(200).json({ ok: true })
      return
    }
    res.status(405).json({ error: 'Método no permitido' })
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Error del servidor' })
  }
}

function parseBody(b: any) {
  if (typeof b === 'string') { try { return JSON.parse(b) } catch { return {} } }
  return b || {}
}
function omitId(d: any) { const { _id, ...rest } = d; return rest }
