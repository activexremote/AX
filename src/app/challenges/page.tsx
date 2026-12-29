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
import { ArtGovernor } from "@/components/challenges/art-governor";
import { ToolBadge } from "@/components/challenges/tool-badge";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CATEGORIES,
  CHALLENGES,
  CHALLENGE_PRICE_CENTS,
  FORMAT,
  PASS_ANUAL_OFFER,
  PASS_ANUAL_PCT,
  PASS_OFFER,
  PASS_PLUS_ANUAL_OFFER,
  PASSES,
  passMonthlyCents,
  PASS_PLUS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeOfferKey,
  challengeOutcome,
  challengeTitle,
  isAvailable,
  isFreeChallenge,
  FREE_CHALLENGE,
  minutosTotales,
  TRACK_OF,
  LEVELS,
  type ChallengeCategory,
  nDisponibles,
} from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { stripeConfigured } from "@/lib/stripe/client";
import { preciosVisita } from "@/lib/moneda/servidor";
import { NotaMoneda } from "@/components/moneda/nota-moneda";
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
/** Rellena {n}, {total} y {h}: los challenges y los minutos que suman. */
function fillMin(t: string): string {
  const total = minutosTotales();
  return t.replace("{n}", String(nDisponibles())).replace("{total}", String(total)).replace("{h}", String(Math.round(total / 60)));
}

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
  // Los precios, en la moneda del país de la visita (lib/moneda).
  const P = await preciosVisita(locale);
  const c = challengesCopy[locale];
  const ready = stripeConfigured();
  const mine = await getMyChallenges();
  const single = P.fmt(CHALLENGE_PRICE_CENTS);
  const pass = P.fmt(PASS_PRICE_CENTS);
  const plus = P.fmt(PASS_PLUS_PRICE_CENTS);
  // Textos con el precio del pase dentro: en la página, en la moneda de la
  // visita; en los datos para buscadores, en euros.
  const conPase = (x: string, fmt = P.fmt) => x.replace(/\{pass\}/g, fmt(PASS_PRICE_CENTS)).replace(/\{plus\}/g, fmt(PASS_PLUS_PRICE_CENTS));
  const first = CHALLENGES.find(isAvailable);

  const items: GridItem[] = CHALLENGES.map((ch) => {
    return {
      slug: ch.slug,
      n: ch.n,
      track: TRACK_OF[ch.category],
      level: ch.level,
      levelLabel: locale === "en" ? LEVELS[ch.level].label_en : LEVELS[ch.level].label,
      category: ch.category,
      categoryLabel: locale === "en" ? CATEGORIES[ch.category].short_en : CATEGORIES[ch.category].short,
      color: CATEGORIES[ch.category].color,
      title: challengeTitle(ch, locale),
      outcome: challengeOutcome(ch, locale),
      tools: ch.tools,
      available: isAvailable(ch),
      launch: ch.launch,
      owned: isAvailable(ch) && viaFor(mine, ch.slug) !== null,
      ...cardFacts(ch.slug),
      free: isFreeChallenge(ch.slug),
      art: <ChallengeArt slug={ch.slug} color={CATEGORIES[ch.category].color} className="axr-jw__art" />,
      toolBadges: ch.tools.slice(0, 5).map((tool) => ({ name: tool, icon: <ToolBadge name={tool} size={20} /> })),
    };
  });

  const buy = Object.fromEntries(
    CHALLENGES.filter(isAvailable).map((ch) => [
      ch.slug,
      isFreeChallenge(ch.slug) ? (
        <LocaleLink
          key={ch.slug}
          href={mine.signedIn ? `/challenges/${ch.slug}/ver` : `/login?mode=signup&redirect=/challenges/${ch.slug}/ver`}
          className="axr-jw__cta"
        >
          {mine.signedIn ? c.cro.freeStart : c.cro.freeCta}
        </LocaleLink>
      ) : ready ? (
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

  const anchor = c.cro.anchor
    .replace("{n}", String(nDisponibles()))
    .replace("{total}", P.fmt(CHALLENGE_PRICE_CENTS * nDisponibles()))
    .replace("{pass}", pass);

  // ── Los planes, con todo lo que incluyen ──
  const g = c.graded;
  const totalFiles = CHALLENGES.reduce((n, ch) => n + (proFor(ch.slug)?.files.length ?? 0), 0);
  const fill = (x: string) =>
    x
      .replace("{n}", String(nDisponibles()))
      .replace("{files}", String(totalFiles))
      .replace("{total}", P.fmt(CHALLENGE_PRICE_CENTS * nDisponibles()))
      .replace("{hours}", String(Math.round((nDisponibles() * 45) / 60)))
      // El ancla del pase PC + móvil: lo poco que cuesta de más y lo que sale al día.
      .replace("{diff}", P.fmt(PASS_PLUS_PRICE_CENTS - PASS_PRICE_CENTS))
      .replace("{day}", P.fmt(Math.round((PASS_PLUS_PRICE_CENTS * 12) / 365)))
      .replace("{per}", P.fmt(Math.round(PASS_PRICE_CENTS / nDisponibles())));
  const st = g.stats;
  const nTxt = String(nDisponibles());
  const filesTxt = String(totalFiles);
  const passCta = (key: string, label: string) =>
    mine.passPlan === "pc" && PASSES[key].plan === "pc_movil" ? (
      <UpgradeButton labels={c.upgrade} className="axr-gp__btn" />
    ) : mine.pass && (PASSES[key].plan === "pc" ? mine.passPlan !== "pc_movil" : mine.passPlan !== "pc") ? (
      <span className="axr-ch-price__owned">
        <ChIcon name="check" size={16} /> {c.market.owned}
      </span>
    ) : mine.pass ? null : ready ? (
      <ChallengeBuyButton offerKey={key} label={label} sending={c.sending} errors={c.errors} pay={c.pay} theme="dark" className="axr-gp__btn" />
    ) : null;
  // Lo que cambia en cada carta al elegir «Anual».
  const anual = (key: string, label: string): GradedPlan["yearly"] => ({
    price: P.fmt(PASSES[key].priceCents),
    unit: c.pricing.yearUnit,
    note: c.pricing.yearNote.replace("{m}", P.fmt(passMonthlyCents(key))),
    point: c.pricing.yearPoint,
    cta: passCta(key, label),
  });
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
      note: fill(g.single.note),
      stats: [
        { value: "1", label: st.challenges.replace(/s$/, "") },
        { value: "", icons: ["laptop", "phone"], label: st.any },
        { value: "5–6", label: st.files },
      ],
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
      grade: String(nDisponibles()),
      gradeLabel: g.pass.grade,
      name: c.pricing.pass,
      tagline: fill(g.pass.tagline),
      price: pass,
      unit: c.pricing.passUnit,
      note: fill(g.pass.note),
      stats: [
        { value: nTxt, label: st.allNew },
        { value: "1", icons: ["laptop"], label: st.device },
        { value: filesTxt, label: st.files },
      ],
      tone: "silver",
      points: g.pass.points.map((x) => ({ icon: x.icon as IconName, strong: "strong" in x && x.strong ? fill(x.strong) : undefined, text: fill(x.text) })),
      cta: passCta(PASS_OFFER, c.pricing.passCta),
      yearly: anual(PASS_ANUAL_OFFER, c.pricing.passYearCta),
    },
    {
      key: PASS_PLUS_OFFER,
      serial: "Nº AXR-20+",
      grade: `${nDisponibles()}+`,
      gradeLabel: g.plus.grade,
      name: c.pricing.plus,
      tagline: fill(g.plus.tagline),
      price: plus,
      unit: c.pricing.passUnit,
      note: fill(g.plus.note),
      badge: g.plus.badge,
      stats: [
        { value: nTxt, label: st.allNew },
        { value: "2", icons: ["laptop", "phone"], label: st.devices, hot: true },
        { value: filesTxt, label: st.files },
      ],
      tone: "gold",
      points: g.plus.points.map((x) => ({ icon: x.icon as IconName, strong: "strong" in x && x.strong ? fill(x.strong) : undefined, text: fill(x.text) })),
      cta: passCta(PASS_PLUS_OFFER, c.pricing.plusCta),
      yearly: anual(PASS_PLUS_ANUAL_OFFER, c.pricing.plusYearCta),
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.brand,
    description: c.meta.description,
    numberOfItems: CHALLENGES.length,
    itemListElement: CHALLENGES.map((ch, i) => {
      const url = `${SITE_URL}${withLocale(locale, `/challenges/${ch.slug}`)}`;
      return {
        "@type": "ListItem",
        position: i + 1,
        url,
        item: {
          "@type": "Course",
          name: challengeTitle(ch, locale),
          description: challengeOutcome(ch, locale),
          url,
          inLanguage: locale === "en" ? "en" : "es",
          provider: { "@type": "Organization", name: "ActiveXRemote", sameAs: SITE_URL },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT45M" },
          offers: {
            "@type": "Offer",
            price: isFreeChallenge(ch.slug) ? "0" : (CHALLENGE_PRICE_CENTS / 100).toFixed(2),
            priceCurrency: "EUR",
            category: isFreeChallenge(ch.slug) ? "Free" : "Paid",
            availability: "https://schema.org/InStock",
            url,
          },
        },
      };
    }),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: conPase(a, P.eur) } })),
  };

  return (
    <main className="axr-lp axr-ch">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LandingNav base="/bienvenida" ticker={false} />
      <ArtGovernor />

      {/* ── Cabecera ── */}
      <ChallengesHero
        eyebrow={c.cro.eyebrow}
        title={c.cro.heroTitle.map(fillMin) as [string, string]}
        lead={c.cro.heroLead}
        facts={c.cro.heroFacts.map((f) => ({ v: fillMin(f.v), l: fillMin(f.l) }))}
        ringLabel={c.cro.ringLabel}
        primary={{ href: mine.signedIn ? `/challenges/${FREE_CHALLENGE}/ver` : `/login?mode=signup&redirect=/challenges/${FREE_CHALLENGE}/ver`, label: c.cro.heroPrimary }}
        secondary={{ href: "#precio", label: c.cro.heroSecondary.replace("{pass}", pass) }}
        trust={c.cro.trust}
        card={{ ...c.cro.card, foot: fillMin(c.cro.card.foot) }}
        ticker={CHALLENGES.map((ch) => challengeTitle(ch, locale))}
      />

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
              track: TRACK_OF[k],
            }))}
            tracks={c.market.tracks}
            levels={([1, 2, 3] as const).map((k) => ({ key: k, label: locale === "en" ? LEVELS[k].label_en : LEVELS[k].label, hint: locale === "en" ? LEVELS[k].hint_en : LEVELS[k].hint }))}
            labels={{ ...c.market, levelLabel: c.market.levelLabel, allLevels: c.market.allLevels, with: c.cro.cardWith, details: c.cro.cardDetails, preview: c.cro.cardPreview, toolsLabel: c.cro.cardTools, facts: c.cro.cardFacts, files: c.cro.cardFiles, freeBadge: c.cro.freeBadge, freePrice: c.cro.freePrice }}
            buy={buy}
            price={single}
          />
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
          <GradedPlans
            plans={plans}
            period={{ label: c.pricing.period, monthly: c.pricing.monthly, yearly: c.pricing.yearly, off: c.pricing.yearlyOff.replace("{pct}", String(PASS_ANUAL_PCT)) }}
          />
          <p className="axr-ch-anchor">{anchor}</p>
          <p className="axr-ch-devnote">
            <ChIcon name="lock" size={16} /> {conPase(c.pricing.devicesNote)}
          </p>
          <p className="axr-ch-vat">{c.pricing.vat}</p>
          <NotaMoneda p={P} locale={locale} />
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
                <p>{conPase(a)}</p>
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
              <LocaleLink href={mine.signedIn ? `/challenges/${FREE_CHALLENGE}/ver` : `/login?mode=signup&redirect=/challenges/${FREE_CHALLENGE}/ver`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg axr-ch-btn-ico">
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
