import type { Metadata, Viewport } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LocaleLink } from "@/components/locale-link";
import { ChIcon, type IconName } from "@/components/challenges/icons";
import { Calculadora, DemoPanel, Revelar } from "@/components/afiliados/landing";
import { ENTITY } from "@/app/legal/entity";
import { afiliadosCopy, rellenar } from "@/lib/afiliados/copy";
import { kitCopy } from "@/lib/afiliados/recursos";
import { ajustes } from "@/lib/afiliados/datos";
import { CHALLENGES, CHALLENGE_PRICE_CENTS, PASS_PLUS_PRICE_CENTS, PASS_PRICE_CENTS, isAvailable } from "@/lib/challenges/catalog";
import { usuarioActual } from "@/lib/data/usuario";
import { getLocale } from "@/lib/i18n/server";
import { formatoEuros } from "@/lib/moneda/formato";
import { selfCanonical } from "@/lib/seo";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";
import "@/components/afiliados/afiliados.scss";
import "@/components/afiliados/landing.scss";

export const viewport: Viewport = { themeColor: "#07060d", viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const c = afiliadosCopy[locale];
  const a = await ajustes();
  return {
    title: `${locale === "en" ? "Affiliate programme" : "Programa de afiliados"} · 45 MIN CHALLENGES`,
    description: rellenar(c.lead, a, locale),
    alternates: selfCanonical(locale, "/challenges/afiliados"),
  };
}

// ══════════════════════════════════════════════════════════
//  /challenges/afiliados · el programa, para quien aún no está dentro
//
//  Pública. Cabecera con el panel de ejemplo animado, el recorrido en cuatro
//  pasos, la calculadora (precios y tasas reales), por qué se vende, el kit
//  que se recibe, lo que se gana por venta, cómo se cobra, preguntas y las
//  condiciones (#condiciones). El botón lleva al panel (/afiliados), que
//  pide la cuenta si no hay sesión. Las cifras salen de affiliate_settings.
// ══════════════════════════════════════════════════════════

const KIT_ICONS: IconName[] = ["result", "template", "arrow", "checklist", "spark", "shield"];
const WHY_ICONS: IconName[] = ["result", "clock", "template", "shield", "check"];

export default async function AfiliadosPublico() {
  const locale = await getLocale();
  const c = afiliadosCopy[locale];
  const L = c.landing;
  const [a, user] = await Promise.all([ajustes(), usuarioActual()]);
  const eur = (cents: number) => formatoEuros(cents, locale);
  const total = CHALLENGES.filter(isAvailable).length;
  const fee = (cents: number) => Math.round((cents * a.first_rate) / 100);
  const feeR = (cents: number) => Math.round((cents * a.renewal_rate) / 100);
  const r = (t: string) =>
    rellenar(t, a, locale)
      .replaceAll("{n}", String(total))
      .replaceAll("{price}", eur(CHALLENGE_PRICE_CENTS))
      .replaceAll("{pass}", eur(PASS_PRICE_CENTS))
      .replaceAll("{feePass}", eur(fee(PASS_PRICE_CENTS)))
      .replaceAll("{feeRenewal}", eur(feeR(PASS_PRICE_CENTS)))
      // «20 %» y «50 €» no se parten entre líneas.
      .replace(/ (%|€)/g, "\u00a0$1");
  const precios = [CHALLENGE_PRICE_CENTS, PASS_PRICE_CENTS, PASS_PLUS_PRICE_CENTS];
  const panel = user ? "/afiliados" : `/login?redirect=${encodeURIComponent("/afiliados")}`;
  const cta = `${user ? c.ctaPanel : c.ctaJoin} →`;
  const kit = kitCopy[locale];
  const eventos = [fee(CHALLENGE_PRICE_CENTS), fee(PASS_PRICE_CENTS), feeR(PASS_PRICE_CENTS), fee(PASS_PLUS_PRICE_CENTS)];

  return (
    <main className="axr-lp axr-ch axr-afl">
      <LandingNav base="/bienvenida" ticker={false} />

      {/* ── Cabecera ── */}
      <section className="axr-afl-hero">
        <div className="axr-afl-hero__orbs" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="axr-afl-hero__grid">
          <div className="axr-afl-hero__copy">
            <span className="axr-afl-kicker">{c.kicker}</span>
            <h1>
              {r(L.heroTitle[0])} <em>{r(L.heroTitle[1])}</em>
            </h1>
            <p>{r(c.lead)}</p>
            <div className="axr-afl-hero__cta">
              <LocaleLink href={panel} className="axr-afl-btn axr-afl-btn--gold">
                {cta}
              </LocaleLink>
              <a href="#calculadora" className="axr-afl-btn axr-afl-btn--ghost">
                {L.calcTitle}
              </a>
            </div>
            <small>{c.ctaNote}</small>
            <ul className="axr-afl-facts">
              {L.facts.map(([n, d]) => (
                <li key={d}>
                  <b>{r(n)}</b>
                  <span>{r(d)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="axr-afl-hero__demo">
            <DemoPanel
              locale={locale}
              t={{ ...L.demo, events: L.demo.events.map((title, i) => ({ title, amount: eventos[i] })) }}
            />
          </div>
        </div>
      </section>

      {/* ── Cuatro pasos ── */}
      <section className="axr-afl-sec">
        <div className="axr-afl-wrap">
          <Revelar>
            <h2 className="axr-afl-h2">{L.flowTitle}</h2>
          </Revelar>
          <ol className="axr-afl-flow">
            {L.flow.map(([h, d], i) => (
              <Revelar as="li" key={h} retraso={i * 120}>
                <span className="axr-afl-flow__n">{i + 1}</span>
                <b>{h}</b>
                <p>{r(d)}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Calculadora ── */}
      <section id="calculadora" className="axr-afl-sec axr-afl-sec--night">
        <div className="axr-afl-wrap">
          <Revelar>
            <span className="axr-afl-kicker">{locale === "en" ? "SIMULATOR" : "SIMULADOR"}</span>
            <h2 className="axr-afl-h2">{L.calcTitle}</h2>
            <p className="axr-afl-lead">{L.calcLead}</p>
          </Revelar>
          <Revelar retraso={100}>
            <Calculadora
              locale={locale}
              t={{ ...L.calc, title: L.calcTitle, lead: L.calcLead }}
              feeSingle={fee(CHALLENGE_PRICE_CENTS)}
              feePassFirst={fee(PASS_PRICE_CENTS)}
              feePassRenewal={feeR(PASS_PRICE_CENTS)}
              renewalMonths={a.renewal_months}
            />
          </Revelar>
        </div>
      </section>

      {/* ── Por qué se vende ── */}
      <section className="axr-afl-sec">
        <div className="axr-afl-wrap">
          <Revelar>
            <h2 className="axr-afl-h2">{L.whyTitle}</h2>
            <p className="axr-afl-lead">{L.whyLead}</p>
          </Revelar>
          <div className="axr-afl-why">
            {kit.sell.map(([h, d], i) => (
              <Revelar key={h} retraso={i * 80} className="axr-afl-why__card">
                <span className="axr-afl-why__ico">
                  <ChIcon name={WHY_ICONS[i] ?? "check"} size={20} />
                </span>
                <b>{h}</b>
                <p>{r(d)}</p>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── El kit ── */}
      <section className="axr-afl-sec axr-afl-sec--soft">
        <div className="axr-afl-wrap axr-afl-kit">
          <div>
            <Revelar>
              <span className="axr-afl-kicker axr-afl-kicker--dark">{locale === "en" ? "RESOURCES" : "RECURSOS"}</span>
              <h2 className="axr-afl-h2">{L.kitTitle}</h2>
              <p className="axr-afl-lead">{L.kitLead}</p>
            </Revelar>
            <ul className="axr-afl-kit__list">
              {L.kit.map(([h, d], i) => (
                <Revelar as="li" key={h} retraso={i * 70}>
                  <span className="axr-afl-kit__ico">
                    <ChIcon name={KIT_ICONS[i] ?? "check"} size={18} />
                  </span>
                  <span>
                    <b>{h}</b>
                    <small>{d}</small>
                  </span>
                </Revelar>
              ))}
            </ul>
          </div>
          <Revelar className="axr-afl-kit__visual" retraso={150}>
            <div className="axr-afl-mock axr-afl-mock--story">
              <span className="axr-afl-mock__brand">ΔX ACTIVEXREMOTE</span>
              <span className="axr-afl-mock__chip">45 MIN CHALLENGES</span>
              <b>{locale === "en" ? `All ${total} challenges, one pass` : `Los ${total} challenges con un solo pase`}</b>
              <span className="axr-afl-mock__art" />
              <span className="axr-afl-mock__foot">
                <span>
                  <b>{eur(PASS_PRICE_CENTS)}</b>
                  <small>{locale === "en" ? "/month" : "/mes"}</small>
                </span>
                <i className="axr-afl-mock__qr" />
              </span>
            </div>
            <div className="axr-afl-mock axr-afl-mock--post">
              <span className="axr-afl-mock__chip">45 MIN CHALLENGE</span>
              <b>{locale === "en" ? "Build your landing page in 45 minutes" : "Construye tu landing page en 45 minutos"}</b>
              <span className="axr-afl-mock__foot">
                <span>
                  <b>{eur(CHALLENGE_PRICE_CENTS)}</b>
                </span>
                <i className="axr-afl-mock__qr" />
              </span>
            </div>
            <div className="axr-afl-mock axr-afl-mock--text">
              <small>LinkedIn</small>
              <p>{locale === "en" ? "A way of learning that's working for me: one concrete result in 45 minutes…" : "Una forma de aprender que me está funcionando: un resultado concreto en 45 minutos…"}</p>
              <span className="axr-afl-mock__copy">{kit.copy}</span>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── Lo que ganas ── */}
      <section className="axr-afl-sec">
        <div className="axr-afl-wrap">
          <Revelar>
            <h2 className="axr-afl-h2">{L.earnTitle}</h2>
          </Revelar>
          <div className="axr-afl-earn">
            {L.earnCards.map(([name, price, , note], i) => (
              <Revelar key={name} retraso={i * 100} className={`axr-afl-earn__card${i === 1 ? " is-hi" : ""}`}>
                <small>{name}</small>
                <span className="axr-afl-earn__price">{price.replace("{price}", eur(precios[i]))}</span>
                <b>{eur(fee(precios[i]))}</b>
                <p>{r(note)}</p>
                {i > 0 && (
                  <span className="axr-afl-earn__extra">
                    + {eur(feeR(precios[i]))} {locale === "en" ? "per renewal" : "por renovación"}
                  </span>
                )}
              </Revelar>
            ))}
          </div>
          <p className="axr-afl-small">{c.earnNote}</p>
        </div>
      </section>

      {/* ── Cómo cobras ── */}
      <section className="axr-afl-sec axr-afl-sec--soft">
        <div className="axr-afl-wrap">
          <Revelar>
            <h2 className="axr-afl-h2">{L.payTitle}</h2>
          </Revelar>
          <ol className="axr-afl-time">
            {L.timeline.map(([h, d], i) => (
              <Revelar as="li" key={h} retraso={i * 120}>
                <span className="axr-afl-time__dot" />
                <b>{r(h)}</b>
                <p>{r(d)}</p>
              </Revelar>
            ))}
          </ol>
          <p className="axr-afl-small">{r(c.pay[2])}</p>
        </div>
      </section>

      {/* ── Preguntas ── */}
      <section className="axr-afl-sec">
        <div className="axr-afl-wrap axr-afl-wrap--narrow">
          <h2 className="axr-afl-h2">{c.faqTitle}</h2>
          <div className="axr-ch-faq">
            {c.faq.map(([q, ans]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{r(ans)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final ── */}
      <section className="axr-afl-final">
        <div className="axr-afl-hero__orbs" aria-hidden>
          <i />
          <i />
        </div>
        <Revelar className="axr-afl-final__in">
          <h2>{L.finalTitle}</h2>
          <p>{L.finalLead}</p>
          <LocaleLink href={panel} className="axr-afl-btn axr-afl-btn--gold">
            {cta}
          </LocaleLink>
        </Revelar>
      </section>

      {/* ── Condiciones ── */}
      <section id="condiciones" className="axr-afl-sec">
        <div className="axr-afl-wrap axr-afl-wrap--narrow">
          <h2 className="axr-afl-h2">{c.termsTitle}</h2>
          <ol className="axr-af-terms">
            {c.terms.map((t) => (
              <li key={t}>{r(t).replace("{entity}", ENTITY.legalName)}</li>
            ))}
          </ol>
        </div>
      </section>

      <LandingFooter base="/bienvenida" />
    </main>
  );
}
