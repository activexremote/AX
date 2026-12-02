import { LocaleLink } from "@/components/locale-link";
import { ChallengeArt } from "@/components/challenges/illustrations";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { ChIcon } from "@/components/challenges/icons";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGES,
  CHALLENGE_PRICE_CENTS,
  FORMAT,
  PASS_PRICE_CENTS,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable,
  isFreeChallenge,
} from "@/lib/challenges/catalog";
import { teacherFor } from "@/lib/challenges/teachers";
import { formatAmount } from "@/lib/stripe/catalog";
import { stripeConfigured } from "@/lib/stripe/client";
import type { Locale } from "@/lib/i18n/config";
// El botón de compra y su formulario de pago llevan los estilos de la página
// de challenges; todo va bajo .axr-ch-*, así que no pisa nada de la home.
import "@/app/challenges/challenges.scss";
import "./challenges-section.scss";

// ══════════════════════════════════════════════════════════
//  45 MIN CHALLENGES en la home
//
//  Escaparate de la otra puerta de entrada: quien no está listo para un
//  curso de 8 o 13 semanas puede comprar un resultado de 45 minutos. Arriba
//  la promesa; a la izquierda el challenge que ya se vende (con el pago en la
//  misma tarjeta); a la derecha el formato y el pase; debajo, la fila de los
//  que vienen por orden de lanzamiento. Todo sale del catálogo: no hay cifras
//  escritas a mano.
// ══════════════════════════════════════════════════════════

const COPY = {
  es: {
    eyebrow: "Learning by doing · 45 MIN CHALLENGES",
    fresh: "Nuevo",
    title: ["Aprende una habilidad.", "Sal con ella hecha."],
    lead: "Vídeos de 45 minutos en los que construyes algo real mientras miras: el vídeo se para y lo haces tú. Sin inscripción, sin calendario: empiezas hoy.",
    stats: [
      { v: "45", l: "minutos, de principio a fin" },
      { v: "3", l: "entregables en cada challenge" },
      { v: String(CHALLENGES.length), l: "challenges en el catálogo" },
    ],
    live: "Disponible ya",
    includes: "Te llevas",
    deliv: { result: "Resultado", template: "Plantilla", checklist: "Checklist" },
    delivEn: null,
    createdBy: "Creado por",
    once: "pago único",
    preview: "Ver el primer capítulo gratis",
    formatTitle: "Así son los 45 minutos",
    passKicker: "45 MIN PASS",
    passTitle: "Los 20 challenges, y los que vengan",
    passFrom: "desde",
    passMonth: "/mes",
    passCta: "Ver los planes",
    soonTitle: "Elige tu próximo resultado",
    soon: "Disponible",
    soonLater: "Próximamente",
    launch: "Lanzamiento",
    all: "Ver los challenges",
    allSub: "temas de negocio, growth, IA y remote",
    trust: ["Primer capítulo gratis, sin registro", "Sin permanencia", "Pago seguro con Stripe"],
  },
  en: {
    eyebrow: "Learning by doing · 45 MIN CHALLENGES",
    fresh: "New",
    title: ["Learn a skill.", "Walk away with it done."],
    lead: "45-minute videos where you build something real as you watch: the video pauses and you do it. No enrolment, no calendar: you start today.",
    stats: [
      { v: "45", l: "minutes, start to finish" },
      { v: "3", l: "deliverables in every challenge" },
      { v: String(CHALLENGES.length), l: "challenges in the catalogue" },
    ],
    live: "Available now",
    includes: "You get",
    deliv: { result: "Result", template: "Template", checklist: "Checklist" },
    delivEn: {
      result: "Your landing page live, with a form and tracking.",
      template: "A 7-block conversion-focused landing structure + the prompts.",
      checklist: "Analytics, Meta Pixel, Google Ads, forms, domain and conversion events.",
    },
    createdBy: "Created by",
    once: "one-off payment",
    preview: "Watch the first chapter free",
    formatTitle: "How the 45 minutes go",
    passKicker: "45 MIN PASS",
    passTitle: "All 20 challenges, and the ones to come",
    passFrom: "from",
    passMonth: "/month",
    passCta: "See the plans",
    soonTitle: "Pick your next result",
    soon: "Available",
    soonLater: "Coming soon",
    launch: "Launch",
    all: "See the challenges",
    allSub: "business, growth, AI and remote topics",
    trust: ["First chapter free, no sign-up", "No commitment", "Secure payment with Stripe"],
  },
} as const;

export function ChallengesSection({ locale }: { locale: Locale }) {
  const t = COPY[locale === "en" ? "en" : "es"];
  const cc = challengesCopy[locale];
  const ready = stripeConfigured();
  const featured = CHALLENGES.find(isAvailable);
  // El resto del catálogo, empezando por el orden de lanzamiento.
  const next = CHALLENGES.filter((c) => c !== featured).sort((a, b) => (a.launch ?? 50 + a.n) - (b.launch ?? 50 + b.n));
  const single = formatAmount(CHALLENGE_PRICE_CENTS, locale);
  const pass = formatAmount(PASS_PRICE_CENTS, locale);

  return (
    <section id="challenges" className="axr-hc" aria-labelledby="axr-hc-title">
      <ArtGovernor />
      <div className="axr-hc__bg" aria-hidden>
        <span className="axr-hc__aurora" />
        <span className="axr-hc__grid" />
      </div>

      <div className="axr-hc__inner">
        <header className="axr-hc__head">
          <span className="axr-hc__eyebrow">
            <b>{t.fresh}</b>
            {t.eyebrow}
          </span>
          <h2 id="axr-hc-title">
            <span>{t.title[0]}</span>
            <span>{t.title[1]}</span>
          </h2>
          <p>{t.lead}</p>
          <ul className="axr-hc__stats">
            {t.stats.map((s) => (
              <li key={s.l}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </li>
            ))}
          </ul>
        </header>

        <div className="axr-hc__main">
          {featured && (
            <FeaturedCard
              featured={featured}
              locale={locale}
              t={t}
              ready={ready}
              single={single}
              buyLabel={`${cc.market.buy} · ${single}`}
              cc={cc}
            />
          )}

          <aside className="axr-hc__side">
            <div className="axr-hc__format">
              <span className="axr-hc__kicker">{t.formatTitle}</span>
              <ol>
                {FORMAT.map((f) => (
                  <li key={f.key} style={{ ["--w" as string]: `${((f.to - f.from) / 45) * 100}%` }}>
                    <span className="axr-hc__min">
                      {String(f.from).padStart(2, "0")}–{f.to}′
                    </span>
                    <b>{locale === "en" ? f.title_en : f.title}</b>
                    <i aria-hidden />
                  </li>
                ))}
              </ol>
            </div>

            <LocaleLink href="/challenges#precio" className="axr-hc__pass">
              <span className="axr-hc__pass-sheen" aria-hidden />
              <span className="axr-hc__pass-kicker">{t.passKicker}</span>
              <b>{t.passTitle}</b>
              <span className="axr-hc__pass-price">
                <small>{t.passFrom}</small> {pass}
                <small>{t.passMonth}</small>
              </span>
              <span className="axr-hc__pass-cta">
                {t.passCta} <ChIcon name="arrow" size={16} />
              </span>
            </LocaleLink>
          </aside>
        </div>

        <div className="axr-hc__rail-head">
          <span className="axr-hc__kicker">{t.soonTitle}</span>
          <LocaleLink href="/challenges" className="axr-hc__all-link">
            {t.all} <ChIcon name="arrow" size={16} />
          </LocaleLink>
        </div>
        <ul className="axr-hc__rail">
          {next.map((ch) => {
            const cat = CATEGORIES[ch.category];
            return (
              <li key={ch.slug} className="axr-hc__mini" style={{ ["--c" as string]: cat.color }}>
                <LocaleLink href={`/challenges/${ch.slug}`} className="axr-hc__mini-link" aria-label={challengeTitle(ch, locale)} />
                <div className="axr-hc__mini-art">
                  <ChallengeArt slug={ch.slug} color={cat.color} />
                </div>
                <span className="axr-hc__mini-meta">
                  <b>{locale === "en" ? cat.short_en : cat.short}</b>
                  {ch.tools.slice(0, 2).join(" · ")}
                </span>
                <h3>{challengeTitle(ch, locale)}</h3>
                <span className="axr-hc__mini-who">
                  {t.createdBy} <b>{teacherFor(ch.category).name}</b>
                </span>
                <span className={`axr-hc__mini-soon${isAvailable(ch) ? " is-live" : ""}`}>{isFreeChallenge(ch.slug) ? cc.cro.freeBadge : isAvailable(ch) ? `${t.soon} · ${single}` : t.soonLater}</span>
              </li>
            );
          })}
          <li className="axr-hc__mini axr-hc__mini--all">
            <LocaleLink href="/challenges" className="axr-hc__mini-link" aria-label={t.all} />
            <b>{CHALLENGES.length}</b>
            <span>{t.allSub}</span>
            <span className="axr-hc__mini-go">
              {t.all} <ChIcon name="arrow" size={16} />
            </span>
          </li>
        </ul>

        <ul className="axr-hc__trust">
          {t.trust.map((x) => (
            <li key={x}>
              <ChIcon name="check" size={16} />
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeaturedCard({
  featured,
  locale,
  t,
  ready,
  single,
  buyLabel,
  cc,
}: {
  featured: (typeof CHALLENGES)[number];
  locale: Locale;
  t: (typeof COPY)[keyof typeof COPY];
  ready: boolean;
  single: string;
  buyLabel: string;
  cc: (typeof challengesCopy)[Locale];
}) {
  const cat = CATEGORIES[featured.category];
  const delivers = locale === "en" && t.delivEn ? t.delivEn : featured.delivers;
  const href = `/challenges/${featured.slug}`;

  return (
    <article className="axr-hc__feat" style={{ ["--c" as string]: cat.color }}>
      <div className="axr-hc__feat-art">
        <ChallengeArt slug={featured.slug} color={cat.color} />
        <span className="axr-hc__live">
          <i aria-hidden />
          {t.live}
        </span>
      </div>

      <div className="axr-hc__feat-body">
        <span className="axr-hc__feat-meta">
          <b>{locale === "en" ? cat.short_en : cat.short}</b> · {featured.tools.join(" · ")}
        </span>
        <h3>
          <LocaleLink href={href}>{challengeTitle(featured, locale)}</LocaleLink>
        </h3>
        <p>{challengeOutcome(featured, locale)}</p>

        {delivers && (
          <div className="axr-hc__deliv">
            <span className="axr-hc__kicker">{t.includes}</span>
            <ul>
              {(["result", "template", "checklist"] as const).map((k) => (
                <li key={k}>
                  <ChIcon name={k} size={18} />
                  <span>
                    <b>{t.deliv[k]}</b>
                    {delivers[k]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <span className="axr-hc__who">
          {t.createdBy} <b>{teacherFor(featured.category).name}</b>
        </span>

        <div className="axr-hc__buy">
          <div className="axr-hc__price">
            <b>{isFreeChallenge(featured.slug) ? cc.cro.freePrice : single}</b>
            <small>{isFreeChallenge(featured.slug) ? cc.cro.freeNote : t.once}</small>
          </div>
          {isFreeChallenge(featured.slug) ? (
            <LocaleLink href={`/login?mode=signup&redirect=/challenges/${featured.slug}/ver`} className="axr-hc__cta">
              {cc.cro.freeCta}
            </LocaleLink>
          ) : ready ? (
            <ChallengeBuyButton
              offerKey={challengeOfferKey(featured.slug)}
              label={buyLabel}
              sending={cc.sending}
              errors={cc.errors}
              pay={cc.pay}
              theme="dark"
              className="axr-hc__cta"
            />
          ) : (
            <LocaleLink href={href} className="axr-hc__cta">
              {cc.market.see}
            </LocaleLink>
          )}
          <LocaleLink href={href} className="axr-hc__preview">
            <ChIcon name="play" size={16} />
            {t.preview}
          </LocaleLink>
        </div>
      </div>
    </article>
  );
}
