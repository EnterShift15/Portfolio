/* Contenido del prototipo /lab. Solo datos verificados (CLAUDE.md, memoria y fichas de cada proyecto). */
export type Bi = { es: string; en: string }
export const b = (es: string, en: string): Bi => ({ es, en })

export type Proj = {
  n: string; title: string; link?: string; folder: string
  tag: Bi; desc: Bi; stack: string
  hero: string; phone?: string; shots: { f: string; cap: Bi }[]
  // los que no tienen `phone` todavía no tienen captura del celular
  problem: Bi; role: Bi; process: Bi; result: Bi; note?: Bi
}

const dash = b('Panel principal', 'Main dashboard')
const T = (n: string, i?: string) => ({ n, i })

export const PROJECTS: Proj[] = [
  {
    n: '01', title: 'Bokka', link: 'bokka.shop', folder: 'bokka',
    tag: b('SaaS multi-tenant · En producción', 'Multi-tenant SaaS · In production'),
    desc: b('Plataforma de gestión comercial para PyMEs argentinas: ventas, inventario, caja, clientes, facturación y equipo en un solo lugar.', 'Business management platform for Argentine SMBs: sales, inventory, cash, customers, invoicing and staff in one place.'),
    stack: 'React · TypeScript · FastAPI · MongoDB Atlas · PWA · Docker',
    hero: 'dashboard', phone: 'mobile-dashboard',
    shots: [
      { f: 'dashboard', cap: dash }, { f: 'pos', cap: b('Punto de venta', 'Point of sale') }, { f: 'caja', cap: b('Caja', 'Cash register') },
      { f: 'inventario', cap: b('Inventario', 'Inventory') }, { f: 'clientes', cap: b('Clientes', 'Customers') }, { f: 'reportes', cap: b('Reportes', 'Reports') },
      { f: 'mobile-dashboard', cap: b('En el celular', 'On mobile') },
    ],
    problem: b('Las PyMEs llevan la operación en papel, Excel o sistemas caros y rígidos, sin facturación ni control de caja integrados.', 'SMBs run on paper, Excel or expensive rigid systems, without integrated invoicing or cash control.'),
    role: b('Desarrollo full-stack de punta a punta: arquitectura, backend, frontend, integraciones, infraestructura y soporte a clientes.', 'End-to-end full-stack: architecture, backend, frontend, integrations, infrastructure and client support.'),
    process: b('Arquitectura multi-tenant con aislamiento por negocio, desarrollo por fases con despliegue continuo y personalización a medida según el rubro.', 'Multi-tenant architecture with per-business isolation, phased development with continuous deployment and per-industry customization.'),
    result: b('En producción con más de 10 clientes. POS con modo offline, facturación electrónica ARCA, cobros con Mercado Pago, multi-sucursal y asistente con IA.', 'In production with 10+ clients. Offline-capable POS, ARCA e-invoicing, Mercado Pago payments, multi-branch and an AI assistant.'),
    note: b('Capturas con datos de prueba.', 'Screenshots use test data.'),
  },
  {
    n: '02', title: 'DR Simulation Racing', link: 'drsimuladores.com', folder: 'dr',
    tag: b('Reservas y pagos · En producción', 'Bookings and payments · In production'),
    desc: b('Landing, turnero online y panel de administración para un local de simracing con 6 simuladores.', 'Landing page, online booking and admin panel for a sim-racing venue with 6 simulators.'),
    stack: 'Next.js 14 · MongoDB Atlas · Mercado Pago · JWT · Docker',
    hero: 'admin-dashboard', phone: 'mobile-inicio',
    shots: [
      { f: 'landing-hero', cap: b('Landing', 'Landing page') }, { f: 'reservar', cap: b('Turnero online', 'Online booking') }, { f: 'admin-dashboard', cap: dash },
      { f: 'admin-turnos', cap: b('Turnos', 'Bookings') }, { f: 'admin-crm', cap: b('CRM de clientes', 'Customer CRM') }, { f: 'mobile-inicio', cap: b('Landing en el celular', 'Landing on mobile') },
      { f: 'mobile-reservar', cap: b('Turnero en el celular', 'Booking on mobile') },
    ],
    problem: b('Las reservas se coordinaban a mano, con riesgo de sobreventa y sin registro de clientes ni cobros.', 'Bookings were coordinated by hand, with overbooking risk and no customer or payment records.'),
    role: b('Desarrollo full-stack completo: landing, turnero, panel, pagos, notificaciones y despliegue.', 'Complete full-stack: landing, booking, panel, payments, notifications and deployment.'),
    process: b('Asignación automática de simuladores con anti-sobreventa, motor de promos, seña con Mercado Pago (Checkout Pro y webhook) y avisos por mail.', 'Automatic simulator assignment with overbooking protection, promo engine, Mercado Pago deposits (Checkout Pro and webhook) and email notices.'),
    result: b('En producción desde 09/2026: reservas, cobros, CRM de clientes y reportes en un solo sistema.', 'In production since 09/2026: bookings, payments, customer CRM and reports in a single system.'),
    note: b('Capturas con datos de prueba.', 'Screenshots use test data.'),
  },
  {
    n: '03', title: 'Apolo Barbers', folder: 'apolo',
    tag: b('Gestión a medida · En producción', 'Custom management · In production'),
    desc: b('Caja, comisiones, asistencia, clientes, stock y finanzas para una barbería, con permisos por rol.', 'Cash, commissions, attendance, customers, stock and finance for a barbershop, with role permissions.'),
    stack: 'Next.js · TypeScript · MongoDB Atlas · PWA · Docker',
    hero: 'dashboard', phone: 'mobile-dashboard',
    shots: [
      { f: 'dashboard', cap: dash }, { f: 'caja', cap: b('Caja', 'Cash register') }, { f: 'asistencia', cap: b('Asistencia', 'Attendance') },
      { f: 'finanzas', cap: b('Finanzas', 'Finance') }, { f: 'liquidaciones', cap: b('Liquidaciones', 'Settlements') }, { f: 'mobile-dashboard', cap: b('Resumen en el celular', 'Overview on mobile') },
      { f: 'mobile-caja', cap: b('Caja en el celular', 'Cash register on mobile') },
    ],
    problem: b('La caja y las comisiones se llevaban a mano, con errores de liquidación y poco control de asistencia, stock y gastos.', 'Cash and commissions were handled manually, with settlement errors and little control of attendance, stock and expenses.'),
    role: b('Desarrollo full-stack completo, del relevamiento al despliegue y los ajustes pedidos por el local.', 'Complete full-stack, from requirements to deployment and on-site adjustments.'),
    process: b('Desarrollo por fases, precios y porcentajes congelados en cada venta, nada se borra (se anula con auditoría) y fichaje con QR.', 'Phased development, prices and percentages frozen per sale, nothing is deleted (voided with audit trail) and QR attendance.'),
    result: b('En producción en el local, con 8 usuarios y permisos por rol (dueño, cajera, barbero).', 'In production at the shop, with 8 users and role permissions (owner, cashier, barber).'),
    note: b('Capturas con datos de prueba.', 'Screenshots use test data.'),
  },
  {
    n: '04', title: 'Barbito', link: 'barbito.shop', folder: 'barbito',
    tag: b('SaaS multi-tenant · En desarrollo', 'Multi-tenant SaaS · In development'),
    desc: b('SaaS de turnos y gestión para barberías de barrio: el cliente reserva desde un link, sin cuenta ni app.', 'Booking and management SaaS for neighborhood barbershops: customers book from a link, no account or app.'),
    stack: 'FastAPI · PostgreSQL (Supabase) · React · Tailwind · Mercado Pago',
    hero: '01-inicio-escritorio', phone: '07-inicio-celular',
    shots: [
      { f: '01-inicio-escritorio', cap: b('Inicio', 'Home') }, { f: '02-cortar-escritorio', cap: b('Cortar', 'Check-out') }, { f: '03-resumen-escritorio', cap: b('Resumen', 'Summary') },
      { f: '04-liquidacion-escritorio', cap: b('Liquidación', 'Settlement') }, { f: '05-clientes-escritorio', cap: b('Clientes', 'Customers') }, { f: '07-inicio-celular', cap: b('Inicio en celular', 'Mobile home') },
      { f: '08-cortar-celular', cap: b('Cortar en celular', 'Mobile check-out') },
    ],
    problem: b('Las barberías se organizan por WhatsApp o planillas, sin saber cuánto ganaron y perdiendo plata por ausentismo.', 'Barbershops run on WhatsApp or spreadsheets, with no view of earnings and losing money to no-shows.'),
    role: b('Desarrollo full-stack: backend, frontend, base de datos, infraestructura y landing.', 'Full-stack: backend, frontend, database, infrastructure and landing.'),
    process: b('Multi-tenant con aislamiento por barbería, turnos sin superposición garantizados por la base, seña con Mercado Pago y liquidación por porcentaje.', 'Multi-tenant with per-shop isolation, database-enforced non-overlapping appointments, Mercado Pago deposits and commission settlement.'),
    result: b('En desarrollo activo, con reserva online, agenda, cobro, liquidación, clientes y cierre de caja ya construidos.', 'Under active development, with online booking, schedule, payments, settlement, customers and cash closing already built.'),
  },
  {
    n: '05', title: 'NebulaOS', folder: 'nebulaos',
    tag: b('Oficina agéntica · Uso propio', 'Agentic office · Own use'),
    desc: b('Mi oficina de agentes de IA para operar proyectos y clientes, donde todo lo que sale al exterior pasa por mi aprobación.', 'My office of AI agents to run projects and clients, where anything that leaves the system needs my approval.'),
    stack: 'Node.js · Fastify · PostgreSQL + pgvector · Docker · Telegram · n8n',
    hero: 'oficina',
    shots: [
      { f: 'oficina', cap: b('La oficina', 'The office') }, { f: 'panel', cap: b('Panel de control', 'Control panel') }, { f: 'agentes', cap: b('Agentes', 'Agents') },
      { f: 'chat', cap: b('Chat', 'Chat') }, { f: 'kanban', cap: b('Tablero', 'Board') }, { f: 'redes', cap: b('Módulo de redes', 'Social module') },
    ],
    problem: b('Operar y hacer marketing de varios productos sin perder control ni gastar de más en modelos de IA.', 'Running operations and marketing for several products without losing control or overspending on AI models.'),
    role: b('Diseño y desarrollo completo: arquitectura, backend, bot, panel y despliegue.', 'Complete design and development: architecture, backend, bot, panel and deployment.'),
    process: b('Niveles de riesgo con aprobación humana, auditoría con hash encadenado, gateway de modelos con topes de gasto y memoria por cliente.', 'Risk levels with human approval, hash-chained audit log, model gateway with spending caps and per-client memory.'),
    result: b('Corre en mi propio VPS, con panel y bot de uso diario.', 'Runs on my own VPS, with a daily-use panel and bot.'),
    note: b('Capturas del panel en modo demo.', 'Panel screenshots in demo mode.'),
  },
  {
    n: '06', title: 'Pina Clothing', folder: 'pina',
    tag: b('Sistema integral · En desarrollo', 'Integrated system · In development'),
    desc: b('Un solo stock para ventas en vivo de TikTok, punto de venta y tienda web de una marca de ropa de Mendoza.', 'A single stock for TikTok live sales, in-store POS and web shop for a Mendoza clothing brand.'),
    stack: 'React · Next.js · FastAPI · PostgreSQL (Supabase) · PWA',
    hero: '2.1-inicio-claro-desktop', phone: '2.1-inicio-claro-mobile',
    shots: [
      { f: '2.1-inicio-claro-desktop', cap: b('Inicio (claro)', 'Home (light)') }, { f: '2.1-inicio-oscuro-desktop', cap: b('Inicio (oscuro)', 'Home (dark)') }, { f: '3.cierre-vivo-claro-desktop', cap: b('Cierre del vivo', 'Live close') },
      { f: 'tanda2-inicio-finanzas-claro-desktop', cap: b('Finanzas', 'Finance') }, { f: 'tanda2-reportes-caja-claro-desktop', cap: b('Reportes de caja', 'Cash reports') }, { f: '2.1-inicio-claro-mobile', cap: b('Inicio en celular', 'Mobile home') },
      { f: '4.3-mi-pedido-inicio-mobile', cap: b('Mi pedido', 'My order') },
    ],
    problem: b('Vendían en vivos de TikTok con una herramienta HTML suelta, sin stock compartido ni historial confiable.', 'They sold in TikTok lives with a loose HTML tool, with no shared stock or reliable history.'),
    role: b('Desarrollador del sistema: backend, frontend, base de datos e integraciones.', 'System developer: backend, frontend, database and integrations.'),
    process: b('Monorepo con PWA, tienda y API, stock inmutable con funciones atómicas, roles granulares y pruebas contra Postgres real.', 'Monorepo with PWA, shop and API, immutable stock with atomic functions, granular roles and tests against a real Postgres.'),
    result: b('En desarrollo avanzado, todavía no está en producción.', 'In advanced development, not in production yet.'),
    note: b('Capturas con datos de prueba.', 'Screenshots use test data.'),
  },
  {
    n: '07', title: 'Yeti Hielo', folder: 'yeti',
    tag: b('PWA de pedidos y caja · Piloto', 'Orders and cash PWA · Pilot'),
    desc: b('Pedidos, cobros, caja y finanzas para una fábrica de hielo de Rivadavia, Mendoza. Pensada para el celular.', 'Orders, payments, cash and finance for an ice factory in Rivadavia, Mendoza. Built mobile-first.'),
    stack: 'React · Vite · Tailwind · Supabase (Postgres, RLS) · PWA',
    hero: 'desktop-inicio', phone: 'mobile-inicio',
    shots: [
      { f: 'desktop-inicio', cap: b('Inicio', 'Home') }, { f: 'desktop-pedidos', cap: b('Pedidos', 'Orders') }, { f: 'desktop-ventas', cap: b('Ventas', 'Sales') },
      { f: 'desktop-clientes', cap: b('Clientes', 'Customers') }, { f: 'desktop-freezers', cap: b('Freezers', 'Freezers') }, { f: 'mobile-inicio', cap: b('Inicio en celular', 'Mobile home') },
      { f: 'mobile-pedidos', cap: b('Pedidos en celular', 'Mobile orders') },
    ],
    problem: b('Gestionar clientes, pedidos, entregas, deudas y finanzas de una fábrica de hielo sin un sistema propio.', 'Managing customers, orders, deliveries, debts and finances for an ice factory without a dedicated system.'),
    role: b('Desarrollo full-stack del sistema.', 'Full-stack development of the system.'),
    process: b('Lógica crítica en funciones SQL atómicas con RLS, roles (dueño, repartidor, mostrador) e importación y exportación a Excel.', 'Critical logic in atomic SQL functions with RLS, roles (owner, driver, counter) and Excel import/export.'),
    result: b('En piloto.', 'In pilot.'),
    note: b('Capturas con datos de prueba.', 'Screenshots use test data.'),
  },
  {
    n: '08', title: 'Montecassino', folder: 'montecassino',
    tag: b('Propuesta de sitio web', 'Website proposal'),
    desc: b('Propuesta de sitio institucional para una fábrica familiar de conservas, pulpas y aceite de oliva de San Martín, Mendoza.', 'Website proposal for a family-run producer of preserves, pulps and olive oil in San Martín, Mendoza.'),
    stack: 'Astro (planificado) · Tailwind · SEO · Maqueta HTML',
    hero: 'home-desktop', phone: 'home-mobile',
    shots: [
      { f: 'home-desktop', cap: b('Inicio en escritorio', 'Home on desktop') }, { f: 'home-mobile', cap: b('Inicio en el celular', 'Home on mobile') },
      { f: 'propuesta-1', cap: b('Manual de marca: logos', 'Brand manual: logos') }, { f: 'propuesta-2', cap: b('Manual de marca', 'Brand manual') },
      { f: 'propuesta-3', cap: b('Manual de marca', 'Brand manual') }, { f: 'propuesta-4', cap: b('Manual de marca', 'Brand manual') },
    ],
    problem: b('La empresa no tiene un sitio que cuente su historia, sus marcas y sus productos ni que genere contactos.', 'The company has no site presenting its story, brands and products or generating leads.'),
    role: b('Diseño de la propuesta y la maqueta. El desarrollo es el paso siguiente.', 'Proposal and mockup design. Development is the next step.'),
    process: b('Relevamiento del material del cliente, estructura multipágina y prototipo visual en HTML.', 'Client material survey, multi-page structure and an HTML visual prototype.'),
    result: b('Propuesta con maqueta, a la espera de material del cliente. Todavía no hay sitio publicado.', 'Proposal with mockup, awaiting client material. No site is published yet.'),
    note: b('Fotos y marca del cliente, mostradas con su acuerdo.', 'Client photos and brand, shown with their consent.'),
  },
]

export const ABOUT = {
  role: b('Forward Deployed Engineer', 'Forward Deployed Engineer'),
  bio: [
    b('Soy desarrollador de Mendoza y busco incorporarme como Forward Deployed Engineer, con base full-stack y foco en automatizaciones e integración de inteligencia artificial. Me gusta resolver problemas reales de negocio: entender cómo se trabaja hoy, diseñar la solución y construirla de punta a punta.', 'I am a developer from Mendoza looking to join as a Forward Deployed Engineer, with a full-stack background and a focus on automation and AI integration. I like solving real business problems: understanding how things are done today, designing the solution and building it end to end.'),
    b('Mantengo sistemas en producción y me ocupo de lo que viene después: soporte, ajustes y mejoras. Prefiero trabajar codo a codo con quien usa el sistema: voy al problema, no al revés.', 'I maintain systems in production and take care of what comes after: support, adjustments and improvements. I prefer working side by side with the people who use the system: I go to the problem, not the other way around.'),
  ],
  edu: [
    { when: b('Egreso previsto 2027', 'Expected 2027'), t: b('Licenciatura en Sistemas de Información', 'B.Sc. in Information Systems'), d: b('Universidad Champagnat, Mendoza. Estudiante avanzado, cursando 5.º año. Una formación que trata el software como un sistema completo: cómo se diseña, se construye, se asegura, se mantiene y se gestiona como proyecto real.', 'Universidad Champagnat, Mendoza. Advanced student, currently in 5th year. An education that treats software as a complete system: how it is designed, built, secured, maintained and managed as a real project.') },
    { when: b('2023 — 2025', '2023 — 2025'), t: b('Analista Programador Universitario de Sistemas', 'University Systems Programmer Analyst'), d: b('Cursada completa, título intermedio de la Licenciatura. Fue la base técnica: programar, modelar datos, consultarlos, llevar un problema hasta una aplicación que funciona.', 'Completed coursework, the intermediate degree of the Licenciatura. It was the technical foundation: programming, modeling data, querying it, taking a problem all the way to a working application.') },
    { when: b('Idiomas', 'Languages'), t: b('Inglés B2', 'English B2'), d: b('Nivel declarado, sin certificado.', 'Self-declared level, no certificate.') },
  ],
  tech: [
    { t: b('Frontend', 'Frontend'), c: [T('React', 'react'), T('TypeScript', 'typescript'), T('Vite', 'vite'), T('Next.js', 'nextdotjs'), T('Tailwind CSS', 'tailwindcss')] },
    { t: b('Backend', 'Backend'), c: [T('FastAPI', 'fastapi'), T('Python', 'python'), T('Node.js', 'nodedotjs'), T('Java', 'openjdk'), T('Spring Boot', 'springboot'), T('PHP', 'php')] },
    { t: b('Datos', 'Data'), c: [T('MongoDB', 'mongodb'), T('PostgreSQL', 'postgresql'), T('Supabase', 'supabase'), T('SQL')] },
    { t: b('Automatización e IA', 'Automation and AI'), c: [T('n8n', 'n8n'), T('Make', 'make'), T('OpenAI API'), T('Prompts'), T('WhatsApp', 'whatsapp')] },
    { t: b('Infra y pagos', 'Infra and payments'), c: [T('Docker', 'docker'), T('EasyPanel'), T('Vercel', 'vercel'), T('Git', 'git'), T('GitHub', 'github'), T('Mercado Pago', 'mercadopago'), T('ARCA')] },
    { t: b('Oficina y datos', 'Office and data'), c: [T('Excel'), T('Power Query'), T('SAP ERP', 'sap'), T('Power Automate'), T('Microsoft 365')] },
  ],
  skills: [
    { l: b('Desarrollo full-stack', 'Full-stack development'), v: b('Intermedio alto', 'Upper intermediate'), lv: 4 },
    { l: b('Arquitectura multi-tenant', 'Multi-tenant architecture'), v: b('Intermedio alto', 'Upper intermediate'), lv: 4 },
    { l: b('Integraciones y APIs REST', 'Integrations and REST APIs'), v: b('Intermedio alto', 'Upper intermediate'), lv: 4 },
    { l: b('Automatización con IA', 'AI automation'), v: b('Intermedio alto', 'Upper intermediate'), lv: 4 },
    { l: b('Diseño UX/UI e implementación', 'UX/UI design and implementation'), v: b('Intermedio', 'Intermediate'), lv: 3 },
    { l: b('Análisis de datos', 'Data analysis'), v: b('Intermedio', 'Intermediate'), lv: 3 },
  ],
  soft: [
    b('Resolución de problemas de negocio', 'Business problem solving'), b('Ownership de punta a punta', 'End-to-end ownership'), b('Comunicación con clientes', 'Client communication'),
    b('Aprendizaje continuo', 'Continuous learning'), b('Autonomía', 'Autonomy'), b('Trabajo en equipo', 'Teamwork'),
  ],
  exp: [
    { when: b('10/2025 — actualidad', '10/2025 — present'), t: 'ECOGAS', r: b('Pasante de analista de datos · Presencial, Mendoza', 'Data analyst intern · On-site, Mendoza'), d: b('Gestión y administración de datos operativos y administrativos: reportes periódicos para seguir indicadores, control de procesos y validaciones y cruces de información. Opero SAP ERP para consultar y actualizar estados, y trabajo con Excel, Power Query y Power Automate dentro de Microsoft 365.', 'Management of operational and administrative data: periodic reports to track KPIs, process control, validations and cross-checks. I use SAP ERP to query and update statuses, and work with Excel, Power Query and Power Automate within Microsoft 365.') },
    { when: b('01/2025 — actualidad', '01/2025 — present'), t: b('Automatización de procesos e IA', 'Process automation and AI'), r: b('Freelance · Remoto', 'Freelance · Remote'), d: b('Diseño e implemento flujos automatizados para atención al cliente, ventas, asistentes personales y gestión de contenido, integrando APIs, bases de datos y modelos de IA. Incluye un agente de IA multimensaje para ventas y atención, conectado a Chatwoot, Redis y una base de datos, que procesa mensajes multimodales y concatena conversaciones.', 'I design and implement automated flows for customer service, sales, personal assistants and content management, integrating APIs, databases and AI models. Includes a multi-message AI agent for sales and support, connected to Chatwoot, Redis and a database, handling multimodal messages and concatenating conversations.') },
    { when: b('01/2025 — 06/2025', '01/2025 — 06/2025'), t: 'Habitium', r: b('Técnico de automatización · Remoto, Mallorca (España) · Jornada parcial', 'Automation technician · Remote, Mallorca (Spain) · Part-time'), d: b('Desarrollo y mantenimiento de automatizaciones de procesos con flujos en n8n.', 'Development and maintenance of process automations with n8n flows.') },
    { when: b('07/2024 — 01/2025', '07/2024 — 01/2025'), t: 'Argentina Pura / Estudio Brandi', r: b('Desarrollador WordPress · Remoto · Jornada parcial', 'WordPress developer · Remote · Part-time'), d: b('Sitio web a medida para un estudio de arquitectura: theme propio, tipos de contenido personalizados y efectos visuales, con foco en SEO. WordPress, Elementor, PHP, JavaScript y CSS.', 'Custom website for an architecture studio: custom theme, custom content types and visual effects, with an SEO focus. WordPress, Elementor, PHP, JavaScript and CSS.') },
  ],
}

export const STEPS = [
  { n: '01', t: b('Diagnóstico', 'Discovery'), d: b('Me siento con quien usa el sistema y relevo cómo se trabaja hoy: planillas, mensajes, cuaderno, herramientas.', 'I sit with whoever will use the system and map how work is done today: spreadsheets, messages, notebooks, tools.'), out: b('Mapa del proceso y alcance acordado', 'Process map and agreed scope') },
  { n: '02', t: b('Diseño del sistema', 'System design'), d: b('Defino el modelo de datos, los roles y las reglas del negocio antes de dibujar pantallas.', 'I define the data model, roles and business rules before drawing screens.'), out: b('Modelo de datos y prototipo', 'Data model and prototype') },
  { n: '03', t: b('Desarrollo e integración', 'Build and integrate'), d: b('Desarrollo full-stack por entregas cortas que el cliente puede probar, con pagos, facturación y WhatsApp donde haga falta.', 'Full-stack development in short deliveries the client can test, with payments, invoicing and WhatsApp where needed.'), out: b('Versiones probables cada pocos días', 'Testable versions every few days') },
  { n: '04', t: b('Puesta en producción', 'Go live'), d: b('Despliegue, backups, carga inicial de datos y capacitación del equipo con el sistema real.', 'Deployment, backups, initial data load and team training on the real system.'), out: b('Sistema en producción y equipo capacitado', 'Live system and trained team') },
  { n: '05', t: b('Soporte y mejora', 'Support and iteration'), d: b('Ajustes a medida según el uso real y nuevas funciones sin frenar la operación.', 'Tailored adjustments based on real use and new features without stopping operations.'), out: b('Mejoras continuas con el sistema en uso', 'Continuous improvements while in use') },
]

export const CONTACT = {
  email: 'narvaezjuanchi15@gmail.com',
  wa: { label: '+54 9 2612 509164', href: 'https://wa.me/5492612509164' },
  linkedin: { label: 'linkedin.com/in/juan-narvaez-1a38aa253', href: 'https://www.linkedin.com/in/juan-narvaez-1a38aa253/' },
  github: { label: 'github.com/EnterShift15', href: 'https://github.com/EnterShift15' },
  upwork: { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01a8336962e493d4fd' },
  cv: '/assets/CV_JuanNarvaez.pdf',
}
