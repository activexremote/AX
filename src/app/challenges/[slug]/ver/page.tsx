import type { Metadata, Viewport } from "next";
import { notFound, redirect } from "next/navigation";

import { LandingNav } from "@/components/landing/landing-nav";
import { LocaleLink } from "@/components/locale-link";
import { ChallengePlayer } from "@/components/challenges/player/challenge-player";
import { Checklist, TemplateBox } from "@/components/challenges/deliverables";
import { DeviceGate } from "@/components/challenges/device-gate";
import { challengesCopy } from "@/app/challenges/copy";
import { CATEGORIES, challengeBySlug, challengeTitle, isAvailable } from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { deliverablesFor, proFor, videoMeta } from "@/lib/challenges/videos";
import { Downloads, ToolStack, Tricks } from "@/components/challenges/pro";
import { createAdminClient } from "@/lib/supabase/admin";
import { usuarioActual } from "@/lib/data/usuario";
import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";
import "@/components/challenges/player/player.scss";

export const viewport: Viewport = { themeColor: "#161326", viewportFit: "cover" };

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  return { title: ch ? `${ch.title} · 45 MIN CHALLENGE` : "45 MIN CHALLENGE", robots: { index: false, follow: false } };
}


// El challenge completo. Sólo con acceso (comprado, pase o equipo): sin
// sesión, al login y de vuelta aquí; con sesión y sin acceso, a su página,
// donde puede comprarlo.
export default async function WatchPage({ params }: Params) {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  const meta = ch ? videoMeta(ch.slug) : null;
  if (!ch || !isAvailable(ch) || !meta) notFound();

  const locale = await getLocale();
  const user = await usuarioActual();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(`/challenges/${slug}/ver`)}`);
  const mine = await getMyChallenges();
  if (!viaFor(mine, ch.slug)) redirect(withLocale(locale, `/challenges/${slug}`));

  const { data: view } = await createAdminClient()
    .from("challenge_views")
    .select("max_position_ms, checkpoints_done, completed_at")
    .eq("user_id", user.id)
    .eq("challenge", ch.slug)
    .maybeSingle();

  // Retoma donde lo dejó, salvo que esté casi al principio o ya terminado.
  const resumeAt = view && !view.completed_at && view.max_position_ms > 10_000 ? view.max_position_ms - 2_000 : 0;
  const c = challengesCopy[locale];
  const w = c.watch;
  const deliv = deliverablesFor(ch.slug);
  const pro = proFor(ch.slug);

  return (
    <main className="axr-lp axr-ch axr-ch-watch" style={{ ["--c" as string]: CATEGORIES[ch.category].color }}>
      <LandingNav base="/bienvenida" ticker={false} />
      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner">
          <LocaleLink href="/challenges" className="axr-ch-detail__back">
            {c.detail.back}
          </LocaleLink>
          <h1 className="axr-ch-watch__title">{challengeTitle(ch, locale)}</h1>
          {resumeAt > 0 && <p className="axr-ch-watch__resume">↺ {w.resume}</p>}
          {/* Con el pase, sólo en sus dispositivos (lib/challenges/devices.ts). */}
          <DeviceGate slug={ch.slug} labels={c.gate} upgrade={c.upgrade}>
          <ChallengePlayer
            slug={ch.slug}
            mode="full"
            startAtMs={resumeAt}
            doneCheckpoints={view?.checkpoints_done ?? []}
            showChapters
            finished={
              <div className="axr-ch-lock">
                <b>{w.finishedTitle}</b>
                <p>{w.finishedBody}</p>
                <div className="axr-ch-detail__buy">
                  <a href="#entregables" className="axr-lp__btn axr-lp__btn--solid">
                    {w.deliverables} ↓
                  </a>
                  <LocaleLink href="/challenges" className="axr-lp__btn axr-lp__btn--invert">
                    {w.more}
                  </LocaleLink>
                </div>
              </div>
            }
          />
          </DeviceGate>
        </div>
      </section>

      {deliv && (
        <section id="entregables" className="axr-ch-sec axr-ch-sec--tint">
          <div className="axr-ch-sec__inner axr-ch-deliv">
            <h2>{w.deliverables}</h2>
            <div className="axr-ch-deliv__grid">
              <TemplateBox title={deliv.title ?? w.template} text={deliv.template} filename={deliv.filename} labels={w} />
              <Checklist storageKey={`axr-ch-${ch.slug}-checklist`} title={w.checklist} hint={w.checklistHint} items={deliv.checklist} />
            </div>
          </div>
        </section>
      )}

      {pro && (
        <>
          {pro.files.length > 0 && (
            <section id="descargas" className="axr-ch-sec">
              <div className="axr-ch-sec__inner">
                <Downloads slug={ch.slug} files={pro.files} labels={c.pro} open />
              </div>
            </section>
          )}
          <section className="axr-ch-sec axr-ch-sec--tint">
            <div className="axr-ch-sec__inner">
              <ToolStack pro={pro} labels={c.pro} />
            </div>
          </section>
          {pro.tricks.length > 0 && (
            <section className="axr-ch-sec">
              <div className="axr-ch-sec__inner">
                <Tricks pro={pro} labels={c.pro} />
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
