// ══════════════════════════════════════════════════════════
//  Textos del panel de un challenge (/challenges/<slug>/ver) y de
//  «Mis challenges» en el campus. {x} se rellena con fmt().
// ══════════════════════════════════════════════════════════

const es = {
  crumbsCampus: "Mi campus",
  crumbsMine: "Mis challenges",
  via: { equipo: "Acceso de equipo", pase: "Incluido en tu pase", compra: "Es tuyo", gratis: "Gratis con tu cuenta", preview: "Vista previa" },
  facts: { min: "{n} min", pauses: "{n} pausas para hacerlo", files: "{n} archivos", tools: "{n} herramientas" },
  start: "Empezar el challenge",
  resume: "Seguir donde lo dejaste · {t}",
  restart: "Ver desde el principio",

  // Progreso
  progressTitle: "Tu progreso",
  watched: "del vídeo visto",
  pausesDone: "pausas hechas",
  checklistDone: "checklist",
  nextTitle: "Tu siguiente paso",
  nextStart: "Dale a «Empezar». El vídeo se para {n} veces para que lo hagas tú: ten a mano una segunda pestaña para las herramientas.",
  nextTurn: "Tu turno {i} de {n}: «{t}» · {m} min",
  nextTurnGo: "Ir a este paso",
  nextFinish: "Ya has hecho todas las pausas. Termina el vídeo: el último bloque es la comprobación final.",
  nextChecklist: "Te falta cerrar el checklist: {d} de {n}. Es lo que confirma que lo tienes bien implementado.",
  nextChecklistGo: "Ir al checklist",
  nextDone: "Challenge cerrado: resultado, plantilla y checklist. El siguiente: «{t}».",
  nextDoneGo: "Ir al siguiente",
  previewNow: "Estás viendo el primer capítulo, gratis. El resto del vídeo, las pausas, los archivos y el checklist se abren con el challenge.",

  // Ruta
  routeTitle: "Tu ruta",
  routeLead: "Cada «Tu turno» es una parada del vídeo para hacerlo en tu pantalla. Aquí tienes todos, con sus pasos, archivos y enlaces, por si quieres adelantarte o repasar uno.",
  routeDone: "Hecho",
  routeNow: "Ahora",
  routeNext: "Pendiente",
  routeLocked: "Con el challenge",
  routeGo: "Ir a este paso en el vídeo",
  routeSteps: "Pasos",
  routeNeed: "Lo que necesitas",
  routeCopy: "Copiar",
  routeCopied: "Copiado",

  // Prepárate
  prepTitle: "Antes de empezar",
  prepLead: "Diez minutos de preparación te ahorran parar a mitad. Esto es lo que vas a usar.",
  prepAccounts: "Cuentas que vas a usar",
  prepAccountsHint: "La herramienta del vídeo para cada trabajo. Tienes dos alternativas de cada una más abajo.",
  prepFiles: "Archivos de trabajo",
  prepFilesHint: "Descárgalos antes de empezar: el vídeo te dirá cuándo abrir cada uno.",
  prepFilesGo: "Ver las descargas",
  prepTime: "Cómo sacarle partido",
  prepTips: [
    "Reserva 45 minutos seguidos: el vídeo dura menos, el resto es lo que haces tú.",
    "Ten dos pestañas: el vídeo aquí y la herramienta al lado.",
    "Cambia los datos del ejemplo por los tuyos desde el primer paso.",
    "Si algo no te sale igual, pregunta en Ayuda: conoce el challenge entero.",
  ],
  create: "Crear cuenta",

  // Ayuda
  helpTitle: "¿Dudas? Ayuda te acompaña en todo el challenge",
  helpLead: "Conoce cada paso, cada prompt, cada archivo y cada herramienta de este challenge. Pregúntale lo que no te sale, una alternativa a una herramienta o cómo adaptarlo a tu caso, y te responde al momento.",
  helpOpen: "Abrir Ayuda",
  helpQs: [
    "¿Qué necesito tener preparado antes de empezar?",
    "Explícame el paso «{p}»",
    "¿Qué alternativa gratuita tengo a {t}?",
    "¿Cómo sé que lo he hecho bien?",
  ],
  helpMail: "Si algo no se resuelve, escríbenos a admin@activexremote.com.",
  chat: {
    title: "Ayuda · 45 MIN CHALLENGES",
    subtitle: "Este challenge, paso a paso.",
    welcome: "¡Hola! Conozco este challenge entero: cada paso, prompt, archivo y herramienta. Dime en qué paso estás o qué no te sale y lo resolvemos.",
    open: "Ayuda",
  },

  // Siguiente
  nextChTitle: "Tu siguiente challenge",
  nextChOwned: "Ya lo tienes: entra cuando quieras.",
  nextChFree: "Mira el primer capítulo gratis y, si te sirve, añádelo.",
  watchNext: "Ver el siguiente challenge",
  previewNext: "Ver el primer capítulo gratis",
  buy: "Añadirlo · {p}",
  orPass: "Todos con el pase · {p}/mes",
  allMine: "Todos tus challenges",
  catalog: "Ver todos los challenges",

  // Final
  endKicker: "Challenge completado",
  endTitle: "¡Lo has construido!",
  endBody: "Cierra el checklist para confirmar que todo funciona y guarda la plantilla: la reutilizarás.",
  endChecklist: "Cerrar el checklist",
  endReplay: "Ver de nuevo",
  endAuto: "El siguiente empieza en {s} s",
  endCancel: "Quedarme aquí",
  endUp: "A continuación",

  // Bloqueado (vista previa)
  lockTitle: "Hasta aquí la vista previa",
  lockBody: "El challenge completo: {n} pausas guiadas, {f} archivos de trabajo, la plantilla y el checklist. Tuyo para siempre.",
  lockBuy: "Comprar este challenge · {p}",
  lockPass: "O todos con el pase · {p}/mes",
  lockPlans: "Ver los planes",
} as const;

export type PanelCopy = { [K in keyof typeof es]: (typeof es)[K] extends string ? string : (typeof es)[K] extends readonly string[] ? readonly string[] : { [J in keyof (typeof es)[K]]: string } };

const en: PanelCopy = {
  crumbsCampus: "My campus",
  crumbsMine: "My challenges",
  via: { equipo: "Team access", pase: "Included in your pass", compra: "It's yours", gratis: "Free with your account", preview: "Preview" },
  facts: { min: "{n} min", pauses: "{n} hands-on pauses", files: "{n} files", tools: "{n} tools" },
  start: "Start the challenge",
  resume: "Pick up where you left off · {t}",
  restart: "Watch from the start",
  progressTitle: "Your progress",
  watched: "of the video watched",
  pausesDone: "pauses done",
  checklistDone: "checklist",
  nextTitle: "Your next step",
  nextStart: "Press «Start». The video pauses {n} times so you do it yourself: keep a second tab open for the tools.",
  nextTurn: "Your turn {i} of {n}: «{t}» · {m} min",
  nextTurnGo: "Go to this step",
  nextFinish: "You've done every pause. Finish the video: the last block is the final check.",
  nextChecklist: "Close the checklist: {d} of {n}. It confirms everything is set up properly.",
  nextChecklistGo: "Go to the checklist",
  nextDone: "Challenge closed: result, template and checklist. Next up: «{t}».",
  nextDoneGo: "Go to the next one",
  previewNow: "You're watching the first chapter for free. The rest of the video, the pauses, the files and the checklist open with the challenge.",
  routeTitle: "Your route",
  routeLead: "Each «Your turn» is a stop in the video to do it on your screen. Here they all are, with their steps, files and links, to get ahead or go over one.",
  routeDone: "Done",
  routeNow: "Now",
  routeNext: "To do",
  routeLocked: "With the challenge",
  routeGo: "Go to this step in the video",
  routeSteps: "Steps",
  routeNeed: "What you need",
  routeCopy: "Copy",
  routeCopied: "Copied",
  prepTitle: "Before you start",
  prepLead: "Ten minutes of set-up saves you stopping halfway. This is what you'll use.",
  prepAccounts: "Accounts you'll use",
  prepAccountsHint: "The tool from the video for each job. There are two alternatives for each further down.",
  prepFiles: "Working files",
  prepFilesHint: "Download them before you start: the video tells you when to open each one.",
  prepFilesGo: "See the downloads",
  prepTime: "Getting the most out of it",
  prepTips: [
    "Block 45 minutes in a row: the video is shorter, the rest is you doing it.",
    "Keep two tabs: the video here and the tool next to it.",
    "Swap the example data for yours from the first step.",
    "If something doesn't work the same, ask Help: it knows the whole challenge.",
  ],
  create: "Create account",
  helpTitle: "Questions? Help is with you for the whole challenge",
  helpLead: "It knows every step, prompt, file and tool in this challenge. Ask what isn't working, an alternative to a tool or how to adapt it to your case, and it answers right away.",
  helpOpen: "Open Help",
  helpQs: ["What do I need ready before I start?", "Explain the step «{p}»", "What free alternative is there to {t}?", "How do I know I've done it right?"],
  helpMail: "If something isn't solved, email admin@activexremote.com.",
  chat: {
    title: "Help · 45 MIN CHALLENGES",
    subtitle: "This challenge, step by step.",
    welcome: "Hi! I know this whole challenge: every step, prompt, file and tool. Tell me which step you're on or what isn't working and we'll sort it out.",
    open: "Help",
  },
  nextChTitle: "Your next challenge",
  nextChOwned: "You already have it: jump in whenever you like.",
  nextChFree: "Watch the first chapter for free and add it if it helps.",
  watchNext: "Watch the next challenge",
  previewNext: "Watch the first chapter free",
  buy: "Add it · {p}",
  orPass: "All with the pass · {p}/month",
  allMine: "All your challenges",
  catalog: "See all challenges",
  endKicker: "Challenge complete",
  endTitle: "You built it!",
  endBody: "Close the checklist to confirm everything works and keep the template: you'll reuse it.",
  endChecklist: "Close the checklist",
  endReplay: "Watch again",
  endAuto: "The next one starts in {s} s",
  endCancel: "Stay here",
  endUp: "Up next",
  lockTitle: "That's the end of the preview",
  lockBody: "The full challenge: {n} guided pauses, {f} working files, the template and the checklist. Yours forever.",
  lockBuy: "Buy this challenge · {p}",
  lockPass: "Or all with the pass · {p}/month",
  lockPlans: "See the plans",
};

export const panelCopy: Record<"es" | "en", PanelCopy> = { es, en };

/**
 * «{n} pausas» → «6 pausas». Con n = 1 quita la «s» del plural de la palabra
 * que va justo detrás («1 archivo», «1 pausa para hacerlo»).
 */
export function fmtP(t: string, v: Record<string, string | number>): string {
  const out = t.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? `{${k}}`));
  return v.n === 1 ? out.replace(/^1 (\p{L}+?)s\b/u, "1 $1") : out;
}
