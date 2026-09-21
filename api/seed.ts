import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getDb } from './_lib/db.js'
import { applyCors, requireAuth } from './_lib/auth.js'

/**
 * One-time seed. The admin panel sends the portfolio's current default
 * content as the POST body; we insert it into collections that are empty.
 * Safe to call again (won't duplicate). Requires admin auth.
 *
 * Body shape:
 * { projects:[], experience:[], services:[], tech:[], academic:[],
 *   skills:[{kind,label,level?}], about:{...}, contact:{...} }
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  if (req.method !== 'POST') { res.status(405).json({ error: 'Método no permitido' }); return }
  if (!requireAuth(req, res)) return
  try {
    const db = await getDb()
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const report: Record<string, number> = {}

    const seedList = async (name: string, docs: any[]) => {
      const coll = db.collection(name)
      if ((await coll.countDocuments({})) > 0) { report[name] = 0; return }
      const withOrder = (docs || []).map((d, i) => ({ ...d, order: i }))
      if (withOrder.length) await coll.insertMany(withOrder)
      report[name] = withOrder.length
    }

    // Projects: insert any project (matched by title) that isn't in the DB yet.
    // This lets new projects added to the default content appear on seed
    // without duplicating the ones already there or touching edited ones.
    {
      const coll = db.collection('projects')
      let added = 0
      let order = await coll.countDocuments({})
      for (const p of (body.projects || [])) {
        if (!(await coll.findOne({ title: p.title }))) {
          await coll.insertOne({ ...p, order: order++ })
          added++
        }
      }
      report['projects'] = added
    }
    await seedList('experience', body.experience)
    await seedList('services', body.services)
    await seedList('tech', body.tech)
    await seedList('academic', body.academic)
    await seedList('skills', body.skills)

    // Attach images to projects that were created without any (by title).
    if (body.projectImages && typeof body.projectImages === 'object') {
      const projects = db.collection('projects')
      let patched = 0
      for (const [title, imgs] of Object.entries(body.projectImages as Record<string, string[]>)) {
        const r = await projects.updateOne(
          { title, $or: [{ images: { $exists: false } }, { images: { $size: 0 } }] },
          { $set: { images: imgs } }
        )
        patched += r.modifiedCount
      }
      report['projectImages'] = patched
    }

    const meta = db.collection('meta')
    if (body.about && !(await meta.findOne({ _id: 'about' as any }))) {
      await meta.insertOne({ _id: 'about' as any, ...body.about })
      report['about'] = 1
    } else report['about'] = 0
    if (body.contact && !(await meta.findOne({ _id: 'contact' as any }))) {
      await meta.insertOne({ _id: 'contact' as any, ...body.contact })
      report['contact'] = 1
    } else report['contact'] = 0

    res.status(200).json({ ok: true, seeded: report })
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Error del servidor' })
  }
}
