import { useState, useEffect, useRef, ReactNode } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import type { Lang, L } from './content'
import { fetchResolved, defaults, type Resolved } from './lib/content-api'
import Admin from './admin/Admin'

/* ---------- icons ---------- */
const iconFor: Record<string, ReactNode> = {
  chip: (<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v2M14 3v2M10 19v2M14 19v2M3 10h2M3 14h2M19 10h2M19 14h2" /></svg>),
  code: (<svg viewBox="0 0 24 24"><polyline points="8 6 3 12 8 18" /><polyline points="16 6 21 12 16 18" /></svg>),
  window: (<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01" /></svg>),
  chart: (<svg viewBox="0 0 24 24"><path d="M3 21h18M6 21V11M11 21V4M16 21v-7" /></svg>),
  terminal: (<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M13 15h4" /></svg>),
  server: (<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /><path d="M7 7.5h.01M7 16.5h.01" /></svg>),
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}
function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Carousel({ images, badge }: { images: string[]; badge: string }) {
  const [i, setI] = useState(0)
  const n = images.length
  const go = (x: number) => setI((x + n) % n)
  const srcOf = (s: string) => (s.startsWith('http') ? s : `assets/${s}`)
  return (
    <div className="media">
      <span className="badge">{badge}</span>
      {images.map((src, idx) => (
        <img key={src + idx} className={`shot ${idx === i ? 'active' : ''}`} src={srcOf(src)} alt="" />
      ))}
      {n > 1 && (
        <>
          <button className="cbtn prev" onClick={() => go(i - 1)} aria-label="Anterior">‹</button>
          <button className="cbtn next" onClick={() => go(i + 1)} aria-label="Siguiente">›</button>
          <div className="counter">{i + 1} / {n}</div>
          <div className="dots">{images.map((_, idx) => <i key={idx} className={idx === i ? 'active' : ''} onClick={() => setI(idx)} />)}</div>
        </>
      )}
    </div>
  )
}

/* ---------- Portfolio ---------- */
function Portfolio() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'es')
  const [P, setP] = useState<Resolved>(() => defaults())
  useEffect(() => { fetchResolved().then(setP) }, [])
  useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang }, [lang])
  const t = (x: L) => x?.[lang]
  const tt = (x: string | L) => (typeof x === 'string' ? x : x?.[lang])
  const sideLabels = {
    formacion: { es: 'Formación', en: 'Education' },
    enfoque: { es: 'Enfoque', en: 'Focus' },
    ubicacion: { es: 'Ubicación', en: 'Location' },
  }

  return (
    <>
      <div className="topbar">
        <div className="brand">© Juan Narvaez</div>
        <div className="right-group">
          <div className="tag">{t(P.ui.tagline)}</div>
          <div className="lang">
            <button className={lang === 'es' ? 'on' : ''} onClick={() => setLang('es')}>ES</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
        </div>
      </div>

      <nav className="dock">
        <a href="#top" title="Top">⌂</a>
        <a href="#about" title="About">◍</a>
        <a href="#work" title="Work">▦</a>
        <a href="#skills" title="Skills">✦</a>
        <a href="#contact" title="Contact">✉</a>
        <a href={P.contact.github.href} title="GitHub" target="_blank" rel="noreferrer">⌥</a>
      </nav>

      {/* HERO */}
      <header className="hero" id="top">
        <img className="hero-photo" src="assets/hero-banner.jpg" alt="" />
        <div className="hero-photo-mask" />
        <div className="wrap">
          <h1 className="hero-title">
            <span className="l1">{t(P.ui.heroTitle1)}</span>
            <span className="l1">{t(P.ui.heroTitle2)}</span>
          </h1>
        </div>
        <div className="hero-arrow">↗</div>
        <div className="wrap">
          <div className="hero-bottom">
            <div className="lead">
              {t(P.ui.heroLead)}
              <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'center' }}>
                <a className="btn-inline" href="#about">{t(P.ui.moreAbout)} <span className="c">↗</span></a>
                <a className="btn-inline" href={P.contact.cv} download>{t(P.ui.downloadCV)} <span className="c">↓</span></a>
              </div>
            </div>
            <div className="right">{t(P.ui.heroRight)}</div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.aboutTitle)}</h2><div className="sec-note">{t(P.ui.aboutNote)}</div></Reveal>
          <div className="about-grid">
            <Reveal>{P.aboutParas.map((p, idx) => <p key={idx}>{t(p)}</p>)}</Reveal>
            <Reveal className="about-side" delay={80}>
              <span className="lbl">{t(sideLabels.formacion)}</span>{t(P.aboutVals.formacion)}
              <span className="lbl">{t(sideLabels.enfoque)}</span>{t(P.aboutVals.enfoque)}
              <span className="lbl">{t(sideLabels.ubicacion)}</span>{t(P.aboutVals.ubicacion)}
              <img className="about-photo" src="assets/juan-about-bw.jpg" alt="Juan Narvaez" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.servTitle)}</h2><div className="sec-note">{t(P.ui.servNote)}</div></Reveal>
          <div className="serv-grid">
            {P.services.map((s, idx) => (
              <Reveal key={idx} delay={(idx % 3) * 70}>
                <div className="scard"><div className="ic">{iconFor[s.icon] || iconFor.chip}</div><h4>{t(s.title)}</h4><p>{t(s.desc)}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.workTitle)}</h2><div className="sec-note">{t(P.ui.workNote)}</div></Reveal>
          <div className="proj">
            {P.projects.map((p, idx) => (
              <Reveal key={p.id || idx}>
                <article className="card pcard">
                  <Carousel images={p.images || []} badge={t(p.badge)} />
                  <div className="pbody">
                    <div className="cat">{t(p.cat)}</div>
                    <h3>{p.title}</h3>
                    <div className="desc">{t(p.desc)}</div>
                    <div className="meta">
                      {(p.meta || []).map((m: any, j: number) => <div key={j}><div className="k">{t(m.k)}</div><div className="v">{t(m.v)}</div></div>)}
                    </div>
                    <div className="stack">{(p.stack || []).map((c: string) => <span key={c} className="chip">{c}</span>)}</div>
                    {p.link ? (
                      <a className="plink" href={p.link.href} target="_blank" rel="noreferrer">{t(p.link.label)} <span className="c">↗</span></a>
                    ) : (
                      <span className="plink mutlink">{p.note ? t(p.note) : ''}</span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <h3 style={{ margin: '56px 0 0', fontSize: 14, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{t(P.ui.academicTitle)}</h3>
          <div className="acad">
            {P.academic.map((a, idx) => (
              <Reveal key={idx}>
                <div className="acard"><div className="cat">{t(a.cat)}</div><h4>{t(a.title)}</h4><p>{t(a.desc)}</p><div className="stack">{(a.chips || []).map((c: string) => <span key={c} className="chip">{c}</span>)}</div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE */}
      <section id="mobile">
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.mobileTitle)}</h2><div className="sec-note">{t(P.ui.mobileNote)}</div></Reveal>
          <div className="mobile-show">
            {P.mobileShots.map((m, idx) => (
              <Reveal key={m.src} delay={(idx % 4) * 70}><div className="phone"><img src={`assets/${m.src}`} alt={m.alt} /></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECH */}
      <section id="tech" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.techTitle)}</h2><div className="sec-note">{t(P.ui.techNote)}</div></Reveal>
          <div className="tech-grid">
            {P.tech.map((tc, idx) => (
              <Reveal key={idx} delay={(idx % 3) * 60}>
                <div className="tcard"><h4><span className="dot" />{t(tc.title)}</h4><div className="tchips">{(tc.chips || []).map((c: string) => <span key={c} className="chip">{c}</span>)}</div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso">
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.procesoTitle)}</h2><div className="sec-note">{t(P.ui.procesoNote)}</div></Reveal>
          <div className="proceso">
            {P.proceso.map((s, idx) => <Reveal key={idx} delay={idx * 70}><div className="pstep"><h4>{t(s.title)}</h4><p>{t(s.desc)}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.skillsTitle)}</h2><div className="sec-note">{t(P.ui.skillsNote)}</div></Reveal>
          <div className="skills-grid">
            <Reveal className="scol">
              <h4>{t(P.ui.skillsTech)}</h4>
              {P.skillsTech.map((s, idx) => <div key={idx} className="sitem">{t(s.label)} <span>{t(s.level)}</span></div>)}
            </Reveal>
            <Reveal className="scol" delay={80}>
              <h4>{t(P.ui.skillsSoft)}</h4>
              {P.skillsSoft.map((s, idx) => <div key={idx} className="sitem">{t(s)} <span>★</span></div>)}
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="exp" style={{ background: 'var(--bg2)' }}>
        <div className="wrap">
          <Reveal className="sec-head"><h2 className="sec-title">{t(P.ui.expTitle)}</h2><div className="sec-note">{t(P.ui.expNote)}</div></Reveal>
          <div className="exp">
            {P.experience.map((e, idx) => (
              <Reveal key={e.id || idx}>
                <div className="exp-row">
                  <div className="when">{t(e.when)}</div>
                  <div>
                    <h4>{tt(e.title)}</h4>
                    <div className="role">{t(e.role)}</div>
                    <p>{t(e.desc)}</p>
                    {e.chips && <div className="stack" style={{ marginTop: 14 }}>{e.chips.map((c: string) => <span key={c} className="chip">{c}</span>)}</div>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="wrap">
          <Reveal className="contact-cta">
            <div className="small">{t(P.ui.contactSmall)}</div>
            <div className="big">{t(P.ui.contactBig)}</div>
            <a className="getintouch" href={`mailto:${P.contact.email}`}>{t(P.ui.getInTouch)}</a>
          </Reveal>
          <Reveal className="contact-info">
            <div><div className="k">Email</div><div className="v"><a href={`mailto:${P.contact.email}`}>{P.contact.email}</a></div></div>
            <div><div className="k">WhatsApp</div><div className="v"><a href={P.contact.whatsapp.href} target="_blank" rel="noreferrer">{P.contact.whatsapp.label}</a></div></div>
            <div><div className="k">LinkedIn</div><div className="v"><a href={P.contact.linkedin.href} target="_blank" rel="noreferrer">{P.contact.linkedin.label}</a></div></div>
            <div><div className="k">GitHub</div><div className="v"><a href={P.contact.github.href} target="_blank" rel="noreferrer">{P.contact.github.label}</a></div></div>
            <div><div className="k">Upwork</div><div className="v"><a href={P.contact.upwork.href} target="_blank" rel="noreferrer">{t(P.contact.upwork.label)}</a></div></div>
            <div><div className="k">CV</div><div className="v"><a href={P.contact.cv} download>PDF ↓</a></div></div>
          </Reveal>
          <Reveal className="footer">
            <div className="friend">{t(P.ui.footerFriend)}</div>
            <div className="name">Juan Narvaez</div>
            <div className="fico">↗</div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}
