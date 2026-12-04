import type { Metadata, Viewport } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LocaleLink } from "@/components/locale-link";
import { ENTITY } from "@/app/legal/entity";
import { afiliadosCopy, rellenar } from "@/lib/afiliados/copy";
import { ajustes } from "@/lib/afiliados/datos";
import { CHALLENGE_PRICE_CENTS, PASS_PLUS_PRICE_CENTS, PASS_PRICE_CENTS } from "@/lib/challenges/catalog";
import { usuarioActual } from "@/lib/data/usuario";
import { getLocale } from "@/lib/i18n/server";
import { formatoEuros } from "@/lib/moneda/formato";
import { selfCanonical } from "@/lib/seo";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";
import "@/components/afiliados/afiliados.scss";

export const viewport: Viewport = { themeColor: "#161326", viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const c = afiliadosCopy[locale];
  const a = await ajustes();
  return {
    title: `${c.kicker === "AFFILIATE PROGRAMME" ? "Affiliate programme" : "Programa de afiliados"} · 45 MIN CHALLENGES`,
    description: rellenar(c.lead, a, locale),
    alternates: selfCanonical(locale, "/challenges/afiliados"),
  };
}

// ══════════════════════════════════════════════════════════
//  /challenges/afiliados · el programa, para quien aún no está dentro
//
//  Pública. Explica cuánto se gana (con los precios reales del catálogo y
//  las tasas de affiliate_settings), cuándo se cobra y las condiciones
//  (#condiciones). El botón lleva al panel del campus (/afiliados), que pide
//  la cuenta si no hay sesión.
// ══════════════════════════════════════════════════════════

export default async function AfiliadosPublico() {
  const locale = await getLocale();
  const c = afiliadosCopy[locale];
  const [a, user] = await Promise.all([ajustes(), usuarioActual()]);
  const r = (t: string) => rellenar(t, a, locale);
  const eur = (cents: number) => formatoEuros(cents, locale);
  const fee = (cents: number) => eur(Math.round((cents * a.first_rate) / 100));
  const precios = [CHALLENGE_PRICE_CENTS, PASS_PRICE_CENTS, PASS_PLUS_PRICE_CENTS];
  const panel = user ? "/afiliados" : `/login?redirect=${encodeURIComponent("/afiliados")}`;

  return (
    <main className="axr-lp axr-ch">
      <LandingNav base="/bienvenida" ticker={false} />

      <section className="axr-ch-sec axr-ch-sec--night axr-af-hero">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <span className="axr-ch-kicker">{c.kicker}</span>
          <h1>{c.title}</h1>
          <p className="axr-af-hero__lead">{r(c.lead)}</p>
          <div className="axr-ch-hero__cta">
            <LocaleLink href={panel} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
              {user ? c.ctaPanel : c.ctaJoin} →
            </LocaleLink>
            <a href="#condiciones" className="axr-lp__btn axr-lp__btn--invert axr-lp__btn--lg">
              {c.termsTitle}
            </a>
          </div>
          <small className="axr-af-hero__note">{c.ctaNote}</small>
        </div>
      </section>

      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner">
          <h2>{c.howTitle}</h2>
          <ol className="axr-ch-three axr-af-steps">
            {c.how.map(([t, d], i) => (
              <li key={t}>
                <span className="axr-af-steps__n">{i + 1}</span>
                <b>{t}</b>
                <p>{r(d)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="axr-ch-sec axr-ch-sec--tint">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <h2>{c.earnTitle}</h2>
          <div className="axr-af-earn" role="table">
            {c.earnRows.map(([what, how, total], i) => (
              <div key={what} className="axr-af-earn__row" role="row">
                <b role="cell">{what}</b>
                <span role="cell">{r(how).replace("{price}", eur(precios[i]))}</span>
                <strong role="cell">{total.replace("{fee}", fee(precios[i]))}</strong>
              </div>
            ))}
          </div>
          <p className="axr-ch-vat">{c.earnNote}</p>
        </div>
      </section>

      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <h2>{c.payTitle}</h2>
          <ul className="axr-af-list">
            {c.pay.map((p) => (
              <li key={p}>{r(p)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="axr-ch-sec axr-ch-sec--tint">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <h2>{c.faqTitle}</h2>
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

      <section id="condiciones" className="axr-ch-sec">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
          <h2>{c.termsTitle}</h2>
          <ol className="axr-af-terms">
            {c.terms.map((t) => (
              <li key={t}>{r(t).replace("{entity}", ENTITY.legalName)}</li>
            ))}
          </ol>
          <div className="axr-ch-hero__cta">
            <LocaleLink href={panel} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
              {user ? c.ctaPanel : c.ctaJoin} →
            </LocaleLink>
          </div>
        </div>
      </section>

      <LandingFooter base="/bienvenida" />
    </main>
  );
}
