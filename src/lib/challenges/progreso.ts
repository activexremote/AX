import "server-only";

import { cache } from "react";

import { getMyChallenges, viaFor, type MyChallenges, type Via } from "@/lib/challenges/access";
import { CHALLENGES, challengeTitle, isAvailable, isFreeChallenge, type Challenge } from "@/lib/challenges/catalog";
import { videoFor, videoMeta } from "@/lib/challenges/videos";
import { getCurrentProfile } from "@/lib/data/profile";
import { withLocale } from "@/lib/i18n/routing";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Los challenges de quien mira, con lo que lleva de cada uno
//
//  Lo comparten Inicio, Mis tareas, Mi progreso y Mis challenges: así los
//  cuatro dicen lo mismo. «Cuenta» un challenge si es suyo de verdad
//  (comprado), si ya lo ha empezado o si es el gratuito: con el pase no se
//  llenan las tareas con los veinte; los demás del pase están en Mis
//  challenges.
// ══════════════════════════════════════════════════════════

export type MiChallenge = {
  ch: Challenge;
  slug: string;
  title: string;
  href: string;
  via: Via;
  pct: number;
  pausas: { hechas: number; total: number };
  siguiente: string | null;
  empezado: boolean;
  completado: boolean;
  completadoEn: string | null;
  vistoEn: string | null;
  /** Sale en tareas y progreso (ver arriba). */
  cuenta: boolean;
};

export const misChallenges = cache(async (locale: string): Promise<{ mine: MyChallenges; lista: MiChallenge[] }> => {
  const [mine, profile] = await Promise.all([getMyChallenges(), getCurrentProfile()]);
  if (!profile) return { mine, lista: [] };
  const { data } = await createAdminClient()
    .from("challenge_views")
    .select("challenge, max_position_ms, checkpoints_done, completed_at, last_seen_at")
    .eq("user_id", profile.id);
  const vistas = new Map((data ?? []).map((v) => [v.challenge as string, v]));

  const lista: MiChallenge[] = [];
  for (const ch of CHALLENGES) {
    const via = viaFor(mine, ch.slug);
    const script = videoFor(ch.slug);
    if (!via || !isAvailable(ch) || !script) continue;
    const v = vistas.get(ch.slug);
    const dur = videoMeta(ch.slug)?.durationMs ?? 0;
    const done = new Set<string>(v?.checkpoints_done ?? []);
    const completado = Boolean(v?.completed_at);
    const pct = completado ? 100 : v && dur ? Math.min(99, Math.round(((v.max_position_ms ?? 0) / dur) * 100)) : 0;
    const empezado = Boolean(v) && (pct > 1 || done.size > 0);
    lista.push({
      ch,
      slug: ch.slug,
      title: `Challenge ${String(ch.n).padStart(2, "0")} · ${challengeTitle(ch, locale)}`,
      href: withLocale(locale === "en" ? "en" : "es", `/challenges/${ch.slug}/ver`),
      via,
      pct,
      pausas: { hechas: script.checkpoints.filter((c) => done.has(c.id)).length, total: script.checkpoints.length },
      siguiente: script.checkpoints.find((c) => !done.has(c.id))?.title ?? null,
      empezado,
      completado,
      completadoEn: v?.completed_at ?? null,
      vistoEn: v?.last_seen_at ?? null,
      cuenta: via === "compra" || empezado || completado || isFreeChallenge(ch.slug),
    });
  }
  // Lo empezado primero (lo último visto arriba), luego lo nuevo, al final lo hecho.
  const rango = (x: MiChallenge) => (x.completado ? 2 : x.empezado ? 0 : 1);
  lista.sort((a, b) => rango(a) - rango(b) || (b.vistoEn ?? "").localeCompare(a.vistoEn ?? "") || a.ch.n - b.ch.n);
  return { mine, lista };
});
