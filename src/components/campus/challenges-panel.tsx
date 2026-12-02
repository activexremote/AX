import Link from "next/link";

import { ChallengeArt } from "@/components/challenges/illustrations";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { CATEGORIES, CHALLENGES, challengeTitle, isAvailable } from "@/lib/challenges/catalog";
import { teacherFor } from "@/lib/challenges/teachers";
import { videoMeta } from "@/lib/challenges/videos";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { withLocale } from "@/lib/i18n/routing";

// ══════════════════════════════════════════════════════════
//  Tus 45 MIN CHALLENGES, en la portada del campus
//
//  Sólo aparece si la persona tiene alguno (comprado, con el pase o por ser
//  del equipo). Cada tarjeta lleva directa al vídeo completo y dice cuánto
//  lleva visto: «Empezar», «Sigue · 40 %» o «Hecho».
// ══════════════════════════════════════════════════════════

const COPY = {
  es: {
    kicker: "45 MIN CHALLENGES",
    title: "Tus challenges",
    lead: "Vídeos de 45 minutos para construir algo real. El vídeo se para y lo haces tú.",
    start: "Empezar",
    resume: "Sigue",
    done: "Hecho",
    by: "Creado por",
    all: "Ver el catálogo",
    count: "{n} disponibles",
  },
  en: {
    kicker: "45 MIN CHALLENGES",
    title: "Your challenges",
    lead: "45-minute videos to build something real. The video pauses and you do it.",
    start: "Start",
    resume: "Continue",
    done: "Done",
    by: "Created by",
    all: "See the catalogue",
    count: "{n} available",
  },
} as const;

export async function ChallengesPanel() {
  const mine = await getMyChallenges();
  if (!mine.signedIn) return null;
  const list = CHALLENGES.filter((ch) => isAvailable(ch) && viaFor(mine, ch.slug));
  if (!list.length) return null;

  const { locale } = await getI18n();
  const t = COPY[locale === "en" ? "en" : "es"];

  // Cuánto ha visto de cada uno.
  const profile = await getCurrentProfile();
  const views = new Map<string, { max: number; done: boolean }>();
  if (profile) {
    const { data } = await createAdminClient()
      .from("challenge_views")
      .select("challenge, max_position_ms, completed_at")
      .eq("user_id", profile.id);
    for (const v of data ?? []) views.set(v.challenge, { max: v.max_position_ms ?? 0, done: Boolean(v.completed_at) });
  }

  return (
    <section className="axr-home__ch">
      <ArtGovernor />
      <header className="axr-home__ch-head">
        <div>
          <span className="axr-home__ch-kicker">{t.kicker}</span>
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <Link href={withLocale(locale, "/challenges")} className="axr-home__ch-all">
          {t.all} →
        </Link>
      </header>
      <ul className="axr-home__ch-grid">
        {list.map((ch) => {
          const cat = CATEGORIES[ch.category];
          const meta = videoMeta(ch.slug);
          const v = views.get(ch.slug);
          const pct = v && meta ? Math.min(100, Math.round((v.max / meta.durationMs) * 100)) : 0;
          const state = v?.done ? t.done : pct > 2 ? `${t.resume} · ${pct} %` : t.start;
          return (
            <li key={ch.slug} className="axr-home__ch-card" style={{ ["--c" as string]: cat.color }}>
              <Link href={withLocale(locale, `/challenges/${ch.slug}/ver`)} className="axr-home__ch-link">
                <span className="axr-home__ch-art">
                  <ChallengeArt slug={ch.slug} color={cat.color} />
                </span>
                <span className="axr-home__ch-meta">
                  <b>{locale === "en" ? cat.short_en : cat.short}</b> · {teacherFor(ch.category).name}
                </span>
                <span className="axr-home__ch-title">{challengeTitle(ch, locale)}</span>
                <span className="axr-home__ch-bar" aria-hidden>
                  <i style={{ width: `${v?.done ? 100 : pct}%` }} />
                </span>
                <span className={`axr-home__ch-state${v?.done ? " is-done" : ""}`}>{state} →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
