import "server-only";

import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  CHALLENGES,
  FORMAT,
  FREE_CHALLENGE,
  MIN_POR_CHALLENGE,
  PASS_PLUS_PRICE_CENTS,
  PASS_ANUAL_PRICE_CENTS,
  PASS_PLUS_ANUAL_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeBySlug,
  isAvailable,
  minutosTotales,
  type Challenge,
} from "@/lib/challenges/catalog";
import { viaFor, type MyChallenges } from "@/lib/challenges/access";
import { recursosDe, siguienteDe } from "@/lib/challenges/recursos";
import { deliverablesFor, proFor, videoFor } from "@/lib/challenges/videos";
import { chapterStarts, timeline } from "@/lib/challenges/videos/types";
import { formatAmount } from "@/lib/stripe/catalog";

// ══════════════════════════════════════════════════════════
//  Lo que Ayuda sabe de los 45 MIN CHALLENGES
//
//  Todo sale de los mismos archivos que pintan la web y el vídeo: el
//  catálogo, los precios, las preguntas frecuentes y, de cada challenge, su
//  guion (lo que dice el narrador), sus pausas «Tu turno» con los pasos, los
//  prompts para copiar, los archivos, las herramientas con sus planes y
//  alternativas, los trucos y el checklist. Al publicar un challenge nuevo
//  (lib/challenges/videos/<slug>.ts) Ayuda ya lo sabe: no hay nada que subir.
//
//  Para no pasarse de contexto: el catálogo entero va resumido; en detalle
//  van el challenge en el que está la persona y los que nombra la pregunta.
// ══════════════════════════════════════════════════════════

const eur = (c: number) => formatAmount(c, "es");
const DETALLE_MAX = 60_000;

/** Lo general: formato, precios, acceso y preguntas frecuentes. */
function general(): string {
  const disponibles = CHALLENGES.filter(isAvailable);
  const faq = challengesCopy.es.faq.items
    .map(([q, a]) => `- ${q} ${a.replace(/\{pass\}/g, formatAmount(PASS_PRICE_CENTS, "es")).replace(/\{plus\}/g, formatAmount(PASS_PLUS_PRICE_CENTS, "es"))}`)
    .join("\n");
  return [
    `QUÉ SON: los 45 MIN CHALLENGES son ${disponibles.length} vídeos animados en los que construyes algo real mientras miras. Cada challenge dura ${MIN_POR_CHALLENGE} minutos contando lo que haces tú: el vídeo enseña cada paso y se para en cada «Tu turno» para que lo hagas en tu pantalla. Con el pase completo son ${minutosTotales()} minutos de contenido (${Math.round(minutosTotales() / 60)} h). Cada challenge deja tres entregables: un resultado (algo funcionando), una plantilla reutilizable y un checklist para comprobarlo.`,
    `LOS 5 BLOQUES DE CADA CHALLENGE: ${FORMAT.map((f) => `${f.from}–${f.to} min ${f.title} (${f.body})`).join("; ")}.`,
    `PRECIOS: un challenge suelto ${eur(CHALLENGE_PRICE_CENTS)}, pago único y es tuyo para siempre. Pase mensual con todos los challenges: ${eur(PASS_PRICE_CENTS)}/mes en un dispositivo (el ordenador) o ${eur(PASS_PLUS_PRICE_CENTS)}/mes en dos (ordenador y móvil). También al año, en un solo pago y con un 20 % menos: ${eur(PASS_ANUAL_PRICE_CENTS)} o ${eur(PASS_PLUS_ANUAL_PRICE_CENTS)} al año. Se renueva solo hasta que se cancela. Pago con Stripe. El challenge «${challengeBySlug(FREE_CHALLENGE)?.title}» es gratis entero con una cuenta, sin tarjeta. El primer capítulo de cualquier challenge se puede ver gratis.`,
    `DÓNDE ESTÁ CADA COSA: [Mis challenges](/mis-challenges) en el campus reúne los challenges de la persona con su progreso y los que puede añadir (comprar suelto o con el pase). Cada challenge se abre en su panel: /challenges/<slug>/ver, con el vídeo, «Tu ruta» (las pausas con sus pasos, archivos y enlaces), los entregables (plantilla y checklist), las descargas, las herramientas y los trucos. Si alguien no tiene un challenge, en ese mismo panel ve el primer capítulo y puede comprarlo.`,
    `CÓMO FUNCIONA EL REPRODUCTOR: espacio o K pausa; flechas o J/L avanzan y retroceden; F pantalla completa; C subtítulos; 1–5 saltan a cada bloque. Botón «Voz» para la narración donde la hay. Velocidad 1×–2×. Retoma donde lo dejaste. En cada «Tu turno» hay botones para copiar el prompt, una cuenta atrás, los archivos que hacen falta y el enlace a la herramienta; «Hecho, sigo» continúa y «Ver otra vez el paso» lo repite.`,
    `PREGUNTAS FRECUENTES:\n${faq}`,
  ].join("\n\n");
}

/** Una línea por challenge del catálogo, para «¿qué challenge me sirve para…?». */
function catalogo(mine: MyChallenges | null): string {
  return CHALLENGES.map((c) => {
    const disponible = isAvailable(c) && videoFor(c.slug);
    const acceso = !mine ? "" : viaFor(mine, c.slug) ? " · LO TIENE" : disponible ? " · no lo tiene" : "";
    const files = proFor(c.slug)?.files.map((f) => f.file).join(", ");
    return [
      `${String(c.n).padStart(2, "0")}. «${c.title}» [${CATEGORIES[c.category].short}]${disponible ? "" : " (próximamente)"}${acceso}`,
      `   Qué consigues: ${c.outcome}`,
      `   Herramientas: ${c.tools.join(", ")}`,
      c.delivers ? `   Entregables: ${c.delivers.result} / ${c.delivers.template} / ${c.delivers.checklist}` : "",
      files ? `   Archivos: ${files}` : "",
      disponible ? `   Abrir: [${c.title}](/challenges/${c.slug}/ver)` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }).join("\n");
}

/** Todo lo de un challenge: guion, pausas, archivos, herramientas, trucos y checklist. */
export function detalle(slug: string): string {
  const ch = challengeBySlug(slug);
  const v = videoFor(slug);
  if (!ch || !v) return "";
  const pro = proFor(slug);
  const deliv = deliverablesFor(slug);
  const tl = timeline(v);
  const caps = chapterStarts(v);
  const sig = siguienteDe(slug);
  const fmt = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

  const l: string[] = [`## Challenge ${String(ch.n).padStart(2, "0")} · «${ch.title}» — panel: /challenges/${slug}/ver`, `Qué consigues: ${ch.outcome}`];
  l.push(`Bloques del vídeo: ${caps.map((c) => `${FORMAT.find((f) => f.key === c.key)?.title} en ${fmt(c.start)}`).join(", ")}.`);

  l.push("### Las pausas «Tu turno», en orden");
  v.checkpoints.forEach((cp, i) => {
    const escena = tl.find((s) => s.checkpoint === cp.id);
    const r = recursosDe(slug, cp);
    l.push(`${i + 1}. «${cp.title}» (${cp.minutes} min${escena ? `, el vídeo para en ${fmt(escena.end)}` : ""})`);
    cp.steps.forEach((s, j) => l.push(`   ${j + 1}) ${s}`));
    if (r.files.length) l.push(`   Archivos de este paso: ${r.files.map((f) => `${f.file} (${f.label})`).join(", ")}`);
    if (r.links.length) l.push(`   Enlaces de este paso: ${r.links.map((x) => `${x.label} ${x.url}`).join(", ")}`);
    if (cp.copy) l.push(`   Texto para copiar («${cp.copy.label}»):\n${cp.copy.text.slice(0, 2500)}`);
  });

  if (pro) {
    l.push(`### Herramientas (comprobadas el ${pro.verifiedAt})`);
    for (const t of pro.tools) {
      l.push(`- ${t.job}: ${t.pick.name} (${t.pick.plan}; alta en ${t.pick.signup}). Por qué: ${t.reason} ${t.pick.why}${t.pick.deal ? ` Descuento: ${t.pick.deal.text}` : ""}`);
      l.push(`  Alternativas: ${t.alternatives.map((a) => `${a.name} (${a.plan}; ${a.signup}) — ${a.why}`).join(" | ")}`);
    }
    if (pro.files.length) {
      l.push("### Archivos descargables (en el panel, sección Descargas)");
      for (const f of pro.files) l.push(`- ${f.file} · ${f.label}: ${f.description}`);
    }
    if (pro.tricks.length) {
      l.push("### Trucos");
      for (const t of pro.tricks) l.push(`- ${t.title}: ${t.body}`);
    }
  }
  if (deliv) {
    l.push(`### Entregables: plantilla «${deliv.title ?? deliv.filename}» (${deliv.filename}) y checklist`);
    for (const c of deliv.checklist) l.push(`- [ ] ${c.label}: ${c.detail}`);
  }
  l.push("### Lo que dice el narrador");
  l.push(tl.map((s) => s.captions.map(([, t]) => t).join(" ")).join("\n"));
  if (sig) l.push(`Siguiente challenge del catálogo: «${sig.title}» (/challenges/${sig.slug}/ver).`);
  return l.join("\n");
}

/** Palabras de los títulos que no distinguen un challenge de otro. */
const COMUNES = new Set(["minutos", "construye", "primer", "primeros", "negocio", "empresa", "remoto", "remota", "sistema"]);

/** Los challenges que nombra la pregunta (por título, slug o herramienta propia). */
function nombrados(pregunta: string): Challenge[] {
  const q = pregunta.toLowerCase();
  const pal = (t: string) =>
    t
      .toLowerCase()
      .split(/[^a-záéíóúñü0-9]+/)
      .filter((w) => w.length > 5 && !COMUNES.has(w));
  return CHALLENGES.filter((c) => isAvailable(c) && videoFor(c.slug))
    .map((c) => ({ c, n: q.includes(c.slug) ? 10 : pal(c.title).filter((w) => q.includes(w)).length }))
    .filter((x) => x.n >= 1)
    .sort((a, b) => b.n - a.n)
    .slice(0, 2)
    .map((x) => x.c);
}

/**
 * El bloque de los challenges para el contexto de Ayuda. `slug` es el
 * challenge que tiene abierto la persona (si está en uno).
 */
export function conocimientoChallenges({ slug, pregunta, mine }: { slug: string | null; pregunta: string; mine: MyChallenges | null }): string {
  const actual = slug && challengeBySlug(slug) ? slug : null;
  const extra = nombrados(pregunta).map((c) => c.slug).filter((s) => s !== actual);
  const partes = [`45 MIN CHALLENGES — GENERAL:\n${general()}`, `CATÁLOGO DE CHALLENGES:\n${catalogo(mine)}`];
  if (mine) {
    const suyos = CHALLENGES.filter((c) => viaFor(mine, c.slug)).length;
    partes.push(
      `ACCESO DE QUIEN PREGUNTA: ${mine.staff ? "es del equipo (ve todos)" : mine.pass ? `tiene el pase (${mine.passPlan === "pc_movil" ? "ordenador + móvil" : "un ordenador"}): ve todos` : `tiene ${suyos} challenge(s); los demás puede comprarlos sueltos o con el pase desde [Mis challenges](/mis-challenges)`}.`,
    );
  }
  let usado = 0;
  for (const s of [actual, ...extra].filter((x): x is string => Boolean(x))) {
    const d = detalle(s);
    if (usado + d.length > DETALLE_MAX && usado > 0) break;
    partes.push(`${s === actual ? "CHALLENGE QUE TIENE ABIERTO AHORA (todo su contenido)" : "CHALLENGE QUE NOMBRA LA PREGUNTA"}:\n${d.slice(0, DETALLE_MAX)}`);
    usado += d.length;
  }
  return partes.join("\n\n---\n\n");
}
