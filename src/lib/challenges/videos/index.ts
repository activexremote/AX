import { LANDING_VIDEO } from "@/lib/challenges/videos/landing-page";
import { chapterStarts, durationOf, type VideoScript } from "@/lib/challenges/videos/types";

/** Guion de cada challenge con vídeo. Sin entrada: todavía no tiene. */
export const VIDEOS: Record<string, VideoScript> = {
  "landing-page": LANDING_VIDEO,
};

export function videoFor(slug: string): VideoScript | null {
  return VIDEOS[slug] ?? null;
}

/** Lo que el servidor necesita saber del vídeo para medir el consumo. */
export function videoMeta(slug: string) {
  const v = videoFor(slug);
  if (!v) return null;
  return {
    durationMs: durationOf(v),
    chapters: chapterStarts(v),
    checkpoints: v.checkpoints.map((c) => c.id),
    /** La vista previa abierta: el primer capítulo entero. */
    previewMs: chapterStarts(v)[0]?.end ?? 0,
  };
}
