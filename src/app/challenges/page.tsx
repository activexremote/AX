import type { Metadata, Viewport } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { ChallengesHero } from "@/components/challenges/hero";
import { LocaleLink } from "@/components/locale-link";
import { ChallengeBuyButton } from "@/components/challenges/buy-button";
import { CatalogGrid, type GridItem } from "@/components/challenges/catalog-grid";
import { UpgradeButton } from "@/components/challenges/upgrade-button";
import { ChIcon, type IconName } from "@/components/challenges/icons";
import { FormatTimeline } from "@/components/challenges/format-timeline";
import { GradedPlans, type GradedPlan } from "@/components/challenges/graded-plans";
import { proFor, videoFor, videoMeta } from "@/lib/challenges/videos";
import { ChallengeArt } from "@/components/challenges/illustrations";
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

/**
 * Lo que la tarjeta necesita para decidir la compra, sacado del propio
 * challenge: el resultado, cuatro pasos que harás (repartidos por el
 * vídeo, sin el de abrir cuentas), cuánto dura y qué archivos te llevas.
 */
function cardFacts(slug: string) {
  const v = videoFor(slug);
  const meta = videoMeta(slug);
  const pro = proFor(slug);
  const cps = v?.checkpoints ?? [];
  const pool = cps.length > 4 ? cps.slice(1) : cps;
  const steps = pool.length <= 4 ? pool : [0, 1, 2, 3].map((k) => pool[Math.round((k * (pool.length - 1)) / 3)]);
  const files = pro?.files ?? [];
  return {
    steps: steps.map((c) => c.title),
    minutes: meta ? Math.round(meta.durationMs / 60000) : 0,
    pauses: cps.length,
    fileCount: files.length,
    fileTypes: [...new Set(files.map((f) => f.file.split(".").pop()!.toUpperCase()))],
  };
}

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
      teacher: t.name,
      ...cardFacts(ch.slug),
    };
  });

  const buy = Object.fromEntries(
    CHALLENGES.filter(isAvailable).map((ch) => [
      ch.slug,
      ready ? (
        <ChallengeBuyButton
          key={ch.slug}
          offerKey={challengeOfferKey(ch.slug)}
          label={c.market.buy}
          sending={c.sending}
          errors={c.errors}
          pay={c.pay}
          theme="dark"
          className="axr-jw__cta"
        />
      ) : (
        <LocaleLink key={ch.slug} href={`/challenges/${ch.slug}`} className="axr-jw__cta">
          {c.market.see}
        </LocaleLink>
      ),
    ]),
  );

  const featuredTeacher = first ? teacherFor(first.category) : null;
  const anchor = c.cro.anchor
    .replace("{total}", formatAmount(CHALLENGE_PRICE_CENTS * CHALLENGES.length, locale))
    .replace("{pass}", pass);

  // ── Los planes, con todo lo que incluyen ──
  const g = c.graded;
  const totalFiles = CHALLENGES.reduce((n, ch) => n + (proFor(ch.slug)?.files.length ?? 0), 0);
  const fill = (x: string) =>
    x
      .replace("{n}", String(CHALLENGES.length))
      .replace("{files}", String(totalFiles))
      .replace("{total}", formatAmount(CHALLENGE_PRICE_CENTS * CHALLENGES.length, locale))
      .replace("{hours}", String(Math.round((CHALLENGES.length * 45) / 60)));
  const passCta = (key: string, label: string) =>
    mine.passPlan === "pc" && key === PASS_PLUS_OFFER ? (
      <UpgradeButton labels={c.upgrade} className="axr-gp__btn" />
    ) : mine.pass && (key === PASS_OFFER ? mine.passPlan !== "pc_movil" : mine.passPlan !== "pc") ? (
      <span className="axr-ch-price__owned">
        <ChIcon name="check" size={16} /> {c.market.owned}
      </span>
    ) : mine.pass ? null : ready ? (
      <ChallengeBuyButton offerKey={key} label={label} sending={c.sending} errors={c.errors} pay={c.pay} theme="dark" className="axr-gp__btn" />
    ) : null;
  const plans: GradedPlan[] = [
    {
      key: "single",
      serial: "Nº AXR-01",
      grade: "1",
      gradeLabel: g.single.grade,
      name: c.pricing.single,
      tagline: fill(g.single.tagline),
      price: single,
      unit: c.pricing.singleUnit,
      tone: "silver",
      points: g.single.points.map((x) => ({ icon: x.icon as IconName, strong: "strong" in x && x.strong ? fill(x.strong) : undefined, text: fill(x.text) })),
      cta: (
        <a href="#catalogo" className="axr-gp__btn">
          {c.pricing.singleCta}
        </a>
      ),
    },
    {
      key: PASS_OFFER,
      serial: "Nº AXR-20",
      grade: String(CHALLENGES.length),
      gradeLabel: g.pass.grade,
      name: c.pricing.pass,
      tagline: fill(g.pass.tagline),
      price: pass,
      unit: c.pricing.passUnit,
      note: fill(g.pass.note),
      badge: g.pass.badge,
      tone: "gold",
      points: g.pass.points.map((x) => ({ icon: x.icon as IconName, strong: "strong" in x && x.strong ? fill(x.strong) : undefined, text: fill(x.text) })),
      cta: passCta(PASS_OFFER, c.pricing.passCta),
    },
    {
      key: PASS_PLUS_OFFER,
      serial: "Nº AXR-20+",
      grade: `${CHALLENGES.length}+`,
      gradeLabel: g.plus.grade,
      name: c.pricing.plus,
      tagline: fill(g.plus.tagline),
      price: plus,
      unit: c.pricing.passUnit,
      tone: "black",
      points: g.plus.points.map((x) => ({ icon: x.icon as IconName, strong: "strong" in x && x.strong ? fill(x.strong) : undefined, text: fill(x.text) })),
      cta: passCta(PASS_PLUS_OFFER, c.pricing.plusCta),
    },
  ];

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

      {/* ── Cabecera ── */}
      <ChallengesHero
        eyebrow={c.cro.eyebrow}
        title={c.cro.heroTitle as [string, string]}
        lead={c.cro.heroLead}
        primary={first ? { href: `/challenges/${first.slug}`, label: c.cro.heroPrimary } : null}
        secondary={{ href: "#precio", label: c.cro.heroSecondary.replace("{pass}", pass) }}
        trust={c.cro.trust}
        card={c.cro.card}
        ticker={CHALLENGES.map((ch) => challengeTitle(ch, locale))}
      />

      {/* ── El que ya se puede hacer: la compra más corta posible ── */}
      {first && featuredTeacher && (
        <section className="axr-ch-sec axr-ch-feat-sec">
          <div className="axr-ch-sec__inner">
            <article className="axr-ch-feat" style={{ ["--c" as string]: CATEGORIES[first.category].color }}>
              <div className="axr-ch-feat__photo">
                <ChallengeArt slug={first.slug} color={CATEGORIES[first.category].color} className="axr-ch-feat__art" />
                <span className="axr-ch-feat__who">
                  {c.cro.createdBy} <b>{featuredTeacher.name}</b>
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
          pay={c.pay}
          theme="light"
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
            labels={{ ...c.market, with: c.cro.cardWith, details: c.cro.cardDetails, by: c.cro.createdBy, preview: c.cro.cardPreview, toolsLabel: c.cro.cardTools, facts: c.cro.cardFacts, files: c.cro.cardFiles }}
            buy={buy}
            price={single}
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
                <li key={t.id} style={{ ["--c" as string]: t.color }}>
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

      {/* ── El formato, paso a paso ── */}
      <section className="axr-ch-sec axr-ch-sec--night axr-ch-sec--format">
        <div className="axr-ch-sec__inner">
          <FormatTimeline locale={locale} />
        </div>
      </section>

      {/* ── Precio ── */}
      <section id="precio" className="axr-ch-sec axr-ch-sec--dark">
        <div className="axr-ch-sec__inner">
          <span className="axr-ch-kicker">{c.pricing.kicker}</span>
          <h2>{c.pricing.title}</h2>
          <GradedPlans plans={plans} />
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
