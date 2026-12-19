import { useCallback, useEffect, useRef, useState } from 'react'
import './lab.css'
import { ABOUT, CONTACT, PROJECTS, STEPS, b, type Bi, type Proj } from './data'

type Lang = 'es' | 'en'

const UI = {
  nav: b('Mendoza, Argentina', 'Mendoza, Argentina'),
  aria: b('Full-stack, Forward Deployed Engineer.', 'Full-stack, Forward Deployed Engineer.'),
  sub: b('Sistemas en producción para negocios reales: base de datos, automatización e integraciones, de punta a punta.', 'Production systems for real businesses: databases, automation and integrations, end to end.'),
  scroll: b('Scrolleá', 'Scroll'),
  marks: [b('Intro', 'Intro'), b('Sobre mí', 'About'), b('Proyectos', 'Projects'), b('Método', 'Method'), b('Contacto', 'Contact')],
  aboutH: b('Sobre mí', 'About me'),
  roleL: b('Puesto de interés', 'Role of interest'),
  tabs: [b('Perfil', 'Profile'), b('Formación', 'Education'), b('Tecnologías', 'Tech'), b('Habilidades', 'Skills'), b('Experiencia', 'Experience')],
  eduH: b('Formación', 'Education'), techH: b('Herramientas y tecnologías', 'Tools and technologies'),
  skillsH: b('Habilidades', 'Skills'), softH: b('Habilidades blandas', 'Soft skills'), expH: b('Experiencia', 'Experience'),
  projH: b('Sistemas que hice', 'Systems I built'),
  projSub: b('Tocá un proyecto para ver el detalle y las capturas.', 'Tap a project to see the detail and screenshots.'),
  more: b('Ver detalle', 'View detail'),
  methodH: b('Cómo trabajo', 'How I work'),
  end: [b('HAGAMOS', "LET'S BUILD"), b('ALGO ÚTIL.', 'SOMETHING USEFUL.')],
  endSub: b('Contame qué proceso de tu negocio hoy se hace a mano y vemos cómo resolverlo.', 'Tell me which process in your business is still done by hand and we will figure out how to solve it.'),
  cta: b('Escribime por WhatsApp', 'Message me on WhatsApp'),
  mail: b('Mandame un mail', 'Send me an email'),
  cv: b('Descargar CV', 'Download CV'),
  contactH: b('Contacto', 'Contact'),
  close: b('Cerrar', 'Close'), prev: b('Anterior', 'Previous'), next: b('Siguiente', 'Next'),
  problem: b('Problema', 'Problem'), role: b('Mi rol', 'My role'), process: b('Proceso', 'Process'), result: b('Resultado', 'Result'), stackL: b('Stack', 'Stack'),
  out: b('Entregable', 'Deliverable'),
}
const WORDS = ['FULL-STACK', 'FORWARD', 'DEPLOYED', 'ENGINEER.']

const clamp = (v: number, a = 0, z = 1) => Math.min(z, Math.max(a, v))
// Rebote elástico del "Elastic manifesto": se conserva el overshoot.
const elastic = (r: number) => (r <= 0 ? 0 : r >= 1 ? 1 : Math.pow(2, -10 * r) * Math.sin(((r - 0.72 / 4) * 2 * Math.PI) / 0.72) + 1)
const isMob = (f: string) => /mobile|celular/.test(f)
const img = (folder: string, f: string) => `/assets/proyectos/${folder}/${f}.webp`

/* Aparece al entrar en pantalla (solo CSS + IntersectionObserver). */
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`lab-rev ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}


/* Carga inicial: el logo se revela con un barrido y un contador, y la cortina sube. */
function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  useEffect(() => {
    const t0 = performance.now(), D = 1700
    let raf = 0
    const tick = (now: number) => {
      const r = clamp((now - t0) / D)
      setN(Math.round((1 - Math.pow(1 - r, 3)) * 100))
      if (r < 1) raf = requestAnimationFrame(tick)
      else { setOut(true); setTimeout(onDone, 900) }
    }
    raf = requestAnimationFrame(tick)
    document.body.style.overflow = 'hidden'
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = '' }
  }, [onDone])
  return (
    <div className={`lab-loader ${out ? 'out' : ''}`} role="status" aria-label="Cargando / Loading">
      <div className="lab-loader-logo"><img src="/assets/brand/logo-jnb.png" alt="" /></div>
      <p className="lb-mono lab-loader-n">{String(n).padStart(3, '0')}</p>
      <div className="lab-loader-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  )
}


/* Mockups: laptop y celular con detalles reales (bisel, cámara, isla, reflejo). */
function Laptop({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mk-laptop">
      <div className="mk-screen">
        <span className="mk-cam" />
        <div className="mk-display"><img src={src} alt={alt} loading="lazy" /><i className="mk-glare" /></div>
      </div>
      <div className="mk-base"><i className="mk-notch" /></div>
    </div>
  )
}
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mk-phone">
      <i className="mk-btn b1" /><i className="mk-btn b2" /><i className="mk-btn b3" /><i className="mk-btn b4" />
      <div className="mk-pscreen">
        <span className="mk-island" />
        <img src={src} alt={alt} loading="lazy" />
        <i className="mk-glare" />
      </div>
    </div>
  )
}

/* Detalle de un proyecto: carrusel de capturas + ficha. */
function Detail({ p, lang, onClose }: { p: Proj; lang: Lang; onClose: () => void }) {
  const [i, setI] = useState(0)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const go = useCallback((d: number) => setI(v => (v + d + p.shots.length) % p.shots.length), [p.shots.length])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus() }
  }, [go, onClose])

  const s = p.shots[i]
  const rows: [Bi, Bi][] = [[UI.problem, p.problem], [UI.role, p.role], [UI.process, p.process], [UI.result, p.result]]
  return (
    <div className="lab-modal" role="dialog" aria-modal="true" aria-label={p.title} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="lab-modal-box">
        <button ref={closeBtn} type="button" className="lab-x" onClick={onClose} aria-label={UI.close[lang]}>✕</button>
        <div className="lab-car">
          <div className="lab-car-view">
            {isMob(s.f) ? (
              <div className="dv-phone-wrap" key={s.f}><Phone src={img(p.folder, s.f)} alt={`${p.title}: ${s.cap[lang]}`} /></div>
            ) : (
              <div className="dv-laptop-wrap" key={s.f}><Laptop src={img(p.folder, s.f)} alt={`${p.title}: ${s.cap[lang]}`} /></div>
            )}
            <button type="button" className="lab-car-btn l" onClick={() => go(-1)} aria-label={UI.prev[lang]}>←</button>
            <button type="button" className="lab-car-btn r" onClick={() => go(1)} aria-label={UI.next[lang]}>→</button>
          </div>
          <p className="lb-mono lab-car-cap">{String(i + 1).padStart(2, '0')} / {String(p.shots.length).padStart(2, '0')} — {s.cap[lang]}</p>
          <div className="lab-thumbs" role="tablist">
            {p.shots.map((t, k) => (
              <button key={t.f} type="button" role="tab" aria-selected={k === i} aria-label={t.cap[lang]} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                <img src={img(p.folder, t.f)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <div className="lab-info">
          <p className="lb-mono">{p.n} — {p.tag[lang]}</p>
          <h3>{p.title}</h3>
          {p.link && <a className="lab-visit" href={`https://${p.link}`} target="_blank" rel="noreferrer">{p.link} ↗</a>}
          <dl>
            {rows.map(([k, v]) => (<div key={k.es}><dt className="lb-mono">{k[lang]}</dt><dd>{v[lang]}</dd></div>))}
            <div><dt className="lb-mono">{UI.stackL[lang]}</dt><dd className="lb-mono-d">{p.stack}</dd></div>
          </dl>
          {p.note && <p className="lb-mono lab-note">{p.note[lang]}</p>}
        </div>
      </div>
    </div>
  )
}

export default function Lab() {
  const [lang, setLang] = useState<Lang>('es')
  const [reduced, setReduced] = useState(false)
  const [active, setActive] = useState(0)
  const [marks, setMarks] = useState([0, 0.1, 0.3, 0.8, 0.95])
  const [open, setOpen] = useState<number | null>(null)
  const [tab, setTab] = useState(0)
  const [loading, setLoading] = useState(true)
  const doneLoad = useCallback(() => setLoading(false), [])

  const words = useRef<(HTMLSpanElement | null)[]>([])
  const cards = useRef<(HTMLElement | null)[]>([])
  const stages = useRef<(HTMLDivElement | null)[]>([])
  const aboutSec = useRef<HTMLElement>(null)
  const projSec = useRef<HTMLElement>(null)
  const runway = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0, i: -1 })
  const tilt = useRef<number[]>([])
  const marksRef = useRef(marks)
  marksRef.current = marks
  const paintRef = useRef<(i: number) => void>(() => {})
  const closeDetail = useCallback(() => setOpen(null), [])

  useEffect(() => {
    const l = document.createElement('link')
    l.rel = 'stylesheet'
    l.href = 'https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500&display=swap'
    document.head.appendChild(l)
    return () => { document.head.removeChild(l) }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const forced = new URLSearchParams(window.location.search).get('motion') === 'full' // solo para pruebas
    const on = () => setReduced(mq.matches && !forced)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // hero: entrada elástica de las palabras (una vez)
  useEffect(() => {
    const els = words.current
    const apply = (time: number) => els.forEach((el, i) => {
      if (!el) return
      const raw = clamp((time - i * 0.088) / 0.875)
      const p = elastic(raw)
      el.style.opacity = String(clamp(raw * 5))
      el.style.transform = `translate(${40 * (1 - p)}%, ${-10 * (1 - p)}%) scale(${0.85 + 0.15 * p}, ${0.1 + 0.9 * p}) rotate(${8 * (1 - p)}deg)`
    })
    if (reduced) { apply(10); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => { const e = (now - t0) / 1000; apply(e); if (e < 1.5) raf = requestAnimationFrame(tick) }
    apply(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  // scroll: línea de progreso, tarjetas apiladas, horizontal fijo, hoja que cae
  useEffect(() => {
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const a = aboutSec.current, ps = projSec.current, r = runway.current
      if (!a || !ps || !r) return
      setMarks([0, a.offsetTop / max, ps.offsetTop / max, r.offsetTop / max, (r.offsetTop + r.offsetHeight - innerHeight * 1.2) / max].map(v => clamp(v)))
    }
    measure()
    const late = setTimeout(measure, 800) // por si las imágenes cambian el alto
    if (reduced) { if (fill.current) fill.current.style.transform = 'scaleY(0)'; return () => clearTimeout(late) }

    let raf = 0
    const paintStage = (i: number) => {
      const st = stages.current[i]
      if (!st) return
      const p = pointer.current
      const px = p.i === i ? p.x : 0, py = p.i === i ? p.y : 0
      st.style.transform = `rotateX(${6 - py * 5}deg) rotateY(${-18 * (tilt.current[i] ?? 0) + px * 8}deg)`
    }
    paintRef.current = paintStage
    const update = () => {
      raf = 0
      const vh = innerHeight
      const max = Math.max(1, document.documentElement.scrollHeight - vh)
      const y = scrollY
      if (fill.current) fill.current.style.transform = `scaleY(${clamp(y / max)})`
      let idx = 0
      marksRef.current.forEach((v, i) => { if (y / max >= v - 0.001) idx = i })
      setActive(a => (a === idx ? a : idx))

      cards.current.forEach((c, i) => {
        if (!c) return
        const next = cards.current[i + 1]
        const t = next ? clamp((vh - next.getBoundingClientRect().top) / (vh * 0.85)) : 0
        c.style.transform = `scale(${1 - 0.05 * t})`
        c.style.filter = `brightness(${1 - 0.3 * t})`
        tilt.current[i] = clamp(c.getBoundingClientRect().top / vh)
        paintStage(i)
      })

      const r = runway.current, f = frame.current, tr = track.current, sh = sheet.current
      if (r && f && tr && sh) {
        const p = clamp(-r.getBoundingClientRect().top / Math.max(1, r.offsetHeight - f.clientHeight))
        const h = clamp(p / 0.7)
        tr.style.transform = `translateX(${-h * Math.max(0, tr.scrollWidth - f.clientWidth)}px)`
        const q = clamp((p - 0.72) / 0.28)
        sh.style.transform = `translateY(${q * 200}%) rotate(${q * -10}deg)`
        if (q >= 1) sh.setAttribute('aria-hidden', 'true'); else sh.removeAttribute('aria-hidden')
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    const onResize = () => { measure(); onScroll() }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onResize)
    return () => { clearTimeout(late); removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); if (raf) cancelAnimationFrame(raf) }
  }, [reduced])

  const onPointer = (i: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    pointer.current = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2, i }
    paintRef.current(i)
  }
  const onLeave = (i: number) => () => { pointer.current = { x: 0, y: 0, i: -1 }; paintRef.current(i) }

  return (
    <div className={`lab ${reduced ? 'is-reduced' : ''}`}>
      {loading && !reduced && <Loader onDone={doneLoad} />}
      <a className="lab-skip" href="#contacto">Skip</a>

      <header className="lab-top">
        <strong className="lab-logo">JUAN NARVÁEZ</strong>
        <button type="button" className="lb-lang" onClick={() => setLang(l => (l === 'es' ? 'en' : 'es'))} aria-label="Cambiar idioma / Switch language">
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </header>

      <div className="lab-progress" aria-hidden="true">
        <div className="lab-track"><div className="lab-fill" ref={fill} /></div>
        <ol>
          {UI.marks.map((m, i) => (
            <li key={i} className={active === i ? 'on' : ''} style={{ top: `${marks[i] * 100}%` }}>{m[lang]}</li>
          ))}
        </ol>
      </div>

      {/* 1 · HERO (negro) */}
      <section className="lab-hero" aria-label={UI.marks[0][lang]}>
        <div className="lab-hero-bg" aria-hidden="true"><i className="o1" /><i className="o2" /><i className="o3" /><b /></div>
        <p className="lb-mono lab-where">{UI.nav[lang]}</p>
        <h1 aria-label={UI.aria[lang]}>
          {WORDS.map((w, i) => (
            <span className={`lb-mask w${i}`} key={w} aria-hidden="true">
              <span className="lb-word" ref={el => { words.current[i] = el }}>{w}</span>
            </span>
          ))}
        </h1>
        <div className="lb-hero-foot">
          <p>{UI.sub[lang]}</p>
          <span className="lb-mono">{UI.scroll[lang]} ↓</span>
        </div>
      </section>

      {/* 2 · SOBRE MÍ (blanco): foto + pestañas a lo ancho */}
      <section className="lab-about" ref={aboutSec} aria-label={UI.marks[1][lang]}>
        <Reveal><h2 className="lab-h2">{UI.aboutH[lang]}</h2></Reveal>
        <div className="lab-about-wrap">
          <Reveal className="lab-photo">
            <img src="/assets/brand/juan.webp" alt="Juan Narváez" loading="lazy" />
            <span className="lb-mono">Mendoza, AR</span>
          </Reveal>
          <div className="lab-about-main">
            <div className="lab-tabs" role="tablist" aria-label={UI.aboutH[lang]}>
              {UI.tabs.map((x, i) => (
                <button key={i} id={`tab${i}`} type="button" role="tab" aria-selected={tab === i} aria-controls="tabpanel" className={tab === i ? 'on' : ''}
                  onClick={() => setTab(i)}
                  onKeyDown={e => { if (e.key === 'ArrowRight') setTab((tab + 1) % UI.tabs.length); if (e.key === 'ArrowLeft') setTab((tab + UI.tabs.length - 1) % UI.tabs.length) }}>
                  <span className="lb-mono">{String(i + 1).padStart(2, '0')}</span>{x[lang]}
                </button>
              ))}
            </div>
            <div className="lab-panel" id="tabpanel" role="tabpanel" aria-labelledby={`tab${tab}`} key={tab}>
              {tab === 0 && (
                <div className="lab-bio"><p className="lab-role"><span className="lb-mono">{UI.roleL[lang]}</span>{ABOUT.role[lang]}</p>{ABOUT.bio.map(p => <p key={p.es}>{p[lang]}</p>)}</div>
              )}
              {tab === 1 && (
                <ul className="lab-list">
                  {ABOUT.edu.map(e => (
                    <li key={e.t.es}><span className="lb-mono">{e.when[lang]}</span><strong>{e.t[lang]}</strong><p>{e.d[lang]}</p></li>
                  ))}
                </ul>
              )}
              {tab === 2 && (
                <div className="lab-tech">
                  {ABOUT.tech.map(g => (
                    <div key={g.t.es} className="lab-tech-row">
                      <p className="lb-mono">{g.t[lang]}</p>
                      <ul className="lab-tiles">
                        {g.c.map(c => (
                          <li key={c.n}>
                            {c.i ? <img src={`/assets/icons/${c.i}.svg`} alt="" loading="lazy" /> : <span className="mono-ic" aria-hidden="true">{c.n.slice(0, 2)}</span>}
                            <span>{c.n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {tab === 3 && (
                <div className="lab-sk-wrap">
                  <ul className="lab-skills">
                    {ABOUT.skills.map(s => (
                      <li key={s.l.es}>
                        <span>{s.l[lang]}</span>
                        <em>{s.v[lang]}</em>
                        <i className="dots" aria-hidden="true">{[1, 2, 3, 4, 5].map(n => <b key={n} className={n <= s.lv ? 'on' : ''} />)}</i>
                      </li>
                    ))}
                  </ul>
                  <h3 className="lb-mono lab-bh">{UI.softH[lang]}</h3>
                  <ol className="lab-soft">{ABOUT.soft.map((s, i) => <li key={s.es}><span className="lb-mono">{String(i + 1).padStart(2, '0')}</span>{s[lang]}</li>)}</ol>
                </div>
              )}
              {tab === 4 && (
                <ol className="lab-exp">
                  {ABOUT.exp.map(x => (
                    <li key={x.t.toString() + x.when.es}>
                      <span className="lb-mono">{x.when[lang]}</span>
                      <div><strong>{typeof x.t === 'string' ? x.t : x.t[lang]}</strong><em>{x.r[lang]}</em><p>{x.d[lang]}</p></div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3 · PROYECTOS (negro): tarjetas apiladas, cada una abre su detalle */}
      <section className="lab-projects" ref={projSec} aria-label={UI.marks[2][lang]}>
        <h2 className="lab-h2">{UI.projH[lang]}</h2>
        <p className="lab-psub">{UI.projSub[lang]}</p>
        <div className="lab-stack">
          {PROJECTS.map((p, i) => (
            <article className="lab-card" key={p.title} ref={el => { cards.current[i] = el }} style={{ top: `calc(11vh + ${i * 12}px)` }}>
              <div className="lab-card-copy">
                <p className="lb-mono">{p.n} — {p.tag[lang]}</p>
                <h3>{p.title}</h3>
                <p className="lab-card-desc">{p.desc[lang]}</p>
                <p className="lb-mono lab-stack-line">{p.stack}</p>
                <button type="button" className="lab-open" onClick={() => setOpen(i)} aria-haspopup="dialog">{UI.more[lang]} +<span className="sr"> — {p.title}</span></button>
              </div>
              <div className="lab-card-stage" onPointerMove={onPointer(i)} onPointerLeave={onLeave(i)} onClick={() => setOpen(i)}>
                <div className="lb-stage" ref={el => { stages.current[i] = el }}>
                  <div className="lb-laptop"><Laptop src={img(p.folder, p.hero)} alt={`${p.title}: ${p.shots[0].cap[lang]}`} /></div>
                  {p.phone && <div className="lb-phone"><Phone src={img(p.folder, p.phone)} alt="" /></div>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4 · MÉTODO (blanco, scroll horizontal fijo) que cae y revela 5 · CONTACTO (negro) */}
      <div className="lab-runway" ref={runway}>
        <div className="lab-frame" ref={frame}>
          <section className="lab-end" id="contacto" aria-label={UI.marks[4][lang]}>
            <div className="lab-hero-bg lab-end-bg" aria-hidden="true"><i className="o1" /><i className="o2" /><i className="o3" /><b /><img src="/assets/brand/logo-jnb.png" alt="" /></div>
            <p className="lb-mono">{UI.contactH[lang]}</p>
            <h2>{UI.end[0][lang]}<br />{UI.end[1][lang]}</h2>
            <p className="lb-end-sub">{UI.endSub[lang]}</p>
            <div className="lab-cta-row">
              <a className="lab-cta" href={CONTACT.wa.href} target="_blank" rel="noreferrer">{UI.cta[lang]} ↗</a>
              <a className="lab-cta ghost" href={`mailto:${CONTACT.email}`}>{UI.mail[lang]}</a>
              <a className="lab-cta ghost" href={CONTACT.cv} download>{UI.cv[lang]} ↓</a>
            </div>
            <dl className="lab-contact">
              <div><dt className="lb-mono">Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
              <div><dt className="lb-mono">WhatsApp</dt><dd><a href={CONTACT.wa.href} target="_blank" rel="noreferrer">{CONTACT.wa.label}</a></dd></div>
              <div><dt className="lb-mono">LinkedIn</dt><dd><a href={CONTACT.linkedin.href} target="_blank" rel="noreferrer">{CONTACT.linkedin.label}</a></dd></div>
              <div><dt className="lb-mono">GitHub</dt><dd><a href={CONTACT.github.href} target="_blank" rel="noreferrer">{CONTACT.github.label}</a></dd></div>
              <div><dt className="lb-mono">Upwork</dt><dd><a href={CONTACT.upwork.href} target="_blank" rel="noreferrer">{CONTACT.upwork.label}</a></dd></div>
            </dl>
          </section>

          <section className="lab-method" ref={sheet} aria-label={UI.marks[3][lang]}>
            <h2 className="lab-h2 lab-h2-dark">{UI.methodH[lang]}</h2>
            <div className="lab-track-h" ref={track}>
              {STEPS.map(s => (
                <div className="lab-step" key={s.n}>
                  <span className="lab-step-n">{s.n}</span>
                  <h3>{s.t[lang]}</h3>
                  <p>{s.d[lang]}</p>
                  <p className="lab-step-out"><span className="lb-mono">{UI.out[lang]}</span>{s.out[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {open !== null && <Detail p={PROJECTS[open]} lang={lang} onClose={closeDetail} />}
    </div>
  )
}
