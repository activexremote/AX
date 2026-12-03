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

export type ChallengeCategory = "business" | "growth" | "ai" | "remote";

export type Challenge = {
  /** Número en el catálogo, 1..20. */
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
  return CHALLENGES.length * MIN_POR_CHALLENGE;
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
    n: 1, slug: "valida-tu-idea", category: "business", status: "disponible",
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
    n: 2, slug: "landing-page", category: "business", status: "disponible", launch: 1,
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
    n: 3, slug: "precios-servicios", category: "business", status: "disponible", launch: 5,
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
    n: 4, slug: "producto-digital", category: "business", status: "disponible",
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
    n: 5, slug: "business-plan-ia", category: "business", status: "disponible", launch: 7,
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
    n: 6, slug: "primeros-100-leads", category: "growth", status: "disponible", launch: 3,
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
    n: 7, slug: "sistema-ventas-automatizado", category: "growth", status: "disponible",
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
    n: 8, slug: "meta-ads", category: "growth", status: "disponible", launch: 8,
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
    n: 9, slug: "linkedin-b2b", category: "growth", status: "disponible",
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
    n: 10, slug: "newsletter", category: "growth", status: "disponible",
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
    n: 11, slug: "agente-ia", category: "ai", status: "disponible", launch: 2,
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
    n: 12, slug: "make-chatgpt", category: "ai", status: "disponible", launch: 6,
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
    n: 13, slug: "web-con-ia", category: "ai", status: "disponible",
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
    n: 14, slug: "marketing-con-ia", category: "ai", status: "disponible",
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
    n: 15, slug: "automatiza-administracion", category: "ai", status: "disponible",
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
    n: 16, slug: "coste-equipo-remoto", category: "remote", status: "disponible", launch: 4,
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
    n: 17, slug: "talento-internacional", category: "remote", status: "disponible",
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
    n: 18, slug: "primer-equipo-remoto", category: "remote", status: "disponible",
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
    n: 19, slug: "empresa-internacional", category: "remote", status: "disponible",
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
    n: 20, slug: "gestion-empresa-remota", category: "remote", status: "disponible",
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
];

export function challengeBySlug(slug: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.slug === slug);
}

export function isAvailable(c: Challenge): boolean {
  return c.status === "disponible";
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
