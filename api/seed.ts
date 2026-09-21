import type { VercelRequest, VercelResponse } from '@vercel/node'
import { getDb } from './_lib/db'
import { applyCors, requireAuth } from './_lib/auth'
import * as C from '../src/content'

/**
 * One-time seed. Populates the database with the portfolio's current
 * content so the admin panel starts fully loaded. Only fills collections
 * that are empty (safe to call again). Requires admin auth.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  if (req.method !== 'POST') { res.status(405).json({ error: 'Método no permitido' }); return }
  if (!requireAuth(req, res)) return
  try {
    const db = await getDb()
    const report: Record<string, number> = {}

    const seedList = async (name: string, docs: any[]) => {
      const coll = db.collection(name)
      if ((await coll.countDocuments({})) > 0) { report[name] = 0; return }
      const withOrder = docs.map((d, i) => ({ ...d, order: i }))
      if (withOrder.length) await coll.insertMany(withOrder)
      report[name] = withOrder.length
    }

    await seedList('projects', C.projects as any[])
    await seedList('experience', C.experience as any[])
    await seedList('services', C.services as any[])
    await seedList('tech', C.tech as any[])
    await seedList('academic', [C.academic])
    await seedList('skills', [
      ...C.skillsTech.map((s) => ({ kind: 'tech', label: s.label, level: s.level })),
      ...C.skillsSoft.map((label) => ({ kind: 'soft', label })),
    ])

    const meta = db.collection('meta')
    if (!(await meta.findOne({ _id: 'about' as any }))) {
      await meta.insertOne({
        _id: 'about' as any,
        tagline: C.ui.tagline,
        heroTitle1: C.ui.heroTitle1,
        heroTitle2: C.ui.heroTitle2,
        heroLead: C.ui.heroLead,
        heroRight: C.ui.heroRight,
        paras: C.aboutParas,
        formacion: C.aboutSide.formacionV,
        enfoque: C.aboutSide.enfoqueV,
        ubicacion: C.aboutSide.ubicacionV,
      })
      report['about'] = 1
    } else report['about'] = 0

    if (!(await meta.findOne({ _id: 'contact' as any }))) {
      await meta.insertOne({ _id: 'contact' as any, ...C.contact })
      report['contact'] = 1
    } else report['contact'] = 0

    res.status(200).json({ ok: true, seeded: report })
  } catch (e: any) {
    res.status(500).json({ error: e?.message || 'Error del servidor' })
  }
}
