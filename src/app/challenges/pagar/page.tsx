import type { Metadata, Viewport } from "next";
import { notFound, redirect } from "next/navigation";

import { PaginaPago, type DatosPago } from "@/components/challenges/pagina-pago";
import { challengesCopy } from "@/app/challenges/copy";
import {
  CHALLENGES,
  CHALLENGE_PRICE_CENTS,
  PASS_OFFER,
  PASS_PLUS_OFFER,
  PASS_PRICE_CENTS,
  PASS_PLUS_PRICE_CENTS,
  PASS_PLUS_ANUAL_OFFER,
  PASSES,
  isAnnualPass,
  challengeBySlug,
  isAvailable,
  isChallengeOffer,
  isFreeChallenge,
  slugFromOffer,
  nDisponibles,
} from "@/lib/challenges/catalog";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { proFor } from "@/lib/challenges/videos";
import { preciosVisita } from "@/lib/moneda/servidor";
import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { PROMO_ANUAL_CENTS, PROMO_ANUAL_PCT, PROMO_MES_CENTS, PROMO_MES_PCT, PROMO_OFFER, esPromo, promoActiva } from "@/lib/challenges/promo";
import "./pagar.scss";

export const viewport: Viewport = { themeColor: "#f6f5fb" };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: challengesCopy[locale].checkout.metaTitle, robots: { index: false, follow: false } };
}

// ══════════════════════════════════════════════════════════
//  La página de pago de los challenges
//
//  El botón «Comprar» trae aquí con ?oferta=<clave>. Resumen del pedido a un
//  lado, formulario de Stripe al otro, todo en claro. Y una sola sugerencia
//  con un 10 %: otro challenge o pasar al pase (ver actions.ts, MejoraPago).
//  El importe lo pone el servidor; esta página sólo lo enseña.
// ══════════════════════════════════════════════════════════

const DESCUENTO = 10;
const menos = (cents: number) => Math.round((cents * (100 - DESCUENTO)) / 100);

export default async function PagarChallenge({ searchParams }: { searchParams: Promise<{ oferta?: string; promo?: string }> }) {
  const { oferta = "", promo: promoParam } = await searchParams;
  if (!isChallengeOffer(oferta)) notFound();
  const locale = await getLocale();
  // El enlace de la antigua promo anual: ahora es la oferta anual, al mismo precio.
  if (promoParam === "enero-anual" && oferta === PROMO_OFFER) redirect(withLocale(locale, `/challenges/pagar?oferta=${PASS_PLUS_ANUAL_OFFER}`));
  const c = challengesCopy[locale];
  const k = c.checkout;
  const P = await preciosVisita(locale);
  const mine = await getMyChallenges();

  const slug = slugFromOffer(oferta);
  const ch = slug ? challengeBySlug(slug) : undefined;
  if (slug && (!ch || !isAvailable(ch) || isFreeChallenge(slug))) notFound();

  const totalFiles = CHALLENGES.reduce((n, x) => n + (proFor(x.slug)?.files.length ?? 0), 0);
  const fill = (x: string) =>
    x
      .replace("{n}", String(nDisponibles()))
      .replace("{files}", String(totalFiles))
      .replace("{total}", P.fmt(CHALLENGE_PRICE_CENTS * nDisponibles()))
      .replace("{hours}", String(Math.round((nDisponibles() * 45) / 60)))
      .replace(/\{pct\}/g, String(DESCUENTO));
  const puntos = (list: readonly { strong?: string; text: string }[]) =>
    list.map((x) => [x.strong ? fill(x.strong) : "", fill(x.text)].filter(Boolean).join(" "));

  const kind: DatosPago["kind"] = ch ? "single" : PASSES[oferta]?.plan === "pc_movil" ? "plus" : "pass";
  const anual = isAnnualPass(oferta);
  const cuota = PASSES[oferta]?.priceCents ?? 0;
  const cadencia = anual ? k.yearly : k.monthly;
  // El último punto de los planes habla de permanencia: en el anual, de la renovación.
  const puntosPase = (list: readonly { icon?: string; strong?: string; text: string }[]) =>
    puntos(anual ? list.map((x) => (x.icon === "shield" ? { text: c.pricing.yearPoint } : x)) : list);
  const g = c.graded;
  const producto =
    kind === "single"
      ? { name: locale === "en" ? ch!.title_en : ch!.title, label: k.single, cadence: k.once, price: P.fmt(CHALLENGE_PRICE_CENTS), points: puntos(g.single.points.slice(0, 5)) }
      : kind === "pass"
        ? { name: k.pass, label: k.pass, cadence: cadencia, price: P.fmt(cuota), points: puntosPase(g.pass.points) }
        : { name: k.plus, label: k.plus, cadence: cadencia, price: P.fmt(cuota), points: puntosPase(g.plus.points) };

  // Lo que se le sugiere, si no lo tiene ya.
  const otros =
    kind === "single"
      ? CHALLENGES.filter((x) => isAvailable(x) && !isFreeChallenge(x.slug) && x.slug !== slug && !viaFor(mine, x.slug)).map((x) => ({
          slug: x.slug,
          title: locale === "en" ? x.title_en : x.title,
        }))
      : [];
  const fmtx = (t: string, p: number, old: number) => fill(t).replace("{p}", P.fmt(p)).replace(/\{old\}/g, P.fmt(old));
  const mejoraPase =
    kind === "single"
      ? { key: PASS_OFFER, name: k.pass, title: fill(k.passTitle), body: fmtx(k.passBody, menos(PASS_PRICE_CENTS), PASS_PRICE_CENTS), then: k.thenMonthly.replace("{p}", P.fmt(PASS_PRICE_CENTS)), points: puntos(g.pass.points) }
      : kind === "pass" && !anual
        ? { key: PASS_PLUS_OFFER, name: k.plus, title: fill(k.plusTitle), body: fmtx(k.plusBody, menos(PASS_PLUS_PRICE_CENTS), PASS_PLUS_PRICE_CENTS), then: k.thenMonthly.replace("{p}", P.fmt(PASS_PLUS_PRICE_CENTS)), points: puntos(g.plus.points) }
        : null;

  // La promo de las landings de anuncios (lib/challenges/promo.ts): sólo
  // sobre el pase PC + móvil y antes de la fecha. El servidor lo vuelve a
  // comprobar al abrir la sesión de Stripe.
  const promo = esPromo(promoParam) && oferta === PROMO_OFFER && promoActiva() && !mine.pass ? promoParam : null;
  if (promo) {
    const en = locale === "en";
    if (promo === "enero-anual") {
      producto.name = `${k.plus} · ${en ? "annual" : "anual"} -${PROMO_ANUAL_PCT} %`;
      producto.cadence = en ? "Billed yearly" : "Pago anual";
      producto.price = P.fmt(PROMO_ANUAL_CENTS);
    } else {
      producto.name = `${k.plus} · -${PROMO_MES_PCT} % ${en ? "every month" : "cada mes"}`;
      producto.price = P.fmt(PROMO_MES_CENTS);
    }
  }

  // Lo que se cobra (sin la sugerencia del -10 %, que se elige después), en
  // euros: el embudo de GA4 lo usa como valor del begin_checkout.
  const cobroCents =
    promo === "enero-anual"
      ? PROMO_ANUAL_CENTS
      : promo
        ? PROMO_MES_CENTS
        : kind === "single"
          ? CHALLENGE_PRICE_CENTS
          : cuota;

  const datos: DatosPago = {
    promo,
    offerKey: oferta,
    kind,
    anual: anual || promo === "enero-anual",
    producto,
    analitica: { value: cobroCents / 100, itemId: oferta, itemName: ch ? ch.title : producto.name },
    back: ch ? `/challenges/${ch.slug}` : "/challenges",
    otros: mine.pass ? [] : otros,
    extra: otros.length && !mine.pass ? { title: fill(k.addTitle), body: fmtx(k.addBody, menos(CHALLENGE_PRICE_CENTS), CHALLENGE_PRICE_CENTS) } : null,
    mejoraPase: mine.pass || promo ? null : mejoraPase,
    passThen:
      kind === "single"
        ? null
        : promo === "enero-anual"
          ? locale === "en"
            ? `Then ${producto.price}/year. Cancel anytime.`
            : `Después, ${producto.price} al año. Cancelas cuando quieras.`
          : (anual ? k.thenYearly : k.thenMonthly).replace("{p}", producto.price),
    k,
    pay: c.pay,
    errors: c.errors,
    locale,
  };
  return <PaginaPago datos={datos} />;
}
