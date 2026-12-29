import { CHALLENGES, LEVELS, TRACK_OF, isAvailable, nDisponibles, type Challenge } from "@/lib/challenges/catalog";
import { textoClaro } from "@/app/oferta/claros";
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
    "Con el pase tienes todos los challenges publicados, en tu ordenador y en tu móvil, mientras esté activo. Lo cancelas cuando quieras escribiendo a admin@activexremote.com, sin permanencia.",
  ],
  [
    "¿Qué incluye la oferta de diciembre?",
    "El pase anual cuesta un 20 % menos que pagar mes a mes. Y si te suscribes al mensual antes del 1 de enero, pagas un 10 % menos cada mes mientras mantengas la suscripción.",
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

/** «Curso online de 45 minutos · Challenge 43 · Nivel avanzado»: qué es, en palabras normales. */
export function kickerChallenge(ch: Challenge): string {
  const nivel = ch.level > 1 ? ` · Nivel ${LEVELS[ch.level].label.toLowerCase()}` : "";
  return `Curso online de 45 minutos · Challenge ${ch.n}${nivel}`;
}

export function landingChallenge(ch: Challenge): OfertaConfig {
  const n = nDisponibles();
  const claro = textoClaro(ch);
  const track = TRACK_OF[ch.category];
  const puntos =
    track === "agents"
      ? ["Funcionando en 45 min", "Vídeo guiado", "Plantillas y prompts"]
      : ["Resultado en 45 min", "Vídeo guiado", "Plantilla y checklist"];
  return {
    interes: `challenge ${ch.slug}`,
    single: ch,
    preview: ch,
    kicker: kickerChallenge(ch),
    titulo: claro.titulo,
    sub: claro.desc,
    nombreOficial: `Challenge ${ch.n} · ${ch.title}`,
    puntos,
    faq: FAQ_BASE,
    cierre: {
      titulo: "Tu próximo paso dura 45 minutos",
      sub: `Empieza hoy y termina con algo hecho. Con el pase tienes además los otros ${n - 1} challenges.`,
    },
  };
}

/** Título y descripción de las landings de grupo (también son su <title> y meta description). */
export const TEXTOS_GRUPO = {
  empleo: {
    titulo: "Cursos prácticos para conseguir un trabajo en remoto",
    desc: (n: number) =>
      `${n} cursos en vídeo de 45 minutos que cubren toda la búsqueda: tu CV, tu LinkedIn, dónde encontrar ofertas, las entrevistas (también en inglés) y la negociación del sueldo. En cada uno lo haces tú mientras lo ves y terminas con algo listo para usar.`,
  },
  chatbots: {
    titulo: "Aprende a crear chatbots con IA que atienden a tus clientes las 24 horas",
    desc: (n: number) =>
      `${n} cursos en vídeo de 45 minutos, uno por canal: WhatsApp, Instagram, tu web, Telegram, el teléfono y más. En cada uno montas, paso a paso, un bot que contesta con la información de tu negocio.`,
  },
  remoteandtalent: {
    titulo: "Prepara tu CV, tu LinkedIn y tus entrevistas antes de presentarte a la próxima oferta",
    desc: (n: number) =>
      `Ya recibes ofertas de trabajo en remoto con Remote & Talent. Con estos ${n} cursos en vídeo de 45 minutos dejas a punto tu CV, tu perfil de LinkedIn y tus entrevistas (también en inglés), para presentarte a cada oferta con todo listo.`,
  },
};

export function landingEmpleo(): OfertaConfig {
  const items = CHALLENGES.filter((c) => TRACK_OF[c.category] === "professional" && isAvailable(c));
  return {
    interes: "empleo",
    preview: porSlug(["cv-ats"])[0] ?? items[0],
    kicker: `${items.length} cursos online de 45 minutos`,
    titulo: TEXTOS_GRUPO.empleo.titulo,
    sub: TEXTOS_GRUPO.empleo.desc(items.length),
    puntos: ["CV que pasa el ATS", "LinkedIn visible", "Entrevistas en inglés"],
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
      sub: "Cómpralos uno a uno o tenlos todos con el pase. Toca uno para ver su ficha.",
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
    kicker: `${items.length} cursos online de 45 minutos`,
    titulo: TEXTOS_GRUPO.chatbots.titulo,
    sub: TEXTOS_GRUPO.chatbots.desc(items.length),
    puntos: ["WhatsApp e Instagram", "Con tu información", "Desde nivel inicial"],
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
      sub: "Empieza por el chat de tu web (nivel inicial) y sube cuando quieras. Uno a uno o todos con el pase.",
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
      texto: "Vienes de la newsletter de Remote & Talent",
    },
    kicker: `Para suscriptores de Remote & Talent · ${items.length} cursos online`,
    titulo: TEXTOS_GRUPO.remoteandtalent.titulo,
    sub: TEXTOS_GRUPO.remoteandtalent.desc(items.length),
    puntos: ["CV apto para ATS", "LinkedIn optimizado", "Entrevistas en inglés"],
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
