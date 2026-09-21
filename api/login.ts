import type { VercelRequest, VercelResponse } from '@vercel/node'
import { signToken, applyCors } from './_lib/auth.js'

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) {
    res.status(500).json({ error: 'ADMIN_PASSWORD no configurada en el servidor' })
    return
  }
  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body
  const password = body?.password
  if (!password || password !== adminPassword) {
    res.status(401).json({ error: 'Contraseña incorrecta' })
    return
  }
  const token = signToken({ role: 'admin' })
  res.status(200).json({ token })
}

function safeParse(s: string) {
  try { return JSON.parse(s) } catch { return {} }
}
