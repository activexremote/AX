import { challengeDe, challengesAnunciables, CHALLENGES_GENERAL } from "@/lib/banners/producto";
import { MIN_POR_CHALLENGE, challengeBySlug } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Ganchos verificados de los challenges
//
//  Las frases que más clics traen («Ahorra 216 $ al año», «Publica tu web en
//  7 minutos», «4 herramientas en plan gratuito») son también las que más
//  fácil rompen la ley si la cifra no es verdad. Aquí están escritas a mano,
//  una a una, y cada una sale de un dato ya comprobado:
//
//   · ahorro: el plan que se usa en el vídeo frente a la alternativa de pago
//     que haría falta para lo mismo (la ficha PRO de cada challenge, con los
//     precios tal como los publica cada herramienta: si es en $, va en $).
//     Siempre a la baja: «más de 200 $» cuando son 239,88 $.
//   · gratis / stack: las herramientas en su plan gratuito. Nunca dice que el
//     challenge sea gratis (sólo lo es el primero, y entonces lo dice).
//   · rapidez: los minutos de un paso del vídeo (su «Tu turno»).
//   · resultado: lo que el catálogo dice que se consigue en 45 minutos.
//
//  `comprobar` y `paso` los revisa scripts/comprobar-ganchos.mts contra la
//  ficha PRO y el guion: si cambia un precio o un paso, el script falla y el
//  gancho se corrige antes de que salga en un anuncio.
//
//  La revisión de normas (normas.ts) deja pasar estas frases tal cual: una
//  cifra de ahorro o un «gratis» fuera de ellas sigue bloqueando.
// ══════════════════════════════════════════════════════════

export type TipoGancho = "ahorro" | "gratis" | "rapidez" | "resultado" | "stack";

export type TextoGancho = { kicker: string; headline: string; sub: string };

export type Gancho = {
  id: string;
  tipo: TipoGancho;
  es: TextoGancho;
  en: TextoGancho;
  /** De dónde sale, para quien revisa (y para la IA). */
  fuente: string;
  /** Textos que tienen que seguir en la ficha PRO del challenge (planes y precios). */
  comprobar?: string[];
  /** El paso del vídeo del que salen los minutos. */
  paso?: { titulo: string; min: number };
  /** En la campaña general, de qué challenge es. */
  slug?: string;
};

type T3 = [string, string, string];
const t = ([kicker, headline, sub]: T3): TextoGancho => ({ kicker, headline, sub });

function g(id: string, tipo: TipoGancho, es: T3, en: T3, fuente: string, extra: Pick<Gancho, "comprobar" | "paso"> = {}): Gancho {
  return { id, tipo, es: t(es), en: t(en), fuente, ...extra };
}

/** «Aprende en pasos de menos de 10 minutos»: sólo en los challenges cuyos pasos duran todos menos de 10. */
const PASOS_CORTOS = new Set([
  "valida-tu-idea",
  "precios-servicios",
  "producto-digital",
  "business-plan-ia",
  "primeros-100-leads",
  "linkedin-b2b",
  "newsletter",
  "agente-ia",
  "make-chatgpt",
  "web-con-ia",
  "marketing-con-ia",
  "automatiza-administracion",
  "coste-equipo-remoto",
  "talento-internacional",
  "primer-equipo-remoto",
  "gestion-empresa-remota",
]);

const pasosCortos = (): Gancho =>
  g(
    "pasos-cortos",
    "rapidez",
    ["Paso a paso", "Aprende en pasos de menos de 10 minutos", "Cada paso: lo ves, el vídeo para y lo haces en tu pantalla."],
    ["Step by step", "Learn in steps of under 10 minutes", "Each step: watch it, the video pauses, you do it on your screen."],
    "Todos los «Tu turno» del guion de este challenge duran menos de 10 minutos.",
  );

export const GANCHOS: Record<string, Gancho[]> = {
  "valida-tu-idea": [
    g(
      "gratis",
      "gratis",
      ["Challenge gratis", "Valida tu idea en 45 minutos, gratis con tu cuenta", "Problema, cliente y si alguien pagaría: lo compruebas con datos."],
      ["Free challenge", "Validate your idea in 45 minutes, free with your account", "Problem, customer and whether anyone would pay: checked with data."],
      "Es el challenge gratuito (FREE_CHALLENGE): se ve entero con registro.",
    ),
    g(
      "stack",
      "stack",
      ["4 herramientas", "Valida tu idea con 4 herramientas en plan gratuito", "ChatGPT, Planificador de palabras clave, Fathom y Tally, paso a paso."],
      ["4 tools", "Validate your idea with 4 tools on free plans", "ChatGPT, Keyword Planner, Fathom and Tally, step by step."],
      "PRO: ChatGPT gratis; Planificador de palabras clave gratis con cuenta de Google Ads; Fathom gratis para siempre; Tally gratis.",
      { comprobar: ["Gratis (investigación profunda limitada)", "Gratis con una cuenta de Google Ads", "Gratis para siempre", "Gratis (en los pagos, Tally"] },
    ),
    g(
      "encuesta",
      "rapidez",
      ["8 minutos", "Tu encuesta con preventa, montada en 8 minutos", "Con Tally, campos ocultos y reserva, dentro del challenge."],
      ["8 minutes", "Your pre-sale survey, built in 8 minutes", "With Tally, hidden fields and booking, inside the challenge."],
      "Paso «Monta la encuesta en Tally, con campos ocultos y reserva»: 8 minutos.",
      { paso: { titulo: "Monta la encuesta en Tally, con campos ocultos y reserva", min: 8 } },
    ),
    g(
      "landing",
      "rapidez",
      ["5 minutos", "Publica tu landing de preventa en 5 minutos", "Es uno de los 7 pasos guiados del challenge."],
      ["5 minutes", "Publish your pre-sale landing page in 5 minutes", "One of the 7 guided steps in the challenge."],
      "Paso «Publica tu landing de preventa»: 5 minutos (7 pasos en el guion).",
      { paso: { titulo: "Publica tu landing de preventa", min: 5 } },
    ),
  ],
  "landing-page": [
    g(
      "analitica",
      "ahorro",
      ["Analítica sin cuota", "Mide cada lead sin pagar 108 $ al año", "Tag Manager y GA4 gratis, frente a Plausible desde 9 $/mes."],
      ["No-fee analytics", "Track every lead without paying $108 a year", "Tag Manager and GA4 for free, versus Plausible from $9/month."],
      "PRO: Google Tag Manager + GA4, gratis; la alternativa Plausible Starter cuesta 9 $/mes (108 $ al año).",
      { comprobar: ["Starter 9 $/mes (hasta 10.000 páginas vistas)"] },
    ),
    g(
      "stack",
      "stack",
      ["Plan gratuito", "Landing, reservas y analítica con herramientas gratuitas", "Framer con subdominio gratis, Cal.com, Tag Manager y GA4."],
      ["Free plan", "Landing page, bookings and analytics with free tools", "Framer on a free subdomain, Cal.com, Tag Manager and GA4."],
      "PRO: Framer Free con subdominio .framer.website; Cal.com Individuals gratis; Tag Manager y GA4 gratis.",
      { comprobar: ["Free con subdominio .framer.website", "Individuals gratis para siempre"] },
    ),
    g(
      "construye",
      "rapidez",
      ["12 minutos", "Construye tu landing con IA en 12 minutos", "Formulario y reserva incluidos: el paso central del challenge."],
      ["12 minutes", "Build your landing page with AI in 12 minutes", "Form and booking included: the core step of the challenge."],
      "Paso «Construye la landing, el formulario y la reserva»: 12 minutos.",
      { paso: { titulo: "Construye la landing, el formulario y la reserva", min: 12 } },
    ),
    g(
      "resultado",
      "resultado",
      ["45 minutos", "Tu landing publicada y midiendo en 45 minutos", "Con Analytics, píxel, formulario y banner de cookies."],
      ["45 minutes", "Your landing page live and tracking in 45 minutes", "With Analytics, pixel, form and cookie banner."],
      "Catálogo: «Crear una landing con IA, publicarla y conectarla con Analytics, píxeles y formularios».",
    ),
  ],
  "precios-servicios": [
    g(
      "firma",
      "ahorro",
      ["Firma electrónica", "Envía propuestas con firma sin pagar 420 $ al año", "PandaDoc gratis (5 documentos al mes), frente a Qwilr desde 35 $/mes."],
      ["E-signature", "Send proposals with e-signature without paying $420 a year", "PandaDoc free (5 documents a month), versus Qwilr from $35/month."],
      "PRO: PandaDoc Free, 5 documentos al mes con firma; Qwilr Starter, 35 $/usuario/mes en pago anual (420 $ al año).",
      { comprobar: ["Free: 5 documentos al mes con firma electrónica", "Starter 35 $/usuario/mes anual"] },
    ),
    g(
      "senal",
      "ahorro",
      ["Sin cuota", "Cobra la señal del 50 % sin cuota mensual", "Con enlaces de pago de Stripe: pagas sólo una comisión por cobro."],
      ["No monthly fee", "Collect your 50% deposit with no monthly fee", "With Stripe Payment Links: you only pay a fee per payment."],
      "PRO: Stripe Payment Links, sin cuota mensual; 1,5 % + 0,25 € por pago con tarjeta estándar del EEE.",
      { comprobar: ["Sin cuota mensual; 1,5 % + 0,25 €"] },
    ),
    g(
      "coste-hora",
      "rapidez",
      ["4 minutos", "Calcula tu coste por hora real en 4 minutos", "Con el modelo de hoja de cálculo que te descargas."],
      ["4 minutes", "Work out your real hourly cost in 4 minutes", "With the spreadsheet model you download."],
      "Paso «Calcula tu sueldo bruto y tu coste por hora»: 4 minutos.",
      { paso: { titulo: "Calcula tu sueldo bruto y tu coste por hora", min: 4 } },
    ),
    g(
      "resultado",
      "resultado",
      ["3 niveles", "Tres niveles de precio con margen calculado", "Y tu propuesta lista para firmar, en un challenge de 45 minutos."],
      ["3 tiers", "Three price tiers with calculated margins", "And your proposal ready to sign, in a 45-minute challenge."],
      "Catálogo: «Crear tres niveles de precios, calcular márgenes y definir tu oferta comercial».",
    ),
  ],
  "producto-digital": [
    g(
      "sin-cuota",
      "ahorro",
      ["Sin cuota mensual", "Vende tu producto digital sin pagar cuota mensual", "Gumroad cobra una comisión sólo cuando vendes."],
      ["No monthly fee", "Sell your digital product with no monthly fee", "Gumroad only charges a fee when you sell."],
      "PRO: Gumroad, sin cuota mensual (10 % + 0,50 USD por venta directa, más el procesamiento de tarjeta).",
      { comprobar: ["Sin cuota mensual: 10 % + 0,50 USD por venta directa"] },
    ),
    g(
      "notion",
      "rapidez",
      ["9 minutos", "Monta tu producto en Notion en 9 minutos", "Una plantilla que tus clientes duplican con un clic."],
      ["9 minutes", "Build your product in Notion in 9 minutes", "A template your customers duplicate in one click."],
      "Paso «Monta el producto en Notion»: 9 minutos. PRO: Notion gratis para crear, publicar y que se duplique.",
      { paso: { titulo: "Monta el producto en Notion", min: 9 }, comprobar: ["Gratis para crear, publicar y que se duplique"] },
    ),
    g(
      "gumroad",
      "rapidez",
      ["7 minutos", "Tu página de venta en Gumroad en 7 minutos", "Con la compra de prueba hecha antes de lanzar."],
      ["7 minutes", "Your Gumroad sales page in 7 minutes", "With a test purchase done before launch."],
      "Paso «Monta la página de venta en Gumroad»: 7 minutos; el último paso es «Haz tu compra de prueba».",
      { paso: { titulo: "Monta la página de venta en Gumroad", min: 7 } },
    ),
    g(
      "stack",
      "stack",
      ["Plan gratuito", "Crea, diseña y vende con herramientas en plan gratuito", "Notion, Canva y Gumroad, con sus planes sin cuota."],
      ["Free plan", "Create, design and sell with tools on free plans", "Notion, Canva and Gumroad, on their no-fee plans."],
      "PRO: Notion gratis, Canva gratis, Gumroad sin cuota mensual (comisión por venta).",
      { comprobar: ["Gratis para crear, publicar y que se duplique", "Gratis. Pro: 110 €", "Sin cuota mensual: 10 %"] },
    ),
  ],
  "business-plan-ia": [
    g(
      "stack",
      "stack",
      ["Plan gratuito", "Tu business plan con IA, sin software de pago", "Claude, Google Sheets y Gamma en sus planes gratuitos."],
      ["Free plan", "Your AI business plan, with no paid software", "Claude, Google Sheets and Gamma on their free plans."],
      "PRO: Claude gratis (hasta 5 proyectos), Google Sheets gratis, Gamma gratis (400 créditos al darte de alta).",
      { comprobar: ["Gratis (hasta 5 proyectos)", "Gratis con una cuenta de Google.", "Gratis: 400 créditos"] },
    ),
    g(
      "prevision",
      "rapidez",
      ["7 minutos", "Mete tus supuestos y revisa la previsión en 7 minutos", "El modelo a 24 meses se calcula solo."],
      ["7 minutes", "Enter your assumptions, review the forecast: 7 minutes", "The 24-month model calculates itself."],
      "Paso «Mete tus supuestos y revisa la previsión»: 7 minutos (modelo financiero a 24 meses en Sheets).",
      { paso: { titulo: "Mete tus supuestos y revisa la previsión", min: 7 } },
    ),
    g(
      "mercado",
      "rapidez",
      ["5 minutos", "Dimensiona tu mercado con fuentes en 5 minutos", "Es el paso 2 del challenge, con tu proyecto de Claude."],
      ["5 minutes", "Size your market with sources in 5 minutes", "Step 2 of the challenge, with your Claude project."],
      "Paso «Dimensiona tu mercado con fuentes»: 5 minutos.",
      { paso: { titulo: "Dimensiona tu mercado con fuentes", min: 5 } },
    ),
    g(
      "resultado",
      "resultado",
      ["45 minutos", "Plan de negocio, previsión y deck en 45 minutos", "Modelo de ingresos, costes, mercado y escenarios."],
      ["45 minutes", "Business plan, forecast and deck in 45 minutes", "Revenue model, costs, market and scenarios."],
      "Catálogo: «Generar un plan de negocio con modelo de ingresos, costes, mercado y previsiones».",
    ),
  ],
  "primeros-100-leads": [
    g(
      "licencia",
      "ahorro",
      ["Sin Sales Navigator", "Prospecta sin pagar 1.079 $ al año de licencia", "Apollo en plan gratuito, frente a Sales Navigator Core (1.079,88 $/año)."],
      ["No Sales Navigator", "Prospect without paying for a $1,079-a-year licence", "Apollo on its free plan, versus Sales Navigator Core ($1,079.88/year)."],
      "PRO: Apollo Free (75 créditos al mes; buscar y filtrar no gasta); LinkedIn Sales Navigator Core, 1.079,88 US$/año.",
      { comprobar: ["1.079,88 US$/año", "Free: 75 créditos al mes"] },
    ),
    g(
      "stack",
      "stack",
      ["Plan gratuito", "Tus primeros 100 leads con herramientas en plan gratuito", "Apollo, Clay, ZeroBounce y HubSpot CRM, en sus planes gratis."],
      ["Free plan", "Your first 100 leads with tools on free plans", "Apollo, Clay, ZeroBounce and HubSpot CRM on their free plans."],
      "PRO: Apollo Free, Clay Free, ZeroBounce Freemium (100 validaciones al mes), HubSpot CRM Free.",
      { comprobar: ["Free: 75 créditos al mes", "Free: 100 data credits", "Freemium: 100 validaciones al mes", "Free: hasta 1.000 contactos y 2 usuarios"] },
    ),
    g(
      "verifica",
      "rapidez",
      ["4 minutos", "Verifica tus emails antes de escribir: 4 minutos", "Menos rebotes desde el primer envío."],
      ["4 minutes", "Verify your emails before writing: 4 minutes", "Fewer bounces from your very first send."],
      "Paso «Verifica los emails en ZeroBounce»: 4 minutos.",
      { paso: { titulo: "Verifica los emails en ZeroBounce", min: 4 } },
    ),
    g(
      "clay",
      "rapidez",
      ["9 minutos", "Enriquece y puntúa tus leads con IA en 9 minutos", "En Clay, con la investigación de cada empresa."],
      ["9 minutes", "Enrich and score your leads with AI in 9 minutes", "In Clay, researching each company."],
      "Paso «Enriquece y puntúa con IA en Clay»: 9 minutos.",
      { paso: { titulo: "Enriquece y puntúa con IA en Clay", min: 9 } },
    ),
  ],
  "sistema-ventas-automatizado": [
    g(
      "crm",
      "ahorro",
      ["CRM gratis", "Pipeline de ventas sin pagar 168 $ al año", "HubSpot gratis hasta 2 usuarios, frente a Pipedrive desde 14 $/mes."],
      ["Free CRM", "Sales pipeline without paying $168 a year for a CRM", "HubSpot free for up to 2 users, versus Pipedrive from $14/month."],
      "PRO: HubSpot Smart CRM Free hasta 2 usuarios; Pipedrive Lite desde 14 $/usuario/mes en pago anual (168 $ al año).",
      { comprobar: ["Free hasta 2 usuarios", "Lite desde 14 $/usuario/mes en pago anual"] },
    ),
    g(
      "entrada",
      "rapidez",
      ["10 minutos", "Automatiza la entrada de leads en 10 minutos", "Un escenario de Make que los mete en tu CRM."],
      ["10 minutes", "Automate lead capture in 10 minutes", "A Make scenario that drops them into your CRM."],
      "Paso «Monta el escenario 01 · Entrada de leads»: 10 minutos.",
      { paso: { titulo: "Monta el escenario 01 · Entrada de leads", min: 10 } },
    ),
    g(
      "agenda",
      "rapidez",
      ["6 minutos", "Tu agenda de reservas conectada en 6 minutos", "Cal.com con webhook: cada reserva entra en el pipeline."],
      ["6 minutes", "Your booking calendar connected in 6 minutes", "Cal.com with a webhook: every booking lands in the pipeline."],
      "Paso «Crea tu evento de Cal.com y el webhook»: 6 minutos.",
      { paso: { titulo: "Crea tu evento de Cal.com y el webhook", min: 6 } },
    ),
    g(
      "resultado",
      "resultado",
      ["45 minutos", "De la captación al seguimiento, automatizado en 45 minutos", "Formulario, CRM, reservas y seguimiento conectados con Make."],
      ["45 minutes", "From capture to follow-up, automated in 45 minutes", "Form, CRM, bookings and follow-up connected with Make."],
      "Catálogo: «Configurar un funnel desde la captación hasta el seguimiento comercial».",
    ),
  ],
  "meta-ads": [
    g(
      "biblioteca",
      "ahorro",
      ["Investigación gratis", "Analiza a la competencia sin pagar 588 $ al año", "La Biblioteca de anuncios es gratis; Foreplay cuesta desde 49 $/mes."],
      ["Free research", "Study competitors' ads without paying $588 a year", "The Ad Library is free; Foreplay costs from $49/month."],
      "PRO: Biblioteca de anuncios, gratis y sin cuenta; Foreplay Basic, 49 $/mes con pago anual (588 $ al año).",
      { comprobar: ["Gratis y sin cuenta.", "Basic 59 $/mes (49 $/mes con pago anual)"] },
    ),
    g(
      "campana",
      "rapidez",
      ["10 minutos", "Crea y publica tu campaña en 10 minutos", "Con presupuesto diario y fecha de fin que tú fijas."],
      ["10 minutes", "Create and publish your campaign in 10 minutes", "With a daily budget and end date you set."],
      "Paso «Crea y publica tu campaña»: 10 minutos. PRO: pagas sólo la inversión que fijas (presupuesto diario y fecha de fin).",
      { paso: { titulo: "Crea y publica tu campaña", min: 10 }, comprobar: ["presupuesto diario y fecha de fin"] },
    ),
    g(
      "medicion",
      "rapidez",
      ["9 minutos", "Píxel, consentimiento y API de conversiones en 9 minutos", "Para medir bien desde el primer euro."],
      ["9 minutes", "Pixel, consent and Conversions API in 9 minutes", "So you measure properly from the first euro."],
      "Paso «Instala píxel, consentimiento y API de conversiones»: 9 minutos.",
      { paso: { titulo: "Instala píxel, consentimiento y API de conversiones", min: 9 } },
    ),
    g(
      "freno",
      "resultado",
      ["Con freno", "Tu primera campaña publicada, con freno de gasto", "Calculas tu coste por lead objetivo y tu tope antes de lanzar."],
      ["With a brake", "Your first campaign live, with a spending brake", "You set your target cost per lead and cap before launching."],
      "Pasos «Calcula tu CPL objetivo y tu tope» y «Pon el freno y prepara la lectura».",
      { paso: { titulo: "Calcula tu CPL objetivo y tu tope", min: 5 } },
    ),
  ],
  "linkedin-b2b": [
    g(
      "crm",
      "ahorro",
      ["CRM gratis", "Seguimiento en un CRM gratis: sin 168 $ al año", "HubSpot gratis (2 usuarios, 1.000 contactos), frente a Pipedrive desde 14 $/mes."],
      ["Free CRM", "Follow-up in a free CRM: no $168 a year", "HubSpot free (2 users, 1,000 contacts), versus Pipedrive from $14/month."],
      "PRO: HubSpot CRM gratis (2 usuarios y 1.000 contactos); Pipedrive Lite desde 14 $/usuario/mes en pago anual (168 $ al año).",
      { comprobar: ["Gratis: 2 usuarios y 1.000 contactos", "Lite desde 14 $/usuario/mes con pago anual"] },
    ),
    g(
      "decisores",
      "rapidez",
      ["9 minutos", "Encuentra y puntúa a tus 20 decisores en 9 minutos", "Con filtros de Sales Navigator y una matriz de puntos."],
      ["9 minutes", "Find and score your 20 decision-makers in 9 minutes", "With Sales Navigator filters and a scoring matrix."],
      "Paso «Busca, guarda y puntúa tus 20 decisores»: 9 minutos.",
      { paso: { titulo: "Busca, guarda y puntúa tus 20 decisores", min: 9 } },
    ),
    g(
      "secuencia",
      "rapidez",
      ["8 minutos", "Tu secuencia escrita y 5 mensajes enviados en 8 minutos", "Sin sonar a plantilla: con tu proyecto de ChatGPT."],
      ["8 minutes", "Your sequence written and 5 messages sent in 8 minutes", "Without sounding templated: with your ChatGPT project."],
      "Paso «Escribe tu secuencia y envía las cinco primeras»: 8 minutos.",
      { paso: { titulo: "Escribe tu secuencia y envía las cinco primeras", min: 8 } },
    ),
    g(
      "resultado",
      "resultado",
      ["20 decisores", "20 decisores identificados y tu secuencia lista", "Perfil optimizado y prospección preparada en 45 minutos."],
      ["20 decision-makers", "20 decision-makers identified and your sequence ready", "Profile optimised and outreach prepared in 45 minutes."],
      "Catálogo: «Optimizar tu perfil, identificar decisores y preparar una secuencia de prospección».",
    ),
  ],
  newsletter: [
    g(
      "plataforma",
      "ahorro",
      ["Hasta 2.500 suscriptores", "Ahorra 216 $ al año en tu plataforma de newsletter", "Beehiiv gratis hasta 2.500 suscriptores, frente a Ghost(Pro) desde 18 $/mes."],
      ["Up to 2,500 subscribers", "Save $216 a year on your newsletter platform", "Beehiiv free up to 2,500 subscribers, versus Ghost(Pro) from $18/month."],
      "PRO: Beehiiv Free hasta 2.500 suscriptores; Ghost(Pro) Starter, 18 USD/mes en pago anual (216 $ al año).",
      { comprobar: ["Free: hasta 2.500 suscriptores", "Starter: 18 USD/mes en pago anual"] },
    ),
    g(
      "hosting",
      "gratis",
      ["Hosting gratis", "Tu página de suscripción en un hosting gratis con SSL", "Netlify Drop: arrastras la carpeta y está publicada con tu dominio."],
      ["Free hosting", "Your signup page on free hosting with SSL", "Netlify Drop: drag the folder in and it's live on your domain."],
      "PRO: Netlify Drop Free, 0 USD, 300 créditos al mes, dominios propios con SSL.",
      { comprobar: ["Free: 0 USD, 300 créditos al mes, dominios propios con SSL"] },
    ),
    g(
      "stack",
      "stack",
      ["4 herramientas", "Newsletter profesional con 4 herramientas en plan gratuito", "Beehiiv, Canva, Netlify Drop y mail-tester."],
      ["4 tools", "A professional newsletter with 4 tools on free plans", "Beehiiv, Canva, Netlify Drop and mail-tester."],
      "PRO: Beehiiv Free, Canva gratis para la cabecera, Netlify Drop Free, mail-tester gratis con límite diario.",
      { comprobar: ["Free: hasta 2.500 suscriptores", "Gratis para la cabecera", "Free: 0 USD", "Gratis con límite diario"] },
    ),
    g(
      "configura",
      "rapidez",
      ["8 minutos", "Crea y configura tu newsletter en 8 minutos", "Y prueba que llega a la bandeja de entrada antes de enviar."],
      ["8 minutes", "Create and set up your newsletter in 8 minutes", "And test that it lands in the inbox before sending."],
      "Paso «Crea y configura tu publicación en Beehiiv»: 8 minutos; después, «Prueba la entrega y programa».",
      { paso: { titulo: "Crea y configura tu publicación en Beehiiv", min: 8 } },
    ),
  ],
  "agente-ia": [
    g(
      "plan",
      "ahorro",
      ["Plan gratuito", "Ahorra 240 $ al año: tu agente, en plan gratuito", "Claude gratis con proyectos y skills; crear GPTs pide Plus (20 $/mes)."],
      ["Free plan", "Save $240 a year: your agent on a free plan", "Claude free with projects and skills; building GPTs needs Plus ($20/month)."],
      "PRO: Claude gratis (hasta 5 proyectos, skills y conectores); la alternativa, GPTs personalizados, requiere Plus a 20 $/mes (240 $ al año).",
      { comprobar: ["Gratis: hasta 5 proyectos, skills", "Crear GPTs requiere Plus (20 $/mes"] },
    ),
    g(
      "proyecto",
      "rapidez",
      ["7 minutos", "Crea el proyecto de tu agente en 7 minutos", "Instrucciones, archivos y una skill de cálculo en Claude."],
      ["7 minutes", "Set up your agent's project in 7 minutes", "Instructions, files and a calculation skill in Claude."],
      "Paso «Crea el proyecto en Claude»: 7 minutos.",
      { paso: { titulo: "Crea el proyecto en Claude", min: 7 } },
    ),
    g(
      "documentos",
      "resultado",
      ["Con tus documentos", "Un agente de IA que trabaja con tus documentos", "Lo pruebas con una batería de casos antes de usarlo."],
      ["With your documents", "An AI agent that works with your own documents", "You test it against a set of cases before using it."],
      "Catálogo: «Crear un agente que realice una tarea concreta utilizando tus propios documentos». Paso «Pasa la batería y corrige».",
    ),
    g(
      "pruebas",
      "ahorro",
      ["Pruebas por céntimos", "Prueba tu agente con 20 casos por céntimos", "Con la Console de Claude: pago por uso y sin cuota."],
      ["Testing for cents", "Test your agent on 20 cases for cents", "With the Claude Console: pay as you go, no subscription."],
      "PRO: Claude Console, pago por uso sin cuota; «20 casos salen por céntimos».",
      { comprobar: ["20 casos salen por céntimos", "Pago por uso, sin cuota"] },
    ),
  ],
  "make-chatgpt": [
    g(
      "automatizacion",
      "ahorro",
      ["Ahorro en automatización", "Ahorra más de 200 $ al año en automatización", "El flujo cabe en el plan gratis de Make; Zapier pide Professional (19,99 $/mes)."],
      ["Automation savings", "Save over $200 a year on automation", "The flow fits Make's free plan; Zapier needs Professional ($19.99/month)."],
      "PRO: Make Free (1.000 créditos/mes); Zapier Free sólo hace zaps de dos pasos, y el flujo (router, filtros, errores) pide Professional: 19,99 $/mes en pago anual = 239,88 $ al año.",
      { comprobar: ["Free: 1.000 créditos/mes", "solo Zaps de dos pasos", "Professional desde 19,99 $/mes en pago anual"] },
    ),
    g(
      "ia",
      "ahorro",
      ["IA por céntimos", "IA que clasifica y redacta por menos de un céntimo", "Unos 0,00028 $ por solicitud con la API de OpenAI."],
      ["AI for cents", "AI that sorts and drafts for less than a cent", "Around $0.00028 per request with the OpenAI API."],
      "PRO: OpenAI API, prepago por uso; «unos 0,00028 $ por solicitud».",
      { comprobar: ["unos 0,00028 $ por solicitud"] },
    ),
    g(
      "stack",
      "stack",
      ["Sin cuota mensual", "Formulario, base de datos e IA conectados sin cuota mensual", "Tally, Airtable y Make en plan gratuito; la IA, pago por uso."],
      ["No monthly fee", "Form, database and AI connected with no monthly fee", "Tally, Airtable and Make on free plans; AI on pay-as-you-go."],
      "PRO: Tally Free (webhooks incluidos), Airtable Free, Make Free y la API de OpenAI en prepago por uso.",
      { comprobar: ["Free: formularios y respuestas ilimitados, webhooks incluidos", "Free: 1.000 registros por base", "Free: 1.000 créditos/mes", "Prepago por uso"] },
    ),
    g(
      "formulario",
      "rapidez",
      ["7 minutos", "Conecta tu formulario a la automatización en 7 minutos", "Con webhook de Tally y consentimiento incluido."],
      ["7 minutes", "Connect your form to the automation in 7 minutes", "With a Tally webhook and consent built in."],
      "Paso «Crea el formulario y conecta el webhook»: 7 minutos.",
      { paso: { titulo: "Crea el formulario y conecta el webhook", min: 7 } },
    ),
  ],
  "web-con-ia": [
    g(
      "servidor",
      "gratis",
      ["Base de datos gratis", "Tu web con base de datos en un servidor gratis", "Supabase Free: 500 MB por proyecto para guardar cada solicitud."],
      ["Free database", "Your website with a database on a free server", "Supabase Free: 500 MB per project to store every request."],
      "PRO: Supabase Free, 2 proyectos activos y 500 MB por proyecto (se pausa tras 1 semana sin actividad).",
      { comprobar: ["Free: 2 proyectos activos y 500 MB por proyecto"] },
    ),
    g(
      "analitica",
      "ahorro",
      ["Sin cookies", "Analítica sin cookies: ahorra 108 $ al año", "Umami Cloud gratis (100.000 eventos al mes), frente a Plausible desde 9 $/mes."],
      ["Cookie-free", "Cookie-free analytics: save $108 a year", "Umami Cloud free (100,000 events a month), versus Plausible from $9/month."],
      "PRO: Umami Cloud Hobby gratis, 100.000 eventos al mes; Plausible Starter, 9 $/mes (108 $ al año).",
      { comprobar: ["Hobby: gratis, 100.000 eventos al mes", "Starter: 9 $/mes (1 web"] },
    ),
    g(
      "dominio",
      "rapidez",
      ["7 minutos", "Publica tu web en tu dominio en 7 minutos", "Dominio a precio de coste con Cloudflare."],
      ["7 minutes", "Publish your website on your own domain in 7 minutes", "Domain at cost price with Cloudflare."],
      "Paso «Publica en tu dominio»: 7 minutos. PRO: Cloudflare Registrar, pagas sólo el dominio al precio del registro.",
      { paso: { titulo: "Publica en tu dominio", min: 7 }, comprobar: ["Pagas sólo el dominio, al precio del registro"] },
    ),
    g(
      "primera",
      "rapidez",
      ["8 minutos", "Tu web con IA, primera versión en 8 minutos", "Con Lovable, desde unas instrucciones y un plan aprobado."],
      ["8 minutes", "Your AI website, first version in 8 minutes", "With Lovable, from instructions and an approved plan."],
      "Paso «Instrucciones, plan y primera versión»: 8 minutos.",
      { paso: { titulo: "Instrucciones, plan y primera versión", min: 8 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Sin programar", "Una web profesional con IA, sin saber programar", "Construida, conectada a su formulario y publicada en 45 minutos."],
      ["No coding", "A professional website with AI, no coding needed", "Built, connected to its form and published in 45 minutes."],
      "Catálogo: «Construir, personalizar y publicar una web funcional utilizando herramientas no-code».",
    ),
  ],
  "marketing-con-ia": [
    g(
      "programacion",
      "ahorro",
      ["Programación gratis", "Programa tus redes sin pagar 1.188 $ al año", "Buffer gratis (3 canales), frente a Hootsuite desde 99 $/mes."],
      ["Free scheduling", "Schedule your social posts without paying $1,188 a year", "Buffer free (3 channels), versus Hootsuite from $99/month."],
      "PRO: Buffer Free, 3 canales; Hootsuite Standard, 99 $/mes en pago anual (1.188 $ al año).",
      { comprobar: ["Free: 3 canales", "Standard 99 $/mes en pago anual"] },
    ),
    g(
      "semana",
      "rapidez",
      ["6 minutos", "Tu primera semana de publicaciones, programada en 6 minutos", "Con Buffer y el calendario de Notion."],
      ["6 minutes", "Your first week of posts, scheduled in 6 minutes", "With Buffer and the Notion calendar."],
      "Paso «Programa tu primera semana en Buffer»: 6 minutos.",
      { paso: { titulo: "Programa tu primera semana en Buffer", min: 6 } },
    ),
    g(
      "piezas",
      "rapidez",
      ["8 minutos", "Cuatro piezas escritas y revisadas en 8 minutos", "Con tu guía de voz dentro de un proyecto de IA."],
      ["8 minutes", "Four pieces written and reviewed in 8 minutes", "With your voice guide inside an AI project."],
      "Paso «Escribe y revisa tus cuatro primeras piezas»: 8 minutos.",
      { paso: { titulo: "Escribe y revisa tus cuatro primeras piezas", min: 8 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Con IA", "Tu departamento de marketing con IA en 45 minutos", "Ideas, textos, diseños y calendario, con tu voz."],
      ["With AI", "Your AI marketing department in 45 minutes", "Ideas, copy, designs and calendar, in your voice."],
      "Título y catálogo: «Crear un sistema que genere ideas, copies, publicaciones y calendarios de contenido».",
    ),
  ],
  "automatiza-administracion": [
    g(
      "automatizacion",
      "ahorro",
      ["Ahorro en automatización", "Ahorra más de 200 $ al año automatizando facturas", "El flujo cabe en el plan gratis de Make; Zapier pide Professional (19,99 $/mes)."],
      ["Automation savings", "Save over $200 a year automating invoices", "The flow fits Make's free plan; Zapier needs Professional ($19.99/month)."],
      "PRO: Make Free (1.000 créditos/mes, de sobra con ejecución diaria); Zapier Free sólo hace zaps de 2 pasos, y el flujo pide Professional: 19,99 $/mes en pago anual = 239,88 $ al año.",
      { comprobar: ["Free: 1.000 créditos/mes", "zaps de 2 pasos", "Professional desde 19,99 $/mes en pago anual"] },
    ),
    g(
      "factura",
      "ahorro",
      ["IA por céntimos", "Lee cada factura con IA por medio céntimo", "Estimado con la API de Gemini: pago por uso, sin cuota."],
      ["AI for cents", "Read every invoice with AI for half a cent", "Estimated with the Gemini API: pay as you go, no subscription."],
      "PRO: API de Gemini, pago por uso; «del orden de medio céntimo por factura, estimado».",
      { comprobar: ["medio céntimo por factura, estimado"] },
    ),
    g(
      "filtro",
      "rapidez",
      ["3 minutos", "El filtro de Gmail que separa tus facturas: 3 minutos", "El primer paso para que se archiven solas."],
      ["3 minutes", "The Gmail filter that sorts your invoices: 3 minutes", "The first step to having them file themselves."],
      "Paso «Crea el filtro de Gmail»: 3 minutos.",
      { paso: { titulo: "Crea el filtro de Gmail", min: 3 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Cada lunes", "Facturas archivadas solas y un resumen cada lunes", "Correo, Drive y registro conectados con Make."],
      ["Every Monday", "Invoices filed automatically and a summary every Monday", "Email, Drive and log connected with Make."],
      "Pasos «Completa las rutas: Drive, registro y etiqueta» y «Monta el resumen de los lunes».",
      { paso: { titulo: "Monta el resumen de los lunes", min: 5 } },
    ),
  ],
  "coste-equipo-remoto": [
    g(
      "divisa",
      "ahorro",
      ["Sin cuota mensual", "Paga a tu contractor en otra divisa sin cuota mensual", "Wise Business: alta única de 60 €; Revolut Business, desde 10 €/mes."],
      ["No monthly fee", "Pay your contractor in another currency, no monthly fee", "Wise Business: one-off €60 setup; Revolut Business from €10/month."],
      "PRO: Wise Business, alta única de 60 € en España y sin cuota mensual publicada; Revolut Business Basic desde 10 €/mes.",
      { comprobar: ["Alta única de 60 €", "Basic desde 10 €/mes"] },
    ),
    g(
      "calculadoras",
      "stack",
      ["Calculadoras gratuitas", "El coste real de cada contratación, con calculadoras gratuitas", "Deel, Remote y Oyster comparadas, y tu modelo en Google Sheets."],
      ["Free calculators", "The real cost of every hire, with free calculators", "Deel, Remote and Oyster compared, and your model in Google Sheets."],
      "PRO: calculadoras de Deel, Remote y Oyster gratuitas; Google Sheets gratis.",
      { comprobar: ["Gratuita y pública; puede pedirte un email", "Gratuita; el desglose ampliado pide crear cuenta", "Gratis con una cuenta de Google"] },
    ),
    g(
      "pais",
      "rapidez",
      ["8 minutos", "Consulta el coste empleador de cada país en 8 minutos", "Salario, cotizaciones y costes de contratación, país por país."],
      ["8 minutes", "Check the employer cost in each country in 8 minutes", "Salary, contributions and hiring costs, country by country."],
      "Paso «Consulta el coste empleador de cada país»: 8 minutos.",
      { paso: { titulo: "Consulta el coste empleador de cada país", min: 8 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Por país", "Cuánto cuesta de verdad tu equipo remoto, por país", "Una calculadora con salarios, contratación y costes operativos."],
      ["By country", "What your remote team really costs, by country", "A calculator with salaries, hiring and operating costs."],
      "Catálogo: «Crear una calculadora de costes laborales por país, incluyendo salarios, contratación y costes operativos».",
    ),
  ],
  "talento-internacional": [
    g(
      "coste",
      "stack",
      ["Calculadora gratuita", "Calcula el coste real por país antes de decidir", "Con la calculadora gratuita de Deel, en 7 minutos del challenge."],
      ["Free calculator", "Work out the real cost by country before deciding", "With Deel's free calculator, in 7 minutes of the challenge."],
      "Paso «Calcula el coste real»: 7 minutos. PRO: calculadora de costes de empleo de Deel, gratis.",
      { paso: { titulo: "Calcula el coste real", min: 7 }, comprobar: ["Gratis. Puede pedirte un email"] },
    ),
    g(
      "contrato",
      "rapidez",
      ["8 minutos", "Prepara el contrato de tu contractor en 8 minutos", "Con Deel y la checklist para repasar cada cláusula."],
      ["8 minutes", "Prepare your contractor's contract in 8 minutes", "With Deel and the checklist to review every clause."],
      "Paso «Prepara el contrato de tu contractor»: 8 minutos; después, «Repasa cada contrato con la checklist».",
      { paso: { titulo: "Prepara el contrato de tu contractor", min: 8 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Sin oficina", "Contrata talento en otro país sin abrir una oficina", "Contractor o empleado por EOR: cuál te encaja y cómo hacerlo."],
      ["No office", "Hire talent in another country without opening an office", "Contractor or EOR employee: which one fits and how to do it."],
      "Título del challenge y catálogo: «Entender las opciones de contratación internacional y configurar un proceso de incorporación utilizando Deel».",
    ),
    g(
      "incorporacion",
      "gratis",
      ["30 días", "Tu plan de incorporación de 30 días en Notion gratis", "Con plantilla para importar y el manual del equipo."],
      ["30 days", "Your 30-day onboarding plan in free Notion", "With an importable template and the team handbook."],
      "Paso «Importa el plan de 30 días y escribe la bienvenida». PRO: Notion Free 0 €.",
      { paso: { titulo: "Importa el plan de 30 días y escribe la bienvenida", min: 6 }, comprobar: ["Free 0 €"] },
    ),
  ],
  "primer-equipo-remoto": [
    g(
      "stack",
      "stack",
      ["4 herramientas", "Organigrama, bandas salariales y plan con herramientas gratuitas", "Miro, la guía salarial de Hays, Google Sheets y la calculadora de Deel."],
      ["4 tools", "Org chart, salary bands and plan with free tools", "Miro, the Hays salary guide, Google Sheets and Deel's calculator."],
      "PRO: Miro Free (3 tableros), calculadora y guía Hays gratis, Google Sheets gratis, calculadora pública de Deel.",
      { comprobar: ["Free: 3 tableros editables", "Gratis. La guía completa", "Gratis con una cuenta de Google", "Herramienta pública en la web de Deel"] },
    ),
    g(
      "organigrama",
      "rapidez",
      ["9 minutos", "Dibuja el organigrama de tu equipo en 9 minutos", "Con las fichas de cada rol escritas."],
      ["9 minutes", "Draw your team's org chart in 9 minutes", "With every role's profile written."],
      "Paso «Dibuja tu organigrama y escribe las fichas»: 9 minutos.",
      { paso: { titulo: "Dibuja tu organigrama y escribe las fichas", min: 9 } },
    ),
    g(
      "bandas",
      "rapidez",
      ["9 minutos", "Tus bandas salariales con benchmark en 9 minutos", "Con la guía salarial Hays 2026, gratuita."],
      ["9 minutes", "Your salary bands with benchmarks in 9 minutes", "With the free Hays 2026 salary guide."],
      "Paso «Monta tu benchmark y tus bandas»: 9 minutos. PRO: Guía Hays 2026 gratis.",
      { paso: { titulo: "Monta tu benchmark y tus bandas", min: 9 }, comprobar: ["Gratis. La guía completa se descarga gratis"] },
    ),
    g(
      "resultado",
      "resultado",
      ["12 meses", "Roles, salarios y plan de 12 meses para tu equipo", "Tu primer equipo remoto diseñado en 45 minutos."],
      ["12 months", "Roles, salaries and a 12-month plan for your team", "Your first remote team designed in 45 minutes."],
      "Catálogo: «Diseñar un organigrama inicial, definir responsabilidades y establecer bandas salariales». Paso «Rellena tu coste y tu plan de 12 meses».",
    ),
  ],
  "empresa-internacional": [
    g(
      "cobro",
      "ahorro",
      ["Sin cuota mensual", "Cobra en EUR y USD sin cuota mensual", "Wise Business: comisión única de 60 €; Qonto, desde 9 €/mes."],
      ["No monthly fee", "Get paid in EUR and USD with no monthly fee", "Wise Business: one-off €60 fee; Qonto from €9/month."],
      "PRO: Wise Business, sin cuota mensual y comisión única de 60 €; Qonto Basic, 9 €/mes (+ IVA, en pago anual).",
      { comprobar: ["comisión única de 60 €", "Basic 9 €/mes"] },
    ),
    g(
      "fuentes",
      "rapidez",
      ["12 minutos", "Investiga países con fuentes oficiales en 12 minutos", "Con investigación profunda y cada dato verificado."],
      ["12 minutes", "Research countries with official sources in 12 minutes", "With deep research and every figure verified."],
      "Paso «Investiga con fuentes y verifica»: 12 minutos.",
      { paso: { titulo: "Investiga con fuentes y verifica", min: 12 } },
    ),
    g(
      "resultado",
      "resultado",
      ["3 años", "Elige país con tu coste a 3 años delante", "Fiscalidad, costes y estructura comparados en una matriz."],
      ["3 years", "Choose a country with the 3-year cost in view", "Tax, costs and structure compared in one matrix."],
      "Catálogo: «Comparar jurisdicciones según fiscalidad, costes, estructura societaria y necesidades operativas». PRO: matriz y coste a 3 años en Sheets.",
    ),
    g(
      "sl",
      "gratis",
      ["Trámite gratuito", "Constituir tu SL en España: el trámite es gratuito", "Por PAE y CIRCE; pagas notaría y registro, con aranceles reducidos."],
      ["Free procedure", "Setting up your Spanish SL: the procedure is free", "Via PAE and CIRCE; you pay notary and registry, at reduced fees."],
      "PRO: PAE electrónico + CIRCE, «el trámite es gratuito; pagas los aranceles de notaría y registro, reducidos con estatutos tipo».",
      { comprobar: ["El trámite es gratuito; pagas los aranceles"] },
    ),
  ],
  "gestion-empresa-remota": [
    g(
      "stack",
      "stack",
      ["4 herramientas", "Tu empresa remota con 4 herramientas en plan gratuito", "Notion, Slack, Loom y Zapier: tareas, rituales, vídeo y avisos."],
      ["4 tools", "Your remote company with 4 tools on free plans", "Notion, Slack, Loom and Zapier: tasks, rituals, video and alerts."],
      "PRO: Notion Free 0 €, Slack Gratuito 0 €, Loom Starter 0 USD, Zapier Free 0 USD.",
      { comprobar: ["Free 0 €; Plus 9,50 €", "Gratuito 0 € (90 días", "Starter 0 USD (25 vídeos", "Free 0 USD (100 tareas/mes"] },
    ),
    g(
      "avisos",
      "rapidez",
      ["7 minutos", "Tus dos automatizaciones entre Notion y Slack en 7 minutos", "Avisos que llegan solos, sin escribir código."],
      ["7 minutes", "Your two Notion-to-Slack automations in 7 minutes", "Alerts that arrive on their own, no code."],
      "Paso «Crea tus dos automatizaciones»: 7 minutos.",
      { paso: { titulo: "Crea tus dos automatizaciones", min: 7 } },
    ),
    g(
      "kit",
      "rapidez",
      ["9 minutos", "Importa el kit en Notion y adapta tareas: 9 minutos", "Wiki, tareas, reuniones y decisiones en un solo sitio."],
      ["9 minutes", "Import the Notion kit and adapt your tasks: 9 minutes", "Wiki, tasks, meetings and decisions in one place."],
      "Paso «Importa el kit en Notion y adapta las tareas»: 9 minutos.",
      { paso: { titulo: "Importa el kit en Notion y adapta las tareas", min: 9 } },
    ),
    g(
      "resultado",
      "resultado",
      ["Objetivos y KR", "Tareas, responsables, reuniones y objetivos en un sistema", "El sistema de gestión de tu empresa remota en 45 minutos."],
      ["Goals and KRs", "Tasks, owners, meetings and goals in one system", "Your remote company's management system in 45 minutes."],
      "Catálogo: «Configurar un workspace con tareas, responsables, documentación, reuniones y seguimiento de objetivos».",
    ),
  ],
};

/** Los de la línea entera (campaña «challenges»), con las cifras sacadas del catálogo. */
function ganchosLinea(): Gancho[] {
  const n = challengesAnunciables().length;
  const total = n * MIN_POR_CHALLENGE;
  return [
    g(
      "pase",
      "resultado",
      ["45 MIN CHALLENGES", `${n} challenges de 45 minutos: ${total} minutos con el pase`, "Cada uno resuelve una tarea de negocio, con plantillas y checklist."],
      ["45 MIN CHALLENGES", `${n} challenges of 45 minutes: ${total} minutes with the pass`, "Each one solves a business task, with templates and a checklist."],
      `Catálogo: ${n} challenges disponibles × ${MIN_POR_CHALLENGE} minutos; el pase abre todos.`,
    ),
    g(
      "gratis",
      "gratis",
      ["Empieza gratis", "El primer challenge, gratis con tu cuenta", "Sólo tienes que registrarte para verlo entero."],
      ["Start free", "The first challenge, free with your account", "You just need to sign up to watch it all."],
      "El primero (FREE_CHALLENGE) se ve entero con registro.",
    ),
    g(
      "tarea",
      "rapidez",
      ["45 minutos", "Una tarea de negocio resuelta en 45 minutos", "Vídeo con pausas para hacerlo a la vez, a tu ritmo."],
      ["45 minutes", "One business task solved in 45 minutes", "A video that pauses so you do it as you go, at your pace."],
      "Formato idéntico en todos: 45 minutos con pausas «Tu turno».",
    ),
  ];
}

/**
 * Los ganchos de lo que anuncia la campaña. En la general, los de la línea
 * y, de cada challenge, los de ahorro y los de herramientas gratuitas (con
 * su challenge, para que el anuncio diga de cuál es).
 */
export function ganchosDe(course: string): Gancho[] {
  if (course === CHALLENGES_GENERAL) {
    const deCada = challengesAnunciables().flatMap((ch) =>
      (GANCHOS[ch.slug] ?? []).filter((x) => x.tipo === "ahorro" || x.tipo === "stack").map((x) => ({ ...x, id: `${ch.slug}:${x.id}`, slug: ch.slug })),
    );
    return [...ganchosLinea(), ...deCada];
  }
  const ch = challengeDe(course);
  if (!ch) return [];
  const propios = GANCHOS[ch.slug] ?? [];
  return PASOS_CORTOS.has(ch.slug) ? [...propios, pasosCortos()] : propios;
}

/** Las frases verificadas de una campaña, en los dos idiomas: la revisión de normas las deja pasar tal cual. */
export function frasesVerificadas(course: string): string[] {
  return ganchosDe(course).flatMap((x) => [x.es.kicker, x.es.headline, x.es.sub, x.en.kicker, x.en.headline, x.en.sub]).filter((s) => s.trim().length > 3);
}

/** Para la IA: los ganchos, con su fuente, en el idioma de la campaña. */
export function ganchosParaIa(course: string, lang: "es" | "en"): string {
  const lista = ganchosDe(course);
  if (!lista.length) return "";
  return lista
    .map((x) => {
      const tx = x[lang];
      const de = x.slug ? ` [challenge: ${challengeBySlug(x.slug)?.title ?? x.slug}]` : "";
      return `- (${x.tipo})${de} kicker «${tx.kicker}» · headline «${tx.headline}» · sub «${tx.sub}»\n  Fuente: ${x.fuente}`;
    })
    .join("\n");
}

/** Las pocas palabras de una etiqueta de tipo, para el panel. */
export const TIPOS_GANCHO: TipoGancho[] = ["ahorro", "gratis", "stack", "rapidez", "resultado"];
