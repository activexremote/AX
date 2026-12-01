import type { Metadata, Viewport } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { HeroBackdrop } from "@/components/landing/hero-backdrop";
import { LocaleLink } from "@/components/locale-link";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { CatalogGrid, type GridItem } from "@/components/challenges/catalog-grid";
import { UpgradeButton } from "@/components/challenges/upgrade-button";
import { ChIcon } from "@/components/challenges/icons";
import { teacherFor, teacherList } from "@/lib/challenges/teachers";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGES,
  CHALLENGE_PRICE_CENTS,
  FORMAT,
  PASS_OFFER,
  PASS_PLUS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable,
  type ChallengeCategory,
} from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { formatAmount } from "@/lib/stripe/catalog";
import { stripeConfigured } from "@/lib/stripe/client";
import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { alternates, SITE_URL } from "@/lib/seo";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";

export const viewport: Viewport = { themeColor: "#161326", viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const c = challengesCopy[locale];
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: alternates(locale, "/challenges"),
    openGraph: { title: c.meta.title, description: c.meta.description, type: "website" },
  };
}

// ══════════════════════════════════════════════════════════
//  El marketplace de 45 MIN CHALLENGES
//
//  Una página, dos maneras de comprar y los veinte a la vista. Los que aún no
//  están se enseñan igual —con su número de lanzamiento—, porque lo que vende
//  el pase es justamente lo que viene.
// ══════════════════════════════════════════════════════════
export default async function ChallengesPage() {
  const locale = await getLocale();
  const c = challengesCopy[locale];
  const ready = stripeConfigured();
  const mine = await getMyChallenges();
  const single = formatAmount(CHALLENGE_PRICE_CENTS, locale);
  const pass = formatAmount(PASS_PRICE_CENTS, locale);
  const plus = formatAmount(PASS_PLUS_PRICE_CENTS, locale);
  const first = CHALLENGES.find(isAvailable);

  const items: GridItem[] = CHALLENGES.map((ch) => {
    const t = teacherFor(ch.category);
    return {
      slug: ch.slug,
      n: ch.n,
      category: ch.category,
      categoryLabel: locale === "en" ? CATEGORIES[ch.category].short_en : CATEGORIES[ch.category].short,
      color: CATEGORIES[ch.category].color,
      title: challengeTitle(ch, locale),
      outcome: challengeOutcome(ch, locale),
      tools: ch.tools,
      available: isAvailable(ch),
      launch: ch.launch,
      owned: isAvailable(ch) && viaFor(mine, ch.slug) !== null,
      teacher: { name: t.name, photo: t.photo, focus: t.focus },
    };
  });

  const buy = Object.fromEntries(
    CHALLENGES.filter(isAvailable).map((ch) => [
      ch.slug,
      ready ? (
        <ChallengeBuyButton
          key={ch.slug}
          offerKey={challengeOfferKey(ch.slug)}
          label={`${c.market.buy} · ${single}`}
          sending={c.sending}
          errors={c.errors}
          className="axr-ch-pcard__cta"
        />
      ) : (
        <LocaleLink key={ch.slug} href={`/challenges/${ch.slug}`} className="axr-ch-pcard__cta">
          {c.market.see}
        </LocaleLink>
      ),
    ]),
  );

  const featuredTeacher = first ? teacherFor(first.category) : null;
  const anchor = c.cro.anchor
    .replace("{total}", formatAmount(CHALLENGE_PRICE_CENTS * CHALLENGES.length, locale))
    .replace("{pass}", pass);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.brand,
    description: c.meta.description,
    numberOfItems: CHALLENGES.length,
    itemListElement: CHALLENGES.map((ch, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}${withLocale(locale, `/challenges/${ch.slug}`)}`,
      name: challengeTitle(ch, locale),
    })),
  };

  return (
    <main className="axr-lp axr-ch">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingNav base="/bienvenida" ticker={false} />

      {/* ── Cabecera: qué te llevas, en una frase, y el primer paso gratis ── */}
      <section className="axr-lp__hero axr-ch-hero">
        <HeroBackdrop />
        <div className="axr-ch-hero__inner">
          <span className="axr-ch-hero__brand">
            <b>ActiveXRemote</b> <i>|</i> 45 MIN CHALLENGES
          </span>
          <h1 className="axr-ch-hero__title">
            {c.cro.heroTitle.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </h1>
          <p className="axr-ch-hero__lead">{c.cro.heroLead}</p>
          <div className="axr-ch-hero__cta">
            {first && (
              <LocaleLink href={`/challenges/${first.slug}`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg axr-ch-btn-ico">
                <ChIcon name="play" size={16} /> {c.cro.heroPrimary}
              </LocaleLink>
            )}
            {/* El pase se elige abajo: hay dos (PC, o PC + móvil) y la
                diferencia tiene que leerse antes de pagar. */}
            <a href="#precio" className="axr-lp__btn axr-lp__btn--invert axr-lp__btn--lg">
              {c.heroPass} · {c.pricing.from} {pass}
              {c.pricing.passUnit}
            </a>
          </div>
          <ul className="axr-ch-trust">
            {c.cro.trust.map((t) => (
              <li key={t}>
                <ChIcon name="check" size={16} /> {t}
              </li>
            ))}
          </ul>
          <p className="axr-ch-hero__tag">{c.tagline.join(" ")}</p>
        </div>
      </section>

      {/* ── El que ya se puede hacer: la compra más corta posible ── */}
      {first && featuredTeacher && (
        <section className="axr-ch-sec axr-ch-feat-sec">
          <div className="axr-ch-sec__inner">
            <article className="axr-ch-feat" style={{ ["--c" as string]: CATEGORIES[first.category].color }}>
              <div className="axr-ch-feat__photo">
                <img src={featuredTeacher.photo} alt={featuredTeacher.name} loading="eager" style={{ objectPosition: featuredTeacher.focus }} />
                <span className="axr-ch-feat__who">
                  {c.cro.featuredWith} <b>{featuredTeacher.name}</b>
                </span>
              </div>
              <div className="axr-ch-feat__body">
                <span className="axr-ch-feat__kicker">
                  <i /> {c.cro.featuredKicker} · {String(first.n).padStart(2, "0")} · {CATEGORIES[first.category].label}
                </span>
                <h2>{challengeTitle(first, locale)}</h2>
                <p className="axr-ch-feat__lead">{challengeOutcome(first, locale)}</p>
                {first.delivers && (
                  <ul className="axr-ch-feat__list">
                    {(
                      [
                        ["result", c.detail.result, first.delivers.result],
                        ["template", c.detail.template, first.delivers.template],
                        ["checklist", c.detail.checklist, first.delivers.checklist],
                      ] as const
                    ).map(([icon, t, b]) => (
                      <li key={t}>
                        <span className="axr-ch-ico">
                          <ChIcon name={icon} />
                        </span>
                        <span>
                          <b>{t}.</b> {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="axr-ch-feat__tools">
                  <ChIcon name="clock" size={16} /> 45 min
                  {first.tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="axr-ch-feat__cta">
                  {viaFor(mine, first.slug) ? (
                    <LocaleLink href={`/challenges/${first.slug}/ver`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
                      {c.market.enter}
                    </LocaleLink>
                  ) : ready ? (
                    <ChallengeBuyButton
                      offerKey={challengeOfferKey(first.slug)}
                      label={`${c.market.buy} · ${single}`}
                      sending={c.sending}
                      errors={c.errors}
                      className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg"
                    />
                  ) : null}
                  <LocaleLink href={`/challenges/${first.slug}`} className="axr-lp__btn axr-lp__btn--ghost axr-lp__btn--lg axr-ch-btn-ico">
                    <ChIcon name="play" size={14} /> {c.cro.featuredPreview}
                  </LocaleLink>
                </div>
                {!mine.pass && (
                  <a href="#precio" className="axr-ch-feat__or">
                    {c.cro.featuredOr} · {c.pricing.from} {pass}
                    {c.pricing.passUnit}
                  </a>
                )}
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ── La regla: resultado, plantilla, checklist ── */}
      <section className="axr-ch-sec axr-ch-sec--tint">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.rule.kicker}</span>
          <h2>{c.rule.title}</h2>
          <ol className="axr-ch-three">
            {c.rule.items.map(([t, b], i) => (
              <li key={t}>
                <span className="axr-ch-ico axr-ch-ico--lg">
                  <ChIcon name={(["result", "template", "checklist"] as const)[i]} size={24} />
                </span>
                <b>{t}</b>
                <p>{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Marketplace ── */}
      <section id="catalogo" className="axr-ch-sec axr-ch-sec--night">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.market.kicker}</span>
          <h2>{c.market.title}</h2>
          <CatalogGrid
            items={items}
            categories={(Object.keys(CATEGORIES) as ChallengeCategory[]).map((k) => ({
              key: k,
              label: CATEGORIES[k].label,
              color: CATEGORIES[k].color,
            }))}
            labels={{ ...c.market, with: c.cro.cardWith, details: c.cro.cardDetails }}
            buy={buy}
          />
        </div>
      </section>

      {/* ── Los profes ── */}
      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.cro.teachersKicker}</span>
          <h2>{c.cro.teachersTitle}</h2>
          <p className="axr-ch-sec__lead">{c.cro.teachersLead}</p>
          <ul className="axr-ch-teachers">
            {teacherList().map((t) => {
              const n = CHALLENGES.filter((ch) => teacherFor(ch.category).id === t.id).length;
              return (
                <li key={t.id}>
                  <img src={t.photo} alt={t.name} loading="lazy" style={{ objectPosition: t.focus }} />
                  <div>
                    <b>{t.name}</b>
                    <span>{t.area[locale]}</span>
                    <small>
                      {n} {c.cro.teachersCount}
                    </small>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── El formato ── */}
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

      {/* ── Precio ── */}
      <section id="precio" className="axr-ch-sec axr-ch-sec--dark">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.pricing.kicker}</span>
          <h2>{c.pricing.title}</h2>
          <div className="axr-ch-prices">
            <div className="axr-ch-price">
              <b>{c.pricing.single}</b>
              <div className="axr-ch-price__n">
                {single} <small>{c.pricing.singleUnit}</small>
              </div>
              <ul>
                {c.pricing.singlePoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href="#catalogo" className="axr-lp__btn axr-lp__btn--invert">
                {c.pricing.singleCta}
              </a>
            </div>
            {(
              [
                { key: PASS_OFFER, title: c.pricing.pass, price: pass, points: c.pricing.passPoints, cta: c.pricing.passCta, badge: c.pricing.passBadge, devices: ["laptop"] as const },
                { key: PASS_PLUS_OFFER, title: c.pricing.plus, price: plus, points: c.pricing.plusPoints, cta: c.pricing.plusCta, badge: null, devices: ["laptop", "phone"] as const },
              ] as const
            ).map((p) => (
              <div key={p.key} className={`axr-ch-price is-pass${p.key === PASS_PLUS_OFFER ? " is-plus" : ""}`}>
                {p.badge && <span className="axr-ch-price__badge">{p.badge}</span>}
                <span className="axr-ch-price__dev" aria-hidden>
                  {p.devices.map((d) => (
                    <ChIcon key={d} name={d} size={22} />
                  ))}
                </span>
                <b>{p.title}</b>
                <div className="axr-ch-price__n">
                  {p.price} <small>{c.pricing.passUnit}</small>
                </div>
                <ul>
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {/* Con el pase PC, la tarjeta del PC + móvil ofrece el cambio pagando la diferencia. */}
                {mine.passPlan === "pc" && p.key === PASS_PLUS_OFFER ? (
                  <UpgradeButton labels={c.upgrade} className="axr-lp__btn axr-lp__btn--solid" />
                ) : mine.pass && (p.key === PASS_OFFER ? mine.passPlan !== "pc_movil" : mine.passPlan !== "pc") ? (
                  <span className="axr-ch-price__owned"><ChIcon name="check" size={16} /> {c.market.owned}</span>
                ) : mine.pass ? null : ready ? (
                  <ChallengeBuyButton
                    offerKey={p.key}
                    label={p.cta}
                    sending={c.sending}
                    errors={c.errors}
                    className="axr-lp__btn axr-lp__btn--solid"
                  />
                ) : null}
              </div>
            ))}
          </div>
          <p className="axr-ch-anchor">{anchor}</p>
          <p className="axr-ch-devnote">
            <ChIcon name="lock" size={16} /> {c.pricing.devicesNote}
          </p>
          <p className="axr-ch-vat">{c.pricing.vat}</p>
        </div>
      </section>

      {/* ── Preguntas ── */}
      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <h2>{c.faq.title}</h2>
          <div className="axr-ch-faq">
            {c.faq.items.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cierre: un solo paso, sin riesgo ── */}
      {first && (
        <section className="axr-ch-final">
          <div className="axr-ch-sec__inner">
            <h2>{c.cro.finalTitle}</h2>
            <p>{c.cro.finalBody}</p>
            <div className="axr-ch-hero__cta">
              <LocaleLink href={`/challenges/${first.slug}`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg axr-ch-btn-ico">
                <ChIcon name="play" size={16} /> {c.cro.heroPrimary}
              </LocaleLink>
              <a href="#precio" className="axr-lp__btn axr-lp__btn--invert axr-lp__btn--lg">
                {c.cro.finalSecondary}
              </a>
            </div>
          </div>
        </section>
      )}

      <LandingFooter base="/bienvenida" />
    </main>
  );
}
