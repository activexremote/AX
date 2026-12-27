import { videoFor } from "@/lib/challenges/videos";
import { timeline } from "@/lib/challenges/videos/types";
import { VOZ } from "@/lib/challenges/voz";

// ══════════════════════════════════════════════════════════
//  Los dos tiempos de un vídeo narrado
//
//  El guion tiene su tiempo (el de las animaciones, los capítulos y el
//  progreso guardado). La voz casi siempre necesita más que el tramo de su
//  subtítulo, y ese tramo se estira: el vídeo dura más en el reloj de la pared
//  que en el guion. Todo lo que se ENSEÑA (contador, barra, capítulos) va en
//  tiempo real; todo lo que se GUARDA sigue en tiempo de guion.
// ══════════════════════════════════════════════════════════

/** Respiro tras cada frase narrada antes de pasar a la siguiente. */
export const RESPIRO = 350;

/**
 * Un tramo de subtítulo con su clip de voz. Mientras suena, el tiempo del
 * guion avanza a `factor` (≤ 1) para que la frase quepa entera.
 */
export type Tramo = { start: number; end: number; key: string; ms: number; factor: number };

export function tramosDe(slug: string): Tramo[] {
  const voz = VOZ[slug];
  const script = videoFor(slug);
  if (!voz || !script) return [];
  return timeline(script).flatMap((sc) =>
    sc.captions.flatMap(([at], i) => {
      const key = `${sc.id}-${i}`;
      const clip = voz.clips[key];
      if (!clip) return [];
      const start = sc.start + at;
      const end = sc.start + (i + 1 < sc.captions.length ? sc.captions[i + 1][0] : sc.ms);
      const slot = Math.max(1, end - start);
      return [{ start, end, key, ms: clip.ms, factor: slot / Math.max(slot, clip.ms + RESPIRO) }];
    }),
  );
}

/** De tiempo de guion a tiempo real (el que se ve en el contador). */
export function aReal(tramos: readonly Tramo[], t: number): number {
  let real = t;
  for (const x of tramos) {
    if (x.start >= t) break;
    real += (Math.min(t, x.end) - x.start) * (1 / x.factor - 1);
  }
  return real;
}

/** De tiempo real a tiempo de guion (al pulsar en la barra). */
export function deReal(tramos: readonly Tramo[], real: number): number {
  let extra = 0;
  for (const x of tramos) {
    if (real <= x.start + extra) break;
    const dura = (x.end - x.start) / x.factor;
    if (real < x.start + extra + dura) return x.start + (real - x.start - extra) * x.factor;
    extra += dura - (x.end - x.start);
  }
  return real - extra;
}
