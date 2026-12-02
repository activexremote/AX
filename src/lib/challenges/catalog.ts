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
    tools: ["ChatGPT", "Google Forms", "Reddit"],

    delivers: {
      result: "Tu idea puesta a prueba: cliente definido, encuesta en marcha y criterios para decidir.",
      template: "Idea en cinco líneas, tabla de frases reales y encuesta de 7 preguntas + los prompts.",
      checklist: "Suposiciones, cliente, escucha en Reddit, encuesta, hoja de respuestas, criterios y difusión.",
    },
  },
  {
    n: 2, slug: "landing-page", category: "business", status: "disponible", launch: 1,
    title: "Construye tu landing page en 45 minutos",
    title_en: "Build your landing page in 45 minutes",
    outcome: "Crear una landing con IA, publicarla y conectarla con Analytics, píxeles y formularios.",
    outcome_en: "Create a landing page with AI, publish it and connect Analytics, pixels and forms.",
    tools: ["Gemini", "Framer", "Google Analytics", "Meta Pixel"],
    delivers: {
      result: "Tu landing page publicada, con formulario y midiendo.",
      template: "Estructura de landing de 7 bloques optimizada para conversión + los prompts.",
      checklist: "Analytics, Meta Pixel, Google Ads, formularios, dominio y eventos de conversión.",
    },
  },
  {
    n: 3, slug: "precios-servicios", category: "business", status: "disponible", launch: 5,
    title: "Pon precio a tus servicios como un profesional",
    title_en: "Price your services like a pro",
    outcome: "Crear tres niveles de precios, calcular márgenes y definir tu oferta comercial.",
    outcome_en: "Build three price tiers, work out margins and shape your offer.",
    tools: ["Google Sheets", "ChatGPT"],

    delivers: {
      result: "Tus tres niveles de precio con el margen calculado y tu oferta en una página.",
      template: "Hoja de costes, coste por hora y márgenes por nivel + los prompts de oferta y objeciones.",
      checklist: "Coste por hora, tres niveles, margen, colchón de revisiones, ancla, alcance, objeciones y envío.",
    },
  },
  {
    n: 4, slug: "producto-digital", category: "business", status: "disponible",
    title: "Crea tu primer producto digital en 45 minutos",
    title_en: "Create your first digital product in 45 minutes",
    outcome: "Diseñar un producto digital, estructurar su contenido y preparar su comercialización.",
    outcome_en: "Design a digital product, structure its content and get it ready to sell.",
    tools: ["Notion", "Canva", "Gumroad"],

    delivers: {
      result: "Tu producto digital en Notion, con portada y galería, a la venta en Gumroad.",
      template: "Promesa en una frase + estructura de producto en 5 secciones + descripción de venta.",
      checklist: "Promesa, contenido, plantilla duplicable, visuales, página de venta, cobros, entrega probada y móvil.",
    },
  },
  {
    n: 5, slug: "business-plan-ia", category: "business", status: "disponible", launch: 7,
    title: "Construye tu Business Plan con IA en 45 minutos",
    title_en: "Build your business plan with AI in 45 minutes",
    outcome: "Generar un plan de negocio con modelo de ingresos, costes, mercado y previsiones.",
    outcome_en: "Generate a business plan with revenue model, costs, market and forecasts.",
    tools: ["Claude", "Google Sheets"],

    delivers: {
      result: "Tu plan de negocio de 8 secciones con previsión a 12 meses y tres escenarios.",
      template: "Estructura del plan + hoja de supuestos y previsión con fórmulas + los prompts.",
      checklist: "Supuestos marcados, SOM de abajo arriba, fórmulas, costes completos, escenarios y resumen.",
    },
  },
  // ── 2. Marketing, Sales & Growth ──
  {
    n: 6, slug: "primeros-100-leads", category: "growth", status: "disponible", launch: 3,
    title: "Consigue tus primeros 100 leads con IA",
    title_en: "Get your first 100 leads with AI",
    outcome: "Construir un sistema para encontrar prospectos, enriquecer contactos y generar una base comercial.",
    outcome_en: "Build a system to find prospects, enrich contacts and grow a sales list.",
    tools: ["Apollo", "Clay", "Google Sheets"],

    delivers: {
      result: "Tu base comercial con 100 leads verificados, enriquecidos y priorizados.",
      template: "El sistema en 5 pasos (ICP, Apollo, Clay, Sheets, RGPD) + los prompts de Clay.",
      checklist: "ICP, volumen, emails verificados, señal, puntuación, fuente y estado.",
    },
  },
  {
    n: 7, slug: "sistema-ventas-automatizado", category: "growth", status: "disponible",
    title: "Crea tu primer sistema de ventas automatizado",
    title_en: "Create your first automated sales system",
    outcome: "Configurar un funnel desde la captación hasta el seguimiento comercial.",
    outcome_en: "Set up a funnel from capture to sales follow-up.",
    tools: ["HubSpot", "Calendly", "Make"],

    delivers: {
      result: "Tu embudo funcionando: formulario, CRM, email con reserva y seguimiento automático.",
      template: "El sistema en 6 pasos (HubSpot, Calendly, dos escenarios de Make) + los dos emails.",
      checklist: "Pipeline, formulario con consentimiento, Calendly, respuesta, seguimiento y prueba.",
    },
  },
  {
    n: 8, slug: "meta-ads", category: "growth", status: "disponible", launch: 8,
    title: "Lanza tu primera campaña de publicidad en Meta Ads",
    title_en: "Launch your first Meta Ads campaign",
    outcome: "Crear una campaña, configurar conversiones, instalar el píxel y publicar anuncios.",
    outcome_en: "Create a campaign, set up conversions, install the pixel and publish ads.",
    tools: ["Meta Ads Manager", "Canva"],

    delivers: {
      result: "Tu primera campaña publicada, con el píxel midiendo leads y un tope de gasto cerrado.",
      template: "Plan de campaña de 5 líneas, estructura de campaña, fórmulas de texto y guía de lectura.",
      checklist: "Tope de gasto, píxel, evento Lead, creatividades, texto, UTM, dominio y revisión.",
    },
  },
  {
    n: 9, slug: "linkedin-b2b", category: "growth", status: "disponible",
    title: "LinkedIn B2B: consigue tus primeros 20 clientes potenciales",
    title_en: "LinkedIn B2B: land your first 20 prospects",
    outcome: "Optimizar tu perfil, identificar decisores y preparar una secuencia de prospección.",
    outcome_en: "Optimise your profile, find decision-makers and prepare an outreach sequence.",
    tools: ["LinkedIn", "Sales Navigator", "ChatGPT"],

    delivers: {
      result: "Tu perfil optimizado, 20 decisores con su motivo y tus primeras invitaciones enviadas.",
      template: "Posicionamiento, perfil, búsqueda, secuencia de 4 toques y tabla de seguimiento + los prompts.",
      checklist: "Titular, Acerca de, URL, lista de 20, secuencia, primeras 5 y seguimiento.",
    },
  },
  {
    n: 10, slug: "newsletter", category: "growth", status: "disponible",
    title: "Crea una newsletter profesional desde cero",
    title_en: "Create a professional newsletter from scratch",
    outcome: "Configurar una plataforma, crear una plantilla y preparar tu primera campaña de email marketing.",
    outcome_en: "Set up a platform, design a template and prepare your first email campaign.",
    tools: ["Beehiiv", "Canva"],

    delivers: {
      result: "Tu newsletter en Beehiiv, con captación legal y el primer número programado.",
      template: "Promesa en 5 líneas, plantilla de cada número y email de bienvenida.",
      checklist: "Promesa, remitente, consentimiento, bienvenida, cabecera, plantilla, prueba y envío.",
    },
  },
  // ── 3. AI & Automation ──
  {
    n: 11, slug: "agente-ia", category: "ai", status: "disponible", launch: 2,
    title: "Construye tu primer agente de IA para tu negocio",
    title_en: "Build your first AI agent for your business",
    outcome: "Crear un agente que realice una tarea concreta utilizando tus propios documentos e instrucciones.",
    outcome_en: "Create an agent that does one concrete task using your own documents and instructions.",
    tools: ["Claude", "Google Drive"],

    delivers: {
      result: "Tu agente de IA funcionando con tus documentos, probado con casos reales.",
      template: "Plantilla de tarea, estructura de documentos, instrucciones del agente y batería de pruebas.",
      checklist: "Tarea única, documentos limpios, instrucciones, conocimiento, pruebas, revisión humana y versiones.",
    },
  },
  {
    n: 12, slug: "make-chatgpt", category: "ai", status: "disponible", launch: 6,
    title: "Automatiza tu empresa con Make y ChatGPT",
    title_en: "Automate your business with Make and ChatGPT",
    outcome: "Crear un flujo que conecte formularios, emails, bases de datos y herramientas de IA.",
    outcome_en: "Build a flow that connects forms, email, databases and AI tools.",
    tools: ["Make", "ChatGPT", "Airtable", "Gmail"],

    delivers: {
      result: "Tu flujo en Make funcionando: formulario → ChatGPT → Airtable → borrador en Gmail.",
      template: "Mapa del flujo en 5 líneas, estructura de la base y el prompt de clasificación y respuesta.",
      checklist: "Conexiones, mapeo de campos, revisión humana, clave y datos, consumo y prueba de punta a punta.",
    },
  },
  {
    n: 13, slug: "web-con-ia", category: "ai", status: "disponible",
    title: "Crea una web profesional con IA sin saber programar",
    title_en: "Create a professional website with AI, no code",
    outcome: "Construir, personalizar y publicar una web funcional utilizando herramientas no-code.",
    outcome_en: "Build, customise and publish a working site with no-code tools.",
    tools: ["Lovable", "Supabase"],

    delivers: {
      result: "Tu web de cuatro secciones publicada, con un formulario que guarda las solicitudes en Supabase.",
      template: "Brief de web, estructura de cuatro secciones y los prompts de construcción, iteración y conexión.",
      checklist: "Secciones, formulario, tabla, RLS y claves, privacidad, contenido real y prueba en el móvil.",
    },
  },
  {
    n: 14, slug: "marketing-con-ia", category: "ai", status: "disponible",
    title: "Tu departamento de marketing con IA en 45 minutos",
    title_en: "Your AI marketing department in 45 minutes",
    outcome: "Crear un sistema que genere ideas, copies, publicaciones y calendarios de contenido.",
    outcome_en: "Create a system that generates ideas, copy, posts and content calendars.",
    tools: ["ChatGPT", "Notion", "Canva"],

    delivers: {
      result: "Tu sistema de contenido: ideas, textos, diseños y cuatro semanas planificadas en Notion.",
      template: "Brief de marca y voz, estructura del calendario en Notion y rutina semanal + los prompts.",
      checklist: "Voz, pilares, revisión humana, privacidad, Notion, plantilla de Canva, enlaces y cadencia.",
    },
  },
  {
    n: 15, slug: "automatiza-administracion", category: "ai", status: "disponible",
    title: "Automatiza tu administración: facturas, emails y documentos",
    title_en: "Automate your admin: invoices, email and documents",
    outcome: "Construir un flujo para organizar documentos, procesar información y automatizar tareas administrativas.",
    outcome_en: "Build a flow to organise documents, process data and automate admin tasks.",
    tools: ["Make", "Google Drive", "Gmail"],

    delivers: {
      result: "Tus facturas guardándose, nombrándose y apuntándose solas, con un resumen semanal para tu gestoría.",
      template: "Estructura de carpetas, filtro de Gmail y los dos escenarios de Make, módulo a módulo.",
      checklist: "Drive, filtro, guardado, registro, sin duplicados, resumen, programación y privacidad.",
    },
  },
  // ── 4. Remote Business & Global Operations ──
  {
    n: 16, slug: "coste-equipo-remoto", category: "remote", status: "disponible", launch: 4,
    title: "Cuánto cuesta realmente contratar un equipo remoto",
    title_en: "What a remote team really costs",
    outcome: "Crear una calculadora de costes laborales por país, incluyendo salarios, contratación y costes operativos.",
    outcome_en: "Build a per-country labour cost calculator: salaries, hiring and running costs.",
    tools: ["Deel", "Google Sheets"],

    delivers: {
      result: "Tu calculadora de costes por persona y país, con el total del equipo al mes y al año.",
      template: "Columnas, fórmulas y lista de costes operativos listas para copiar en Google Sheets.",
      checklist: "Coste empleador, operativos, divisa, modalidad, cuota del proveedor y confirmación.",
    },
  },
  {
    n: 17, slug: "talento-internacional", category: "remote", status: "disponible",
    title: "Contrata talento internacional sin abrir una oficina",
    title_en: "Hire international talent without opening an office",
    outcome: "Entender las opciones de contratación internacional y configurar un proceso de incorporación utilizando Deel.",
    outcome_en: "Understand international hiring options and set up onboarding with Deel.",
    tools: ["Deel"],

    delivers: {
      result: "Tu contratación internacional preparada en Deel, con la modalidad elegida y un plan de incorporación.",
      template: "Ficha del puesto, las tres preguntas para elegir modalidad, pasos en Deel, plan de 30 días y bienvenida.",
      checklist: "Ficha, modalidad confirmada, cuenta, contrato, invitación, plan de 30 días y bienvenida.",
    },
  },
  {
    n: 18, slug: "primer-equipo-remoto", category: "remote", status: "disponible",
    title: "Construye tu primer equipo remoto: roles, salarios y estructura",
    title_en: "Build your first remote team: roles, pay and structure",
    outcome: "Diseñar un organigrama inicial, definir responsabilidades y establecer bandas salariales.",
    outcome_en: "Design a first org chart, define responsibilities and set salary bands.",
    tools: ["Whimsical", "Google Sheets"],

    delivers: {
      result: "El organigrama de tu primer equipo remoto, con fichas de rol y bandas salariales.",
      template: "Inventario de tareas, ficha de rol, fórmulas de bandas por zona y orden de contratación.",
      checklist: "Inventario, organigrama por roles, fichas, bandas, zonas, fases y masa salarial.",
    },
  },
  {
    n: 19, slug: "empresa-internacional", category: "remote", status: "disponible",
    title: "Abre tu empresa internacional: elige el país adecuado",
    title_en: "Open your international company: choose the right country",
    outcome: "Comparar jurisdicciones según fiscalidad, costes, estructura societaria y necesidades operativas.",
    outcome_en: "Compare jurisdictions by tax, cost, corporate structure and operating needs.",
    tools: ["Google Sheets", "ChatGPT"],

    delivers: {
      result: "Tu matriz de decisión de país, con fuentes verificadas y las preguntas para tu asesoría.",
      template: "Perfil, seis criterios con peso, fórmulas de la matriz y los tres prompts para ChatGPT.",
      checklist: "Perfil, pesos, fuentes, verificación, matriz, sensibilidad, preguntas y resumen.",
    },
  },
  {
    n: 20, slug: "gestion-empresa-remota", category: "remote", status: "disponible",
    title: "Crea tu sistema de gestión de una empresa remota",
    title_en: "Create your remote company operating system",
    outcome: "Configurar un workspace con tareas, responsables, documentación, reuniones y seguimiento de objetivos.",
    outcome_en: "Set up a workspace with tasks, owners, docs, meetings and goal tracking.",
    tools: ["Notion", "Slack"],

    delivers: {
      result: "Tu workspace en Notion y Slack con tareas, responsables, documentación, reuniones y objetivos.",
      template: "Mapa de cinco piezas, propiedades de las bases de datos, manual, plantilla de reuniones y ritual de Slack.",
      checklist: "Mapa, tareas, manual, reuniones, objetivos, canales, ritual semanal y semana de prueba.",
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
