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

/** Plantilla (copiar / descargar) y checklist de la página del vídeo. */
export type Deliverables = {
  template: string;
  filename: string;
  checklist: readonly { key: string; label: string; detail: string }[];
};

/** Los tres entregables en una línea cada uno, para la ficha del catálogo. */
export type DeliversLine = { result: string; template: string; checklist: string };
