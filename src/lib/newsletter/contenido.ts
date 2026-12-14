import { ganchosDe, type Gancho, type TipoGancho } from "@/lib/banners/ganchos";
import { courseDeChallenge } from "@/lib/banners/producto";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  FREE_CHALLENGE,
  LEVELS,
  MIN_POR_CHALLENGE,
  PASS_PRICE_CENTS,
  challengeOutcome,
  challengeTitle,
  nDisponibles,
  type Challenge,
} from "@/lib/challenges/catalog";
import { videoFor } from "@/lib/challenges/videos/index";
import { withLocale } from "@/lib/i18n/routing";
import { formatAmount } from "@/lib/stripe/catalog";

// ══════════════════════════════════════════════════════════
//  Lo que dice cada newsletter
//
//  Se monta en el momento de enviarla, con los datos de ese momento: el
//  título y el resultado del catálogo, los pasos del guion del vídeo, los
//  entregables y, para el gancho, SOLO frases de ganchos.ts (verificadas una
//  a una). Los precios salen de catalog.ts al enviar: si cambian, el correo
//  siguiente ya lleva el nuevo; no hay ningún precio guardado.
//
//  Nada de urgencia inventada («últimas plazas», «sólo hoy»): no la hay.
// ══════════════════════════════════════════════════════════

type L = "es" | "en";

export type Tarjeta = { slug: string; numero: string; kicker: string; titulo: string; texto: string; ruta: string; imagen: string; color: string };

export type Edicion = {
  asunto: string;
  preheader: string;
  saludo: string;
  intro: string;
  principal: Tarjeta & {
    nivel: string;
    gancho: { kicker: string; titular: string; sub: string } | null;
    datos: { kicker: string; titular: string; sub: string }[];
    entregables: { icono: "resultado" | "plantilla" | "checklist"; titulo: string; texto: string }[];
    pasos: { min: number; titulo: string }[];
    nPasos: number;
    minutosPractica: number;
    herramientas: string[];
    gratis: boolean;
  };
  oferta:
    | { tipo: "compra"; precio: string; puntos: string[]; pase: string }
    | { tipo: "gratis"; puntos: string[] }
    | { tipo: "pase"; puntos: string[] };
  cta: string;
  posdata: string | null;
  relacionados: Tarjeta[];
};

/** La imagen de cabecera del correo (route /email/challenge/<slug>-<l>.png). */
export function imagenDe(c: Challenge, l: L): string {
  // La versión cambia si cambia el texto: los clientes de correo guardan las imágenes.
  let h = 0;
  for (const ch of `${challengeTitle(c, l)}|${c.level}|${videoFor(c.slug)?.checkpoints.length ?? 0}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `/email/challenge/${c.slug}-${l}.png?v=${h.toString(36)}`;
}

const rutaLanding = (c: Challenge, l: L) => withLocale(l, `/challenges/${c.slug}`);

function tarjeta(c: Challenge, l: L): Tarjeta {
  const cat = CATEGORIES[c.category];
  return {
    slug: c.slug,
    numero: String(c.n).padStart(2, "0"),
    kicker: `${l === "en" ? cat.short_en : cat.short} · ${l === "en" ? LEVELS[c.level].label_en : LEVELS[c.level].label}`,
    titulo: challengeTitle(c, l),
    texto: challengeOutcome(c, l),
    ruta: rutaLanding(c, l),
    imagen: imagenDe(c, l),
    color: cat.color,
  };
}

// El gancho del asunto: primero los de minutos y ahorro, que son los que más abren.
const PREFERENCIA: TipoGancho[] = ["rapidez", "ahorro", "stack", "resultado", "gratis"];
function ganchosOrdenados(c: Challenge): Gancho[] {
  return ganchosDe(courseDeChallenge(c.slug))
    .filter((g) => g.tipo !== "gratis" || c.slug === FREE_CHALLENGE)
    // En el gratuito manda el «gratis»: es lo que más abre.
    .sort((a, b) => Number(b.tipo === "gratis") - Number(a.tipo === "gratis") || PREFERENCIA.indexOf(a.tipo) - PREFERENCIA.indexOf(b.tipo));
}

export function edicion(opts: { challenge: Challenge; relacionados: Challenge[]; locale: L; nombre: string; conPase: boolean }): Edicion {
  const { challenge: c, locale: l, nombre } = opts;
  const en = l === "en";
  const v = videoFor(c.slug);
  const pasos = (v?.checkpoints ?? []).map((k) => ({ min: k.minutes, titulo: k.title }));
  const ganchos = ganchosOrdenados(c);
  const g = ganchos[0];
  const gratis = c.slug === FREE_CHALLENGE;
  const titulo = challengeTitle(c, l);

  // Asunto: el gancho verificado si lo hay; si no, el propio título.
  const asunto = g ? g[l].headline : titulo;
  const preheader = g ? `${titulo}. ${g[l].sub}` : challengeOutcome(c, l);

  // Los entregables sólo están redactados en español: en inglés, la versión corta.
  const d = c.delivers;
  const entregables: Edicion["principal"]["entregables"] = en
    ? [
        { icono: "resultado", titulo: "The result", texto: "Built and working on your own project when the video ends." },
        { icono: "plantilla", titulo: "The template", texto: "Reusable files and prompts, ready to download." },
        { icono: "checklist", titulo: "The checklist", texto: "Every step to implement it without missing anything." },
      ]
    : d
      ? [
          { icono: "resultado", titulo: "El resultado", texto: d.result },
          { icono: "plantilla", titulo: "La plantilla", texto: d.template },
          { icono: "checklist", titulo: "El checklist", texto: d.checklist },
        ]
      : [];

  const precio = formatAmount(CHALLENGE_PRICE_CENTS, l);
  const pase = formatAmount(PASS_PRICE_CENTS, l);
  const n = nDisponibles();
  const oferta: Edicion["oferta"] = gratis
    ? { tipo: "gratis", puntos: en ? ["Free with your account", "Video, template and checklist", "No card needed"] : ["Gratis con tu cuenta", "Vídeo, plantilla y checklist", "Sin tarjeta"] }
    : opts.conPase
      ? { tipo: "pase", puntos: en ? ["Included in your pass", "Video, template and checklist", `${MIN_POR_CHALLENGE} minutes, step by step`] : ["Incluido en tu pase", "Vídeo, plantilla y checklist", `${MIN_POR_CHALLENGE} minutos, paso a paso`] }
      : {
          tipo: "compra",
          precio,
          puntos: en ? ["Yours forever", "Video, template and checklist", "No subscription"] : ["Tuyo para siempre", "Vídeo, plantilla y checklist", "Sin suscripción"],
          pase: en ? `Or all ${n} challenges with the pass: ${pase} a month.` : `O los ${n} challenges con el pase: ${pase} al mes.`,
        };

  const minutosPractica = pasos.reduce((s, p) => s + p.min, 0);
  const primero = pasos[0];
  const posdata = primero
    ? en
      ? `P.S. The first step takes ${primero.min} minutes. Open the challenge and you'll see exactly what it is.`
      : `P. D.: El primer paso dura ${primero.min} minutos: «${primero.titulo}». Abre el challenge y lo verás.`
    : null;

  const cat = CATEGORIES[c.category];
  return {
    asunto,
    preheader,
    saludo: nombre ? (en ? `Hi ${nombre},` : `Hola, ${nombre}:`) : en ? "Hi," : "Hola:",
    intro: en
      ? `Today's challenge is about ${cat.short_en.toLowerCase()}: in ${MIN_POR_CHALLENGE} minutes you build it on your own project, following the video step by step.`
      : `El challenge de hoy es de ${cat.short.toLowerCase()}: en ${MIN_POR_CHALLENGE} minutos lo construyes sobre tu propio proyecto, siguiendo el vídeo paso a paso.`,
    principal: {
      ...tarjeta(c, l),
      nivel: en ? `${LEVELS[c.level].label_en} · ${LEVELS[c.level].hint_en}` : `${LEVELS[c.level].label} · ${LEVELS[c.level].hint}`,
      gancho: g ? { kicker: g[l].kicker, titular: g[l].headline, sub: g[l].sub } : null,
      datos: ganchos.slice(1, 3).map((x) => ({ kicker: x[l].kicker, titular: x[l].headline, sub: x[l].sub })),
      entregables,
      pasos: en ? [] : pasos,
      nPasos: pasos.length,
      minutosPractica,
      herramientas: c.tools.slice(0, 6),
      gratis,
    },
    oferta,
    cta: gratis ? (en ? "Start it free" : "Empezarlo gratis") : opts.conPase ? (en ? "Do it today" : "Hacerlo hoy") : en ? "See the challenge" : "Ver el challenge",
    posdata,
    relacionados: opts.relacionados.map((x) => tarjeta(x, l)),
  };
}
