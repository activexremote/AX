// ══════════════════════════════════════════════════════════
//  ActiveXRemote | 45 MIN CHALLENGES
//  Learn something. Build something. Launch something.
//
//  El registro ÚNICO de la línea. De aquí salen el marketplace, la página de
//  cada challenge, las ofertas de Stripe (y su script de alta), el sitemap y
//  los nombres del panel. Lanzar uno nuevo es cambiar su `status` a
//  "disponible" y darle un vídeo en components/challenges/videos.
//
//  Todos siguen el mismo formato —es lo que hace que «45 MIN CHALLENGE» sea
//  una categoría reconocible y no veinte cursos sueltos—:
//
//    00–05  El objetivo       qué vamos a construir y con qué
//    05–10  Preparación       cuentas, recursos y configuración
//    10–35  Workshop          la construcción, paso a paso
//    35–40  Optimización      buenas prácticas y errores habituales
//    40–45  Resultado final   comprobación, publicación y siguiente paso
//
//  Y todos entregan tres cosas: un RESULTADO (algo construido), una PLANTILLA
//  (reutilizable) y un CHECKLIST (para implementarlo).
// ══════════════════════════════════════════════════════════

export type ChallengeCategory = "business" | "growth" | "ai" | "remote" | "career" | "visibility" | "hiring" | "remotelife" | "social" | "email" | "workplace" | "ecommerce" | "support" | "comms" | "documents";

/** Las dos líneas: Founder (crear y hacer crecer un negocio) y Professional (conseguir empleo en remoto). */
export type ChallengeTrack = "founder" | "professional" | "agents";
export const TRACK_OF: Record<ChallengeCategory, ChallengeTrack> = {
  business: "founder",
  growth: "founder",
  ai: "founder",
  remote: "founder",
  career: "professional",
  visibility: "professional",
  hiring: "professional",
  remotelife: "professional",
  social: "agents",
  email: "agents",
  workplace: "agents",
  ecommerce: "agents",
  support: "agents",
  comms: "agents",
  documents: "agents",
};

export type Challenge = {
  /** Número en el catálogo: 1..20 Founder, 21..40 Professional, 41..62 AI Automation. */
  n: number;
  /** Segmento de URL y clave en Supabase (`challenge_access.challenge`). */
  slug: string;
  category: ChallengeCategory;
  title: string;
  title_en: string;
  /** «Qué consigues en 45 minutos». */
  outcome: string;
  outcome_en: string;
  /** Herramientas que se tocan, por orden de aparición. */
  tools: string[];
  /** Puesto en el lanzamiento (los 8 primeros). Sin valor: más adelante. */
  launch?: number;
  status: "disponible" | "proximamente";
  /** Dificultad (LEVELS). */
  level: ChallengeLevel;
  /** Los tres entregables, en una línea cada uno. Sólo los disponibles. */
  delivers?: { result: string; template: string; checklist: string };
};

/**
 * El challenge gratuito: se ve entero gratis, pero sólo con cuenta. Es la
 * puerta de entrada (registro) y por eso no tiene precio ni oferta en Stripe.
 */
export const FREE_CHALLENGE = "valida-tu-idea";
export function isFreeChallenge(slug: string): boolean {
  return slug === FREE_CHALLENGE;
}

/** Lo que dura cada challenge, en minutos (el formato «45 MIN»). */
export const MIN_POR_CHALLENGE = 45;
/** Minutos de contenido de todos los challenges juntos: lo que trae el pase. */
export function minutosTotales(): number {
  return nDisponibles() * MIN_POR_CHALLENGE;
}

/** Precio de un challenge suelto, en céntimos. Igual para todos. */
export const CHALLENGE_PRICE_CENTS = 2999;
/** Cuota mensual del pase de UN dispositivo (el ordenador), en céntimos. */
export const PASS_PRICE_CENTS = 7999;
/** Cuota mensual del pase de DOS dispositivos (ordenador + móvil). */
export const PASS_PLUS_PRICE_CENTS = 9999;
/** Clave de la oferta del pase de un dispositivo (pedido y Stripe). */
export const PASS_OFFER = "challenges-pass";
/** Clave de la oferta del pase de dos dispositivos. */
export const PASS_PLUS_OFFER = "challenges-pass-plus";

/**
 * Los dos pases y cuántos dispositivos abre cada uno.
 *
 * El pase se ata a dispositivos concretos, no a la cuenta: una cuenta
 * compartida no sirve de nada si sólo se abre en el ordenador de quien paga.
 * El suelto no se limita: es una compra pequeña y para una persona.
 */
export type PassPlan = "pc" | "pc_movil";
export const PASSES: Record<string, { plan: PassPlan; priceCents: number; devices: { pc: number; movil: number } }> = {
  [PASS_OFFER]: { plan: "pc", priceCents: PASS_PRICE_CENTS, devices: { pc: 1, movil: 0 } },
  [PASS_PLUS_OFFER]: { plan: "pc_movil", priceCents: PASS_PLUS_PRICE_CENTS, devices: { pc: 1, movil: 1 } },
};

/**
 * Lo que nos cobra Stripe por un pago con tarjeta europea estándar: 1,5 % +
 * 0,25 €. Se suma al cambio de plan (y sólo ahí) para que pasar al pase con
 * móvil no nos cueste dinero. Si cambia la tarifa de Stripe, se cambia aquí.
 */
export const STRIPE_FEE = { pct: 0.015, fixedCents: 25 } as const;

/**
 * Lo que hay que cobrar para que, después de la comisión, nos queden
 * `cents`. No es `cents × 1,5 %`: la comisión también se aplica sobre la
 * propia comisión, así que se despeja: total = (neto + fijo) / (1 − %).
 */
export function withStripeFee(cents: number): { total: number; fee: number } {
  if (cents <= 0) return { total: 0, fee: 0 };
  const total = Math.ceil((cents + STRIPE_FEE.fixedCents) / (1 - STRIPE_FEE.pct));
  return { total, fee: total - cents };
}

export function isPassOffer(offer: string | null | undefined): boolean {
  return Boolean(offer && offer in PASSES);
}
/** Clave del pase en el enum `course_key`. */
export const PASS_COURSE = "challenges";

export const CATEGORIES: Record<ChallengeCategory, { label: string; short: string; short_en: string; color: string }> = {
  business: { label: "Business & Entrepreneurship", short: "Negocio", short_en: "Business", color: "#5b4bf5" },
  growth: { label: "Marketing, Sales & Growth", short: "Growth", short_en: "Growth", color: "#e4462f" },
  ai: { label: "AI & Automation", short: "IA", short_en: "AI", color: "#0f9d8a" },
  remote: { label: "Remote Business & Global Operations", short: "Remote", short_en: "Remote", color: "#d97706" },
  // Professional: las cuatro fases del curso Remote Professional.
  career: { label: "Career Strategy", short: "Estrategia", short_en: "Strategy", color: "#2563eb" },
  visibility: { label: "Get Found & Apply", short: "Visibilidad", short_en: "Get found", color: "#db2777" },
  hiring: { label: "Interviews & Offers", short: "Entrevistas", short_en: "Interviews", color: "#65a30d" },
  remotelife: { label: "Remote Work & Life", short: "Vida remota", short_en: "Remote life", color: "#0891b2" },
  // AI Automation & Intelligent Agents: agentes y automatizaciones con IA que funcionan.
  social: { label: "Social Media Automation", short: "Redes sociales", short_en: "Social media", color: "#e11d48" },
  email: { label: "Email Automation", short: "Email", short_en: "Email", color: "#0ea5e9" },
  workplace: { label: "Workplace Automation", short: "Trabajo en equipo", short_en: "Workplace", color: "#8b5cf6" },
  ecommerce: { label: "E-commerce Automation", short: "E-commerce", short_en: "E-commerce", color: "#16a34a" },
  support: { label: "Website & Customer Support", short: "Atención al cliente", short_en: "Support", color: "#f59e0b" },
  comms: { label: "Advanced Communication", short: "Voz, SMS y omnicanal", short_en: "Voice & SMS", color: "#14b8a6" },
  documents: { label: "AI Document Management", short: "Documentos", short_en: "Documents", color: "#6366f1" },
};

/**
 * Dificultad: lo que hace falta saber para terminarlo en 45 minutos.
 *  1 · Inicial: sin código ni claves de API, con herramientas de interfaz y plantillas.
 *  2 · Intermedio: conectas varias herramientas, dominios, píxeles o automatizaciones sin código con claves de API.
 *  3 · Avanzado: APIs con aprobación, webhooks, código o despliegue.
 */
export type ChallengeLevel = 1 | 2 | 3;
export const LEVELS: Record<ChallengeLevel, { label: string; label_en: string; hint: string; hint_en: string }> = {
  1: { label: "Inicial", label_en: "Beginner", hint: "Sin código ni claves de API", hint_en: "No code, no API keys" },
  2: { label: "Intermedio", label_en: "Intermediate", hint: "Conectas herramientas y automatizaciones sin código", hint_en: "You connect tools and no-code automations" },
  3: { label: "Avanzado", label_en: "Advanced", hint: "APIs, webhooks, código o despliegue", hint_en: "APIs, webhooks, code or deployment" },
};

/** Los cinco bloques del formato, con su minuto de inicio y fin. */
export const FORMAT = [
  { key: "objetivo", from: 0, to: 5, title: "El objetivo", title_en: "The goal", body: "Qué vamos a construir y qué herramientas necesitamos.", body_en: "What we'll build and which tools we need." },
  { key: "preparacion", from: 5, to: 10, title: "Preparación", title_en: "Set-up", body: "Configuración inicial y recursos necesarios.", body_en: "Initial set-up and resources." },
  { key: "workshop", from: 10, to: 35, title: "Workshop", title_en: "Workshop", body: "Construcción práctica paso a paso, compartiendo pantalla.", body_en: "Hands-on build, step by step, screen shared." },
  { key: "optimizacion", from: 35, to: 40, title: "Optimización", title_en: "Optimisation", body: "Buenas prácticas, errores habituales y mejoras.", body_en: "Best practices, common mistakes and improvements." },
  { key: "resultado", from: 40, to: 45, title: "Resultado final", title_en: "Final result", body: "Comprobación, publicación y próximos pasos.", body_en: "Testing, publishing and next steps." },
] as const;

export type FormatKey = (typeof FORMAT)[number]["key"];

export const CHALLENGES: readonly Challenge[] = [
  // ── 1. Business & Entrepreneurship ──
  {
    n: 1, slug: "valida-tu-idea", category: "business", status: "disponible", level: 1,
    title: "De una idea a un negocio: valida tu idea en 45 minutos",
    title_en: "From idea to business: validate your idea in 45 minutes",
    outcome: "Identificar un problema, definir tu cliente y validar si alguien estaría dispuesto a pagar.",
    outcome_en: "Pin down a problem, define your customer and test whether anyone would pay.",
    tools: ["ChatGPT", "Google Ads Keyword Planner", "Fathom", "Tally", "Netlify Drop"],

    delivers: {
      result: "Tu sistema de validación en marcha: demanda medida, entrevistas agendadas, encuesta y preventa con pago publicadas.",
      template: "Cuadro de mando .xlsx de 9 pestañas, guion de entrevista, lienzo y tarjetas de experimento, landing de preventa y prompts.",
      checklist: "Matriz de riesgo, demanda y CPC, escucha, entrevistas, encuesta con campos ocultos, preventa, economía unitaria, criterios y RGPD.",
    },
  },
  {
    n: 2, slug: "landing-page", category: "business", status: "disponible", level: 2, launch: 1,
    title: "Construye tu landing page en 45 minutos",
    title_en: "Build your landing page in 45 minutes",
    outcome: "Crear una landing con IA, publicarla y conectarla con Analytics, píxeles y formularios.",
    outcome_en: "Create a landing page with AI, publish it and connect Analytics, pixels and forms.",
    tools: ["Claude", "Framer", "Cal.com", "Google Tag Manager", "Google Analytics 4"],
    delivers: {
      result: "Tu landing publicada en Framer, con formulario, reserva en Cal.com y cada paso medido con consentimiento.",
      template: "Framework de copy de 7 bloques, 5 prompts para Claude, plantilla web, plan de medición y embudo en Excel.",
      checklist: "36 comprobaciones: mensaje, formulario, GTM, GA4, Meta, Consent Mode v2, UTM, rendimiento y dominio.",
    },
  },
  {
    n: 3, slug: "precios-servicios", category: "business", status: "disponible", level: 1, launch: 5,
    title: "Pon precio a tus servicios como un profesional",
    title_en: "Price your services like a pro",
    outcome: "Crear tres niveles de precios, calcular márgenes y definir tu oferta comercial.",
    outcome_en: "Build three price tiers, work out margins and shape your offer.",
    tools: ["Google Sheets", "ChatGPT", "PandaDoc", "Stripe", "Netlify Drop"],

    delivers: {
      result: "Tu coste por hora, tres niveles con margen probado y una propuesta que se firma y se cobra online.",
      template: "Modelo de precios en Excel (6 pestañas), propuesta en Word, guion de objeciones, prompts y página de precios.",
      checklist: "Sueldo bruto, horas reales, coste por hora, tareas, margen, prueba de estrés, oferta, propuesta, señal y envío.",
    },
  },
  {
    n: 4, slug: "producto-digital", category: "business", status: "disponible", level: 1,
    title: "Crea tu primer producto digital en 45 minutos",
    title_en: "Create your first digital product in 45 minutes",
    outcome: "Diseñar un producto digital, estructurar su contenido y preparar su comercialización.",
    outcome_en: "Design a digital product, structure its content and get it ready to sell.",
    tools: ["Notion", "Canva", "Gumroad", "Kit"],

    delivers: {
      result: "Tu plantilla de Notion con 4 bases relacionadas, a la venta en Gumroad con dos versiones y entrega automática.",
      template: "Bases de Notion importables, hoja de precio y lanzamiento, ficha de producto, guía visual y emails.",
      checklist: "Promesa, precio, relaciones, vistas, duplicado, visuales, página de venta, entrega, lista y compra de prueba.",
    },
  },
  {
    n: 5, slug: "business-plan-ia", category: "business", status: "disponible", level: 1, launch: 7,
    title: "Construye tu Business Plan con IA en 45 minutos",
    title_en: "Build your business plan with AI in 45 minutes",
    outcome: "Generar un plan de negocio con modelo de ingresos, costes, mercado y previsiones.",
    outcome_en: "Generate a business plan with revenue model, costs, market and forecasts.",
    tools: ["Claude", "Google Sheets", "Gamma", "INE"],

    delivers: {
      result: "Tu plan de 11 secciones con modelo financiero a 24 meses, tres escenarios, unit economics y one-pager.",
      template: "Modelo .xlsx de 7 pestañas, plantilla .docx del plan, proyecto de Claude con 9 prompts y registro de hipótesis.",
      checklist: "Fuentes, SOM de abajo arriba, cero números a mano, LTV/CAC, caja mínima, hipótesis y entrega.",
    },
  },
  // ── 2. Marketing, Sales & Growth ──
  {
    n: 6, slug: "primeros-100-leads", category: "growth", status: "disponible", level: 2, launch: 3,
    title: "Consigue tus primeros 100 leads con IA",
    title_en: "Get your first 100 leads with AI",
    outcome: "Construir un sistema para encontrar prospectos, enriquecer contactos y generar una base comercial.",
    outcome_en: "Build a system to find prospects, enrich contacts and grow a sales list.",
    tools: ["Apollo", "Clay", "ZeroBounce", "Google Sheets", "HubSpot"],

    delivers: {
      result: "100 leads verificados, puntuados de 0 a 100 y en tu CRM, con su señal de compra.",
      template: "Hoja de puntuación con dashboard, CSV para HubSpot, prompts de Clay, plantilla de interés legítimo y playbook.",
      checklist: "Filtros, créditos, cascada, IA probada, 100 % valid, tiers, supresión, HubSpot y RGPD.",
    },
  },
  {
    n: 7, slug: "sistema-ventas-automatizado", category: "growth", status: "disponible", level: 2,
    title: "Crea tu primer sistema de ventas automatizado",
    title_en: "Create your first automated sales system",
    outcome: "Configurar un funnel desde la captación hasta el seguimiento comercial.",
    outcome_en: "Set up a funnel from capture to sales follow-up.",
    tools: ["HubSpot", "Cal.com", "Make", "Google Workspace"],

    delivers: {
      result: "Tu embudo funcionando solo: formulario con scoring, CRM, email con reserva rellenada, etapa que se mueve sola y seguimiento.",
      template: "Hoja del embudo y créditos, SOP módulo a módulo, emails y fórmulas de Make, CSV para HubSpot y landing con Cal.com.",
      checklist: "Propiedades, pipeline, consentimiento, Cal.com y webhook, 3 escenarios, DNS y prueba completa.",
    },
  },
  {
    n: 8, slug: "meta-ads", category: "growth", status: "disponible", level: 2, launch: 8,
    title: "Lanza tu primera campaña de publicidad en Meta Ads",
    title_en: "Launch your first Meta Ads campaign",
    outcome: "Crear una campaña, configurar conversiones, instalar el píxel y publicar anuncios.",
    outcome_en: "Create a campaign, set up conversions, install the pixel and publish ads.",
    tools: ["Biblioteca de anuncios de Meta", "Meta Ads Manager", "Administrador de eventos de Meta", "Stape", "Canva"],

    delivers: {
      result: "Tu campaña de clientes potenciales publicada, con píxel con consentimiento, API de conversiones, tope de gasto y regla de freno.",
      template: "Plan de medios en Excel, landing con píxel y RGPD, brief creativo con matriz de pruebas, playbook en PDF y prompts.",
      checklist: "CPL objetivo, tope, consentimiento, API de conversiones, deduplicación, dominio, creatividades, UTM, DSA y freno.",
    },
  },
  {
    n: 9, slug: "linkedin-b2b", category: "growth", status: "disponible", level: 1,
    title: "LinkedIn B2B: consigue tus primeros 20 clientes potenciales",
    title_en: "LinkedIn B2B: land your first 20 prospects",
    outcome: "Optimizar tu perfil, identificar decisores y preparar una secuencia de prospección.",
    outcome_en: "Optimise your profile, find decision-makers and prepare an outreach sequence.",
    tools: ["LinkedIn Sales Navigator", "ChatGPT", "HubSpot CRM", "Google Sheets"],

    delivers: {
      result: "Perfil optimizado, 20 decisores puntuados en tu CRM y tus primeras 5 invitaciones enviadas a mano.",
      template: "Hoja de prospección con puntuación y embudo, playbook, prompts de proyecto, CSV para HubSpot, calendario de contenido y portada.",
      checklist: "Titular, perfil, proyecto de IA, búsquedas guardadas, lista de 20, secuencia, primeras 5, CRM y rutina.",
    },
  },
  {
    n: 10, slug: "newsletter", category: "growth", status: "disponible", level: 2,
    title: "Crea una newsletter profesional desde cero",
    title_en: "Create a professional newsletter from scratch",
    outcome: "Configurar una plataforma, crear una plantilla y preparar tu primera campaña de email marketing.",
    outcome_en: "Set up a platform, design a template and prepare your first email campaign.",
    tools: ["Beehiiv", "Canva", "Netlify Drop", "mail-tester"],

    delivers: {
      result: "Tu newsletter en Beehiiv con doble confirmación, página de suscripción propia y el primer número programado con nota de entrega ≥ 9/10.",
      template: "Modelo de crecimiento en Excel, playbook en Word, página de suscripción en ZIP, calendario editorial en CSV y prompt del editor.",
      checklist: "Promesa, remitente, doble confirmación, texto legal, página, bienvenida, plantilla, prueba de entrega, programación y métricas.",
    },
  },
  // ── 3. AI & Automation ──
  {
    n: 11, slug: "agente-ia", category: "ai", status: "disponible", level: 2, launch: 2,
    title: "Construye tu primer agente de IA para tu negocio",
    title_en: "Build your first AI agent for your business",
    outcome: "Crear un agente que realice una tarea concreta utilizando tus propios documentos e instrucciones.",
    outcome_en: "Create an agent that does one concrete task using your own documents and instructions.",
    tools: ["Claude", "Google Drive", "Google Sheets", "Claude Console"],

    delivers: {
      result: "Tu agente de presupuestos en Claude, con fuentes en Drive y una skill que calcula, probado con 20 casos.",
      template: "Hoja de tarifas con calculadora, base de conocimiento, instrucciones XML, skill en ZIP, batería de pruebas y CSV para la Console.",
      checklist: "Tarea, código activado, fuentes versionadas, calculadora, instrucciones, Drive, skill, batería ≥ 90 %, versiones y revisión humana.",
    },
  },
  {
    n: 12, slug: "make-chatgpt", category: "ai", status: "disponible", level: 2, launch: 6,
    title: "Automatiza tu empresa con Make y ChatGPT",
    title_en: "Automate your business with Make and ChatGPT",
    outcome: "Crear un flujo que conecte formularios, emails, bases de datos y herramientas de IA.",
    outcome_en: "Build a flow that connects forms, email, databases and AI tools.",
    tools: ["Make", "OpenAI API", "Airtable", "Tally", "Gmail"],

    delivers: {
      result: "Tu flujo en producción: Tally → OpenAI con JSON Schema → Airtable → borrador en Gmail y aviso de leads calientes.",
      template: "Blueprint importable de Make, prompt de sistema con rúbrica, esquema JSON, tabla de Airtable, banco de pruebas, calculadora y SOP.",
      checklist: "Límites de gasto, webhook, map(), salida estricta, router con filtros, gestor de errores, pruebas, RGPD y activación.",
    },
  },
  {
    n: 13, slug: "web-con-ia", category: "ai", status: "disponible", level: 2,
    title: "Crea una web profesional con IA sin saber programar",
    title_en: "Create a professional website with AI, no code",
    outcome: "Construir, personalizar y publicar una web funcional utilizando herramientas no-code.",
    outcome_en: "Build, customise and publish a working site with no-code tools.",
    tools: ["Lovable", "Supabase", "Cloudflare", "Umami"],

    delivers: {
      result: "Tu web de seis páginas en tu dominio, con formulario a una base de datos segura y medición sin cookies.",
      template: "Planificador .xlsx, plantilla web .zip, SQL con RLS, prompts de Lovable en orden y SOP de publicación.",
      checklist: "Dominio y DNS, RLS y claves, formulario, SEO técnico, Umami, Security scan, móvil y PageSpeed.",
    },
  },
  {
    n: 14, slug: "marketing-con-ia", category: "ai", status: "disponible", level: 1,
    title: "Tu departamento de marketing con IA en 45 minutos",
    title_en: "Your AI marketing department in 45 minutes",
    outcome: "Crear un sistema que genere ideas, copies, publicaciones y calendarios de contenido.",
    outcome_en: "Create a system that generates ideas, copy, posts and content calendars.",
    tools: ["Claude", "Notion", "Canva", "Buffer"],

    delivers: {
      result: "Un mes de contenido escrito con tu voz, diseñado, programado en Buffer y medido por pilar.",
      template: "Guía de voz, instrucciones del proyecto de IA, CSV de Notion y Canva y hoja con UTM, métricas y dashboard.",
      checklist: "Voz, proyecto, mezcla, ICE, revisión, Notion, plantilla, UTM, cola programada y cumplimiento.",
    },
  },
  {
    n: 15, slug: "automatiza-administracion", category: "ai", status: "disponible", level: 2,
    title: "Automatiza tu administración: facturas, emails y documentos",
    title_en: "Automate your admin: invoices, email and documents",
    outcome: "Construir un flujo para organizar documentos, procesar información y automatizar tareas administrativas.",
    outcome_en: "Build a flow to organise documents, process data and automate admin tasks.",
    tools: ["Gmail", "Make", "Gemini API", "Google Drive", "Google Sheets"],

    delivers: {
      result: "Tus facturas de proveedor leídas por IA, archivadas por trimestre y apuntadas en un registro que se comprueba solo, con un borrador semanal para tu gestoría.",
      template: "Registro .xlsx con control y resumen trimestral, 5 facturas de prueba, prompt + esquema JSON, SOP de los dos escenarios de Make y kit de emails para la gestoría.",
      checklist: "Cuentas, Drive por trimestres, registro, filtro, prompt validado, router, nombres, duplicados, programación y resumen semanal.",
    },
  },
  // ── 4. Remote Business & Global Operations ──
  {
    n: 16, slug: "coste-equipo-remoto", category: "remote", status: "disponible", level: 1, launch: 4,
    title: "Cuánto cuesta realmente contratar un equipo remoto",
    title_en: "What a remote team really costs",
    outcome: "Crear una calculadora de costes laborales por país, incluyendo salarios, contratación y costes operativos.",
    outcome_en: "Build a per-country labour cost calculator: salaries, hiring and running costs.",
    tools: ["Calculadora de costes de Deel", "Google Sheets", "Wise Business"],

    delivers: {
      result: "Tu modelo de coste real del equipo remoto, por persona y país, con escenarios, flujo de caja y % del presupuesto.",
      template: "Excel de seis pestañas con fórmulas, roles en CSV, matriz contractor o empleo, solicitud de presupuesto de EOR y prompt de auditoría.",
      checklist: "Supuestos con fuente, cargas, fórmulas, operativos, divisa, modalidad, cuota real, escenarios, presupuesto y confirmación.",
    },
  },
  {
    n: 17, slug: "talento-internacional", category: "remote", status: "disponible", level: 1,
    title: "Contrata talento internacional sin abrir una oficina",
    title_en: "Hire international talent without opening an office",
    outcome: "Entender las opciones de contratación internacional y configurar un proceso de incorporación utilizando Deel.",
    outcome_en: "Understand international hiring options and set up onboarding with Deel.",
    tools: ["Deel", "Google Sheets", "Notion"],

    delivers: {
      result: "Dos contrataciones internacionales listas para firmar: modalidad decidida, coste real calculado y plan de 30 días en Notion.",
      template: "Calculadora de coste con fórmulas, test de clasificación y matriz de modalidad, contrato orientativo con SOW, plan importable y fichas de país.",
      checklist: "Ficha, test, coste contrastado, organización, contratos de contractor y EOR, invitaciones, Notion, fiscalidad en España y bienvenida.",
    },
  },
  {
    n: 18, slug: "primer-equipo-remoto", category: "remote", status: "disponible", level: 1,
    title: "Construye tu primer equipo remoto: roles, salarios y estructura",
    title_en: "Build your first remote team: roles, pay and structure",
    outcome: "Diseñar un organigrama inicial, definir responsabilidades y establecer bandas salariales.",
    outcome_en: "Design a first org chart, define responsibilities and set salary bands.",
    tools: ["Miro", "Calculadora salarial Hays", "Google Sheets", "Deel"],

    delivers: {
      result: "Tu primer equipo remoto diseñado: organigrama por roles, bandas por zona, coste real y plan de 12 meses.",
      template: "Modelo en Excel de 8 pestañas, inventario y organigrama en CSV, fichas de rol, política retributiva con anuncio y prompts.",
      checklist: "Inventario, organigrama, fichas, benchmark, bandas, compa-ratio, coste, plan, escenarios y oferta transparente.",
    },
  },
  {
    n: 19, slug: "empresa-internacional", category: "remote", status: "disponible", level: 1,
    title: "Abre tu empresa internacional: elige el país adecuado",
    title_en: "Open your international company: choose the right country",
    outcome: "Comparar jurisdicciones según fiscalidad, costes, estructura societaria y necesidades operativas.",
    outcome_en: "Compare jurisdictions by tax, cost, corporate structure and operating needs.",
    tools: ["ChatGPT", "Google Sheets", "Wise Business", "PAE electrónico (CIRCE)"],

    delivers: {
      result: "Tu país elegido con una matriz ponderada, el coste a 3 años, tres escenarios y cada dato con su fuente oficial.",
      template: "Hoja con fórmulas, prompts de investigación, 18 fuentes oficiales, rutas de constitución en 4 países y guion para la asesoría.",
      checklist: "Tres capas, pesos, fuentes con fecha, presupuestos reales, doble cumplimiento, coste, matriz, escenarios, banca y reunión.",
    },
  },
  {
    n: 20, slug: "gestion-empresa-remota", category: "remote", status: "disponible", level: 2,
    title: "Crea tu sistema de gestión de una empresa remota",
    title_en: "Create your remote company operating system",
    outcome: "Configurar un workspace con tareas, responsables, documentación, reuniones y seguimiento de objetivos.",
    outcome_en: "Set up a workspace with tasks, owners, docs, meetings and goal tracking.",
    tools: ["Notion", "Slack", "Loom", "Zapier", "Google Sheets"],

    delivers: {
      result: "El sistema operativo de tu empresa remota funcionando: Notion con tareas, OKR, reuniones y decisiones; Slack con rituales; avisos automáticos.",
      template: "Espacio de Notion importable, hoja de solape y coste de reuniones, tracker de OKR con fórmulas, manual del equipo, SOP de rituales y prompts.",
      checklist: "Solape, importación, tareas con dueño, OKR, manual, decisiones, canales, rituales, automatizaciones y coste de reuniones.",
    },
  },
  // ── 5. Professional · Career Strategy ──
  {
    n: 21, slug: "mapa-mercado-remoto", category: "career", status: "disponible", level: 1,
    title: "Mapa del mercado remoto: qué roles pagan más y qué empresas te contratan desde tu país",
    title_en: "Remote job market map: which roles pay most and which companies hire from your country",
    outcome: "Filtrar ofertas remotas por país admitido, cruzar sueldos públicos y salir con 30 empresas objetivo priorizadas.",
    outcome_en: "Filter remote jobs by allowed country, cross public salary data and finish with 30 prioritised target companies.",
    tools: ["LinkedIn Jobs", "Levels.fyi", "Wellfound", "Claude", "Google Sheets"],

    delivers: {
      result: "Tus roles ordenados por lo que pagan, dos búsquedas remotas con alerta y 30 empresas que te contratan desde tu país, priorizadas.",
      template: "Hoja de mapa con sueldos y puntuación, búsquedas de LinkedIn y X-ray, guía de ofertas remotas, prompts de Claude, fuentes y gráfico.",
      checklist: "Ficha, sueldos por rol, vara de medir, búsquedas con alerta, semáforo, 40 candidatas, Claude, top 30 y rutina.",
    },
  },
  {
    n: 22, slug: "sueldo-neto-remoto", category: "career", status: "disponible", level: 1,
    title: "Tu sueldo objetivo y lo que te queda neto: empleado, EOR o contractor",
    title_en: "Your target salary and what you actually take home: employee, EOR or contractor",
    outcome: "Calcular tu rango de mercado y comparar el neto real como empleado vía EOR, autónomo o contractor en tu país.",
    outcome_en: "Work out your market range and compare real take-home pay as an EOR employee, freelancer or contractor in your country.",
    tools: ["Levels.fyi", "Glassdoor", "Deel", "Wise", "Google Sheets"],

    delivers: {
      result: "Tu rango de mercado con ancla y mínimo, tu neto real como empleado vía EOR y como contractor, y la cifra exacta que vas a decir.",
      template: "Hoja con nómina, coste EOR, autónomo, comparativa, divisa y otro país; tablas fiscales con fuentes, guion de cifra, checklist y gráfico.",
      checklist: "Rango, tres cifras, brutos anuales, neto de empleado, coste EOR, neto de contractor, suelo y techo, divisa y tu frase.",
    },
  },
  {
    n: 23, slug: "skill-gap-ofertas", category: "career", status: "disponible", level: 1,
    title: "Lee 30 ofertas con IA y descubre las 5 skills que te faltan (y cómo certificarlas gratis)",
    title_en: "Read 30 job ads with AI and find the 5 skills you're missing (and how to certify them for free)",
    outcome: "Extraer requisitos de 30 ofertas reales, puntuar tu gap y montar un plan de 30 días con certificaciones gratuitas.",
    outcome_en: "Extract requirements from 30 real job ads, score your gap and build a 30-day plan with free certifications.",
    tools: ["LinkedIn Empleos", "Claude", "Google Sheets", "Google Skillshop", "Kaggle Learn", "Coursera"],

    delivers: {
      result: "Tus 5 skills prioritarias sacadas de 30 ofertas reales, con un plan de 30 días en tu calendario y una credencial gratuita para cada una.",
      template: "Hoja de análisis con matriz, frecuencia, nivel y gap, 6 prompts, plantilla de recogida, plan de 30 días, catálogo de credenciales y calendario .ics.",
      checklist: "Muestra de 30, proyecto de IA, matriz M/N, frecuencia, nivel con evidencia, top 5, credenciales, plan, pruebas de trabajo y CV/LinkedIn.",
    },
  },
  // ── 6. Professional · Get Found & Apply ──
  {
    n: 24, slug: "cv-ats", category: "visibility", status: "disponible", level: 1,
    title: "CV que supera el ATS: de 40 a 85+ puntos de coincidencia con una oferta real",
    title_en: "A CV that beats the ATS: from 40 to 85+ match points against a real job ad",
    outcome: "Reescribir tu CV en un formato que leen Workday, Greenhouse y Lever, y medir la coincidencia con la oferta.",
    outcome_en: "Rewrite your CV in a format Workday, Greenhouse and Lever can read, and measure the match against the job ad.",
    tools: ["Claude", "Jobscan", "Google Docs", "Resume Worded", "Teal"],

    delivers: {
      result: "Tu CV en una columna que leen Workday, Greenhouse y Lever, adaptado a una oferta real y con su coincidencia medida antes y después.",
      template: "Plantilla .docx ATS, CV de ejemplo, escáner de palabras clave en Excel con constructor de bullets, checklist de 30 puntos, 5 prompts y 60 verbos.",
      checklist: "Palabras clave, punto de partida, una columna, contacto, secciones y fechas, titular, bullets, espejo sin relleno, nueva medida y envío.",
    },
  },
  {
    n: 25, slug: "linkedin-reclutadores", category: "visibility", status: "disponible", level: 1,
    title: "LinkedIn que aparece en las búsquedas de los reclutadores",
    title_en: "A LinkedIn profile that shows up in recruiters' searches",
    outcome: "Optimizar titular, skills y «Open to Work» solo para reclutadores para salir en las búsquedas de LinkedIn Recruiter.",
    outcome_en: "Optimise headline, skills and recruiter-only «Open to Work» so you appear in LinkedIn Recruiter searches.",
    tools: ["LinkedIn", "Claude", "Canva", "Resume Worded"],

    delivers: {
      result: "Tu perfil con cargo estándar, palabras clave de 5 ofertas, Open to Work solo para reclutadores y tu línea base de apariciones en búsquedas.",
      template: "Hoja de palabras clave, titular, aptitudes y medición; guía de LinkedIn Recruiter, prompts, títulos estándar y portada con zonas seguras.",
      checklist: "Línea base, palabras clave, cargo, titular, aptitudes, Acerca de, Open to Work, señal de interés, portada, URL, inglés y medición.",
    },
  },
  {
    n: 26, slug: "portfolio-prueba", category: "visibility", status: "disponible", level: 2,
    title: "Tu portfolio de prueba de trabajo: un caso real publicado en 45 minutos",
    title_en: "Your proof-of-work portfolio: a real case study live in 45 minutes",
    outcome: "Convertir un proyecto tuyo en un caso con problema, proceso y resultado, publicado en una web con tu dominio.",
    outcome_en: "Turn one of your projects into a case study with problem, process and result, live on a site with your domain.",
    tools: ["Claude", "Loom", "Framer", "Cloudflare Registrar"],

    delivers: {
      result: "Un caso real anonimizado, con recorrido de 90 s en Loom, publicado en Framer con tu dominio y enlazado en tu CV y tu LinkedIn.",
      template: "Hoja para elegir, anonimizar, puntuar y crear enlaces con UTM; plantilla del caso, prompts, guion de Loom, guía de NDA e imagen social.",
      checklist: "Proyecto, anonimización, titular con resultado, 7 bloques, Loom, página, SEO, dominio, enlaces y rúbrica de 20 puntos.",
    },
  },
  {
    n: 27, slug: "mercado-oculto", category: "visibility", status: "disponible", level: 2,
    title: "El mercado oculto: ofertas remotas que no ves en LinkedIn",
    title_en: "The hidden job market: remote openings you never see on LinkedIn",
    outcome: "Encontrar ofertas en los portales de empleo de las propias empresas (Greenhouse, Lever, Ashby) con búsquedas avanzadas y bolsas especializadas.",
    outcome_en: "Find openings on companies' own job portals (Greenhouse, Lever, Ashby) with advanced searches and niche job boards.",
    tools: ["Google", "Himalayas", "We Work Remotely", "Wellfound", "Google Sheets"],

    delivers: {
      result: "Tu radar del mercado oculto: búsquedas X-ray en los ATS, alertas, feeds de bolsas remotas y 10 ofertas puntuadas.",
      template: "Buscador .xlsx que genera las X-ray y puntúa ofertas, chuleta de ATS, directorio de bolsas, feeds OPML y guía de lectura.",
      checklist: "Criterios, X-ray por ATS, filtro de fecha, alertas, empresas objetivo, bolsas, radar, registro, ubicación y rutina.",
    },
  },
  {
    n: 28, slug: "agente-busca-empleo", category: "visibility", status: "disponible", level: 2,
    title: "Tu agente de IA que busca empleo por ti y solo te avisa de las ofertas que encajan",
    title_en: "Your AI agent that job-hunts for you and only flags the offers that fit",
    outcome: "Montar en Make un flujo que lee ofertas nuevas, las puntúa con IA contra tu perfil y te envía las mejores cada mañana.",
    outcome_en: "Build a Make flow that reads new job ads, scores them against your profile with AI and sends you the best ones every morning.",
    tools: ["Make", "OpenAI", "Google Sheets", "Gmail"],

    delivers: {
      result: "Tu agente en Make: lee ofertas nuevas cada mañana, la IA las puntúa contra tu perfil y te manda solo las mejores.",
      template: "Hoja con perfil, fuentes, ofertas, calibración y coste; prompt con rúbrica y esquema JSON, 2 blueprints de Make y guía.",
      checklist: "Cuentas y límite, perfil y rúbrica, fuentes, filtro, sin duplicados, IA con JSON, registro, resumen, calibración y activo.",
    },
  },
  {
    n: 29, slug: "crm-candidaturas", category: "visibility", status: "disponible", level: 2,
    title: "Tu CRM de candidaturas: pipeline, métricas y seguimientos que no se te olvidan",
    title_en: "Your job-search CRM: pipeline, metrics and follow-ups you never forget",
    outcome: "Montar un pipeline con etapas, tasa de conversión por etapa y recordatorios automáticos de seguimiento.",
    outcome_en: "Build a pipeline with stages, conversion rate per stage and automatic follow-up reminders.",
    tools: ["Notion", "Google Sheets", "Apps Script", "Teal", "Gmail"],

    delivers: {
      result: "Tu pipeline de candidaturas en marcha: etapas con criterio de salida, embudo por etapa y por canal, y un correo diario con los seguimientos que vencen.",
      template: "Hoja .xlsx con fechas en días laborables, embudo y gráficos, base de Notion en CSV con fórmulas, Apps Script de recordatorios, plantillas de seguimiento, prompts y calendario.",
      checklist: "Etapas, Etapa frente a Estado, cadencia +5/+10, festivos, vista de hoy, tasa por canal, diagnóstico, recordatorio, filtro de Gmail y ritual del viernes.",
    },
  },
  {
    n: 30, slug: "referencias-internas", category: "visibility", status: "disponible", level: 1,
    title: "Consigue una referencia interna: el mensaje a empleados que abre la entrevista",
    title_en: "Get an employee referral: the message to insiders that opens the interview",
    outcome: "Encontrar a la persona adecuada dentro de la empresa, escribirle con IA y pedir la referencia sin incomodar.",
    outcome_en: "Find the right person inside the company, write to them with AI and ask for the referral without making it awkward.",
    tools: ["LinkedIn", "Hunter", "Claude", "Google Sheets"],

    delivers: {
      result: "Tu vacante con ID, la persona adecuada de su equipo, tres mensajes y un kit de referencia, y tus dos primeras invitaciones enviadas.",
      template: "Mapa de referencias .xlsx con puntuación, fechas y patrones de email, guía, kit para tu referente, mensajes, búsquedas y prompts.",
      checklist: "Vacante e ID, persona, búsqueda manual, mapa, email verificado con RGPD, proyecto de IA, secuencia, kit, envío y seguimiento.",
    },
  },
  {
    n: 31, slug: "freelance-puente", category: "visibility", status: "disponible", level: 1,
    title: "Freelance puente: tu primer cliente internacional en Upwork o Contra",
    title_en: "Freelance bridge: your first international client on Upwork or Contra",
    outcome: "Crear un perfil especializado, un servicio con precio cerrado y una propuesta que destaca entre cincuenta.",
    outcome_en: "Create a niche profile, a fixed-price service and a proposal that stands out among fifty.",
    tools: ["Upwork", "Contra", "Malt", "Claude", "Wise"],

    delivers: {
      result: "Perfil de nicho en Upwork, un servicio con tres precios cerrados en USD publicado y tus dos primeras propuestas enviadas.",
      template: "Hoja de nicho, precios, ofertas, Connects y cobro; perfil y servicio, propuestas y prompts, búsquedas, plan de 30 días y portada.",
      checklist: "Nicho, precio en USD, título, overview, portfolio, Project Catalog, búsqueda, propuestas, Contra y Malt, rutina.",
    },
  },
  // ── 7. Professional · Interviews & Offers ──
  {
    n: 32, slug: "simulador-entrevistas", category: "hiring", status: "disponible", level: 1,
    title: "Simulador de entrevistas con IA: practica con un entrevistador que te puntúa",
    title_en: "AI interview simulator: practise with an interviewer that scores you",
    outcome: "Configurar un entrevistador de IA por voz para tu puesto, grabarte y recibir una rúbrica con mejoras concretas.",
    outcome_en: "Set up a voice AI interviewer for your role, record yourself and get a rubric with concrete improvements.",
    tools: ["ChatGPT", "Yoodli", "Google Interview Warmup", "PowerPoint Speaker Coach", "OBS Studio"],

    delivers: {
      result: "Un entrevistador de IA por voz con tu oferta, tu primera entrevista grabada y puntuada y tus muletillas medidas.",
      template: "Hoja de oferta, rúbrica, sesiones y expresión; prompt del entrevistador, banco de 10 preguntas de remoto, guion de grabación, plan y rúbrica A4.",
      checklist: "Oferta, prompt, entrevista por voz, grabación, rúbrica, hoja, muletillas y ritmo, preguntas de remoto y plan.",
    },
  },
  {
    n: 33, slug: "historias-star", category: "hiring", status: "disponible", level: 1,
    title: "Tu banco de 12 historias STAR para cualquier pregunta de comportamiento",
    title_en: "Your bank of 12 STAR stories for any behavioural question",
    outcome: "Convertir tu experiencia en 12 historias con resultado medible y asignarlas a las preguntas más habituales.",
    outcome_en: "Turn your experience into 12 stories with measurable results and map them to the most common questions.",
    tools: ["Claude", "Notion", "Yoodli"],

    delivers: {
      result: "12 historias STAR-L con resultado medible, una matriz sin huecos y las 30 preguntas habituales asignadas.",
      template: "Hoja con duración, diagnóstico, matriz de cobertura y preguntas; guía, prompts, 30 preguntas ES/EN, CSV para Notion y chuleta.",
      checklist: "Inventario, proyecto de IA, 12 historias, números, 2 minutos, matriz, preguntas, Notion y ensayo.",
    },
  },
  {
    n: 34, slug: "prueba-tecnica-video", category: "hiring", status: "disponible", level: 1,
    title: "Gana la prueba de trabajo y la entrevista asíncrona en vídeo",
    title_en: "Win the take-home task and the one-way video interview",
    outcome: "Planificar un take-home en 4 horas con entrega profesional y grabar respuestas en vídeo que transmiten seguridad.",
    outcome_en: "Plan a take-home in 4 hours with a professional delivery and record video answers that come across confident.",
    tools: ["Loom", "Notion", "Claude", "Yoodli"],

    delivers: {
      result: "Un take-home planificado en 4 horas con README y walkthrough en Loom, y tus respuestas en vídeo ensayadas en tres partes.",
      template: "Planificador con time-box, cronómetro de respuestas y rúbrica, playbook, plantillas de email, supuestos y README, prompts, tarjeta y checklist de plató.",
      checklist: "Enunciado, time-box, email de preguntas, supuestos, README, Loom, plató, respuestas en 3 partes, tarjeta y rúbrica.",
    },
  },
  {
    n: 35, slug: "ingles-entrevistas", category: "hiring", status: "disponible", level: 1,
    title: "Entrevista en inglés sin bloquearte: tu rutina diaria de speaking con IA",
    title_en: "Interview in English without freezing: your daily AI speaking routine",
    outcome: "Preparar tu pitch y tus respuestas clave en inglés y practicarlas con IA de voz que corrige pronunciación y fluidez.",
    outcome_en: "Prepare your pitch and key answers in English and practise them with voice AI that corrects pronunciation and fluency.",
    tools: ["ChatGPT", "ELSA Speak", "Speak", "YouGlish", "Google Sheets"],

    delivers: {
      result: "Tu pitch de 60 segundos, 15 respuestas listas y un entrevistador de voz con IA en una rutina de 14 días.",
      template: "Hoja de seguimiento de 14 días, documento de respuestas y frases, prompts de voz, 50 palabras, calendario .ics y chuleta.",
      checklist: "Punto de partida, pitch, 15 respuestas, frases de rescate, entrevistador de voz, pronunciación, rutina y chuleta.",
    },
  },
  {
    n: 36, slug: "negocia-oferta", category: "hiring", status: "disponible", level: 1,
    title: "Negocia tu oferta remota: contraoferta con datos y guion palabra por palabra",
    title_en: "Negotiate your remote offer: a data-backed counter-offer and a word-for-word script",
    outcome: "Fijar tu ancla con datos públicos, preparar la contraoferta y negociar más allá del sueldo.",
    outcome_en: "Set your anchor with public data, prepare the counter-offer and negotiate beyond salary.",
    tools: ["Levels.fyi", "Glassdoor", "Indeed Salarios", "Claude", "Google Sheets"],

    delivers: {
      result: "Tu ancla calculada con datos públicos, tus ofertas comparadas en valor total y una contraoferta lista para enviar.",
      template: "Comparador de ofertas con fórmulas, guion de negociación, email de contraoferta, prompts para Claude, lista de compensación y tarjeta.",
      checklist: "Tres números, mercado con fuente, expectativas, compensación total, comparador, email, llamada, caducidad y todo por escrito.",
    },
  },
  {
    n: 37, slug: "contrato-remoto", category: "hiring", status: "disponible", level: 1,
    title: "Lee tu contrato remoto con IA: EOR, contractor y las 9 cláusulas que debes revisar",
    title_en: "Read your remote contract with AI: EOR, contractor and the 9 clauses to check",
    outcome: "Distinguir EOR, contractor y empleo directo, revisar el contrato con IA y preparar tus preguntas para RR. HH.",
    outcome_en: "Tell EOR, contractor and direct employment apart, review the contract with AI and prepare your questions for HR.",
    tools: ["Deel", "Claude", "Draftable", "Excel / Google Sheets"],

    delivers: {
      result: "Tu contrato revisado cláusula a cláusula con semáforo, tu importe de equilibrio como contractor y tus preguntas enviadas a RR. HH.",
      template: "Hoja de revisión con comparador y fechas, contrato de práctica, guía de las 9 cláusulas, prompts para Claude, emails para RR. HH. y chuleta.",
      checklist: "Modalidad, falso autónomo, números, anonimizado, proyecto de IA, 9 cláusulas, fechas, email, versiones y revisión profesional.",
    },
  },
  // ── 8. Professional · Remote Work & Life ──
  {
    n: 38, slug: "cobra-multidivisa", category: "remotelife", status: "disponible", level: 1,
    title: "Cobra en dólares y pierde menos en el cambio: cuentas multidivisa y tu calendario fiscal",
    title_en: "Get paid in dollars and lose less on exchange: multi-currency accounts and your tax calendar",
    outcome: "Comparar Wise, Revolut y las retiradas desde Deel, calcular el coste real de cada cobro y preparar tu calendario fiscal básico.",
    outcome_en: "Compare Wise, Revolut and Deel withdrawals, work out the real cost of each payment and set up your basic tax calendar.",
    tools: ["Wise", "Revolut", "Deel", "Google Sheets"],

    delivers: {
      result: "Tu ruta de cobro en dólares elegida con su coste real, tus datos ACH enviados al cliente y tu calendario fiscal de 2027 en la agenda.",
      template: "Calculadora de cobros con tarifas, rutas, registro y trimestres; calendario fiscal (.ics y .csv); plantilla de factura; guía y emails.",
      checklist: "Coste real, saldo en USD, datos ACH, retirada de Deel, ruta, conversión, factura, IVA, calendario y gestoría.",
    },
  },
  {
    n: 39, slug: "nomada-digital", category: "remotelife", status: "disponible", level: 1,
    title: "Nómada digital legal: visado, seguro y fiscalidad para trabajar desde otro país",
    title_en: "Legal digital nomad: visa, insurance and tax for working from another country",
    outcome: "Comparar visados de nómada digital, elegir seguro y entender la regla de los 183 días antes de mudarte.",
    outcome_en: "Compare digital nomad visas, choose insurance and understand the 183-day rule before you move.",
    tools: ["Nomads.com", "Genki", "SafetyWing", "Google Sheets", "Deel"],

    delivers: {
      result: "Destino elegido con pesos, días de residencia bajo control, seguro decidido y la propuesta a tu empresa enviada.",
      template: "Comparador .xlsx de 8 pestañas, guía de visados y fiscalidad con fuentes, checklist de 90 días, comparativa de seguros, propuesta y prompts.",
      checklist: "Vía legal, visado, destinos, solape horario, contador de días, convenio, A1 y TSE, seguro, empresa y asesoría.",
    },
  },
  {
    n: 40, slug: "primeros-90-dias", category: "remotelife", status: "disponible", level: 1,
    title: "Tus primeros 90 días en remoto: plan 30-60-90, visibilidad y comunicación asíncrona",
    title_en: "Your first 90 days remote: a 30-60-90 plan, visibility and async communication",
    outcome: "Crear tu plan 30-60-90, tu informe semanal asíncrono y un sistema para que tu trabajo se vea sin estar en la oficina.",
    outcome_en: "Create your 30-60-90 plan, your async weekly update and a system so your work is seen without being in the office.",
    tools: ["Notion", "Claude", "Slack", "Loom"],

    delivers: {
      result: "Plan 30-60-90 acordado con tu manager, mapa de stakeholders, primer update asíncrono enviado y un impact log en marcha.",
      template: "Hoja del plan con stakeholders, updates e impact log, plantilla de Notion con 2 bases de datos, manual de mí y guía de updates con prompts.",
      checklist: "1:1, plan, validación, mapa, escucha, manual, update, IA según política, demo en Loom e impact log.",
    },
  },
  // ── 9. AI Automation · Social Media ──
  {
    n: 41, slug: "instagram-dm-ia", category: "social", status: "disponible", level: 2,
    title: "Tu asistente de IA para los DM de Instagram: responde, recomienda y cualifica leads",
    title_en: "Your AI assistant for Instagram DMs: answers, recommends and qualifies leads",
    outcome: "Montar en Manychat un asistente con IA que responde preguntas frecuentes, recomienda productos, capta leads y los cualifica en una hoja.",
    outcome_en: "Build a Manychat AI assistant that answers FAQs, recommends products, captures leads and qualifies them in a sheet.",
    tools: ["Manychat", "OpenAI", "Make", "Google Sheets"],

    delivers: {
      result: "Asistente de IA en tus DM de Instagram que responde con tu catálogo, recomienda, puntúa leads y pasa a una persona, con todo registrado en Sheets.",
      template: "Guía, blueprint de Make, configuración de Manychat, base de conocimiento, prompts con JSON, banco de 40 pruebas con costes y diagrama.",
      checklist: "Cuentas, conocimiento, prompt, Make, Manychat, disparadores, leads, paso a persona, pruebas y normas de Meta.",
    },
  },
  {
    n: 42, slug: "messenger-ia", category: "social", status: "disponible", level: 2,
    title: "Chatbot de IA para Facebook Messenger: atención al cliente 24/7 que capta leads",
    title_en: "AI chatbot for Facebook Messenger: 24/7 customer support that captures leads",
    outcome: "Crear un asistente para tu página de Facebook que responde consultas, recoge datos de contacto y pasa a una persona lo que no sabe resolver.",
    outcome_en: "Create an assistant for your Facebook Page that answers questions, collects contact details and hands over what it can't solve.",
    tools: ["Manychat", "Meta Messenger Platform", "OpenAI", "n8n", "Google Sheets", "Meta Business Suite"],

    delivers: {
      result: "Un asistente de IA en Messenger que responde con tu base de conocimiento, capta presupuestos en Google Sheets y pasa a una persona lo que no debe resolver.",
      template: "Guía de implementación, flujo de n8n importable, base de conocimiento, banco de 40 pruebas con métricas y coste, prompts, plantillas y colección de la API de Messenger.",
      checklist: "Página y enrutamiento, base, prompt, n8n, menú, conexión, leads, escalado, pruebas y normas de Meta.",
    },
  },
  {
    n: 43, slug: "whatsapp-ia", category: "social", status: "disponible", level: 3,
    title: "Tu agente de IA en WhatsApp Business: FAQ, catálogo, pedidos y soporte con la API oficial",
    title_en: "Your AI agent on WhatsApp Business: FAQ, catalogue, orders and support with the official API",
    outcome: "Conectar la API de WhatsApp Business Cloud con n8n y un modelo de IA que responde, consulta pedidos en Supabase y respeta la ventana de 24 horas.",
    outcome_en: "Connect the WhatsApp Business Cloud API to n8n and an AI model that answers, checks orders in Supabase and respects the 24-hour window.",
    tools: ["WhatsApp Business Cloud API", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Tu agente de IA en WhatsApp con la API oficial: responde FAQ, catálogo y pedidos desde Supabase, y pasa a una persona cuando toca.",
      template: "2 workflows de n8n importables, esquema SQL, prompt con plantillas, colección de peticiones, 40 pruebas con coste y guía completa.",
      checklist: "App y token, Supabase, webhook y firma, idempotencia, herramientas, plantillas, baja y persona, pruebas, coste y producción.",
    },
  },
  {
    n: 44, slug: "x-respuestas-ia", category: "social", status: "disponible", level: 3,
    title: "Bot de IA para X: detecta menciones relevantes y propone respuestas con contexto",
    title_en: "AI bot for X: detect relevant mentions and draft contextual replies",
    outcome: "Monitorizar menciones con la API de X, clasificarlas con IA y preparar respuestas que apruebas antes de publicar, dentro de los límites de la API.",
    outcome_en: "Monitor mentions with the X API, classify them with AI and prepare replies you approve before posting, within API limits.",
    tools: ["X API", "n8n", "OpenAI", "Supabase", "Slack"],

    delivers: {
      result: "Un bot en n8n que lee tus menciones de X con since_id, las clasifica con IA, redacta respuestas con tu voz y tus datos y no publica nada hasta que una persona lo aprueba.",
      template: "Workflow de n8n importable (66 nodos), esquema de Supabase, peticiones a la API de X, guía, prompts de clasificación y voz de marca, base de conocimiento y banco de 32 pruebas con costes.",
      checklist: "Normas de X, app de la marca, Supabase, sondeo, reglas sin IA, clasificación, voz de marca, aprobación humana, pruebas y producción.",
    },
  },
  {
    n: 45, slug: "linkedin-mensajes-ia", category: "social", status: "disponible", level: 3,
    title: "Asistente de IA para tus conversaciones de LinkedIn: clasifica, redacta y registra en tu CRM",
    title_en: "AI assistant for your LinkedIn conversations: classify, draft and log in your CRM",
    outcome: "Clasificar conversaciones comerciales, preparar respuestas que tú envías y registrar cada oportunidad en HubSpot, sin scraping ni mensajes automáticos.",
    outcome_en: "Classify sales conversations, draft replies you send yourself and log each opportunity in HubSpot, with no scraping or automated messages.",
    tools: ["LinkedIn", "HubSpot CRM", "n8n", "OpenAI"],

    delivers: {
      result: "Un asistente que clasifica tus conversaciones de LinkedIn (intención, etapa y urgencia), te prepara la respuesta con tu voz para que la envíes tú y registra contacto, negocio, nota y tarea en HubSpot.",
      template: "Workflow de n8n importable (formulario, CSV de la exportación oficial, webhook y propiedades), guía, prompts con 10 playbooks, banco de 30 pruebas con costes, peticiones de HubSpot y CSV de ejemplo.",
      checklist: "Normas de LinkedIn, HubSpot, n8n, taxonomía, voz y tarifa, clasificación, borradores validados, CRM, pruebas y producción.",
    },
  },
  // ── 10. AI Automation · Email ──
  {
    n: 46, slug: "gmail-ia", category: "email", status: "disponible", level: 2,
    title: "Tu asistente de IA en Gmail: clasifica, prepara borradores y responde lo que apruebas",
    title_en: "Your AI assistant in Gmail: classify, draft and reply to what you approve",
    outcome: "Montar un agente en n8n que lee el correo entrante, lo etiqueta, detecta peticiones de clientes y deja borradores listos para enviar.",
    outcome_en: "Build an n8n agent that reads incoming mail, labels it, spots customer requests and leaves drafts ready to send.",
    tools: ["Gmail", "n8n", "OpenAI", "Google Sheets"],

    delivers: {
      result: "Un agente de n8n que clasifica tu Gmail, deja borradores con tu base de conocimiento dentro de cada hilo y envía solo lo que apruebas.",
      template: "Workflow de n8n importable, hoja de registro y SLA con base de conocimiento, prompts y banco de 30 pruebas, guía, prompts comentados y diagrama.",
      checklist: "Credenciales, OAuth estable, etiquetas, filtro duro, clasificador, conocimiento, borrador en el hilo, aprobación, registro, pruebas y producción.",
    },
  },
  {
    n: 47, slug: "outlook-ia", category: "email", status: "disponible", level: 3,
    title: "Asistente de IA para Outlook: prioriza urgencias, redacta respuestas y crea tareas",
    title_en: "AI assistant for Outlook: prioritise urgent mail, draft replies and create tasks",
    outcome: "Automatizar con Power Automate y Microsoft Graph la clasificación del correo, los borradores con IA y las tareas de seguimiento.",
    outcome_en: "Automate mail triage, AI drafts and follow-up tasks with Power Automate and Microsoft Graph.",
    tools: ["Power Automate", "Microsoft Graph", "Azure OpenAI", "Excel", "Teams", "Microsoft To Do"],

    delivers: {
      result: "Un asistente en tu Outlook que filtra lo masivo sin IA, clasifica y prioriza cada correo, pone categoría y bandera, deja un borrador en el hilo, crea la tarea y te pide aprobación en Teams.",
      template: "Definición del flujo de Power Automate acción por acción, guía, Excel con tablas y panel, prompts con esquemas JSON, tarjeta adaptable de Teams y banco de 24 correos.",
      checklist: "Licencias, Azure en la UE, secretos, filtro duro, clasificación, reglas, categorías y banderas, borrador, aprobación y pruebas.",
    },
  },
  // ── 11. AI Automation · Workplace ──
  {
    n: 48, slug: "slack-ia", category: "workplace", status: "disponible", level: 3,
    title: "Tu asistente interno en Slack: responde a tu equipo con la documentación de la empresa",
    title_en: "Your internal Slack assistant: answers your team from company docs",
    outcome: "Crear una app de Slack que responde preguntas del equipo con la documentación de Notion o Drive, citando la fuente y sin inventar.",
    outcome_en: "Create a Slack app that answers team questions from Notion or Drive docs, citing the source and never making things up.",
    tools: ["Slack API", "n8n", "OpenAI", "Notion", "Google Drive", "Supabase"],

    delivers: {
      result: "Una app de Slack que responde en el hilo con la documentación de Notion y Drive, cita y enlaza la fuente, respeta permisos y, si no lo sabe, lo dice y escala a una persona.",
      template: "Workflow de n8n importable (64 nodos), manifiesto de la app, esquema de Supabase con búsqueda híbrida, guía, prompts con JSON estricto, banco de 28 pruebas y manual de ejemplo.",
      checklist: "Supabase, Notion, app de Slack, firma y 3 segundos, indexado, permisos, respuestas con fuente, escalado, pruebas y producción.",
    },
  },
  {
    n: 49, slug: "discord-ia", category: "workplace", status: "disponible", level: 3,
    title: "Bot de IA para tu comunidad de Discord: bienvenida, respuestas y apoyo a la moderación",
    title_en: "AI bot for your Discord community: welcome, answers and moderation support",
    outcome: "Programar con Node.js y discord.js un bot que da la bienvenida, responde con una base de conocimiento y ayuda a moderar.",
    outcome_en: "Code a Node.js and discord.js bot that welcomes members, answers from a knowledge base and helps moderate.",
    tools: ["Discord", "discord.js", "Node.js", "OpenAI", "Supabase", "Railway"],

    delivers: {
      result: "Un bot de Discord con IA en producción: bienvenida con roles, /pregunta con fuentes de tu base y respuesta en hilo, y avisos de moderación que decide una persona.",
      template: "Proyecto Node.js completo (discord.js 14.28.1, 16 pruebas, Railway y Fly), SQL de Supabase, base de ejemplo, guía, prompts y banco de 36 pruebas con costes.",
      checklist: "Portal e intents, permisos, Supabase, proyecto, comandos, bienvenida, preguntas con fuentes, moderación, límites, pruebas y producción.",
    },
  },
  {
    n: 50, slug: "telegram-ia", category: "workplace", status: "disponible", level: 2,
    title: "Tu bot de Telegram con IA: comandos, memoria de conversación y base de conocimiento",
    title_en: "Your AI Telegram bot: commands, conversation memory and a knowledge base",
    outcome: "Crear un bot con BotFather y n8n que responde con IA, gestiona comandos y guarda el historial en Supabase.",
    outcome_en: "Create a BotFather and n8n bot that replies with AI, handles commands and stores history in Supabase.",
    tools: ["Telegram Bot API", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Un bot de Telegram con IA publicado: comandos, memoria en Supabase, respuestas con fuentes de tu base, límites por persona y avisos a recepción.",
      template: "Workflow de n8n importable (y dos más), SQL de Supabase, base de conocimiento de ejemplo, guía, prompt y mensajes, y banco de pruebas con costes.",
      checklist: "Bots, Supabase, credenciales, comandos, memoria, base de conocimiento, prompt, límites, recepción, pruebas y producción.",
    },
  },
  // ── 12. AI Automation · E-commerce ──
  {
    n: 51, slug: "shopify-soporte-ia", category: "ecommerce", status: "disponible", level: 3,
    title: "Agente de soporte con IA para Shopify: productos, pedidos y envíos sin esperar",
    title_en: "AI support agent for Shopify: products, orders and shipping without the wait",
    outcome: "Conectar la API de Shopify con n8n y un modelo de IA que responde sobre productos, consulta pedidos y explica tus políticas.",
    outcome_en: "Connect the Shopify API to n8n and an AI model that answers about products, checks orders and explains your policies.",
    tools: ["Shopify Admin API", "Shopify Flow", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Tu agente de soporte con IA en Shopify: responde productos y políticas, enseña pedidos solo tras verificar número y email, y abre tickets.",
      template: "2 workflows de n8n importables, esquema SQL, prompt con herramientas y políticas, consultas GraphQL, 40 pruebas con coste y guía completa.",
      checklist: "App y permisos, token automático, chat en el tema, productos, verificación, políticas, tickets, Flow proactivo, pruebas y producción.",
    },
  },
  {
    n: 52, slug: "woocommerce-ia", category: "ecommerce", status: "disponible", level: 3,
    title: "Asistente de compra con IA para WooCommerce: productos, stock, pedidos y devoluciones",
    title_en: "AI shopping assistant for WooCommerce: products, stock, orders and returns",
    outcome: "Conectar la API REST de WooCommerce con n8n y un chat que responde sobre precios, disponibilidad, pedidos y devoluciones.",
    outcome_en: "Connect the WooCommerce REST API to n8n and a chat that answers about prices, availability, orders and returns.",
    tools: ["WordPress", "WooCommerce", "n8n", "OpenAI", "Google Sheets", "WPCode", "Tidio"],

    delivers: {
      result: "Tu asistente de compra en el chat de WooCommerce: busca productos con tallas y stock, verifica al cliente antes de dar un pedido y tramita devoluciones según tu política.",
      template: "Workflow de n8n importable con caché del catálogo, banco de pruebas automático, prompt y políticas, 40 casos con coste, peticiones de la API, catálogo CSV y guía completa.",
      checklist: "Clave de solo lectura, caché, variaciones y stock en directo, verificación, devoluciones, venta cruzada, widget, límites, pruebas, coste y RGPD.",
    },
  },
  {
    n: 53, slug: "seguimiento-pedidos-ia", category: "ecommerce", status: "disponible", level: 3,
    title: "Asistente de IA para el «¿dónde está mi pedido?»: seguimiento y entregas automáticas",
    title_en: "AI assistant for «where is my order?»: automatic tracking and delivery updates",
    outcome: "Identificar el pedido, consultar su envío en AfterShip y responder al cliente con el estado real y el siguiente paso.",
    outcome_en: "Identify the order, check its shipment in AfterShip and reply with the real status and the next step.",
    tools: ["Shopify", "WooCommerce", "AfterShip", "n8n", "OpenAI", "WhatsApp", "Google Sheets"],

    delivers: {
      result: "Tu asistente del «¿dónde está mi pedido?»: verifica al cliente, lee el envío en AfterShip y responde con el estado real, avisa de los retrasos antes de que pregunten y abre las incidencias.",
      template: "Workflow de n8n de 3 carriles, simulador de webhooks firmado, prompt y plantillas, estados por transportista, 36 casos con coste y WISMO, peticiones y guía completa.",
      checklist: "AfterShip, verificación, seguimiento, estados, fecha estimada, webhooks firmados, reglas de retraso, avisos, incidencias, pruebas, coste y WISMO.",
    },
  },
  {
    n: 54, slug: "resenas-ia", category: "ecommerce", status: "disponible", level: 2,
    title: "Responde a tus reseñas de Google con IA: sentimiento, respuesta personal y tu aprobación",
    title_en: "Reply to your Google reviews with AI: sentiment, personal reply and your approval",
    outcome: "Leer las reseñas de Google Business Profile, detectar el sentimiento, redactar una respuesta personal y publicarla tras tu aprobación.",
    outcome_en: "Read Google Business Profile reviews, detect sentiment, draft a personal reply and publish it after you approve.",
    tools: ["Google Business Profile", "n8n", "OpenAI", "Google Sheets", "Slack"],

    delivers: {
      result: "Un asistente de n8n que lee tus reseñas de Google, detecta sentimiento y temas, redacta una respuesta personal y la publica solo cuando la apruebas.",
      template: "Workflow de n8n importable, hoja con reseñas, ficha, playbook por estrellas, banco de 30 pruebas, métricas y coste, guía, prompts y diagrama.",
      checklist: "Acceso a la API, credenciales, solo lo nuevo, análisis, playbook, ficha, validador, aprobación, publicación, informe semanal y producción.",
    },
  },
  // ── 13. AI Automation · Website & Support ──
  {
    n: 55, slug: "chat-web-ia", category: "support", status: "disponible", level: 1,
    title: "Chat con IA para tu web: responde, recomienda y convierte visitas en clientes",
    title_en: "AI chat for your website: answer, recommend and turn visitors into customers",
    outcome: "Instalar en tu web un chat con IA entrenado con tu contenido que responde, capta leads y recomienda el servicio adecuado.",
    outcome_en: "Install an AI chat on your site trained on your content that answers, captures leads and recommends the right service.",
    tools: ["Tidio (Lyro)", "WordPress", "ChatGPT", "Zapier", "Google Sheets", "Google Analytics 4"],

    delivers: {
      result: "Chat con IA en tu web, entrenado con tus páginas y tu FAQ, que responde, recomienda servicios, deja leads puntuados en Sheets y pasa a una persona.",
      template: "Guía, configuración de Tidio clic a clic, FAQ en CSV, Guidance y mensajes, hoja de leads y métricas, banco de 40 pruebas y diagrama.",
      checklist: "Instalación, conocimiento, Guidance, saludos por página, formulario con consentimiento, Sheets, paso a persona, RGPD, GA4 y pruebas.",
    },
  },
  {
    n: 56, slug: "zendesk-ia", category: "support", status: "disponible", level: 3,
    title: "Agente de IA para Zendesk: clasifica tickets, busca en tu documentación y propone la solución",
    title_en: "AI agent for Zendesk: classify tickets, search your docs and propose the fix",
    outcome: "Procesar cada ticket nuevo con IA: categoría, prioridad, artículo de ayuda relevante y respuesta propuesta como nota interna.",
    outcome_en: "Process each new ticket with AI: category, priority, relevant help article and a proposed reply as an internal note.",
    tools: ["Zendesk", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Tu agente de IA en Zendesk: clasifica y prioriza cada ticket nuevo, busca en tu Help Center y deja la solución como nota interna.",
      template: "Workflow de n8n importable, esquema SQL con pgvector, peticiones a la API de Zendesk, prompts, Help Center de ejemplo, 40 pruebas y guía.",
      checklist: "Token, campos, webhook firmado, disparador, Help Center indexado, búsqueda híbrida, reglas y SLA, nota segura, pruebas y modo sombra.",
    },
  },
  {
    n: 57, slug: "hubspot-soporte-ia", category: "support", status: "disponible", level: 2,
    title: "Asistente de IA conectado a HubSpot: responde, actualiza fichas, cualifica y crea tareas",
    title_en: "AI assistant connected to HubSpot: answer, update records, qualify and create tasks",
    outcome: "Conectar HubSpot con n8n para responder consultas, actualizar el contacto, puntuar el lead y crear la tarea de seguimiento.",
    outcome_en: "Connect HubSpot to n8n to answer enquiries, update the contact, score the lead and create the follow-up task.",
    tools: ["HubSpot", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Tu asistente de IA en HubSpot: cada consulta llega puntuada, con la ficha al día, la tarea con su plazo y el borrador listo para enviar.",
      template: "Workflow de n8n importable, app de HubSpot, esquema SQL, prompt con rúbrica y plantillas, 36 pruebas con coste y guía completa.",
      checklist: "App y permisos, propiedades, webhooks con firma, idempotencia, rúbrica en código, ficha, tareas laborables, bandeja, pruebas y producción.",
    },
  },
  // ── 14. AI Automation · Advanced Communication ──
  {
    n: 58, slug: "sms-ia", category: "comms", status: "disponible", level: 3,
    title: "Bot de soporte por SMS con IA: respuestas, citas y avisos con consentimiento",
    title_en: "AI SMS support bot: replies, appointments and alerts with consent",
    outcome: "Conectar un número de Twilio con n8n y un modelo de IA que responde por SMS, gestiona bajas y escala a una persona.",
    outcome_en: "Connect a Twilio number to n8n and an AI model that replies by SMS, handles opt-outs and escalates to a person.",
    tools: ["Twilio", "n8n", "OpenAI", "Supabase"],

    delivers: {
      result: "Tu bot de soporte por SMS con IA: responde dudas, reserva y confirma citas, envía recordatorios y respeta bajas y consentimiento.",
      template: "2 workflows de n8n importables, esquema SQL con agenda, prompt y textos legales, peticiones, 40 pruebas con coste por segmento y guía.",
      checklist: "Número y normas, Messaging Service, firma y TwiML, idempotencia, segmentos, citas, recordatorios, bajas, pruebas y coste.",
    },
  },
  {
    n: 59, slug: "voz-ia", category: "comms", status: "disponible", level: 3,
    title: "Agente de voz con IA que atiende tus llamadas: responde, agenda y deriva",
    title_en: "AI voice agent that answers your calls: replies, books and transfers",
    outcome: "Configurar un agente de voz con un número de teléfono que responde preguntas, agenda citas y pasa la llamada a una persona cuando hace falta.",
    outcome_en: "Set up a voice agent with a phone number that answers questions, books appointments and transfers to a person when needed.",
    tools: ["Vapi", "Twilio", "n8n", "OpenAI", "Deepgram", "ElevenLabs", "Cal.com", "Google Sheets", "Slack"],

    delivers: {
      result: "Tu agente de voz con número +34: contesta 24 horas, agenda en Cal.com, pasa con recepción con resumen y deja cada llamada registrada.",
      template: "Asistente de Vapi en JSON, workflow de n8n importable, prompt de voz con guiones, hoja de recepción, 36 llamadas de prueba con coste y guía.",
      checklist: "Número y desvío, agenda, asistente, prompt de voz, herramientas con Bearer, transferencia cálida, horario, privacidad, informe y pruebas.",
    },
  },
  {
    n: 60, slug: "omnicanal-ia", category: "comms", status: "disponible", level: 3,
    title: "Agente de soporte omnicanal con IA: WhatsApp, email y web con una sola memoria",
    title_en: "Omnichannel AI support agent: WhatsApp, email and web with one memory",
    outcome: "Unificar canales en un solo agente con n8n que reconoce al cliente, mantiene el historial y aplica las mismas reglas en todos.",
    outcome_en: "Unify channels into one n8n agent that recognises the customer, keeps history and applies the same rules everywhere.",
    tools: ["n8n", "OpenAI", "Supabase", "WhatsApp Business Cloud API", "Gmail", "Widget de chat de n8n"],

    delivers: {
      result: "Un solo agente de IA para WhatsApp, email y chat web que reconoce al cliente en cualquier canal, comparte historial y reglas, verifica identidades y pasa a una cola humana única.",
      template: "4 workflows de n8n con sub-workflows, esquema SQL con identidad y cola, prompt con reglas por canal, widget web, peticiones de prueba, 48 pruebas con coste por canal y guía.",
      checklist: "Esquema, sub-workflows, adaptadores, identidad, código de verificación, memoria, cerebro, formato por canal, cola humana, pruebas y coste.",
    },
  },
  // ── 15. AI Automation · Document Management ──
  {
    n: 61, slug: "google-drive-ia", category: "documents", status: "disponible", level: 2,
    title: "Tu gestor documental con IA en Google Drive: clasifica, renombra, resume y responde",
    title_en: "Your AI document manager on Google Drive: classify, rename, summarise and answer",
    outcome: "Montar un agente que lee cada PDF nuevo, extrae sus datos, lo renombra y archiva, detecta duplicados, avisa de vencimientos y responde preguntas.",
    outcome_en: "Build an agent that reads each new PDF, extracts its data, renames and files it, flags duplicates, alerts on deadlines and answers questions.",
    tools: ["Google Drive", "n8n", "OpenAI", "Google Sheets", "Gmail"],

    delivers: {
      result: "Un gestor documental en Google Drive que lee cada PDF (también escaneado), lo renombra y archiva, detecta duplicados, avisa de preavisos y responde preguntas citando el documento.",
      template: "Workflow de n8n importable con 4 flujos, guía de implementación, panel en Sheets, prompts con esquema JSON estricto, banco de 20 pruebas, 12 PDF de ejemplo y alternativa en Apps Script.",
      checklist: "Carpetas, credenciales, workflow, extracción, reglas, índice, duplicados, avisos, preguntas y pruebas.",
    },
  },
  {
    n: 62, slug: "dropbox-ia", category: "documents", status: "disponible", level: 2,
    title: "Tu gestor documental con IA en Dropbox: ordena, extrae datos y vigila tus contratos",
    title_en: "Your AI document manager on Dropbox: organise, extract data and watch your contracts",
    outcome: "Crear un agente que clasifica y renombra lo que entra en Dropbox, extrae datos a una hoja, busca por significado y avisa de renovaciones de contratos.",
    outcome_en: "Create an agent that classifies and renames what lands in Dropbox, extracts data to a sheet, searches by meaning and alerts on contract renewals.",
    tools: ["Dropbox", "n8n", "OpenAI", "Google Sheets"],

    delivers: {
      result: "Un gestor documental en Dropbox que clasifica, renombra y archiva cada documento, extrae sus datos a un índice, avisa de los preavisos y responde preguntas con fuentes.",
      template: "Workflow de n8n importable, guía de implementación, índice con panel, banco de pruebas, prompts con esquema JSON y 14 documentos de ejemplo.",
      checklist: "Carpetas, app de Dropbox, credenciales, webhook, duplicados, esquema estricto, revisión humana, avisos, pruebas, RGPD y costes.",
    },
  },
];

export function challengeBySlug(slug: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.slug === slug);
}

export function isAvailable(c: Challenge): boolean {
  return c.status === "disponible";
}

/** Cuántos se pueden hacer hoy: lo que se promete con el pase. Los «próximamente» no cuentan. */
export function nDisponibles(): number {
  return CHALLENGES.filter(isAvailable).length;
}

/** Los que se pueden comprar hoy. */
export function availableChallenges(): Challenge[] {
  return CHALLENGES.filter(isAvailable);
}

/** Clave de la oferta suelta de un challenge (pedido y Stripe). */
export function challengeOfferKey(slug: string): string {
  return `challenge-${slug}`;
}

/** El slug de una oferta suelta, o null si la clave no es de un challenge. */
export function slugFromOffer(offer: string): string | null {
  return offer.startsWith("challenge-") ? offer.slice("challenge-".length) : null;
}

export function isChallengeOffer(offer: string): boolean {
  return isPassOffer(offer) || offer.startsWith("challenge-");
}

export function challengeTitle(c: Challenge, locale: string): string {
  return locale === "en" ? c.title_en : c.title;
}

export function challengeOutcome(c: Challenge, locale: string): string {
  return locale === "en" ? c.outcome_en : c.outcome;
}
