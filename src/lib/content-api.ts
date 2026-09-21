import * as C from '../content'
import type { Lang } from '../content'

const API = '/api'

/* ---------- auth ---------- */
const TOKEN_KEY = 'admin_token'
export const getToken = () => localStorage.getItem(TOKEN_KEY) || ''
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)
export const isLogged = () => !!getToken()

async function req(path: string, opts: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(opts.headers || {}),
    },
  })
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) throw new Error(data?.error || `Error ${res.status}`)
  return data
}

export async function login(password: string): Promise<void> {
  const r = await req('/login', { method: 'POST', body: JSON.stringify({ password }) })
  setToken(r.token)
}

/* ---------- CRUD ---------- */
export const list = (resource: string) => req(`/${resource}`)
export const create = (resource: string, body: any) => req(`/${resource}`, { method: 'POST', body: JSON.stringify(body) })
export const update = (resource: string, id: string, body: any) => req(`/${resource}?id=${id}`, { method: 'PUT', body: JSON.stringify(body) })
export const remove = (resource: string, id: string) => req(`/${resource}?id=${id}`, { method: 'DELETE' })
export const getSingleton = (name: string) => req(`/${name}`)
export const saveSingleton = (name: string, body: any) => req(`/${name}`, { method: 'PUT', body: JSON.stringify(body) })

/** Default content payload (from the bundled content) to seed the database. */
export function buildSeedPayload() {
  return {
    projects: C.projects,
    experience: C.experience,
    services: C.services,
    tech: C.tech,
    academic: [C.academic],
    skills: [
      ...C.skillsTech.map((s) => ({ kind: 'tech', label: s.label, level: s.level })),
      ...C.skillsSoft.map((label) => ({ kind: 'soft', label })),
    ],
    about: {
      tagline: C.ui.tagline,
      heroTitle1: C.ui.heroTitle1,
      heroTitle2: C.ui.heroTitle2,
      heroLead: C.ui.heroLead,
      heroRight: C.ui.heroRight,
      paras: C.aboutParas,
      formacion: C.aboutSide.formacionV,
      enfoque: C.aboutSide.enfoqueV,
      ubicacion: C.aboutSide.ubicacionV,
    },
    contact: C.contact,
    // Attach images (by filename in /assets) to projects that were created
    // without images. Applied only when the project's images array is empty.
    projectImages: {
      'LGA Autoestética': ['lga-1.jpg', 'lga-2.jpg', 'lga-3.jpg', 'lga-4.jpg', 'lga-5.jpg', 'lga-6.jpg', 'lga-7.jpg', 'lga-8.jpg', 'lga-9.jpg'],
    } as Record<string, string[]>,
  }
}
export const seed = () => req('/seed', { method: 'POST', body: JSON.stringify(buildSeedPayload()) })

/* ---------- resolved content (defaults + API overrides) ---------- */
export type Resolved = {
  ui: typeof C.ui
  aboutParas: C.L[]
  aboutVals: { formacion: C.L; enfoque: C.L; ubicacion: C.L }
  services: any[]
  projects: any[]
  academic: any[]
  tech: any[]
  skillsTech: any[]
  skillsSoft: C.L[]
  experience: any[]
  contact: any
  proceso: typeof C.proceso
  mobileShots: typeof C.mobileShots
}

export function defaults(): Resolved {
  return {
    ui: C.ui,
    aboutParas: C.aboutParas,
    aboutVals: { formacion: C.aboutSide.formacionV, enfoque: C.aboutSide.enfoqueV, ubicacion: C.aboutSide.ubicacionV },
    services: C.services,
    projects: C.projects,
    academic: [C.academic],
    tech: C.tech,
    skillsTech: C.skillsTech,
    skillsSoft: C.skillsSoft,
    experience: C.experience,
    contact: C.contact,
    proceso: C.proceso,
    mobileShots: C.mobileShots,
  }
}

/** Fetch content from the API and merge over defaults. Never throws. */
export async function fetchResolved(): Promise<Resolved> {
  const d = defaults()
  try {
    const res = await fetch(`${API}/content`)
    if (!res.ok) return d
    const api = await res.json()
    const nonEmpty = (a: any) => Array.isArray(a) && a.length > 0
    const about = api.about || {}
    return {
      ui: {
        ...C.ui,
        ...(about.tagline ? { tagline: about.tagline } : {}),
        ...(about.heroTitle1 ? { heroTitle1: about.heroTitle1 } : {}),
        ...(about.heroTitle2 ? { heroTitle2: about.heroTitle2 } : {}),
        ...(about.heroLead ? { heroLead: about.heroLead } : {}),
        ...(about.heroRight ? { heroRight: about.heroRight } : {}),
      },
      aboutParas: nonEmpty(about.paras) ? about.paras : d.aboutParas,
      aboutVals: {
        formacion: about.formacion || d.aboutVals.formacion,
        enfoque: about.enfoque || d.aboutVals.enfoque,
        ubicacion: about.ubicacion || d.aboutVals.ubicacion,
      },
      services: nonEmpty(api.services) ? api.services : d.services,
      projects: nonEmpty(api.projects) ? api.projects : d.projects,
      academic: nonEmpty(api.academic) ? api.academic : d.academic,
      tech: nonEmpty(api.tech) ? api.tech : d.tech,
      skillsTech: nonEmpty(api.skills) ? api.skills.filter((s: any) => s.kind === 'tech') : d.skillsTech,
      skillsSoft: nonEmpty(api.skills) ? api.skills.filter((s: any) => s.kind === 'soft').map((s: any) => s.label) : d.skillsSoft,
      experience: nonEmpty(api.experience) ? api.experience : d.experience,
      contact: api.contact || d.contact,
      proceso: d.proceso,
      mobileShots: d.mobileShots,
    }
  } catch {
    return d
  }
}

export type { Lang }
