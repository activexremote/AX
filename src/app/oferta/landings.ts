import { CATEGORIES, CHALLENGES, TRACK_OF, isAvailable, nDisponibles, type Challenge } from "@/lib/challenges/catalog";
import type { OfertaConfig } from "@/components/oferta/oferta-view";

// ══════════════════════════════════════════════════════════
//  Los textos de las landings de anuncios (/oferta/…)
//
//  Tono: cercano y profesional, frases cortas, un beneficio por línea. Sin
//  cifras de mercado ni testimonios que no podamos demostrar.
// ══════════════════════════════════════════════════════════

const disponible = (c: Challenge | undefined): c is Challenge => Boolean(c && isAvailable(c));
const porSlug = (slugs: string[]) => slugs.map((s) => CHALLENGES.find((c) => c.slug === s)).filter(disponible);

const FAQ_BASE: [string, string][] = [
  [
    "¿De verdad son 45 minutos?",
    "Sí. El vídeo te enseña cada paso y se para en cada «Tu turno» para que lo hagas tú. Contando lo que construyes, son unos 45 minutos de principio a fin.",
  ],
  [
    "¿Cómo funciona el pase?",
    "Con el pase tienes todos los challenges publicados, en tu ordenador y en tu móvil, mientras esté activo. Lo cancelas cuando quieras desde el correo de Stripe, sin permanencia.",
  ],
  [
    "¿Qué incluye la oferta de diciembre?",
    "Si te suscribes antes del 1 de enero, el pase anual tiene un 20 % de descuento y el mensual un 10 % menos cada mes, mientras mantengas la suscripción.",
  ],
  [
    "¿Necesito pagar herramientas?",
    "Para la mayoría basta con planes gratuitos o de prueba. En cada challenge ves qué herramientas usa antes de empezar.",
  ],
  [
    "¿Y si tengo dudas antes de comprar?",
    "Pulsa «Hablar con un agente», déjanos tu teléfono y te llamamos para ayudarte a elegir.",
  ],
];

export function landingChallenge(ch: Challenge): OfertaConfig {
  const n = nDisponibles();
  const track = TRACK_OF[ch.category];
  const puntos =
    track === "professional"
      ? ["Un avance real en tu búsqueda en 45 minutos", "Vídeo guiado: se para para que lo hagas tú", "Plantilla y checklist para reutilizar"]
      : track === "agents"
        ? ["Una automatización funcionando en 45 minutos", "Paso a paso, con pausas para que lo montes tú", "Plantillas y prompts listos para copiar"]
        : ["Un resultado real en 45 minutos, no teoría", "Vídeo guiado: se para para que lo hagas tú", "Plantilla y checklist para reutilizar"];
  return {
    interes: `challenge ${ch.slug}`,
    single: ch,
    preview: ch,
    kicker: `45 MIN CHALLENGE · ${CATEGORIES[ch.category].short}`,
    titulo: ch.title,
    sub: ch.outcome,
    puntos,
    faq: FAQ_BASE,
    cierre: {
      titulo: "Tu próximo paso dura 45 minutos",
      sub: `Empieza hoy y termina con algo hecho. Con el pase tienes además los otros ${n - 1} challenges.`,
    },
  };
}

export function landingEmpleo(): OfertaConfig {
  const items = CHALLENGES.filter((c) => TRACK_OF[c.category] === "professional" && isAvailable(c));
  return {
    interes: "empleo",
    preview: porSlug(["cv-ats"])[0] ?? items[0],
    kicker: `Empleo en remoto · ${items.length} challenges`,
    titulo: "Consigue trabajo en remoto con un método, no enviando CVs a ciegas",
    sub: `${items.length} challenges de 45 minutos que te llevan del CV que nadie lee a la oferta firmada: filtros ATS, LinkedIn, entrevistas en inglés y negociación.`,
    puntos: ["Un CV que supera los filtros ATS", "Un LinkedIn que encuentran los reclutadores", "Entrevistas y negociación con guion"],
    porque: {
      titulo: "Por qué no te llaman, y cómo se arregla",
      items: [
        { t: "Tu CV no pasa el primer filtro", d: "Muchas empresas criban con un ATS antes de que lo lea una persona. Lo adaptas a una oferta real y compruebas la coincidencia." },
        { t: "No apareces cuando te buscan", d: "Los reclutadores buscan por palabras clave. Ajustas titular, experiencia y skills para salir en sus búsquedas." },
        { t: "Llegas a la entrevista sin práctica", d: "Ensayas con un entrevistador de IA que te puntúa, preparas tus historias y negocias con datos." },
      ],
    },
    lista: {
      titulo: "Todo el camino, en pasos de 45 minutos",
      sub: "Hazlos en orden o empieza por el que más te urge. Todos entran en el pase.",
      items,
    },
    faq: FAQ_BASE,
    cierre: {
      titulo: "La próxima oferta puede ser la tuya",
      sub: "Prepara hoy el CV, el perfil y la entrevista. Empiezas en cuanto pagas.",
    },
  };
}

/** Los challenges en los que se monta un bot que conversa. */
const CHATBOTS = [
  "chat-web-ia",
  "whatsapp-ia",
  "instagram-dm-ia",
  "messenger-ia",
  "telegram-ia",
  "discord-ia",
  "slack-ia",
  "shopify-soporte-ia",
  "woocommerce-ia",
  "seguimiento-pedidos-ia",
  "hubspot-soporte-ia",
  "zendesk-ia",
  "sms-ia",
  "voz-ia",
  "omnicanal-ia",
  "agente-ia",
];

export function landingChatbots(): OfertaConfig {
  const items = porSlug(CHATBOTS);
  return {
    interes: "chatbots",
    preview: items[0],
    kicker: `Chatbots con IA · ${items.length} challenges`,
    titulo: "Monta chatbots con IA que atienden, venden y no se toman vacaciones",
    sub: "WhatsApp, Instagram, tu web, Telegram, voz… Un challenge por canal: en 45 minutos tienes un bot funcionando con la información de tu negocio.",
    puntos: ["Bots para WhatsApp, Instagram, web y más", "Con tu información: FAQ, catálogo y pedidos", "Desde nivel inicial, sin programar"],
    porque: {
      titulo: "Para quién es",
      items: [
        { t: "Negocios que pierden mensajes", d: "Responde al momento, a cualquier hora, y pasa a una persona solo lo que lo necesita." },
        { t: "Freelances y agencias", d: "Aprende a montar bots que puedes ofrecer a tus clientes, canal a canal." },
        { t: "Equipos de soporte y e-commerce", d: "Pedidos, envíos, devoluciones y tickets con respuestas que salen de tu documentación." },
      ],
    },
    lista: {
      titulo: "Un bot por canal",
      sub: "Empieza por el chat de tu web (nivel inicial) y sube cuando quieras. Todos entran en el pase.",
      items,
    },
    faq: FAQ_BASE,
    cierre: {
      titulo: "Tu primer bot, hoy",
      sub: "45 minutos, tu información y una plantilla probada. Empiezas en cuanto pagas.",
    },
  };
}

/** Lo que más pesa en una candidatura: perfil, CV, LinkedIn y entrevista. */
const PERFIL = [
  "cv-ats",
  "linkedin-reclutadores",
  "skill-gap-ofertas",
  "portfolio-prueba",
  "simulador-entrevistas",
  "historias-star",
  "ingles-entrevistas",
  "negocia-oferta",
];

export function landingRemoteAndTalent(): OfertaConfig {
  const items = porSlug(PERFIL);
  const n = nDisponibles();
  return {
    interes: "remoteandtalent",
    preview: porSlug(["linkedin-reclutadores"])[0] ?? items[0],
    contexto: {
      logo: "/logos/remoteandtalent.svg",
      marca: "Remote & Talent",
      texto: "te trae esta selección para que llegues a cada oferta con tu perfil a punto.",
    },
    kicker: "Para el talento de Remote & Talent",
    titulo: "Que tu perfil esté listo antes de que llegue la oferta",
    sub: "Cada semana recibes ofertas remotas. Para que te llamen, tu CV, tu LinkedIn y tu entrevista tienen que estar a la altura. Te ayudamos a dejarlos listos, en sesiones de 45 minutos.",
    puntos: ["CV adaptado a cada oferta y apto para ATS", "LinkedIn optimizado para las búsquedas de reclutadores", "Entrevistas practicadas, también en inglés"],
    porque: {
      titulo: "Antes de nada, un poco de contexto",
      items: [
        { t: "Compites con candidatos de todo el mundo", d: "Una oferta remota no se limita a tu ciudad. Lo que marca la diferencia es cómo presentas tu experiencia." },
        { t: "El filtro llega antes que la persona", d: "Muchos procesos empiezan con un ATS o una búsqueda por palabras clave. Si no encajas ahí, nadie llega a leerte." },
        {
          t: "Por eso existe ActiveXRemote",
          d: "Es la escuela práctica de trabajo remoto, aliada de Remote & Talent: challenges de 45 minutos con vídeo guiado, plantillas e IA para mejorar tu candidatura paso a paso.",
        },
      ],
    },
    lista: {
      titulo: "Empieza por tu perfil",
      sub: `Los ${items.length} challenges que más pesan en una candidatura. Con el pase tienes además los otros ${n - items.length}.`,
      items,
    },
    faq: [
      [
        "¿Qué relación hay con Remote & Talent?",
        "Remote & Talent te conecta con ofertas de trabajo remoto. ActiveXRemote, su escuela aliada, te ayuda a prepararte para conseguirlas: CV, LinkedIn, entrevistas y negociación.",
      ],
      ...FAQ_BASE,
    ],
    cierre: {
      titulo: "La próxima oferta, con tu perfil a punto",
      sub: "Empieza hoy por tu CV o tu LinkedIn. Accedes en cuanto pagas.",
    },
  };
}
