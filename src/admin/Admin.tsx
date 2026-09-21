import { useEffect, useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { upload } from '@vercel/blob/client'
import * as api from '../lib/content-api'
import './admin.css'

type Field =
  | { key: string; type: 'text' | 'L' | 'LArea' | 'chips' | 'images' | 'meta' | 'paras'; label: string }
  | { key: string; type: 'select'; label: string; options: string[] }
  | { key: string; type: 'link'; label: string }
  | { key: string; type: 'kv'; label: string }
  | { key: string; type: 'kvL'; label: string }

type ResourceDef = { key: string; label: string; singleton?: boolean; titleField: string; fields: Field[] }

const RESOURCES: ResourceDef[] = [
  { key: 'projects', label: 'Proyectos', titleField: 'title', fields: [
    { key: 'title', type: 'text', label: 'Título' },
    { key: 'badge', type: 'L', label: 'Badge' },
    { key: 'cat', type: 'L', label: 'Categoría' },
    { key: 'desc', type: 'LArea', label: 'Descripción' },
    { key: 'meta', type: 'meta', label: 'Detalles (Problema, Rol, etc.)' },
    { key: 'stack', type: 'chips', label: 'Stack (separado por comas)' },
    { key: 'images', type: 'images', label: 'Imágenes' },
    { key: 'link', type: 'link', label: 'Link (opcional)' },
    { key: 'note', type: 'L', label: 'Nota (si no hay link)' },
  ]},
  { key: 'experience', label: 'Experiencia', titleField: 'title', fields: [
    { key: 'title', type: 'L', label: 'Puesto / Empresa' },
    { key: 'when', type: 'L', label: 'Período · Lugar' },
    { key: 'role', type: 'L', label: 'Rol' },
    { key: 'desc', type: 'LArea', label: 'Descripción' },
    { key: 'chips', type: 'chips', label: 'Aptitudes (comas)' },
  ]},
  { key: 'skills', label: 'Skills', titleField: 'label', fields: [
    { key: 'kind', type: 'select', label: 'Tipo', options: ['tech', 'soft'] },
    { key: 'label', type: 'L', label: 'Skill' },
    { key: 'level', type: 'L', label: 'Nivel (solo técnicas)' },
  ]},
  { key: 'services', label: 'Servicios', titleField: 'title', fields: [
    { key: 'icon', type: 'select', label: 'Ícono', options: ['chip', 'code', 'window', 'chart', 'terminal', 'server'] },
    { key: 'title', type: 'L', label: 'Título' },
    { key: 'desc', type: 'LArea', label: 'Descripción' },
  ]},
  { key: 'tech', label: 'Tecnologías', titleField: 'title', fields: [
    { key: 'title', type: 'L', label: 'Categoría' },
    { key: 'chips', type: 'chips', label: 'Tecnologías (comas)' },
  ]},
  { key: 'academic', label: 'Académicos', titleField: 'title', fields: [
    { key: 'cat', type: 'L', label: 'Categoría' },
    { key: 'title', type: 'L', label: 'Título' },
    { key: 'desc', type: 'LArea', label: 'Descripción' },
    { key: 'chips', type: 'chips', label: 'Tags (comas)' },
  ]},
  { key: 'about', label: 'Sobre mí / Hero', singleton: true, titleField: '', fields: [
    { key: 'tagline', type: 'LArea', label: 'Tagline (barra superior)' },
    { key: 'heroTitle1', type: 'L', label: 'Hero línea 1' },
    { key: 'heroTitle2', type: 'L', label: 'Hero línea 2' },
    { key: 'heroLead', type: 'LArea', label: 'Hero — texto' },
    { key: 'heroRight', type: 'LArea', label: 'Hero — derecha' },
    { key: 'paras', type: 'paras', label: 'Sobre mí (párrafos)' },
    { key: 'formacion', type: 'LArea', label: 'Formación' },
    { key: 'enfoque', type: 'LArea', label: 'Enfoque' },
    { key: 'ubicacion', type: 'L', label: 'Ubicación' },
  ]},
  { key: 'contact', label: 'Contacto', singleton: true, titleField: '', fields: [
    { key: 'email', type: 'text', label: 'Email' },
    { key: 'whatsapp', type: 'kv', label: 'WhatsApp' },
    { key: 'linkedin', type: 'kv', label: 'LinkedIn' },
    { key: 'github', type: 'kv', label: 'GitHub' },
    { key: 'upwork', type: 'kvL', label: 'Upwork' },
    { key: 'cv', type: 'text', label: 'CV (ruta del PDF)' },
  ]},
]

/* heroTitle stored as string in about? content has {es,en}. We store as L via 'text'? use L. Keep text for simplicity -> store plain string; portfolio t() handles both. */

export default function Admin() {
  const [logged, setLogged] = useState(api.isLogged())
  if (!logged) return <Login onOk={() => setLogged(true)} />
  return <Dashboard onLogout={() => { api.clearToken(); setLogged(false) }} />
}

function Login({ onOk }: { onOk: () => void }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await api.login(pw); onOk() } catch (e: any) { setErr(e.message) } finally { setBusy(false) }
  }
  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-login-card">
        <h1>Panel de administración</h1>
        <p>Ingresá tu contraseña para editar el portfolio.</p>
        <input type="password" placeholder="Contraseña" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        {err && <div className="adm-err">{err}</div>}
        <button disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
        <a href="/" className="adm-back">← Volver al sitio</a>
      </form>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState(RESOURCES[0].key)
  const [toast, setToast] = useState('')
  const def = RESOURCES.find((r) => r.key === tab)!
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2500) }

  const doSeed = async () => {
    if (!confirm('Cargar el contenido inicial del portfolio en la base? (solo llena lo que esté vacío)')) return
    try { const r = await api.seed(); flash('Contenido inicial cargado ✓') ; console.log(r) } catch (e: any) { flash('Error: ' + e.message) }
  }

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-brand">Panel · Juan Narvaez</div>
        <div className="adm-actions">
          <button onClick={doSeed} className="ghost">Cargar contenido inicial</button>
          <a href="/" target="_blank" className="ghost">Ver sitio ↗</a>
          <button onClick={onLogout} className="ghost">Salir</button>
        </div>
      </header>
      <div className="adm-tabs">
        {RESOURCES.map((r) => (
          <button key={r.key} className={r.key === tab ? 'on' : ''} onClick={() => setTab(r.key)}>{r.label}</button>
        ))}
      </div>
      <main className="adm-main">
        {def.singleton ? <SingletonEditor def={def} flash={flash} /> : <ListEditor def={def} flash={flash} />}
      </main>
      {toast && <div className="adm-toast">{toast}</div>}
    </div>
  )
}

/* ---------------- List editor ---------------- */
function ListEditor({ def, flash }: { def: ResourceDef; flash: (m: string) => void }) {
  const [items, setItems] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  const load = async () => { setLoading(true); try { setItems(await api.list(def.key)) } catch (e: any) { flash('Error: ' + e.message) } finally { setLoading(false) } }
  useEffect(() => { load() }, [def.key])

  const save = async (item: any) => {
    try {
      if (item.id) { const { id, ...body } = item; await api.update(def.key, id, body) }
      else await api.create(def.key, item)
      setEditing(null); flash('Guardado ✓'); load()
    } catch (e: any) { flash('Error: ' + e.message) }
  }
  const del = async (id: string) => { if (!confirm('¿Eliminar este elemento?')) return; try { await api.remove(def.key, id); flash('Eliminado ✓'); load() } catch (e: any) { flash('Error: ' + e.message) } }
  const move = async (idx: number, dir: -1 | 1) => {
    const j = idx + dir; if (j < 0 || j >= items.length) return
    const a = items[idx], b = items[j]
    await api.update(def.key, a.id, { order: j }); await api.update(def.key, b.id, { order: idx })
    load()
  }

  if (editing) return <ItemForm def={def} item={editing} onCancel={() => setEditing(null)} onSave={save} flash={flash} />

  return (
    <div>
      <div className="adm-listhead">
        <h2>{def.label} <span className="muted">({items.length})</span></h2>
        <button className="primary" onClick={() => setEditing(blankItem(def))}>+ Nuevo</button>
      </div>
      {loading ? <p className="muted">Cargando…</p> : items.length === 0 ? (
        <p className="muted">Todavía no hay elementos. Cargá el "contenido inicial" arriba o creá uno nuevo.</p>
      ) : (
        <ul className="adm-list">
          {items.map((it, idx) => (
            <li key={it.id}>
              <span className="adm-list-title">{titleOf(it, def)}</span>
              <span className="adm-list-btns">
                <button onClick={() => move(idx, -1)} disabled={idx === 0} title="Subir">↑</button>
                <button onClick={() => move(idx, 1)} disabled={idx === items.length - 1} title="Bajar">↓</button>
                <button onClick={() => setEditing(it)}>Editar</button>
                <button className="danger" onClick={() => del(it.id)}>Eliminar</button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ---------------- Singleton editor ---------------- */
function SingletonEditor({ def, flash }: { def: ResourceDef; flash: (m: string) => void }) {
  const [data, setData] = useState<any | null>(null)
  useEffect(() => { api.getSingleton(def.key).then((d) => setData(d || {})).catch(() => setData({})) }, [def.key])
  if (!data) return <p className="muted">Cargando…</p>
  const save = async () => { try { await api.saveSingleton(def.key, data); flash('Guardado ✓') } catch (e: any) { flash('Error: ' + e.message) } }
  return (
    <div className="adm-form">
      <div className="adm-listhead"><h2>{def.label}</h2><button className="primary" onClick={save}>Guardar</button></div>
      {def.fields.map((f) => <FieldEditor key={f.key} field={f} value={data[f.key]} onChange={(v) => setData({ ...data, [f.key]: v })} flash={flash} />)}
      <div style={{ marginTop: 20 }}><button className="primary" onClick={save}>Guardar</button></div>
    </div>
  )
}

/* ---------------- Item form ---------------- */
function ItemForm({ def, item, onCancel, onSave, flash }: any) {
  const [d, setD] = useState<any>(item)
  return (
    <div className="adm-form">
      <div className="adm-listhead">
        <h2>{item.id ? 'Editar' : 'Nuevo'} · {def.label}</h2>
        <div><button className="ghost" onClick={onCancel}>Cancelar</button> <button className="primary" onClick={() => onSave(d)}>Guardar</button></div>
      </div>
      {def.fields.map((f: Field) => <FieldEditor key={f.key} field={f} value={d[f.key]} onChange={(v: any) => setD({ ...d, [f.key]: v })} flash={flash} />)}
      <div style={{ marginTop: 20 }}><button className="primary" onClick={() => onSave(d)}>Guardar</button></div>
    </div>
  )
}

/* ---------------- Field editors ---------------- */
function FieldEditor({ field, value, onChange, flash }: { field: Field; value: any; onChange: (v: any) => void; flash: (m: string) => void }) {
  const lbl = <label className="adm-lbl">{field.label}</label>
  switch (field.type) {
    case 'text':
      return <div className="adm-field">{lbl}<input value={value || ''} onChange={(e) => onChange(e.target.value)} /></div>
    case 'select':
      return <div className="adm-field">{lbl}<select value={value || (field as any).options[0]} onChange={(e) => onChange(e.target.value)}>{(field as any).options.map((o: string) => <option key={o} value={o}>{o}</option>)}</select></div>
    case 'L':
      return <div className="adm-field">{lbl}<LPair value={value} onChange={onChange} /></div>
    case 'LArea':
      return <div className="adm-field">{lbl}<LPair value={value} onChange={onChange} area /></div>
    case 'chips':
      return <div className="adm-field">{lbl}<input value={(value || []).join(', ')} onChange={(e) => onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} /></div>
    case 'paras':
      return <div className="adm-field">{lbl}<ParasEditor value={value || []} onChange={onChange} /></div>
    case 'meta':
      return <div className="adm-field">{lbl}<MetaEditor value={value || []} onChange={onChange} /></div>
    case 'images':
      return <div className="adm-field">{lbl}<ImagesEditor value={value || []} onChange={onChange} flash={flash} /></div>
    case 'link':
      return <div className="adm-field">{lbl}<LinkEditor value={value} onChange={onChange} /></div>
    case 'kv':
      return <div className="adm-field">{lbl}<div className="adm-row"><input placeholder="Texto" value={value?.label || ''} onChange={(e) => onChange({ ...(value || {}), label: e.target.value })} /><input placeholder="URL / href" value={value?.href || ''} onChange={(e) => onChange({ ...(value || {}), href: e.target.value })} /></div></div>
    case 'kvL':
      return <div className="adm-field">{lbl}<LPair value={value?.label} onChange={(v) => onChange({ ...(value || {}), label: v })} /><input style={{ marginTop: 8 }} placeholder="URL / href" value={value?.href || ''} onChange={(e) => onChange({ ...(value || {}), href: e.target.value })} /></div>
    default:
      return null
  }
}

function LPair({ value, onChange, area }: { value: any; onChange: (v: any) => void; area?: boolean }) {
  const v = value || { es: '', en: '' }
  const set = (k: 'es' | 'en', val: string) => onChange({ ...v, [k]: val })
  const Cmp: any = area ? 'textarea' : 'input'
  return (
    <div className="adm-lpair">
      <div><span className="adm-tag">ES</span><Cmp value={v.es || ''} onChange={(e: any) => set('es', e.target.value)} rows={area ? 3 : undefined} /></div>
      <div><span className="adm-tag">EN</span><Cmp value={v.en || ''} onChange={(e: any) => set('en', e.target.value)} rows={area ? 3 : undefined} /></div>
    </div>
  )
}

function ParasEditor({ value, onChange }: { value: any[]; onChange: (v: any[]) => void }) {
  const upd = (i: number, val: any) => { const c = [...value]; c[i] = val; onChange(c) }
  return (
    <div>
      {value.map((p, i) => (
        <div key={i} className="adm-sub">
          <LPair value={p} onChange={(v) => upd(i, v)} area />
          <button className="danger sm" onClick={() => onChange(value.filter((_, j) => j !== i))}>Quitar párrafo</button>
        </div>
      ))}
      <button className="ghost sm" onClick={() => onChange([...value, { es: '', en: '' }])}>+ Agregar párrafo</button>
    </div>
  )
}

function MetaEditor({ value, onChange }: { value: any[]; onChange: (v: any[]) => void }) {
  const upd = (i: number, key: 'k' | 'v', val: any) => { const c = [...value]; c[i] = { ...c[i], [key]: val }; onChange(c) }
  return (
    <div>
      {value.map((m, i) => (
        <div key={i} className="adm-sub">
          <div className="adm-mini">Etiqueta</div><LPair value={m.k} onChange={(v) => upd(i, 'k', v)} />
          <div className="adm-mini">Valor</div><LPair value={m.v} onChange={(v) => upd(i, 'v', v)} area />
          <button className="danger sm" onClick={() => onChange(value.filter((_, j) => j !== i))}>Quitar detalle</button>
        </div>
      ))}
      <button className="ghost sm" onClick={() => onChange([...value, { k: { es: '', en: '' }, v: { es: '', en: '' } }])}>+ Agregar detalle</button>
    </div>
  )
}

function ImagesEditor({ value, onChange, flash }: { value: string[]; onChange: (v: string[]) => void; flash: (m: string) => void }) {
  const [busy, setBusy] = useState(false)
  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    setBusy(true)
    try {
      const res = await upload(file.name, file, { access: 'public', handleUploadUrl: '/api/upload', clientPayload: api.getToken() })
      onChange([...value, res.url]); flash('Imagen subida ✓')
    } catch (err: any) { flash('Error al subir: ' + err.message) } finally { setBusy(false); e.target.value = '' }
  }
  const srcOf = (s: string) => (s.startsWith('http') ? s : `/assets/${s}`)
  return (
    <div>
      <div className="adm-imgs">
        {value.map((img, i) => (
          <div key={i} className="adm-img">
            <img src={srcOf(img)} alt="" />
            <button className="danger sm" onClick={() => onChange(value.filter((_, j) => j !== i))}>×</button>
          </div>
        ))}
      </div>
      <div className="adm-row" style={{ marginTop: 8 }}>
        <label className="ghost sm file-btn">{busy ? 'Subiendo…' : '+ Subir imagen'}<input type="file" accept="image/*" onChange={onFile} hidden disabled={busy} /></label>
        <input placeholder="…o pegá una URL y Enter" onKeyDown={(e) => { if (e.key === 'Enter') { const v = (e.target as HTMLInputElement).value.trim(); if (v) { onChange([...value, v]); (e.target as HTMLInputElement).value = '' } } }} />
      </div>
    </div>
  )
}

function LinkEditor({ value, onChange }: { value: any; onChange: (v: any) => void }) {
  const enabled = !!value
  return (
    <div>
      <label className="adm-check"><input type="checkbox" checked={enabled} onChange={(e) => onChange(e.target.checked ? { href: '', label: { es: 'Ver sitio', en: 'View site' } } : null)} /> Tiene link</label>
      {enabled && (
        <div className="adm-sub">
          <input placeholder="URL" value={value.href || ''} onChange={(e) => onChange({ ...value, href: e.target.value })} />
          <div className="adm-mini" style={{ marginTop: 6 }}>Texto del botón</div>
          <LPair value={value.label} onChange={(v) => onChange({ ...value, label: v })} />
        </div>
      )}
    </div>
  )
}

/* ---------------- helpers ---------------- */
function blankItem(def: ResourceDef): any {
  const o: any = {}
  for (const f of def.fields) {
    if (f.type === 'text') o[f.key] = ''
    else if (f.type === 'L' || f.type === 'LArea') o[f.key] = { es: '', en: '' }
    else if (f.type === 'chips' || f.type === 'images' || f.type === 'meta' || f.type === 'paras') o[f.key] = []
    else if (f.type === 'select') o[f.key] = (f as any).options[0]
    else if (f.type === 'link') o[f.key] = null
    else if (f.type === 'kv') o[f.key] = { label: '', href: '' }
    else if (f.type === 'kvL') o[f.key] = { label: { es: '', en: '' }, href: '' }
  }
  return o
}
function titleOf(it: any, def: ResourceDef): string {
  const v = it[def.titleField]
  if (!v) return '(sin título)'
  if (typeof v === 'string') return v
  return v.es || v.en || '(sin título)'
}
