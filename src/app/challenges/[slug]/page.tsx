import { VOZ } from "@/lib/challenges/voz";
import { cookies } from "next/headers";
import type { Metadata, Viewport } from "next";
import { ChIcon } from "@/components/challenges/icons";
import { notFound } from "next/navigation";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LocaleLink } from "@/components/locale-link";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { ChallengePlayer } from "@/components/challenges/player/challenge-player";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  LEVELS,
  CHALLENGE_PRICE_CENTS,
  FORMAT,
  PASS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeBySlug,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable, isFreeChallenge } from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { COOKIE_COMPRAS, leerCompras } from "@/lib/challenges/compras-cookie";
import { proFor, videoFor } from "@/lib/challenges/videos";
import { Downloads, ToolStack } from "@/components/challenges/pro";
import { stripeConfigured } from "@/lib/stripe/client";
import { preciosVisita } from "@/lib/moneda/servidor";
import { NotaMoneda } from "@/components/moneda/nota-moneda";
import { getLocale } from "@/lib/i18n/server";
import { alternates } from "@/lib/seo";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";
import "@/components/challenges/player/player.scss";

export const viewport: Viewport = { themeColor: "#161326", viewportFit: "cover" };

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  if (!ch) return {};
  const locale = await getLocale();
  const title = `${challengeTitle(ch, locale)} · 45 MIN CHALLENGE`;
  const description = challengeOutcome(ch, locale);
  return {
    title,
    description,
    alternates: alternates(locale, `/challenges/${slug}`),
    openGraph: { title, description, type: "website" },
  };
}

export default async function ChallengePage({ params }: Params) {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  if (!ch) notFound();

  const locale = await getLocale();

  // Los precios, en la moneda del país de la visita (lib/moneda).

  const P = await preciosVisita(locale);
  const c = challengesCopy[locale];
  const d = c.detail;
  const cat = CATEGORIES[ch.category];
  const live = isAvailable(ch);
  const video = videoFor(ch.slug);
  const pro = proFor(ch.slug);
  const ready = stripeConfigured();
  const mine = await getMyChallenges();
  const via = live ? viaFor(mine, ch.slug) : null;
  // Sin sesión pero comprado en este navegador: «Acceder» (a iniciar sesión) en vez de «Comprar».
  const compradas = mine.signedIn ? new Set<string>() : leerCompras((await cookies()).get(COOKIE_COMPRAS)?.value);
  const compradoAqui = live && !via && (compradas.has(ch.slug) || compradas.has("pase"));
  const verUrl = `/challenges/${ch.slug}/ver`;
  const single = P.fmt(CHALLENGE_PRICE_CENTS);
  const pass = P.fmt(PASS_PRICE_CENTS);
  const plus = P.fmt(PASS_PLUS_PRICE_CENTS);

  const free = isFreeChallenge(ch.slug);
  const buyButtons = free ? (
    <div className="axr-ch-detail__buy">
      <LocaleLink href={`/login?mode=signup&redirect=/challenges/${ch.slug}/ver`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
        {c.cro.freeCta}
      </LocaleLink>
      <small className="axr-ch-detail__free">{c.cro.freeNote}</small>
    </div>
  ) : (
    <div className="axr-ch-detail__buy">
      {ready && live && (
        <ChallengeBuyButton
          offerKey={challengeOfferKey(ch.slug)}
          label={`${d.buy} · ${single}`}
          sending={c.sending}
          errors={c.errors}
          pay={c.pay}
          theme="light"
          className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg"
        />
      )}
      {ready && !mine.pass && (
        <ChallengeBuyButton
          offerKey={PASS_OFFER}
          label={`${live ? d.orPass : c.heroPass} · ${pass}${c.pricing.passUnit}`}
          sending={c.sending}
          errors={c.errors}
          pay={c.pay}
          theme="light"
          className="axr-lp__btn axr-lp__btn--invert axr-lp__btn--lg"
        />
      )}
      {!mine.pass && (
        <LocaleLink href="/challenges#precio" className="axr-ch-detail__plans">
          {c.pricing.pass} {pass} · {c.pricing.plus} {plus}
        </LocaleLink>
      )}
      <NotaMoneda p={P} locale={locale} className="axr-moneda--izq" />
    </div>
  );

  return (
    <main className="axr-lp axr-ch axr-ch-detail" style={{ ["--c" as string]: cat.color }}>
      <LandingNav base="/bienvenida" ticker={false} />
      <ArtGovernor />

      <section className="axr-ch-detail__hero">
        <div className="axr-ch-sec__inner">
          <LocaleLink href="/challenges" className="axr-ch-detail__back">
            {d.back}
          </LocaleLink>
          <div className="axr-ch-detail__grid">
            <div>
              <span className="axr-ch-detail__cat">
                <i /> {String(ch.n).padStart(2, "0")} · {cat.label} · {locale === "en" ? LEVELS[ch.level].label_en : LEVELS[ch.level].label}
              </span>
              <h1>{challengeTitle(ch, locale)}</h1>
              <p className="axr-ch-detail__outcome">
                <b>{d.outcome}:</b> {challengeOutcome(ch, locale)}
              </p>
              <div className="axr-ch-detail__tools">
                <small>{d.tools}</small>
                {ch.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {via || compradoAqui ? (
                <div className="axr-ch-detail__owned">
                  <span>✓ {d.owned}</span>
                  <LocaleLink href={via ? verUrl : `/login?redirect=${encodeURIComponent(verUrl)}`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
                    {d.enter}
                  </LocaleLink>
                </div>
              ) : (
                <>
                  {buyButtons}
                  {live && !mine.signedIn && !free && (
                    <LocaleLink href={`/login?redirect=/challenges/${ch.slug}/ver`} className="axr-ch-detail__signin">
                      {d.signIn}
                    </LocaleLink>
                  )}
                </>
              )}
              <p className="axr-ch-detail__lang">{VOZ[slug] ? d.langVoz : d.lang}</p>
            </div>

            <div className="axr-ch-detail__media">
              {live && video ? (
                <>
                  <span className="axr-ch-kicker">{via ? "" : d.preview}</span>
                  <ChallengePlayer
                    slug={ch.slug}
                    mode="preview"
                    locked={
                      <div className="axr-ch-lock">
                        <b>{d.lockTitle}</b>
                        <p>{d.lockBody}</p>
                        {buyButtons}
                      </div>
                    }
                  />
                  {!via && <small className="axr-ch-detail__note">{d.previewNote}</small>}
                </>
              ) : (
                <div className="axr-ch-soon">
                  <span>⏳</span>
                  <b>{d.soonTitle}</b>
                  <p>{d.soonBody}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {ch.delivers && (
        <section className="axr-ch-sec">
          <div className="axr-ch-sec__inner">
            <h2>{d.delivers}</h2>
            <ol className="axr-ch-three">
              {(
                [
                  ["result", d.result, ch.delivers.result],
                  ["template", d.template, ch.delivers.template],
                  ["checklist", d.checklist, ch.delivers.checklist],
                ] as const
              ).map(([icon, t, b]) => (
                <li key={t}>
                  <span className="axr-ch-ico axr-ch-ico--lg">
                    <ChIcon name={icon} size={24} />
                  </span>
                  <b>{t}</b>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Lo que se lleva y con qué se hace: los archivos (cerrados sin
          acceso) y las herramientas con sus enlaces de alta. */}
      {pro && pro.files.length > 0 && (
        <section className="axr-ch-sec axr-ch-sec--tint">
          <div className="axr-ch-sec__inner">
            <Downloads slug={ch.slug} files={pro.files} labels={c.pro} open={Boolean(via)} />
          </div>
        </section>
      )}
      {pro && (
        <section className="axr-ch-sec">
          <div className="axr-ch-sec__inner">
            <ToolStack pro={pro} labels={c.pro} />
          </div>
        </section>
      )}

      <section className="axr-ch-sec axr-ch-sec--tint">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.format.kicker}</span>
          <h2>{c.format.title}</h2>
          <ol className="axr-ch-format">
            {FORMAT.map((f) => (
              <li key={f.key} style={{ flexGrow: f.to - f.from }}>
                <span>
                  {String(f.from).padStart(2, "0")}–{f.to} min
                </span>
                <b>{locale === "en" ? f.title_en : f.title}</b>
                <small>{locale === "en" ? f.body_en : f.body}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {video && (
        <section className="axr-ch-sec">
          <div className="axr-ch-sec__inner">
            <h2>{d.turns}</h2>
            <p className="axr-ch-sec__lead">{d.turnsLead}</p>
            <ol className="axr-ch-turns">
              {video.checkpoints.map((cp, i) => (
                <li key={cp.id}>
                  <span>{i + 1}</span>
                  <b>{cp.title}</b>
                  <small>{cp.minutes} min</small>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <LandingFooter base="/bienvenida" />
    </main>
  );
}
