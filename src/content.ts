export type Lang = 'es' | 'en'
export type L = { es: string; en: string }

export const ui = {
  tagline: {
    es: 'Desarrollador full-stack y especialista en automatización con IA, enfocado en resolver problemas reales de negocio con tecnología.',
    en: 'Full-stack developer and AI automation specialist, focused on solving real business problems with technology.',
  },
  heroTitle1: { es: 'Developer &', en: 'Developer &' },
  heroTitle2: { es: 'AI Automation', en: 'AI Automation' },
  heroLead: {
    es: 'Construyo software a medida y automatizaciones inteligentes: desde SaaS multi-tenant y CRMs hasta agentes de IA por WhatsApp que atienden y califican leads solos.',
    en: 'I build custom software and intelligent automations: from multi-tenant SaaS and CRMs to WhatsApp AI agents that handle and qualify leads on their own.',
  },
  heroRight: {
    es: 'Estudiante avanzado de Sistemas de Información · Analista Programador Universitario · Full-stack · Analista de datos · Automatización con IA.',
    en: 'Advanced Information Systems student · University Programmer Analyst · Full-stack · Data analyst · AI automation.',
  },
  moreAbout: { es: 'Más sobre mí', en: 'More about me' },
  downloadCV: { es: 'Descargar CV', en: 'Download CV' },
  // section titles
  aboutTitle: { es: 'Sobre mí', en: 'About me' },
  aboutNote: { es: 'Un poco de quién soy, mi formación y cómo encaro el trabajo.', en: 'A bit about who I am, my background and how I work.' },
  servTitle: { es: 'Servicios', en: 'Services' },
  servNote: { es: 'En qué puedo ayudarte. De la idea a la solución funcionando, de punta a punta.', en: 'How I can help. From idea to a working solution, end to end.' },
  workTitle: { es: 'Proyectos destacados', en: 'Featured projects' },
  workNote: { es: 'Una selección de trabajos que muestran cómo llevo un problema de negocio a una solución construida de punta a punta.', en: 'A selection of work showing how I take a business problem to a solution built end to end.' },
  academicTitle: { es: 'Proyectos académicos / complementarios', en: 'Academic / complementary projects' },
  mobileTitle: { es: '100% responsive', en: '100% responsive' },
  mobileNote: { es: 'Todo lo que construyo funciona igual de bien en el celular. Ejemplo: Bokka en mobile.', en: 'Everything I build works just as well on mobile. Example: Bokka on mobile.' },
  techTitle: { es: 'Tecnologías y herramientas', en: 'Technologies & tools' },
  techNote: { es: 'El stack con el que construyo, organizado por categoría.', en: 'The stack I build with, organized by category.' },
  procesoTitle: { es: 'Cómo trabajo', en: 'How I work' },
  procesoNote: { es: 'Un proceso simple y transparente, del primer mensaje al producto funcionando.', en: 'A simple, transparent process, from the first message to a working product.' },
  skillsTitle: { es: 'Skills que impulsan mi trabajo', en: 'Skills that fuel my work' },
  skillsNote: { es: 'Capacidades técnicas y blandas.', en: 'Technical and soft skills.' },
  skillsTech: { es: 'Técnicas', en: 'Technical' },
  skillsSoft: { es: 'Blandas', en: 'Soft' },
  expTitle: { es: 'Experiencia', en: 'Experience' },
  expNote: { es: 'Trayectoria profesional.', en: 'Professional background.' },
  contactSmall: { es: 'Eso es todo por ahora.', en: "That's all for now." },
  contactBig: { es: '¿Tenés un proyecto en mente? Hablemos.', en: 'Got a project in mind? Let’s talk.' },
  getInTouch: { es: 'Contactar', en: 'Get in touch' },
  footerFriend: { es: 'Full-stack & automation, hecho de punta a punta', en: 'Full-stack & automation, built end to end' },
  // meta labels
  lbProblema: { es: 'Problema', en: 'Problem' },
  lbRol: { es: 'Mi rol', en: 'My role' },
  lbProceso: { es: 'Proceso', en: 'Process' },
  lbEstado: { es: 'Estado', en: 'Status' },
  lbResultado: { es: 'Resultado', en: 'Result' },
  lbCliente: { es: 'Cliente', en: 'Client' },
  lbStack: { es: 'Stack', en: 'Stack' },
  viewSite: { es: 'Ver sitio', en: 'View site' },
  viewUpwork: { es: 'Ver en Upwork', en: 'View on Upwork' },
  noSite: { es: 'Proyecto para cliente · sin sitio público', en: 'Client project · no public site' },
  internalTool: { es: 'Herramienta interna · sin sitio público', en: 'Internal tool · no public site' },
}

export const aboutParas: L[] = [
  { es: 'Soy estudiante avanzado de la Licenciatura en Sistemas de Información en la Universidad Champagnat (Mendoza, Argentina) y ya tengo el título de Analista Programador Universitario.', en: 'I’m an advanced student of the Information Systems degree at Universidad Champagnat (Mendoza, Argentina) and already hold the University Programmer Analyst degree.' },
  { es: 'Trabajo como Pasante de Analista de Datos en ECOGAS y, en paralelo, desarrollo como freelance para clientes locales e internacionales (activo en Upwork), enfocado en automatización con IA y desarrollo full-stack.', en: 'I work as a Data Analyst intern at ECOGAS and, in parallel, freelance for local and international clients (active on Upwork), focused on AI automation and full-stack development.' },
  { es: 'Me gusta resolver problemas reales de negocio con tecnología: entender el proceso, diseñar la solución y construirla de punta a punta.', en: 'I like solving real business problems with technology: understanding the process, designing the solution and building it end to end.' },
]
export const aboutSide = {
  formacion: { es: 'Formación', en: 'Education' },
  formacionV: { es: 'Lic. en Sistemas de Información — Univ. Champagnat (en curso). Analista Programador Universitario (título obtenido).', en: 'B.Sc. in Information Systems — Univ. Champagnat (in progress). University Programmer Analyst (degree obtained).' },
  enfoque: { es: 'Enfoque', en: 'Focus' },
  enfoqueV: { es: 'Full-stack · Analista de datos · Automatización e IA · Arquitectura multi-tenant', en: 'Full-stack · Data analyst · Automation & AI · Multi-tenant architecture' },
  ubicacion: { es: 'Ubicación', en: 'Location' },
  ubicacionV: { es: 'Godoy Cruz, Mendoza, Argentina', en: 'Godoy Cruz, Mendoza, Argentina' },
}

export type Service = { icon: string; title: L; desc: L }
export const services: Service[] = [
  { icon: 'chip', title: { es: 'Automatización con IA', en: 'AI automation' }, desc: { es: 'Agentes de WhatsApp que atienden y califican leads, flujos en Make y n8n, integraciones con OpenAI y CRMs. Convierto trabajo manual repetitivo en procesos automáticos y confiables.', en: 'WhatsApp agents that handle and qualify leads, Make and n8n flows, OpenAI and CRM integrations. I turn repetitive manual work into automated, reliable processes.' } },
  { icon: 'code', title: { es: 'Desarrollo full-stack', en: 'Full-stack development' }, desc: { es: 'Aplicaciones web y SaaS multi-tenant a medida con React, FastAPI y MongoDB. Diseño la arquitectura, construyo el backend y el frontend, y lo dejo deployado y andando.', en: 'Custom web apps and multi-tenant SaaS with React, FastAPI and MongoDB. I design the architecture, build backend and frontend, and ship it deployed and running.' } },
  { icon: 'window', title: { es: 'Sitios web & CRMs', en: 'Websites & CRMs' }, desc: { es: 'Landing pages, sitios corporativos y CRMs para pymes. Desde WordPress custom hasta soluciones propias, pensadas para que el cliente las administre sin depender de un dev.', en: 'Landing pages, corporate sites and CRMs for SMBs. From custom WordPress to bespoke solutions, built so clients can manage them without depending on a developer.' } },
  { icon: 'chart', title: { es: 'Análisis de datos', en: 'Data analysis' }, desc: { es: 'Reportería, dashboards y modelado de datos con SQL, Power BI, Power Query y Excel avanzado. Convierto datos dispersos en información clara para tomar decisiones.', en: 'Reporting, dashboards and data modeling with SQL, Power BI, Power Query and advanced Excel. I turn scattered data into clear insights for decision-making.' } },
  { icon: 'terminal', title: { es: 'Ingeniería de prompts', en: 'Prompt engineering' }, desc: { es: 'Diseño y afinado de prompts para agentes conversacionales: guardrails, contexto multi-turno, vector stores y salidas estructuradas listas para integrar.', en: 'Design and tuning of prompts for conversational agents: guardrails, multi-turn context, vector stores and structured outputs ready to integrate.' } },
  { icon: 'server', title: { es: 'Deploy & infra', en: 'Deploy & infra' }, desc: { es: 'Puesta en producción en VPS con EasyPanel, dominios, almacenamiento en Cloudflare R2 y todo lo necesario para que tu producto quede online y estable.', en: 'Production deployment on VPS with EasyPanel, domains, Cloudflare R2 storage and everything needed to keep your product online and stable.' } },
]

export type Meta = { k: L; v: L }
export type Project = {
  cat: L; title: string; badge: L; desc: L; meta: Meta[]; stack: string[];
  images: string[]; link?: { href: string; label: L }; note?: L
}
export const projects: Project[] = [
  {
    cat: { es: 'SaaS · Full-stack · Producto propio', en: 'SaaS · Full-stack · Own product' },
    title: 'Bokka',
    badge: { es: 'En desarrollo', en: 'In development' },
    desc: { es: 'Plataforma SaaS multi-tenant para que pymes argentinas gestionen clientes, ventas, turnos, proveedores e inventario desde un solo lugar, cada una en su espacio aislado.', en: 'Multi-tenant SaaS platform for Argentine SMBs to manage clients, sales, appointments, suppliers and inventory in one place, each in its own isolated space.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'Las pymes manejan su operación en papel, Excel o sistemas caros y rígidos.', en: 'SMBs run their operations on paper, Excel or expensive, rigid systems.' } },
      { k: ui.lbRol, v: { es: 'Fundador y desarrollador full-stack: arquitectura, backend, frontend e infra.', en: 'Founder and full-stack developer: architecture, backend, frontend and infra.' } },
      { k: ui.lbProceso, v: { es: 'Arquitectura multi-tenant con aislamiento por cliente; desarrollo por fases; storefront público con UX cuidada.', en: 'Multi-tenant architecture with per-client isolation; phased development; public storefront with polished UX.' } },
      { k: ui.lbEstado, v: { es: 'En desarrollo activo (evolución del sistema de Las Bóvedas).', en: 'In active development (evolution of the Las Bóvedas system).' } },
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind', 'FastAPI', 'Python', 'MongoDB Atlas'],
    images: ['bokka-1.jpg', 'bokka-2.jpg', 'bokka-3.jpg', 'bokka-4.jpg', 'bokka-5.jpg', 'bokka-6.jpg'],
    link: { href: 'https://bokka.shop', label: ui.viewSite },
  },
  {
    cat: { es: 'SaaS · Full-stack · IA', en: 'SaaS · Full-stack · AI' },
    title: 'AutoFlow',
    badge: { es: 'SaaS + IA', en: 'SaaS + AI' },
    desc: { es: 'SaaS multi-tenant para concesionarias de LatAm: agente de ventas por WhatsApp con IA, CRM Kanban de leads, gestión de inventario y marketplace público (Autos-Flow).', en: 'Multi-tenant SaaS for LatAm car dealerships: WhatsApp AI sales agent, Kanban lead CRM, inventory management and public marketplace (Autos-Flow).' },
    meta: [
      { k: ui.lbProblema, v: { es: 'Las concesionarias pierden ventas por no responder rápido y no tener inventario y leads unificados.', en: 'Dealerships lose sales by not responding fast and lacking unified inventory and leads.' } },
      { k: ui.lbRol, v: { es: 'Desarrollador full-stack y arquitecto de la automatización.', en: 'Full-stack developer and automation architect.' } },
      { k: ui.lbProceso, v: { es: 'Agente de IA en n8n (Evolution API, Chatwoot, Redis, GPT-4o-mini); multi-agencia en MongoDB; CRM Kanban; imágenes en Cloudflare R2; deploy en VPS con EasyPanel.', en: 'AI agent in n8n (Evolution API, Chatwoot, Redis, GPT-4o-mini); multi-dealership in MongoDB; Kanban CRM; images on Cloudflare R2; VPS deploy with EasyPanel.' } },
      { k: ui.lbStack, v: { es: 'React + FastAPI + MongoDB + n8n.', en: 'React + FastAPI + MongoDB + n8n.' } },
    ],
    stack: ['React', 'FastAPI', 'MongoDB', 'n8n', 'Evolution API', 'Chatwoot', 'Redis', 'GPT-4o-mini', 'Cloudflare R2'],
    images: ['autoflow-1.jpg', 'autoflow-2.jpg', 'autoflow-3.jpg', 'autoflow-4.jpg', 'autoflow-5.jpg', 'autoflow-6.jpg', 'autoflow-7.jpg'],
    link: { href: 'https://autoflowapp.net', label: ui.viewSite },
  },
  {
    cat: { es: 'Automatización · IA · Chatbot', en: 'Automation · AI · Chatbot' },
    title: 'Isaki — Agente de WhatsApp',
    badge: { es: 'IA · Chatbot', en: 'AI · Chatbot' },
    desc: { es: 'Chatbot inteligente de WhatsApp para SAK Wine & Travel (turismo del vino): atiende, asesora, califica leads de forma natural y los carga estructurados en Zoho CRM.', en: 'Smart WhatsApp chatbot for SAK Wine & Travel (wine tourism): serves, advises, naturally qualifies leads and loads them structured into Zoho CRM.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'Consultas por WhatsApp con atención manual constante y leads perdidos por falta de seguimiento.', en: 'WhatsApp inquiries needing constant manual attention and leads lost due to poor follow-up.' } },
      { k: ui.lbRol, v: { es: 'Desarrollador de la automatización e ingeniero de prompts.', en: 'Automation developer and prompt engineer.' } },
      { k: ui.lbProceso, v: { es: 'Escenario en Make (WhatsApp + OpenAI + Zoho); migración a Responses API con contexto multi-turno; vector store para respuestas fundamentadas; prompts iterados v3→v9.1.', en: 'Make scenario (WhatsApp + OpenAI + Zoho); migration to Responses API with multi-turn context; vector store for grounded answers; prompts iterated v3→v9.1.' } },
      { k: ui.lbCliente, v: { es: 'SAK Wine & Travel · Jun–Jul 2026.', en: 'SAK Wine & Travel · Jun–Jul 2026.' } },
    ],
    stack: ['Make.com', 'OpenAI Responses API', 'Vector Stores', 'WhatsApp', 'Zoho CRM', 'Prompt engineering'],
    images: ['wf-isaki.jpg'],
    note: ui.noSite,
  },
  {
    cat: { es: 'Automatización · IA · Agente', en: 'Automation · AI · Agent' },
    title: 'Competitive Analysis AI Agent',
    badge: { es: 'n8n · IA', en: 'n8n · AI' },
    desc: { es: 'Agente con LLM que analiza un mercado a partir de keywords y múltiples fuentes de búsqueda, y genera automáticamente briefs de marketing y SEO listos para usar. Proyecto de Upwork.', en: 'LLM agent that analyzes a market from keywords and multiple search sources, automatically generating ready-to-use marketing and SEO briefs. Upwork project.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'La investigación de mercado y competencia lleva horas de trabajo manual y no es repetible.', en: 'Market and competitor research takes hours of manual work and isn’t repeatable.' } },
      { k: ui.lbRol, v: { es: 'AI Developer — lógica del agente e ingeniería de prompts.', en: 'AI Developer — agent logic and prompt engineering.' } },
      { k: ui.lbProceso, v: { es: 'Flujo en n8n: scraping de competidores, Reddit, SerpAPI, Google Trends y ValueSERP; normalización de contexto; análisis y brief SEO con IA; guardado en Sheets, Notion, Slack y email.', en: 'n8n flow: scraping competitors, Reddit, SerpAPI, Google Trends and ValueSERP; context normalization; AI market analysis and SEO brief; saved to Sheets, Notion, Slack and email.' } },
      { k: ui.lbResultado, v: { es: 'Convierte horas de research manual en un flujo automatizado y repetible con briefs estructurados.', en: 'Turns hours of manual research into an automated, repeatable flow with structured briefs.' } },
    ],
    stack: ['n8n', 'Prompt Engineering', 'AI Agent', 'SerpAPI', 'Google Trends', 'Notion', 'Slack', 'API Integration'],
    images: ['wf-competitive.jpg'],
    link: { href: 'https://www.upwork.com/freelancers/~01a8336962e493d4fd?p=2056755436534677504', label: ui.viewUpwork },
  },
  {
    cat: { es: 'Automatización · Integración · API', en: 'Automation · Integration · API' },
    title: 'Form to CRM — REST API & Error Handling',
    badge: { es: 'Automatización', en: 'Automation' },
    desc: { es: 'Flujo de automatización que conecta un formulario de contacto con un CRM y un sistema de notificaciones, con llamadas REST, validación de datos y manejo de errores. Proyecto de Upwork.', en: 'Automation flow connecting a contact form to a CRM and notification system, with REST calls, data validation and error handling. Upwork project.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'Los leads de un formulario requerían carga y seguimiento manual, con riesgo de errores.', en: 'Form leads required manual entry and follow-up, with risk of errors.' } },
      { k: ui.lbRol, v: { es: 'Automation Developer — diseño del workflow e integración de APIs.', en: 'Automation Developer — workflow design and API integration.' } },
      { k: ui.lbProceso, v: { es: 'Estructura simple, confiable y escalable que el cliente puede editar sin un desarrollador; documentación clara y manejo de errores para que corra sin supervisión manual.', en: 'Simple, reliable and scalable structure the client can edit without a developer; clear documentation and error handling so it runs without manual supervision.' } },
      { k: ui.lbStack, v: { es: 'Make.com / n8n con integración a Zoho CRM.', en: 'Make.com / n8n with Zoho CRM integration.' } },
    ],
    stack: ['Make.com', 'n8n', 'Zoho CRM', 'API Integration', 'Automation'],
    images: ['wf-formcrm.jpg'],
    link: { href: 'https://www.upwork.com/freelancers/~01a8336962e493d4fd?p=2056756884303560704', label: ui.viewUpwork },
  },
  {
    cat: { es: 'Full-stack · Software a medida', en: 'Full-stack · Custom software' },
    title: 'Sistema Las Bóvedas',
    badge: { es: 'En uso', en: 'In use' },
    desc: { es: 'Sistema de gestión integral para Parabrisas y Accesorios Las Bóvedas (vidriería automotriz): clientes, vehículos, ventas, turnos, proveedores y catálogos. Base que evolucionó a Bokka.', en: 'End-to-end management system for Parabrisas y Accesorios Las Bóvedas (auto glass): clients, vehicles, sales, appointments, suppliers and catalogs. The base that evolved into Bokka.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'El negocio manejaba clientes, ventas y turnos sin un sistema unificado.', en: 'The business managed clients, sales and appointments without a unified system.' } },
      { k: ui.lbRol, v: { es: 'Desarrollador full-stack (único).', en: 'Full-stack developer (solo).' } },
      { k: ui.lbProceso, v: { es: 'Módulos de Auth, Clientes, Vehículos, Ventas, Turnos, Proveedores, Dashboard y catálogos (Vidriería y Detail).', en: 'Auth, Clients, Vehicles, Sales, Appointments, Suppliers, Dashboard and catalog modules (Glass and Detail).' } },
      { k: ui.lbEstado, v: { es: 'En uso en el negocio familiar.', en: 'In use at the family business.' } },
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind', 'FastAPI', 'MongoDB Atlas'],
    images: ['lb-1.jpg', 'lb-2.jpg', 'lb-3.jpg', 'lb-4.jpg', 'lb-5.jpg'],
    link: { href: 'https://parabrisasyaccesorioslb.com/app', label: ui.viewSite },
  },
  {
    cat: { es: 'Desarrollo web · WordPress', en: 'Web development · WordPress' },
    title: 'Estudio Brandi',
    badge: { es: 'Entregado', en: 'Delivered' },
    desc: { es: 'Theme de WordPress 100% custom para un estudio de arquitectura de Maipú (Mendoza), con panel de opciones propio y efectos visuales avanzados.', en: 'Fully custom WordPress theme for an architecture studio in Maipú (Mendoza), with a native options panel and advanced visual effects.' },
    meta: [
      { k: ui.lbProblema, v: { es: 'Necesitaban una web con presencia visual fuerte y fácil de administrar por ellos mismos.', en: 'They needed a website with strong visual presence, easy to manage themselves.' } },
      { k: ui.lbRol, v: { es: 'Desarrollador web: diseño técnico, theme y deploy.', en: 'Web developer: technical design, theme and deploy.' } },
      { k: ui.lbProceso, v: { es: 'Theme PHP custom, ACF y custom post types; panel de opciones nativo; efectos JS (cursor crosshair, canvas geodésico, parallax, coverflow, preloader).', en: 'Custom PHP theme, ACF and custom post types; native options panel; JS effects (crosshair cursor, geodesic canvas, parallax, coverflow, preloader).' } },
      { k: ui.lbCliente, v: { es: 'Estudio Brandi — Arquitectura.', en: 'Estudio Brandi — Architecture.' } },
    ],
    stack: ['WordPress', 'PHP', 'ACF', 'JavaScript', 'CSS', 'Hostinger'],
    images: ['brandi-1.jpg', 'brandi-2.jpg', 'brandi-3.jpg', 'brandi-4.jpg', 'brandi-5.jpg'],
    link: { href: 'https://estudiobrandi.com/', label: ui.viewSite },
  },
  {
    cat: { es: 'Desarrollo Full-Stack', en: 'Full-Stack Development' },
    title: 'DR Simulation Racing',
    badge: { es: 'SaaS a medida', en: 'Custom SaaS' },
    desc: { es: 'Plataforma web integral para un local de simracing: landing dinámica, sistema de turnos online con seña por Mercado Pago, panel de administración y un motor de fidelidad que acredita horas por piloto y dispara notificaciones por WhatsApp. Todo en una sola app Next.js sobre MongoDB, desplegada con Docker.', en: 'All-in-one web platform for a sim racing venue: a dynamic landing page, an online booking system with Mercado Pago deposits, an admin dashboard, and a loyalty engine that tracks hours per driver and triggers WhatsApp notifications. Built as a single Next.js app on MongoDB, deployed with Docker.' },
    meta: [
      { k: { es: 'Problema', en: 'Problem' }, v: { es: 'El local gestionaba reservas y clientes de forma manual, sin control de pagos ni un programa de fidelización.', en: 'The venue managed bookings and customers manually, with no payment control or loyalty program.' } },
      { k: { es: 'Solución', en: 'Solution' }, v: { es: 'Diseñé una plataforma unificada (landing + turnero + admin + API) con reservas, seña online y fidelidad automatizada.', en: 'I designed a unified platform (landing + booking + admin + API) with reservations, online deposits and automated loyalty.' } },
      { k: { es: 'Rol', en: 'Role' }, v: { es: 'Desarrollador full-stack: arquitectura, backend, frontend, integraciones y despliegue.', en: 'Full-stack developer: architecture, backend, frontend, integrations and deployment.' } },
      { k: { es: 'Destacado', en: 'Highlight' }, v: { es: 'Motor de fidelidad por piloto (horas acumuladas, premios cruzados) y pagos con Mercado Pago vía webhook.', en: 'Per-driver loyalty engine (accumulated hours, unlockable rewards) and Mercado Pago payments via webhook.' } },
    ],
    stack: ['Next.js 14', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB Atlas', 'Mongoose', 'Mercado Pago', 'n8n', 'Evolution API (WhatsApp)', 'JWT', 'Docker', 'EasyPanel'],
    images: ['dr-1.jpg', 'dr-2.jpg', 'dr-3.jpg', 'dr-4.jpg', 'dr-5.jpg', 'dr-6.jpg', 'dr-7.jpg', 'dr-8.jpg', 'dr-9.jpg', 'dr-10.jpg'],
  },
]

export const academic = {
  cat: { es: 'Arquitectura empresarial', en: 'Enterprise architecture' },
  title: { es: 'TOGAF ADM — Mercado Libre', en: 'TOGAF ADM — Mercado Libre' },
  desc: { es: 'Análisis de arquitectura empresarial aplicando el ciclo TOGAF ADM sobre el caso de Mercado Libre, con diagramas y documento formal.', en: 'Enterprise architecture analysis applying the TOGAF ADM cycle on the Mercado Libre case, with diagrams and a formal document.' },
  chips: ['TOGAF ADM', 'draw.io'],
}

export const mobileShots = [
  { src: 'm-bokka-1.jpg', alt: 'Bokka mobile — Dashboard' },
  { src: 'm-bokka-2.jpg', alt: 'Bokka mobile — Inventario' },
  { src: 'm-bokka-3.jpg', alt: 'Bokka mobile — Historial' },
  { src: 'm-bokka-4.jpg', alt: 'Bokka mobile — Reportes' },
]

export type TechCat = { title: L; chips: string[] }
export const tech: TechCat[] = [
  { title: { es: 'Frontend', en: 'Frontend' }, chips: ['React', 'Vite', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: { es: 'Backend', en: 'Backend' }, chips: ['FastAPI', 'Python', 'Java', 'Spring Boot', 'PHP'] },
  { title: { es: 'Bases de datos', en: 'Databases' }, chips: ['MongoDB Atlas', 'MongoDB', 'SQL'] },
  { title: { es: 'Automatización / IA', en: 'Automation / AI' }, chips: ['Make.com', 'n8n', 'OpenAI (Responses API)', 'Vector Stores', 'GPT-4o-mini', 'Kling AI', 'Prompt engineering'] },
  { title: { es: 'Infra / DevOps', en: 'Infra / DevOps' }, chips: ['Hostinger VPS', 'EasyPanel', 'Cloudflare R2', 'WordPress', 'WinSCP'] },
  { title: { es: 'Integraciones', en: 'Integrations' }, chips: ['WhatsApp', 'Evolution API', 'Chatwoot', 'Zoho CRM', 'Redis'] },
  { title: { es: 'Análisis de datos', en: 'Data analysis' }, chips: ['SAP', 'SQL', 'Power BI', 'Excel + Macros', 'Power Query', 'Power Automate'] },
  { title: { es: 'Conceptos', en: 'Concepts' }, chips: ['Multi-tenant', 'Patrones GOF', 'REST APIs', 'TOGAF', 'UML', 'TDD/BDD'] },
]

export type Step = { title: L; desc: L }
export const proceso: Step[] = [
  { title: { es: 'Descubrimiento', en: 'Discovery' }, desc: { es: 'Entiendo tu negocio y el problema real. Definimos alcance, objetivos y qué significa "listo".', en: 'I understand your business and the real problem. We define scope, goals and what "done" means.' } },
  { title: { es: 'Diseño', en: 'Design' }, desc: { es: 'Propongo la arquitectura y el flujo de la solución, con foco en UX y en que sea escalable.', en: 'I propose the architecture and flow of the solution, focused on UX and scalability.' } },
  { title: { es: 'Construcción', en: 'Build' }, desc: { es: 'Desarrollo por fases, mostrando avances para que revises y ajustemos sobre la marcha.', en: 'Phased development, showing progress so you review and we adjust along the way.' } },
  { title: { es: 'Deploy & soporte', en: 'Deploy & support' }, desc: { es: 'Dejo el producto en producción, documentado y andando, con acompañamiento post-entrega.', en: 'I ship the product to production, documented and running, with post-delivery support.' } },
]

export type Skill = { label: L; level: L }
export const skillsTech: Skill[] = [
  { label: { es: 'Desarrollo full-stack (React + FastAPI)', en: 'Full-stack development (React + FastAPI)' }, level: { es: 'Avanzado', en: 'Advanced' } },
  { label: { es: 'Arquitectura multi-tenant', en: 'Multi-tenant architecture' }, level: { es: 'Avanzado', en: 'Advanced' } },
  { label: { es: 'Automatización con IA (Make / n8n)', en: 'AI automation (Make / n8n)' }, level: { es: 'Avanzado', en: 'Advanced' } },
  { label: { es: 'Ingeniería de prompts', en: 'Prompt engineering' }, level: { es: 'Avanzado', en: 'Advanced' } },
  { label: { es: 'Análisis de datos (SQL, Power BI, SAP)', en: 'Data analysis (SQL, Power BI, SAP)' }, level: { es: 'Intermedio+', en: 'Intermediate+' } },
  { label: { es: 'Integraciones y APIs REST', en: 'Integrations and REST APIs' }, level: { es: 'Avanzado', en: 'Advanced' } },
  { label: { es: 'Diseño UX/UI e implementación', en: 'UX/UI design and implementation' }, level: { es: 'Intermedio+', en: 'Intermediate+' } },
]
export const skillsSoft: L[] = [
  { es: 'Resolución de problemas de negocio', en: 'Business problem solving' },
  { es: 'Autonomía y ownership end-to-end', en: 'Autonomy and end-to-end ownership' },
  { es: 'Comunicación con clientes', en: 'Client communication' },
  { es: 'Aprendizaje continuo', en: 'Continuous learning' },
  { es: 'Gestión de proyectos freelance', en: 'Freelance project management' },
  { es: 'Adaptabilidad y trabajo en equipo', en: 'Adaptability and teamwork' },
]

export type Exp = { when: L; title: string | L; role: L; desc: L; chips?: string[] }
export const experience: Exp[] = [
  { when: { es: 'Oct 2025 — Actualidad · Mendoza, Argentina · Presencial', en: 'Oct 2025 — Present · Mendoza, Argentina · On-site' }, title: 'ECOGAS', role: { es: 'Pasante Analista de Datos', en: 'Data Analyst Intern' }, desc: { es: 'Análisis, gestión y administración de datos operativos y administrativos. Elaboro reportes periódicos para el seguimiento de indicadores, control de procesos y apoyo a la toma de decisiones. Gestiono bases de datos con validaciones y cruces de información, operando SAP para la consulta y modificación de estados. Trabajo Excel avanzado, Power BI y Power Query para el modelado de datos, la automatización de reportes y la visualización.', en: 'Analysis, management and administration of operational and administrative data. I produce periodic reports to track KPIs, control processes and support decision-making. I manage databases with validations and cross-checks, operating SAP to query and update statuses. I use advanced Excel, Power BI and Power Query for data modeling, report automation and visualization.' }, chips: ['SQL', 'SAP ERP', 'Power BI', 'Power Query', 'Excel avanzado'] },
  { when: { es: 'Ene 2025 — Actualidad · Mendoza, Argentina · Remoto', en: 'Jan 2025 — Present · Mendoza, Argentina · Remote' }, title: { es: 'Freelancer — Automatización de Procesos (n8n)', en: 'Freelancer — Process Automation (n8n)' }, role: { es: 'Autónomo', en: 'Self-employed' }, desc: { es: 'Desarrollo soluciones de automatización para optimizar procesos de atención al cliente, ventas, asistentes personales y gestión de contenido. Diseño e implemento flujos automatizados integrando APIs, bases de datos y modelos de IA. Incluye el "Agente IA MultiMensaje": agente automatizado para ventas y atención integrado con Chatwoot, Redis y base de datos, capaz de procesar mensajes multimodales y concatenar conversaciones.', en: 'I develop automation solutions to optimize customer service, sales, personal assistants and content management processes. I design and implement automated flows integrating APIs, databases and AI models. Includes the "MultiMessage AI Agent": an automated sales and support agent integrated with Chatwoot, Redis and a database, able to process multimodal messages and chain conversations.' }, chips: ['n8n', 'MongoDB', 'Chatwoot', 'Redis', 'OpenAI', 'APIs REST'] },
  { when: { es: 'Ene 2024 — Ago 2025 · Maipú, Mendoza · Remoto', en: 'Jan 2024 — Aug 2025 · Maipú, Mendoza · Remote' }, title: 'Estudio Brandi', role: { es: 'Desarrollador de WordPress', en: 'WordPress Developer' }, desc: { es: 'Desarrollo de sitio web a medida para un estudio de arquitectura: theme custom, tipos de contenido propios y efectos visuales. Jornada parcial.', en: 'Custom website development for an architecture studio: custom theme, custom content types and visual effects. Part-time.' }, chips: ['WordPress', 'Elementor', 'PHP', 'JavaScript', 'CSS'] },
  { when: { es: 'Ene 2025 — Jun 2025 · Mallorca, España', en: 'Jan 2025 — Jun 2025 · Mallorca, Spain' }, title: 'Habitium', role: { es: 'Técnico de automatización', en: 'Automation Technician' }, desc: { es: 'Desarrollo y mantenimiento de automatizaciones de procesos. Jornada parcial.', en: 'Development and maintenance of process automations. Part-time.' } },
]

export const contact = {
  email: 'narvaezjuanchi15@gmail.com',
  whatsapp: { label: '+54 9 2612 509164', href: 'https://wa.me/5492612509164' },
  linkedin: { label: '/juan-narvaez', href: 'https://www.linkedin.com/in/juan-narvaez-1a38aa253/' },
  github: { label: 'EnterShift15', href: 'https://github.com/EnterShift15' },
  upwork: { label: { es: 'Perfil Upwork', en: 'Upwork profile' }, href: 'https://www.upwork.com/freelancers/~01a8336962e493d4fd' },
  cv: 'assets/CV_JuanNarvaez.pdf',
}
