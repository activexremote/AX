import type { FormatKey } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  El guion de un vídeo animado
//
//  Un vídeo de challenge no es un MP4: es una secuencia de escenas dibujadas
//  en SVG/HTML que se animan con el tiempo (components/challenges). Aquí sólo
//  está el GUION —qué escena va cuándo, qué dice el narrador y dónde para para
//  que el alumno lo haga—, sin una línea de dibujo. Así el servidor conoce la
//  duración, los capítulos y las pausas (para medir el consumo) sin cargar el
//  reproductor, y cambiar un subtítulo no obliga a tocar la animación.
// ══════════════════════════════════════════════════════════

/** [milisegundo dentro de la escena, texto del narrador]. */
export type Caption = readonly [number, string];

export type Scene = {
  /** Identificador: el reproductor pinta la escena con este nombre. */
  id: string;
  chapter: FormatKey;
  ms: number;
  captions: readonly Caption[];
  /** Pausa de «tu turno» al terminar la escena. */
  checkpoint?: string;
};

/**
 * «Tu turno»: el vídeo se para y el alumno lo hace en su pantalla.
 *
 * Es lo que convierte seis minutos de demostración en 45 de taller: el vídeo
 * enseña cada paso y para; el alumno lo repite con su proyecto y sigue.
 */
export type Checkpoint = {
  id: string;
  title: string;
  minutes: number;
  steps: string[];
  /** Texto para copiar de un clic: el prompt, la plantilla del brief… */
  copy?: { label: string; text: string };
  /**
   * Archivos (de PRO.files) y enlaces que este paso necesita y que los pasos
   * no nombran. Lo que sí nombran lo encuentra lib/challenges/recursos.ts.
   */
  files?: readonly string[];
  links?: readonly { label: string; url: string }[];
};

export type VideoScript = {
  slug: string;
  scenes: readonly Scene[];
  checkpoints: readonly Checkpoint[];
};

export type Timed = Scene & { start: number; end: number };

export function timeline(v: VideoScript): Timed[] {
  let t = 0;
  return v.scenes.map((s) => {
    const start = t;
    t += s.ms;
    return { ...s, start, end: t };
  });
}

export function durationOf(v: VideoScript): number {
  return v.scenes.reduce((a, s) => a + s.ms, 0);
}

/** Inicio de cada capítulo en el vídeo (no en los 45 minutos del curso). */
export function chapterStarts(v: VideoScript): { key: FormatKey; start: number; end: number }[] {
  const out: { key: FormatKey; start: number; end: number }[] = [];
  for (const s of timeline(v)) {
    const last = out[out.length - 1];
    if (last && last.key === s.chapter) last.end = s.end;
    else out.push({ key: s.chapter, start: s.start, end: s.end });
  }
  return out;
}
export type Deliverables = {
  /** Título de la plantilla en la página del vídeo. */
  title?: string;
  template: string;
  filename: string;
  checklist: readonly { key: string; label: string; detail: string }[];
};

/** Los tres entregables en una línea cada uno, para la ficha del catálogo. */
export type DeliversLine = { result: string; template: string; checklist: string };


// ── La versión «pro» de cada challenge ────────────────────
// Lo que convierte el vídeo en algo que se aplica el mismo día: qué
// herramienta usar (y dos alternativas), dónde darse de alta exactamente, los
// archivos de verdad que se descargan y los trucos que no salen en los
// tutoriales. Todo lo que es un dato externo (URL, precio, descuento) lleva la
// fecha en que se comprobó, porque caduca.

/** Una herramienta, con el enlace exacto donde se crea la cuenta. */
export type ToolOption = {
  name: string;
  /** Enlace profundo: la página de registro o la pantalla exacta, no la home. */
  signup: string;
  /** En qué es la mejor, en una línea. */
  why: string;
  /** Plan que hace falta y su precio, tal como lo publica la herramienta. */
  plan: string;
  /** Descuento o programa REAL y comprobado, con su fuente. Sin él, se omite. */
  deal?: { text: string; url: string };
};

/** Un trabajo del challenge y la herramienta elegida para hacerlo. */
export type ToolPick = {
  /** El trabajo: «Construir y publicar la web». */
  job: string;
  /** La que se usa en el vídeo. */
  pick: ToolOption;
  /** Por qué gana a las otras dos, para este caso. */
  reason: string;
  alternatives: readonly [ToolOption, ToolOption];
};

/** Un archivo descargable. Vive en private/challenges/<slug>/<file>. */
export type DownloadFile = {
  file: string;
  label: string;
  description: string;
};

export type Trick = { title: string; body: string };

export type Pro = {
  /** AAAA-MM-DD: cuándo se comprobaron enlaces, precios y descuentos. */
  verifiedAt: string;
  tools: readonly ToolPick[];
  files: readonly DownloadFile[];
  tricks: readonly Trick[];
};
