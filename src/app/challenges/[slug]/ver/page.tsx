import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { CampusHeader } from "@/components/campus-header";
import { ChallengePlayer } from "@/components/challenges/player/challenge-player";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { Checklist, TemplateBox } from "@/components/challenges/deliverables";
import { DeviceGate } from "@/components/challenges/device-gate";
import { ChallengeArt } from "@/components/challenges/illustrations";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { Downloads, ToolStack, Tricks } from "@/components/challenges/pro";
import { ChallengeAyuda, PreguntasAyuda } from "@/components/challenges/panel/ayuda";
import { CrossSell } from "@/components/campus/cross-sell/cross-sell";
import { InvitaYGana } from "@/components/afiliados/invita-y-gana";
import { FinChallenge, type Siguiente } from "@/components/challenges/panel/fin";
import { ProgresoPanel, RutaPanel, SeguirBoton, type PasoRuta } from "@/components/challenges/panel/panel-vivo";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  FORMAT,
  MIN_POR_CHALLENGE,
  PASS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeBySlug,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable,
} from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { cuentasDe, recursosDe, siguienteDe } from "@/lib/challenges/recursos";
import { deliverablesFor, proFor, videoFor, videoMeta } from "@/lib/challenges/videos";
import { timeline } from "@/lib/challenges/videos/types";
import { fmtP, panelCopy } from "@/lib/challenges/panel-copy";
import { createAdminClient } from "@/lib/supabase/admin";
import { usuarioActual } from "@/lib/data/usuario";
import { stripeConfigured } from "@/lib/stripe/client";
import { preciosVisita } from "@/lib/moneda/servidor";
import { NotaMoneda } from "@/components/moneda/nota-moneda";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";
import "@/components/challenges/player/player.scss";
import "@/components/challenges/panel/panel.scss";

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  const { locale } = await getI18n();
  return { title: ch ? `${challengeTitle(ch, locale)} · 45 MIN CHALLENGE` : "45 MIN CHALLENGE", robots: { index: false, follow: false } };
}

// ══════════════════════════════════════════════════════════
//  El panel de un challenge
//
//  Es donde la persona hace el challenge, dentro de su campus: el vídeo, su
//  progreso y el siguiente paso, «Tu ruta» (cada pausa con sus pasos,
//  archivos y enlaces), lo que necesita antes de empezar, los entregables,
//  las descargas, las herramientas, los trucos, Ayuda (que conoce este
//  challenge entero) y el siguiente challenge.
//
//  Sin sesión: al login y de vuelta. Con sesión y sin acceso: el mismo panel
//  con el primer capítulo y cómo añadirlo, sin salir del campus. Lo de pago
//  (pasos, prompts, archivos, plantilla) no llega al navegador sin acceso.
// ══════════════════════════════════════════════════════════

export default async function WatchPage({ params }: Params) {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  const meta = ch ? videoMeta(ch.slug) : null;
  const script = ch ? videoFor(ch.slug) : null;
  if (!ch || !isAvailable(ch) || !meta || !script) notFound();

  const { locale, t: dict } = await getI18n();

  // Los precios, en la moneda del país de la visita (lib/moneda).

  const P = await preciosVisita(locale);
  const user = await usuarioActual();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(withLocale(locale, `/challenges/${slug}/ver`))}`);
  const mine = await getMyChallenges();
  const via = viaFor(mine, ch.slug);
  const preview = !via;

  const { data: view } = await createAdminClient()
    .from("challenge_views")
    .select("max_position_ms, checkpoints_done, completed_at")
    .eq("user_id", user.id)
    .eq("challenge", ch.slug)
    .maybeSingle();

  // Retoma donde lo dejó, salvo que esté casi al principio o ya terminado.
  const resumeAt = !preview && view && !view.completed_at && view.max_position_ms > 10_000 ? view.max_position_ms - 2_000 : 0;
  const c = challengesCopy[locale];
  const t = panelCopy[locale === "en" ? "en" : "es"];
  const w = c.watch;
  const deliv = deliverablesFor(ch.slug);
  const pro = proFor(ch.slug);
  const cat = CATEGORIES[ch.category];
  const title = challengeTitle(ch, locale);
  const tl = timeline(script);
  const ready = stripeConfigured();
  const single = P.fmt(CHALLENGE_PRICE_CENTS);
  const pass = P.fmt(PASS_PRICE_CENTS);
  const chapterTitle = (key: string) => {
    const f = FORMAT.find((x) => x.key === key);
    return f ? (locale === "en" ? f.title_en : f.title) : key;
  };
  const inicio = { maxMs: view?.max_position_ms ?? 0, done: view?.checkpoints_done ?? [], completed: Boolean(view?.completed_at) };

  // «Tu ruta»: sin acceso, sólo los títulos (los pasos y prompts son de pago).
  const pasos: PasoRuta[] = script.checkpoints.map((cp) => {
    const escena = tl.find((s) => s.checkpoint === cp.id);
    const r = recursosDe(ch.slug, cp);
    return {
      id: cp.id,
      title: cp.title,
      minutes: cp.minutes,
      chapter: chapterTitle(escena?.chapter ?? ""),
      atMs: escena?.start ?? 0,
      steps: preview ? [] : [...cp.steps],
      copy: preview ? undefined : cp.copy,
      files: preview ? [] : r.files.map((f) => ({ file: f.file, label: f.label, href: `/challenges/${ch.slug}/descargas/${encodeURIComponent(f.file)}` })),
      links: preview ? [] : r.links.map((l) => ({ label: l.label, url: l.url })),
    };
  });

  // El siguiente challenge: directo si ya es suyo; si no, su primer capítulo.
  const sig = siguienteDe(ch.slug);
  const sigOwned = sig ? Boolean(viaFor(mine, sig.slug)) : false;
  const siguiente: Siguiente | null = sig
    ? {
        slug: sig.slug,
        n: sig.n,
        title: challengeTitle(sig, locale),
        outcome: challengeOutcome(sig, locale),
        color: CATEGORIES[sig.category].color,
        owned: sigOwned,
        href: withLocale(locale, `/challenges/${sig.slug}/ver`),
        price: sigOwned ? null : `${single} · ${fmtP(t.orPass, { p: pass })}`,
      }
    : null;

  const cuentas = cuentasDe(ch.slug);
  const files = pro?.files ?? [];
  const checklist = deliv ? { key: `axr-ch-${ch.slug}-checklist`, total: deliv.checklist.length } : null;
  const preguntas = [
    t.helpQs[0],
    fmtP(t.helpQs[1], { p: pasos[Math.min(1, pasos.length - 1)]?.title ?? title }),
    cuentas[0] ? fmtP(t.helpQs[2], { t: cuentas[0].tool.name }) : null,
    t.helpQs[3],
  ].filter((q): q is string => Boolean(q));
  const chatTextos = {
    ...dict.assistant,
    title: t.chat.title,
    subtitle: t.chat.subtitle,
    open: t.chat.open,
    welcome: t.chat.welcome,
    suggestions: preguntas.slice(0, 3),
  };

  const buy = (label: string, offerKey: string, className: string, theme: "light" | "dark") => (
    <ChallengeBuyButton offerKey={offerKey} label={label} sending={c.sending} errors={c.errors} pay={c.pay} theme={theme} className={className} />
  );

  const lockBox = (
    <div className="axr-ch-lock">
      <b>{t.lockTitle}</b>
      <p>{fmtP(t.lockBody, { n: pasos.length, f: files.length })}</p>
      <div className="axr-ch-detail__buy">
        {ready ? buy(fmtP(t.lockBuy, { p: single }), challengeOfferKey(ch.slug), "axr-lp__btn axr-lp__btn--solid", "dark") : null}
        {ready && !mine.pass ? buy(fmtP(t.lockPass, { p: pass }), PASS_OFFER, "axr-lp__btn axr-lp__btn--invert", "dark") : null}
      </div>
      <NotaMoneda p={P} locale={locale} className="axr-moneda--izq" />
      <Link href="/mis-challenges#pase" className="axr-chp-lock__plans">
        {t.lockPlans} →
      </Link>
    </div>
  );

  const player = (
    <ChallengePlayer
      slug={ch.slug}
      mode={preview ? "preview" : "full"}
      startAtMs={resumeAt}
      doneCheckpoints={view?.checkpoints_done ?? []}
      ayuda
      locked={lockBox}
      finished={<FinChallenge t={t} siguiente={siguiente} mineHref="/mis-challenges" checklist={Boolean(deliv)} />}
    />
  );

  return (
    <div className="axr-lp axr-ch axr-chp" style={{ ["--c" as string]: cat.color }}>
      <ArtGovernor />
      <CampusHeader active="challenges" />

      <main>
        {/* ── Cabecera del panel ── */}
        <section className="axr-chp-head">
          <div className="axr-chp-wrap">
            <nav className="axr-chp-crumbs" aria-label={locale === "en" ? "Breadcrumb" : "Migas de pan"}>
              <Link href="/">{t.crumbsCampus}</Link>
              <span aria-hidden>›</span>
              <Link href="/mis-challenges">{t.crumbsMine}</Link>
              <span aria-hidden>›</span>
              <span>Challenge {String(ch.n).padStart(2, "0")}</span>
            </nav>
            <div className="axr-chp-head__grid">
              <div>
                <div className="axr-chp-head__chips">
                  <span className="axr-chp-chip is-cat">{locale === "en" ? cat.short_en : cat.short}</span>
                  <span className={`axr-chp-chip is-via${preview ? " is-preview" : ""}`}>{t.via[via ?? "preview"]}</span>
                </div>
                <h1>{title}</h1>
                <p className="axr-chp-head__out">{challengeOutcome(ch, locale)}</p>
                <ul className="axr-chp-head__facts">
                  <li>{fmtP(t.facts.min, { n: MIN_POR_CHALLENGE })}</li>
                  <li>{fmtP(t.facts.pauses, { n: pasos.length })}</li>
                  {files.length ? <li>{fmtP(t.facts.files, { n: files.length })}</li> : null}
                  {ch.tools.length ? <li>{fmtP(t.facts.tools, { n: ch.tools.length })}</li> : null}
                </ul>
                {!preview ? <SeguirBoton slug={ch.slug} t={t} resumeMs={resumeAt} /> : null}
              </div>
              <div className="axr-chp-head__art" aria-hidden>
                <ChallengeArt slug={ch.slug} color={cat.color} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Antes de empezar (plegado, encima del vídeo) ── */}
        {!preview && (cuentas.length > 0 || files.length > 0) ? (
          <section className="axr-chp-sec is-prep">
            <div className="axr-chp-wrap">
              {/* Plegado: el vídeo se ve nada más entrar; la preparación, a un toque. */}
              <details className="axr-chp-prepbox">
                <summary>
                  <span>
                    <b>{t.prepTitle}</b>
                    <small>
                      {[cuentas.length ? fmtP(t.facts.tools, { n: cuentas.length }) : "", files.length ? fmtP(t.facts.files, { n: files.length }) : ""].filter(Boolean).join(" · ")}
                    </small>
                  </span>
                  <i aria-hidden />
                </summary>
              <p className="axr-chp-lead">{t.prepLead}</p>
              <div className="axr-chp-prep">
                {cuentas.length ? (
                  <div className="axr-chp-card">
                    <b>{t.prepAccounts}</b>
                    <small>{t.prepAccountsHint}</small>
                    <ul className="axr-chp-prep__list">
                      {cuentas.map(({ job, tool }) => (
                        <li key={job}>
                          <span>
                            <strong>{tool.name}</strong>
                            <small>{job}</small>
                          </span>
                          <a href={tool.signup} target="_blank" rel="noopener noreferrer">
                            {t.create} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {files.length ? (
                  <div className="axr-chp-card">
                    <b>{t.prepFiles}</b>
                    <small>{t.prepFilesHint}</small>
                    <ul className="axr-chp-prep__list">
                      {files.map((f) => (
                        <li key={f.file}>
                          <span>
                            <strong>{f.label}</strong>
                            <small>{f.file}</small>
                          </span>
                          <a href={`/challenges/${ch.slug}/descargas/${encodeURIComponent(f.file)}`} download aria-label={`${c.pro.download} ${f.file}`}>
                            {c.pro.download} ↓
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="axr-chp-card">
                  <b>{t.prepTime}</b>
                  <ul className="axr-chp-prep__tips">
                    {t.prepTips.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
              </details>
            </div>
          </section>
        ) : null}

        {/* ── El vídeo, el progreso y la ruta ── */}
        <section className="axr-chp-main">
          <div className="axr-chp-wrap axr-chp-main__grid">
            <div className="axr-chp-main__video">
              {preview ? (
                player
              ) : (
                <DeviceGate slug={ch.slug} labels={{ ...c.gate, noMobileBody: c.gate.noMobileBody.replace("{pass}", pass).replace("{plus}", P.fmt(PASS_PLUS_PRICE_CENTS)) }} upgrade={c.upgrade}>
                  {player}
                </DeviceGate>
              )}
            </div>
            <aside className="axr-chp-main__side">
              <ProgresoPanel
                slug={ch.slug}
                t={t}
                pasos={pasos}
                total={meta.durationMs}
                inicio={inicio}
                checklist={preview ? null : checklist}
                siguiente={siguiente ? { title: siguiente.title, href: siguiente.href } : null}
                preview={preview}
              />
              {preview && ready ? (
                <div className="axr-chp-buy">
                  {buy(fmtP(t.lockBuy, { p: single }), challengeOfferKey(ch.slug), "axr-chp-btn is-solid is-wide", "light")}
                  {!mine.pass ? buy(fmtP(t.lockPass, { p: pass }), PASS_OFFER, "axr-chp-btn is-wide", "light") : null}
                </div>
              ) : null}
            </aside>
          </div>
          <div className="axr-chp-wrap">
            <RutaPanel slug={ch.slug} t={t} pasos={pasos} inicio={inicio} preview={preview} />
          </div>
        </section>

        {/* ── Entregables ── */}
        {!preview && deliv ? (
          <section id="entregables" className="axr-chp-sec is-tint">
            <div className="axr-chp-wrap axr-ch-deliv">
              <h2>{w.deliverables}</h2>
              <div className="axr-ch-deliv__grid">
                <TemplateBox title={deliv.title ?? w.template} text={deliv.template} filename={deliv.filename} labels={w} />
                <Checklist storageKey={`axr-ch-${ch.slug}-checklist`} title={w.checklist} hint={w.checklistHint} items={deliv.checklist} />
              </div>
            </div>
          </section>
        ) : null}

        {/* ── Descargas, herramientas y trucos ── */}
        {pro && files.length > 0 ? (
          <section id="descargas" className="axr-chp-sec">
            <div className="axr-chp-wrap">
              <Downloads slug={ch.slug} files={pro.files} labels={c.pro} open={!preview} />
            </div>
          </section>
        ) : null}
        {pro ? (
          <section className="axr-chp-sec is-tint">
            <div className="axr-chp-wrap">
              <ToolStack pro={pro} labels={c.pro} />
            </div>
          </section>
        ) : null}
        {!preview && pro && pro.tricks.length > 0 ? (
          <section className="axr-chp-sec">
            <div className="axr-chp-wrap">
              <Tricks pro={pro} labels={c.pro} />
            </div>
          </section>
        ) : null}

        {/* ── Ayuda ── */}
        <section className="axr-chp-sec is-tint">
          <div className="axr-chp-wrap">
            <div className="axr-chp-help">
              <div>
                <h2>{t.helpTitle}</h2>
                <p className="axr-chp-lead">{t.helpLead}</p>
                <small>{t.helpMail}</small>
              </div>
              <PreguntasAyuda preguntas={preguntas} abrir={t.helpOpen} />
            </div>
          </div>
        </section>

        {/* ── Del challenge al programa (a quien no está matriculado) ── */}
        <div className="axr-chp-wrap">
          <CrossSell donde="challenges" />
          <InvitaYGana />
        </div>

        {/* ── Lo siguiente ── */}
        {siguiente && sig ? (
          <section className="axr-chp-sec">
            <div className="axr-chp-wrap">
              <div className="axr-chp-next" style={{ ["--c" as string]: siguiente.color }}>
                <Link href={siguiente.href} className="axr-chp-next__art" aria-hidden tabIndex={-1}>
                  <ChallengeArt slug={siguiente.slug} color={siguiente.color} />
                </Link>
                <div>
                  <small className="axr-chp-next__k">{t.nextChTitle}</small>
                  <h2>{siguiente.title}</h2>
                  <p>{siguiente.outcome}</p>
                  <p className="axr-chp-next__note">{siguiente.owned ? t.nextChOwned : t.nextChFree}</p>
                  <div className="axr-chp-next__acts">
                    <Link href={siguiente.href} className="axr-chp-btn is-solid">
                      ▶ {siguiente.owned ? t.watchNext : t.previewNext}
                    </Link>
                    {!siguiente.owned && ready ? buy(fmtP(t.buy, { p: single }), challengeOfferKey(sig.slug), "axr-chp-btn", "light") : null}
                    <Link href="/mis-challenges" className="axr-chp-btn is-ghost">
                      {t.allMine} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <ChallengeAyuda slug={ch.slug} textos={chatTextos} />
    </div>
  );
}
