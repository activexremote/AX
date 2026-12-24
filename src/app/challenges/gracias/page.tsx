import Link from "next/link";
import type { Metadata, Viewport } from "next";

import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LocaleLink } from "@/components/locale-link";
import { InvitaYGana } from "@/components/afiliados/invita-y-gana";
import { TelefonoGracias } from "@/components/challenges/telefono-gracias";
import { RecordarCompra } from "@/components/challenges/recordar-compra";
import { CompraTrack, EsperaConfirmacion, type CompraAnalitica } from "@/components/analytics/compra-track";
import { challengesCopy } from "@/app/challenges/copy";
import { challengeBySlug, isPassOffer, slugFromOffer } from "@/lib/challenges/catalog";
import { getOrderBySession } from "@/lib/data/orders";
import { usuarioActual } from "@/lib/data/usuario";
import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import "@/app/bienvenida/landing.scss";
import "@/app/challenges/challenges.scss";

export const viewport: Viewport = { themeColor: "#161326", viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: challengesCopy[locale].thanks.title, robots: { index: false, follow: false } };
}

// Vuelta desde Stripe. Sólo informa: el acceso lo da el webhook (ver
// api/stripe/webhook), nunca esta URL, que puede abrir cualquiera.
export default async function ChallengeThanks({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; c?: string }>;
}) {
  const { session_id: sessionId, c: slug } = await searchParams;
  const locale = await getLocale();
  const t = challengesCopy[locale].thanks;
  const order = sessionId ? await getOrderBySession(sessionId) : null;
  const isPass = isPassOffer(order?.offer);
  const confirmed = order?.status === "pagado" || order?.status === "suscrito";
  const user = await usuarioActual();
  // A quién ha ido el correo, a medias: la URL de esta página la puede abrir
  // cualquiera que la tenga, así que el email no sale entero.
  const correo = order?.email ? enmascarar(order.email) : t.tuCorreo;
  const cuerpo = isPass ? (user ? t.passBodyIn : t.passBody) : user ? t.bodyIn : t.body;
  const ch = slug ? challengeBySlug(slug) : undefined;
  // Todo vuelve al campus: el challenge comprado o, con el pase, «Mis challenges».
  const start = ch ? withLocale(locale, `/challenges/${ch.slug}/ver`) : "/mis-challenges";

  // La venta para GA4 y Meta (components/analytics/compra-track.tsx). Sólo con
  // el pedido ya confirmado por el webhook: el importe sale de la base de datos.
  const comprado = order?.offer ? challengeBySlug(slugFromOffer(order.offer) ?? "") : undefined;
  const compra: CompraAnalitica | null =
    confirmed && order && order.amount_total != null
      ? {
          orderId: order.id,
          value: order.amount_total / 100,
          currency: (order.currency ?? "eur").toUpperCase(),
          itemId: order.offer,
          itemName: comprado ? comprado.title : isPass ? "Pase 45 MIN CHALLENGES" : order.offer,
          plan: isPass ? "pase" : "suelto",
        }
      : null;

  // Lo comprado, para que la landing enseñe «Acceder» en este navegador.
  const compradoSlug = order?.offer ? slugFromOffer(order.offer) : null;
  const claves = confirmed && order ? (isPass ? ["pase"] : [compradoSlug, ...(order.extra_challenges ?? [])].filter((x): x is string => Boolean(x))) : [];

  return (
    <main className="axr-lp axr-ch">
      {compra ? <CompraTrack compra={compra} /> : null}
      {claves.length ? <RecordarCompra claves={claves} /> : null}
      {order && !confirmed ? <EsperaConfirmacion /> : null}
      <LandingNav base="/bienvenida" ticker={false} />
      <section className="axr-ch-sec">
        <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow axr-ch-thanks">
          <span className="axr-ch-thanks__mark" aria-hidden>
            {confirmed ? "✓" : "…"}
          </span>
          <h1>{confirmed ? (isPass ? t.passTitle : t.title) : t.pendingTitle}</h1>
          <p>{confirmed ? cuerpo.replace("{email}", correo) : t.pendingBody}</p>
          <div className="axr-ch-detail__buy">
            {user ? (
              <Link href={start} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
                {t.start} →
              </Link>
            ) : (
              <LocaleLink href={`/login?redirect=${encodeURIComponent(start)}`} className="axr-lp__btn axr-lp__btn--solid axr-lp__btn--lg">
                {t.login} →
              </LocaleLink>
            )}
            {user ? (
              <Link href="/mis-challenges" className="axr-lp__btn axr-lp__btn--ghost">
                {t.mine}
              </Link>
            ) : (
              <LocaleLink href="/challenges" className="axr-lp__btn axr-lp__btn--ghost">
                {t.back}
              </LocaleLink>
            )}
          </div>
          {order && sessionId && !order.phone ? <TelefonoGracias sessionId={sessionId} t={t} /> : null}
        </div>
      </section>
      {/* Recién comprado es cuando más ganas hay de recomendarlo. */}
      {confirmed ? (
        <section className="axr-ch-sec" style={{ paddingTop: 0 }}>
          <div className="axr-ch-sec__inner axr-ch-sec__inner--narrow">
            {user ? (
              <InvitaYGana />
            ) : (
              <p className="axr-ch-vat">
                <LocaleLink href="/challenges/afiliados">{locale === "en" ? "Recommend the challenges and earn a commission on every sale →" : "Recomienda los challenges y gana una comisión por cada venta →"}</LocaleLink>
              </p>
            )}
          </div>
        </section>
      ) : null}
      <LandingFooter base="/bienvenida" />
    </main>
  );
}

/** «a•••@gmail.com»: la primera letra y el dominio. */
function enmascarar(email: string): string {
  const [u, d] = email.split("@");
  return d ? `${u.slice(0, 1)}•••@${d}` : email;
}
