import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { CampusHeader } from "@/components/campus-header";
import { ChallengeArt } from "@/components/challenges/illustrations";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { UpgradeButton } from "@/components/challenges/upgrade-button";
import { ChallengeAyuda, PreguntasAyuda } from "@/components/challenges/panel/ayuda";
import { FiltroCategorias } from "@/components/challenges/panel/filtro";
import { CrossSell } from "@/components/campus/cross-sell/cross-sell";
import { InvitaYGana } from "@/components/afiliados/invita-y-gana";
import { CompraPendiente } from "@/components/campus/cross-sell/compra-pendiente";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  CHALLENGES,
  MIN_POR_CHALLENGE,
  PASS_OFFER,
  PASS_PLUS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable,
  isFreeChallenge,
  type Challenge,
  type ChallengeCategory,
} from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { proFor, videoFor, videoMeta } from "@/lib/challenges/videos";
import { fmtP, panelCopy } from "@/lib/challenges/panel-copy";
import { getCurrentProfile, firstName } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";
import { stripeConfigured } from "@/lib/stripe/client";
import { preciosVisita } from "@/lib/moneda/servidor";
import { NotaMoneda } from "@/components/moneda/nota-moneda";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import "@/app/(campus)/campus.scss";
import "@/components/challenges/panel/panel.scss";
import "@/app/mis-challenges/mis-challenges.scss";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: `${locale === "en" ? "My challenges" : "Mis challenges"} · ActiveXRemote`, robots: { index: false, follow: false } };
}

// ══════════════════════════════════════════════════════════
//  Mis challenges, dentro del campus
//
//  El sitio al que vuelve todo lo de los challenges cuando hay sesión («ver
//  más challenges», «todos tus challenges», las migas del panel). En orden:
//  seguir donde lo dejó, sus challenges con el progreso de cada uno, el
//  pase y los que puede añadir, con su vista previa y el botón de compra.
//  Siempre hay un siguiente paso claro.
// ══════════════════════════════════════════════════════════

const COPY = {
  es: {
    kicker: "45 MIN CHALLENGES",
    hello: "{n}, estos son tus challenges",
    lead: "Cada uno, 45 minutos para construir algo real. El vídeo se para y lo haces tú; Ayuda te acompaña en cada paso.",
    statMine: "tuyos",
    statDone: "completados",
    statMin: "minutos de contenido",
    continueK: "Sigue donde lo dejaste",
    startK: "Empieza por aquí",
    continueGo: "Seguir",
    startGo: "Empezar",
    pending: "Siguiente: «{t}»",
    mineTitle: "Tus challenges",
    mineLead: "Los que tienes, con lo que llevas de cada uno.",
    stateNew: "Sin empezar",
    stateDoing: "{p} % visto",
    stateDone: "Completado",
    open: "Abrir",
    addTitle: "Añade más challenges",
    addLead: "Mira el primer capítulo de cualquiera gratis, aquí mismo. Si te sirve, añádelo suelto o tenlos todos con el pase.",
    all: "Todos",
    preview: "Ver el primer capítulo gratis",
    buy: "Añadir · {p}",
    files: "{n} archivos",
    passK: "El pase",
    passTitle: "Todos los challenges, {total} minutos de contenido",
    passLead: "Los {n} challenges y los nuevos según salen. Sin permanencia: lo cancelas cuando quieras.",
    passHave: "Tienes el pase: todos los challenges son tuyos mientras esté activo, también los nuevos.",
    passPc: "Pase · ordenador · {p}/mes",
    passPlus: "Pase · ordenador + móvil · {p}/mes",
    passSaving: "Sueltos, los {n} serían {t}.",
    helpTitle: "¿No sabes cuál te sirve?",
    helpLead: "Cuéntale a Ayuda qué quieres conseguir y te dice qué challenge hacer primero y por qué.",
    helpQs: ["¿Qué challenge me recomiendas para conseguir mis primeros clientes?", "¿Qué diferencia hay entre comprar uno y el pase?", "¿Por dónde empiezo si quiero automatizar mi negocio con IA?"],
    helpOpen: "Abrir Ayuda",
    empty: "Todavía no tienes ninguno. Empieza por el gratuito: sólo necesitas tu cuenta.",
  },
  en: {
    kicker: "45 MIN CHALLENGES",
    hello: "{n}, these are your challenges",
    lead: "Each one, 45 minutes to build something real. The video pauses and you do it; Help is with you at every step.",
    statMine: "yours",
    statDone: "completed",
    statMin: "minutes of content",
    continueK: "Pick up where you left off",
    startK: "Start here",
    continueGo: "Continue",
    startGo: "Start",
    pending: "Next: «{t}»",
    mineTitle: "Your challenges",
    mineLead: "The ones you have, with how far you've got.",
    stateNew: "Not started",
    stateDoing: "{p} % watched",
    stateDone: "Completed",
    open: "Open",
    addTitle: "Add more challenges",
    addLead: "Watch the first chapter of any of them for free, right here. If it helps, add it on its own or get them all with the pass.",
    all: "All",
    preview: "Watch the first chapter free",
    buy: "Add · {p}",
    files: "{n} files",
    passK: "The pass",
    passTitle: "Every challenge, {total} minutes of content",
    passLead: "All {n} challenges and new ones as they launch. No lock-in: cancel whenever you like.",
    passHave: "You have the pass: every challenge is yours while it's active, new ones included.",
    passPc: "Pass · computer · {p}/month",
    passPlus: "Pass · computer + phone · {p}/month",
    passSaving: "Bought one by one, all {n} would be {t}.",
    helpTitle: "Not sure which one is for you?",
    helpLead: "Tell Help what you want to achieve and it tells you which challenge to do first and why.",
    helpQs: ["Which challenge do you recommend to land my first clients?", "What's the difference between buying one and the pass?", "Where do I start if I want to automate my business with AI?"],
    helpOpen: "Open Help",
    empty: "You don't have any yet. Start with the free one: all you need is your account.",
  },
} as const;

type Vista = { max: number; done: string[]; completed: boolean; seen: string };

export default async function MisChallenges() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?redirect=/mis-challenges");

  const { locale, t: dict } = await getI18n();

  // Los precios, en la moneda del país de la visita (lib/moneda).

  const P = await preciosVisita(locale);
  const L = COPY[locale === "en" ? "en" : "es"];
  const t = panelCopy[locale === "en" ? "en" : "es"];
  const c = challengesCopy[locale];
  const mine = await getMyChallenges();
  const ready = stripeConfigured();

  const { data } = await createAdminClient()
    .from("challenge_views")
    .select("challenge, max_position_ms, checkpoints_done, completed_at, last_seen_at")
    .eq("user_id", profile.id);
  const vistas = new Map<string, Vista>(
    (data ?? []).map((v) => [v.challenge, { max: v.max_position_ms ?? 0, done: v.checkpoints_done ?? [], completed: Boolean(v.completed_at), seen: v.last_seen_at }]),
  );

  const disponibles = CHALLENGES.filter((ch) => isAvailable(ch) && videoFor(ch.slug));
  const suyos = disponibles.filter((ch) => viaFor(mine, ch.slug));
  const otros = disponibles.filter((ch) => !viaFor(mine, ch.slug));
  const pct = (ch: Challenge) => {
    const v = vistas.get(ch.slug);
    const d = videoMeta(ch.slug)?.durationMs ?? 0;
    return v?.completed ? 100 : v && d ? Math.min(99, Math.round((v.max / d) * 100)) : 0;
  };
  // Los empezados primero (el último visto arriba), luego los nuevos, al final los hechos.
  const orden = (ch: Challenge) => {
    const v = vistas.get(ch.slug);
    return v?.completed ? 2 : v && pct(ch) > 0 ? 0 : 1;
  };
  suyos.sort((a, b) => orden(a) - orden(b) || (vistas.get(b.slug)?.seen ?? "").localeCompare(vistas.get(a.slug)?.seen ?? "") || a.n - b.n);
  const hechos = suyos.filter((ch) => vistas.get(ch.slug)?.completed).length;

  // El destacado: el último que dejó a medias o, si no, el primero sin empezar.
  const destacado = suyos.find((ch) => orden(ch) === 0) ?? suyos.find((ch) => orden(ch) === 1) ?? null;
  const enCurso = destacado ? orden(destacado) === 0 : false;
  const pendiente = destacado ? videoFor(destacado.slug)?.checkpoints.find((cp) => !vistas.get(destacado.slug)?.done.includes(cp.id)) : null;

  const single = P.fmt(CHALLENGE_PRICE_CENTS);
  const href = (ch: Challenge) => withLocale(locale, `/challenges/${ch.slug}/ver`);
  const cats = (Object.keys(CATEGORIES) as ChallengeCategory[])
    .map((k) => ({ key: k, label: locale === "en" ? CATEGORIES[k].short_en : CATEGORIES[k].short, n: otros.filter((o) => o.category === k).length }))
    .filter((x) => x.n > 0);
  const totalMin = disponibles.length * MIN_POR_CHALLENGE;

  const chatTextos = { ...dict.assistant, title: t.chat.title, subtitle: L.helpLead, open: t.chat.open, welcome: L.helpLead, suggestions: [...L.helpQs] };

  return (
    <>
      <ArtGovernor />
      <CampusHeader active="challenges" />
      <div className="axr-chp axr-mch">
        {/* ── Hola ── */}
        <section className="axr-chp-head">
          <div className="axr-chp-wrap">
            <span className="axr-mch__k">{L.kicker}</span>
            <h1>{fmtP(L.hello, { n: firstName(profile) })}</h1>
            <p className="axr-chp-head__out">{L.lead}</p>
            <ul className="axr-mch__stats">
              <li>
                <b>{suyos.length}</b> {L.statMine}
              </li>
              <li>
                <b>{hechos}</b> {L.statDone}
              </li>
              <li>
                <b>{suyos.length * MIN_POR_CHALLENGE}</b> {L.statMin}
              </li>
            </ul>
          </div>
        </section>

        <div className="axr-chp-wrap axr-mch__pend">
          <CompraPendiente />
        </div>

        {/* ── Sigue / empieza ── */}
        {destacado ? (
          <section className="axr-chp-sec axr-mch__hero-sec">
            <div className="axr-chp-wrap">
              <Link href={href(destacado)} className="axr-mch-hero" style={{ ["--c" as string]: CATEGORIES[destacado.category].color }}>
                <span className="axr-mch-hero__art" aria-hidden>
                  <ChallengeArt slug={destacado.slug} color={CATEGORIES[destacado.category].color} />
                </span>
                <span className="axr-mch-hero__body">
                  <small>{enCurso ? L.continueK : L.startK}</small>
                  <strong>{challengeTitle(destacado, locale)}</strong>
                  <span>{pendiente ? fmtP(L.pending, { t: pendiente.title }) : challengeOutcome(destacado, locale)}</span>
                  <i className="axr-mch-bar" aria-hidden>
                    <em style={{ width: `${pct(destacado)}%` }} />
                  </i>
                  <span className="axr-chp-btn is-solid">
                    ▶ {enCurso ? L.continueGo : L.startGo}
                  </span>
                </span>
              </Link>
            </div>
          </section>
        ) : null}

        {/* ── Los suyos ── */}
        <section className="axr-chp-sec">
          <div className="axr-chp-wrap">
            <h2>{L.mineTitle}</h2>
            <p className="axr-chp-lead">{suyos.length ? L.mineLead : L.empty}</p>
            {suyos.length ? (
              <ul className="axr-mch-grid">
                {suyos.map((ch) => {
                  const cat = CATEGORIES[ch.category];
                  const p = pct(ch);
                  const v = vistas.get(ch.slug);
                  const estado = v?.completed ? L.stateDone : p > 0 ? fmtP(L.stateDoing, { p }) : L.stateNew;
                  return (
                    <li key={ch.slug} className="axr-mch-card" style={{ ["--c" as string]: cat.color }}>
                      <Link href={href(ch)} className="axr-mch-card__link">
                        <span className="axr-mch-card__art" aria-hidden>
                          <ChallengeArt slug={ch.slug} color={cat.color} />
                        </span>
                        <span className="axr-mch-card__cat">
                          {locale === "en" ? cat.short_en : cat.short} · {String(ch.n).padStart(2, "0")}
                        </span>
                        <strong>{challengeTitle(ch, locale)}</strong>
                        <i className="axr-mch-bar" aria-hidden>
                          <em style={{ width: `${p}%` }} />
                        </i>
                        <span className={`axr-mch-card__state${v?.completed ? " is-done" : ""}`}>
                          {estado} <b>{L.open} →</b>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </section>

        {/* ── El pase ── */}
        <section id="pase" className="axr-chp-sec is-tint">
          <div className="axr-chp-wrap">
            <div className="axr-mch-pass">
              <div>
                <span className="axr-mch__k">{L.passK}</span>
                <h2>{fmtP(L.passTitle, { total: totalMin })}</h2>
                <p>{mine.pass ? L.passHave : fmtP(L.passLead, { n: disponibles.length })}</p>
                {!mine.pass ? <small>{fmtP(L.passSaving, { n: disponibles.length, t: P.fmt(CHALLENGE_PRICE_CENTS * disponibles.length) })}</small> : null}
              </div>
              <div className="axr-mch-pass__acts">
                {!mine.pass && ready ? (
                  <>
                    <ChallengeBuyButton offerKey={PASS_OFFER} label={fmtP(L.passPc, { p: P.fmt(PASS_PRICE_CENTS) })} sending={c.sending} errors={c.errors} pay={c.pay} theme="dark" className="axr-chp-btn is-wide is-gold" />
                    <ChallengeBuyButton offerKey={PASS_PLUS_OFFER} label={fmtP(L.passPlus, { p: P.fmt(PASS_PLUS_PRICE_CENTS) })} sending={c.sending} errors={c.errors} pay={c.pay} theme="dark" className="axr-chp-btn is-wide" />
                  </>
                ) : null}
                {mine.passPlan === "pc" ? <UpgradeButton labels={c.upgrade} className="axr-chp-btn is-wide" /> : null}
              </div>
            </div>
          </div>
          {!mine.pass ? <NotaMoneda p={P} locale={locale} /> : null}
        </section>

        {/* ── Los que puede añadir ── */}
        {otros.length ? (
          <section className="axr-chp-sec">
            <div className="axr-chp-wrap">
              <h2>{L.addTitle}</h2>
              <p className="axr-chp-lead">{L.addLead}</p>
              <FiltroCategorias cats={cats} todas={L.all}>
                <ul className="axr-mch-grid">
                  {otros.map((ch) => {
                    const cat = CATEGORIES[ch.category];
                    const nf = proFor(ch.slug)?.files.length ?? 0;
                    return (
                      <li key={ch.slug} className="axr-mch-card is-add" data-cat={ch.category} style={{ ["--c" as string]: cat.color }}>
                        <Link href={href(ch)} className="axr-mch-card__link">
                          <span className="axr-mch-card__art" aria-hidden>
                            <ChallengeArt slug={ch.slug} color={cat.color} />
                          </span>
                          <span className="axr-mch-card__cat">
                            {locale === "en" ? cat.short_en : cat.short} · {String(ch.n).padStart(2, "0")}
                          </span>
                          <strong>{challengeTitle(ch, locale)}</strong>
                          <span className="axr-mch-card__out">{challengeOutcome(ch, locale)}</span>
                          <span className="axr-mch-card__meta">
                            {ch.tools.slice(0, 3).join(" · ")}
                            {nf ? ` · ${fmtP(L.files, { n: nf })}` : ""}
                          </span>
                        </Link>
                        <div className="axr-mch-card__acts">
                          <Link href={href(ch)} className="axr-chp-btn is-ghost">
                            ▶ {L.preview}
                          </Link>
                          {ready && !isFreeChallenge(ch.slug) ? (
                            <ChallengeBuyButton offerKey={challengeOfferKey(ch.slug)} label={fmtP(L.buy, { p: single })} sending={c.sending} errors={c.errors} pay={c.pay} theme="light" className="axr-chp-btn is-solid" />
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </FiltroCategorias>
            </div>
          </section>
        ) : null}

        {/* ── Del challenge al programa ── */}
        <div className="axr-chp-wrap">
          <CrossSell donde="challenges" />
          <InvitaYGana />
        </div>

        {/* ── Ayuda ── */}
        <section className="axr-chp-sec is-tint">
          <div className="axr-chp-wrap">
            <div className="axr-chp-help">
              <div>
                <h2>{L.helpTitle}</h2>
                <p className="axr-chp-lead">{L.helpLead}</p>
                <small>{t.helpMail}</small>
              </div>
              <PreguntasAyuda preguntas={[...L.helpQs]} abrir={L.helpOpen} />
            </div>
          </div>
        </section>
      </div>
      <ChallengeAyuda slug={null} textos={chatTextos} />
    </>
  );
}
