import type { VercelRequest, VercelResponse } from '@vercel/node'
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client'
import { applyCors } from './_lib/auth.js'
import { verifyToken } from './_lib/auth.js'

/**
 * Client-upload handshake for Vercel Blob.
 * The browser calls `upload()` (from @vercel/blob/client) pointing here.
 * We authorize via the admin JWT passed as clientPayload, then Blob
 * uploads the file directly from the browser and returns its public URL.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método no permitido' })
    return
  }
  try {
    const body = req.body as HandleUploadBody
    const json = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const token = (clientPayload as string) || ''
        if (!verifyToken(token)) throw new Error('No autorizado')
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
          maximumSizeInBytes: 8 * 1024 * 1024,
        }
      },
      onUploadCompleted: async () => {
        // no-op
      },
    })
    res.status(200).json(json)
  } catch (e: any) {
    res.status(400).json({ error: e?.message || 'Error al subir' })
  }
}
