import { MongoClient, Db } from 'mongodb'

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB || 'Portfolio'

if (!uri) {
  // Do not throw at import time in dev; throw when actually used.
  console.warn('MONGODB_URI is not set')
}

let cached: { client: MongoClient; db: Db } | null = null
let connecting: Promise<{ client: MongoClient; db: Db }> | null = null

export async function getDb(): Promise<Db> {
  if (cached) return cached.db
  if (!uri) throw new Error('MONGODB_URI env var is missing')
  if (!connecting) {
    connecting = (async () => {
      const client = new MongoClient(uri, { maxPoolSize: 5 })
      await client.connect()
      cached = { client, db: client.db(dbName) }
      return cached
    })()
  }
  const c = await connecting
  return c.db
}

// Collections used by the portfolio CMS.
export const LIST_COLLECTIONS = ['projects', 'experience', 'skills', 'services', 'tech', 'academic'] as const
export type ListCollection = (typeof LIST_COLLECTIONS)[number]
export const META_COLLECTION = 'meta' // singletons: about, contact
