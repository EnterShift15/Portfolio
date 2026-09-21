import jwt from 'jsonwebtoken'
import type { VercelRequest, VercelResponse } from '@vercel/node'

const SECRET = process.env.JWT_SECRET || 'dev-insecure-secret-change-me'
const TOKEN_TTL = '7d'

export function signToken(payload: object = { role: 'admin' }): string {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_TTL })
}

export function verifyToken(token: string): boolean {
  try {
    jwt.verify(token, SECRET)
    return true
  } catch {
    return false
  }
}

/** Returns true if the request carries a valid admin token. */
export function isAuthed(req: VercelRequest): boolean {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : ''
  return !!token && verifyToken(token)
}

/** Guard for write endpoints. Sends 401 and returns false when not authed. */
export function requireAuth(req: VercelRequest, res: VercelResponse): boolean {
  if (!isAuthed(req)) {
    res.status(401).json({ error: 'No autorizado' })
    return false
  }
  return true
}

export function applyCors(req: VercelRequest, res: VercelResponse): boolean {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return true // handled, caller should return
  }
  return false
}
