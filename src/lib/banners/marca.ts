// ══════════════════════════════════════════════════════════
//  Lo que la IA sabe de la escuela al escribir un anuncio
//
//  ⚠︎ DATOS VERIFICADOS es la única fuente de hechos que puede usar. Sale de
//  la landing (app/bienvenida/copy.ts). Si cambia la convocatoria, el número
//  de módulos o el formato, se cambia aquí: un anuncio con un dato viejo es
//  publicidad engañosa aunque nadie lo haya hecho a propósito.
//
//  Lo que NO está a propósito:
//   · las plazas disponibles (en la web son un dato de maqueta);
//   · testimonios y cifras de alumnos;
//   · precios (cambian por plan y por fecha, y un precio en un anuncio tiene
//     que llevar IVA y condiciones).
// ══════════════════════════════════════════════════════════

import { challengeDe, challengesAnunciables, esDeChallenges, PROGRAMAS } from "@/lib/banners/producto";
import { CATEGORIES, FORMAT, FREE_CHALLENGE, challengeBySlug } from "@/lib/challenges/catalog";
import { proFor } from "@/lib/challenges/videos";
import { ganchosParaIa } from "@/lib/banners/ganchos";

export const MARCA = `ActiveXRemote es The Remote Business School: una escuela online que forma a
profesionales para trabajar en remoto para empresas de todo el mundo y para
montar negocios sin fronteras.

TONO DE VOZ:
- Tuteo siempre.
- Contraste: «no es X, es Y». Rompe la expectativa y define. El gancho de la
  marca es «No es que te falte talento. Es que nadie te ha enseñado a
  trabajar sin fronteras».
- Frase corta. Cifras en dígitos. Sin adjetivos de folleto («increíble»,
  «transformador», «disruptivo»), sin emojis ni exclamaciones dobles.
- Comillas latinas «» y puntos suspensivos de un carácter (…).
- Títulos en frase, no En Mayúscula Cada Palabra.`;

export const DATOS: Record<(typeof PROGRAMAS)[number], string> = {
  escuela: `- 14 módulos en directo: 7 de núcleo comunes y 7 de especialización.
- Dos caminos: Remote Professional (trabajar en remoto para empresas
  internacionales) y Remote Founder (montar un negocio sin fronteras). Se
  pueden hacer los dos.
- 56 horas en directo repartidas en 7 fines de semana. Cada módulo son 4 horas
  en vivo con frameworks, herramientas reales y un ejercicio aplicado al caso
  de cada alumno: se sale con entregables, no con apuntes.
- Grupo reducido por convocatoria, campus virtual con las grabaciones y
  acompañamiento en Slack durante todo el programa.
- Herramientas que se trabajan: Notion, Slack, Wise, Deel, Zapier, LLMs.
- La próxima convocatoria arranca el 25 de enero.
- 100 % online y en directo.`,
  "remote-professional": `- Curso Remote Professional: para trabajar en remoto para empresas de todo el
  mundo. 7 módulos de núcleo + 7 de especialización (14 en total).
- Se trabaja la candidatura internacional, la marca profesional y la forma de
  trabajar en equipos distribuidos y asíncronos.
- 56 horas en directo en 7 fines de semana; módulos de 4 horas con ejercicio
  práctico aplicado a tu caso y entregables.
- Grupo reducido, campus virtual con grabaciones, acompañamiento en Slack.
- Herramientas: Notion, Slack, Wise, Deel, Zapier, LLMs.
- La próxima convocatoria arranca el 25 de enero.`,
  "remote-founder": `- Curso Remote Founder: para construir un negocio sin fronteras. 7 módulos de
  núcleo + 7 de especialización (14 en total).
- Se trabaja la oferta, la captación de clientes internacionales, los
  procesos y las herramientas para operar en remoto.
- 56 horas en directo en 7 fines de semana; módulos de 4 horas con ejercicio
  práctico aplicado a tu proyecto y entregables.
- Grupo reducido, campus virtual con grabaciones, acompañamiento en Slack.
- Herramientas: Notion, Slack, Wise, Deel, Zapier, LLMs.
- La próxima convocatoria arranca el 25 de enero.`,
};

// ── Los 45 MIN CHALLENGES ─────────────────────────────────
// Sale del catálogo (lib/challenges/catalog.ts) y de la ficha PRO de cada
// vídeo (lib/challenges/videos): si cambia un challenge, el anuncio cambia
// con él. Sin precios, como en la escuela: sólo que el primero es gratis.

const FORMATO_45 = FORMAT.map((f) => `${String(f.from).padStart(2, "0")}–${String(f.to).padStart(2, "0")} ${f.title}`).join(" · ");

function datosChallenges(): string {
  const lista = challengesAnunciables();
  const porCategoria = Object.entries(CATEGORIES)
    .map(([k, c]) => {
      const de = lista.filter((x) => x.category === k);
      return de.length ? `  · ${c.short} (${de.length}): ${de.map((x) => x.title).join(" | ")}` : null;
    })
    .filter(Boolean)
    .join("\n");
  const gratis = challengeBySlug(FREE_CHALLENGE);
  return `- 45 MIN CHALLENGES: la línea de vídeos prácticos de ActiveXRemote. ${lista.length} challenges; cada uno resuelve UNA tarea concreta de negocio en 45 minutos.
- Formato idéntico en todos: ${FORMATO_45}. Es un vídeo con pausas marcadas para ir haciéndolo a la vez: se ve a tu ritmo, NO es en directo ni tiene convocatoria.
- Cada challenge deja tres cosas: un resultado construido (algo publicado o en marcha), plantillas descargables de verdad (hojas de cálculo, frameworks, prompts, webs) y un checklist para implementarlo.
- En cada paso se comparan tres herramientas del mercado y se trabaja con la mejor, con enlace directo para darse de alta.
- Ejemplos ficticios pero realistas, listos para copiar a tu caso.
- El primero es gratis con tu cuenta${gratis ? ` («${gratis.title}»)` : ""}: basta con registrarse.
- En esta campaña SÍ se puede decir «gratis», pero siempre con «con tu cuenta» o «con registro» al lado, y sólo del primero.
- Se compran sueltos o con un pase mensual que abre todos.
- Categorías y títulos:
${porCategoria}`;
}

function datosChallenge(slug: string): string {
  const ch = challengeBySlug(slug)!;
  const pro = proFor(slug);
  const herramientas = pro?.tools.length
    ? pro.tools.map((t) => `  · ${t.job}: ${t.pick.name} (frente a ${t.alternatives.map((a) => a.name).join(" y ")}). ${t.reason}`).join("\n")
    : `  · ${ch.tools.join(", ")}`;
  const archivos = pro?.files.length ? pro.files.map((f) => `  · ${f.label}: ${f.description}`).join("\n") : null;
  const gratis = slug === FREE_CHALLENGE;
  return `- Challenge ${String(ch.n).padStart(2, "0")} de los 45 MIN CHALLENGES de ActiveXRemote, categoría ${CATEGORIES[ch.category].label}.
- Título: «${ch.title}».
- Qué consigues en 45 minutos: ${ch.outcome}
- Es un vídeo de 45 minutos con pausas para hacerlo a la vez (${FORMATO_45}). Se ve a tu ritmo: NO es en directo ni tiene convocatoria.
${ch.delivers ? `- Lo que te llevas:
  · Resultado: ${ch.delivers.result}
  · Plantillas: ${ch.delivers.template}
  · Checklist: ${ch.delivers.checklist}` : ""}
- Herramientas (en cada paso, tres opciones del mercado y se trabaja con la mejor):
${herramientas}
${archivos ? `- Archivos descargables:\n${archivos}` : ""}
- ${gratis ? "Es GRATIS con tu cuenta: basta con registrarse para verlo entero. En esta campaña SÍ se puede decir «gratis», siempre con «con tu cuenta» o «con registro» al lado." : "Se compra suelto o dentro del pase mensual de los challenges. Este NO es gratis: no digas que el challenge es gratis. «Gratis» sólo puede salir dentro de un GANCHO VERIFICADO copiado tal cual (habla de las herramientas, no del challenge)."}
- Es uno de ${challengesAnunciables().length} challenges.`.replace(/\n{2,}/g, "\n");
}

/**
 * Los únicos hechos que la IA puede usar para lo que anuncia la campaña. Con
 * idioma, en los challenges, también los GANCHOS VERIFICADOS (ganchos.ts):
 * las frases con cifra de ahorro, minutos o «gratis» que se pueden usar
 * porque salen de un dato comprobado, y sólo tal cual.
 */
export function datosDe(course: string, lang?: "es" | "en"): string {
  const base = course === "challenges" ? datosChallenges() : challengeDe(course) ? datosChallenge(challengeDe(course)!.slug) : (DATOS[course as keyof typeof DATOS] ?? DATOS.escuela);
  const ganchos = lang && esDeChallenges(course) ? ganchosParaIa(course, lang) : "";
  if (!ganchos) return base;
  return `${base}

GANCHOS VERIFICADOS (las frases que más clics traen y que se pueden usar
porque cada cifra está comprobada; van en el idioma del anuncio):
${ganchos}
CÓMO SE USAN:
- Cópialos TAL CUAL, palabra por palabra: "kicker", "headline" y "sub" del
  mismo gancho, o sólo su "headline". Una cifra de ahorro, unos minutos o un
  «gratis» que no salgan de aquí, copiados exactos, bloquean el anuncio.
- En el "primaryText" puedes repetir el titular o la línea de apoyo de un
  gancho tal cual y explicar el resto con los DATOS VERIFICADOS, sin otras
  cifras de dinero.
- Cada variante, con un gancho distinto.`;
}

/** Qué pide cada ángulo en un challenge (vídeo de 45 minutos). */
const ANGULO_GUIA_CHALLENGES: Record<string, string> = {
  ahorro: "Ahorro: el dinero que te ahorras o lo que haces en plan gratuito. Usa TAL CUAL un GANCHO VERIFICADO de tipo ahorro, gratis o stack. Es el ángulo de más clic: titular corto con la cifra delante.",
  obstaculo: "Obstáculo: no te falta otro curso de 40 horas; te falta hacerlo una vez, guiado. Contraste «no es X, es Y». Sin atribuir la barrera a quien lee.",
  rapidez: "Rapidez: 45 minutos, con pausas para hacerlo a la vez. Mejor aún, un paso concreto en minutos: usa TAL CUAL un GANCHO VERIFICADO de tipo rapidez («Publica tu web en tu dominio en 7 minutos»).",
  resultado: "Resultado: lo que tienes construido al minuto 45 (publicado, en marcha, medido). Concreto y visual, sin prometer ventas ni clientes.",
  entregables: "Entregables: las plantillas y archivos que te llevas (hojas de cálculo, frameworks, prompts, checklist). Que se vea que son de verdad.",
  herramientas: "Herramientas: el stack que se usa, comparando tres opciones y quedándose con la mejor. Nombres en texto, sin logos.",
  gratis: "Gratis: el primer challenge se ve entero gratis con tu cuenta, sólo hay que registrarse. Sin «oferta limitada» ni cuentas atrás.",
};

/** La guía del ángulo para lo que se anuncia. */
export function guiaAngulo(a: string, course: string): string {
  return (esDeChallenges(course) ? ANGULO_GUIA_CHALLENGES[a] : undefined) ?? ANGULO_GUIA[a] ?? a;
}

/** Qué pide cada ángulo. Lo lee la IA; en el panel se enseña la etiqueta. */
export const ANGULO_GUIA: Record<string, string> = {
  obstaculo: "Obstáculo: nombra la barrera real (no saber cómo, no tener método) sin atribuírsela a quien lee. Contraste «no es X, es Y».",
  aspiracion: "Aspiración: el tipo de trabajo o de negocio al que se aspira (equipos internacionales, clientes en otros países), sin prometer que se consigue.",
  metodo: "Método: cómo funciona el programa. Módulos, entregables, ejercicio aplicado a tu caso.",
  directo: "En directo: clases en vivo, grupo reducido, acompañamiento en Slack. Lo opuesto a un curso grabado que nadie termina.",
  herramientas: "Herramientas: el stack remoto que se aprende a usar (Notion, Slack, Wise, Deel, Zapier, LLMs). Sin logos.",
  convocatoria: "Convocatoria: la fecha real de inicio como única urgencia. Nada de plazas ni cuentas atrás.",
};

/**
 * Las normas de cualquier imagen, sea cual sea la línea visual
 * (direcciones.ts). Van en inglés: los modelos de imagen lo siguen mejor.
 */
export const REGLAS_IMAGEN = `HARD RULES FOR THE IMAGE:
- If people appear: adults of diverse backgrounds and ages, never celebrities.
- Absolutely NO text, letters, numbers, words, captions, logos, watermarks or
  brand marks anywhere. Screens, notebooks and signs must show nothing legible.
- No user-interface elements: no play buttons, notifications, chat bubbles,
  progress bars, cursors or close buttons.
- No money, banknotes, bank balances, charts going up, luxury cars, yachts or
  "get rich" imagery. No before/after.
- No celebrities or recognisable real people.
- Keep the main subject in the CENTRAL square of the frame; the top and bottom
  of a tall frame will be cropped or covered by text.
- Leave calm, uncluttered areas for text overlay.`;

/** El acabado por defecto, cuando no se ha elegido línea visual (publicaciones, variantes antiguas). */
export const ESTILO_BASE = `Photorealistic editorial photograph, natural light, shallow depth of field,
modern and warm, shot on a 35mm lens. Authentic candid moment, not a posed
stock photo. Subtle colour accents in violet (#5B4BF5), magenta and warm coral
that match the brand.`;

export const ESTILO_IMAGEN = `${ESTILO_BASE}\n\n${REGLAS_IMAGEN}`;
