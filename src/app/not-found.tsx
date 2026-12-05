import type { Metadata } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LocaleLink } from "@/components/locale-link";
import { getLocale } from "@/lib/i18n/server";
import "@/app/bienvenida/landing.scss";
import "@/app/not-found.scss";

// 404 de toda la web. Sin este archivo Next pintaba su página por defecto,
// en inglés y sin marca. Lleva el nav y el pie de la landing para que quien
// llega aquí (un enlace viejo, un código privado mal copiado) tenga a mano
// todas las salidas, y dos puertas claras: la portada y los challenges.
const COPY = {
  es: {
    title: "Página no encontrada",
    kicker: "Error 404",
    h1: "Esta página no existe.",
    lead: "Puede que el enlace esté mal copiado, que haya caducado o que la página se haya movido. Desde aquí puedes seguir:",
    home: "Ir a la portada",
    challenges: "Ver los challenges",
    help: "¿Buscabas el campus?",
    login: "Entrar al campus",
  },
  en: {
    title: "Page not found",
    kicker: "Error 404",
    h1: "This page does not exist.",
    lead: "The link may be mistyped, expired or the page may have moved. You can carry on from here:",
    home: "Go to the home page",
    challenges: "See the challenges",
    help: "Looking for the campus?",
    login: "Sign in to the campus",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale === "en" ? "en" : "es"].title, robots: { index: false, follow: false } };
}

export default async function NotFound() {
  const locale = await getLocale();
  const t = COPY[locale === "en" ? "en" : "es"];

  return (
    <main className="axr-lp">
      <LandingNav base="/bienvenida" ticker={false} />
      <section className="axr-404" aria-labelledby="axr-404-title">
        <div className="axr-404__inner">
          <span className="axr-404__kicker">{t.kicker}</span>
          <h1 id="axr-404-title">{t.h1}</h1>
          <p>{t.lead}</p>
          <div className="axr-404__actions">
            <LocaleLink href="/bienvenida" className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
              {t.home} <span aria-hidden>→</span>
            </LocaleLink>
            <LocaleLink href="/challenges" className="axr-lp__btn axr-lp__btn--invert axr-lp__btn--lg">
              {t.challenges}
            </LocaleLink>
          </div>
          <p className="axr-404__help">
            {t.help} <LocaleLink href="/login">{t.login}</LocaleLink>
          </p>
        </div>
      </section>
      <LandingFooter base="/bienvenida" />
    </main>
  );
}
