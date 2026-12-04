import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { CampusHeader } from "@/components/campus-header";
import { FormCobro, FormUnirme } from "@/components/afiliados/panel-cliente";
import { Ico, PanelPremium, type DatosPanel, type FilaComision } from "@/components/afiliados/panel-premium";
import { afiliadosCopy, rellenar } from "@/lib/afiliados/copy";
import { kitCopy, type KitCopy } from "@/lib/afiliados/recursos";
import { FORMATOS_AF } from "@/lib/afiliados/formatos";
import { proximoPago } from "@/lib/afiliados/config";
import { afiliadoDe, ajustes, resumenAfiliado, type Comision } from "@/lib/afiliados/datos";
import {
  CHALLENGES,
  CHALLENGE_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeTitle,
  isAvailable,
  isFreeChallenge,
  slugFromOffer,
  challengeBySlug,
} from "@/lib/challenges/catalog";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { formatoEuros } from "@/lib/moneda/formato";
import { LINK_URL } from "@/lib/seo";
import "@/app/(campus)/campus.scss";
import "@/components/afiliados/afiliados.scss";
import "@/components/afiliados/panel-premium.scss";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: `${afiliadosCopy[locale].panelTitle} · ActiveXRemote`, robots: { index: false, follow: false } };
}

// ══════════════════════════════════════════════════════════
//  /afiliados · el panel del afiliado
//
//  Cualquiera con cuenta. Sin alta: la presentación del programa y el
//  formulario para unirse. Con alta: el panel (components/afiliados/
//  panel-premium) con sus cifras, el gráfico de 30 días, enlaces con QR,
//  banners con su enlace dentro, textos listos, cómo vender, comisiones y
//  cobro. Fuera de (campus) a propósito: ese layout manda a «acceso
//  pendiente» a quien no tiene nada comprado, y un afiliado no tiene por qué
//  haber comprado.
// ══════════════════════════════════════════════════════════

/** Solo las cadenas: lo que viaja a los componentes de cliente. */
function textos(c: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(Object.entries(c).filter(([, v]) => typeof v === "string")) as Record<string, string>;
}

/** Sustituye los marcadores en todas las cadenas de un objeto. */
function rellenarTodo<T>(x: T, f: (s: string) => string): T {
  if (typeof x === "string") return f(x) as T;
  if (Array.isArray(x)) return x.map((y) => rellenarTodo(y, f)) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, rellenarTodo(v, f)])) as T;
  return x;
}

export default async function PanelAfiliado() {
  const profile = await getCurrentProfile();
  if (!profile) redirect(`/login?redirect=${encodeURIComponent("/afiliados")}`);
  const { locale } = await getI18n();
  const c = afiliadosCopy[locale];
  const [a, af] = await Promise.all([ajustes(), afiliadoDe(profile.id)]);
  const r1 = (v: string) => rellenar(v, a, locale);
  const t = Object.fromEntries(Object.entries(textos(c)).map(([k, v]) => [k, r1(v)]));
  const eur = (cents: number) => formatoEuros(cents, locale);
  const fecha = (d: Date | string) => new Date(d).toLocaleDateString(locale === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "short", year: "numeric" });
  const condiciones = withLocale(locale, "/challenges/afiliados#condiciones");
  const publica = withLocale(locale, "/challenges/afiliados");

  if (!af || af.status !== "activo") {
    return (
      <>
        <CampusHeader />
        <div className="axr-c-wrap axr-afp">
          <section className="axr-afp__hero axr-afp__hero--join">
            <div className="axr-afp__glow" aria-hidden />
            <div className="axr-afp__hero-main">
              <span className="axr-afp__kicker">{c.kicker}</span>
              <h1>{c.joinTitle}</h1>
              <p>{r1(c.joinLead)}</p>
              <ul className="axr-afp__perks">
                {c.how.map(([h, d]) => (
                  <li key={h}>
                    <Ico name="check" />
                    <span>
                      <b>{h}.</b> {r1(d)}
                    </span>
                  </li>
                ))}
              </ul>
              <a href={publica} className="axr-afp__link axr-afp__link--light">
                {locale === "en" ? "See how much you can earn" : "Mira cuánto puedes ganar"} →
              </a>
            </div>
          </section>
          {af ? <p className="axr-af__warn">{c.blocked}</p> : <FormUnirme t={t} condiciones={condiciones} />}
        </div>
      </>
    );
  }

  const r = await resumenAfiliado(af.id);
  const pago = proximoPago();
  const pct = Math.min(100, Math.round((r.disponible / Math.max(1, a.min_payout_cents)) * 100));
  const pagables = CHALLENGES.filter((ch) => isAvailable(ch) && !isFreeChallenge(ch.slug));
  const destinos: DatosPanel["destinos"] = [
    { path: withLocale(locale, "/challenges"), label: c.genAll, banner: "todos", title: "45 MIN CHALLENGES" },
    { path: `${withLocale(locale, "/challenges")}#precio`, label: c.genPass, banner: "pase", title: locale === "en" ? "the 45 MIN pass" : "el pase 45 MIN" },
    ...pagables.map((ch) => ({
      path: withLocale(locale, `/challenges/${ch.slug}`),
      label: `${String(ch.n).padStart(2, "0")} · ${challengeTitle(ch, locale)}`,
      banner: ch.slug,
      title: challengeTitle(ch, locale),
    })),
  ];
  const queCompra = (x: Comision) => {
    const slug = slugFromOffer(x.offer ?? "");
    const ch = slug ? challengeBySlug(slug) : undefined;
    if (ch) return challengeTitle(ch, locale);
    if (x.offer === "challenges-pass-plus") return locale === "en" ? "Pass PC + mobile" : "Pase PC + móvil";
    if (x.offer === "challenges-pass") return locale === "en" ? "Pass PC" : "Pase PC";
    return x.offer ?? "—";
  };
  const estado = (x: Comision): FilaComision["estado"] => {
    if (x.status === "anulada") return { k: "void", label: c.stVoid, title: x.void_reason ?? undefined };
    if (x.status === "pagada") return { k: "paid", label: c.stPaid };
    if (Date.parse(x.available_at) <= Date.now()) return { k: "ok", label: c.stAvailable };
    return { k: "wait", label: c.stWaiting.replace("{date}", fecha(x.available_at)) };
  };
  const total = CHALLENGES.filter(isAvailable).length;
  const kit = rellenarTodo<KitCopy>(kitCopy[locale] as KitCopy, (s) =>
    r1(s).replaceAll("{n}", String(total)).replaceAll("{price}", eur(CHALLENGE_PRICE_CENTS)).replaceAll("{pass}", eur(PASS_PRICE_CENTS)),
  );
  const dia = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "short" });

  const datos: DatosPanel = {
    base: LINK_URL,
    codigo: af.code,
    locale,
    t,
    kit,
    stats: {
      disponible: eur(r.disponible),
      disponibleCents: r.disponible,
      minCents: a.min_payout_cents,
      min: eur(a.min_payout_cents),
      enEspera: eur(r.enEspera),
      pagado: eur(r.pagado),
      generado: eur(r.generado),
      clics30: r.clics30,
      clicsTotal: r.clicsTotal,
      ventas: r.ventas,
      conversion: `${new Intl.NumberFormat(locale === "en" ? "en-GB" : "es-ES", { maximumFractionDigits: 1 }).format(r.conversion)} %`,
      pct,
      progreso:
        r.disponible >= a.min_payout_cents
          ? c.progressOk.replace("{date}", fecha(pago))
          : c.progress.replace("{have}", eur(r.disponible)).replace("{min}", eur(a.min_payout_cents)),
      proximoPago: fecha(pago),
    },
    serie: r.serie.map((s) => ({ dia: s.dia, etiqueta: dia(s.dia), clics: s.clics, ventas: s.ventas, ganado: eur(s.ganado) })),
    porCanal: r.porCanal,
    destinos,
    comisiones: r.comisiones.map((x) => ({
      id: x.id,
      fecha: fecha(x.created_at),
      que: queCompra(x),
      tipo: `${x.kind === "primer_pago" ? c.kindFirst : c.kindRenewal} · ${Number(x.rate)} %`,
      base: eur(x.base_cents),
      fee: eur(x.amount_cents),
      estado: estado(x),
    })),
    pagos: r.pagos.map((p) => ({ id: p.id, fecha: fecha(p.paid_at), periodo: p.period, importe: eur(p.amount_cents) })),
    formatos: Object.entries(FORMATOS_AF).map(([id, f]) => ({ id, label: f.label[locale], uso: f.uso[locale], w: f.w, h: f.h })),
  };

  return (
    <>
      <CampusHeader />
      <div className="axr-c-wrap">
        <PanelPremium datos={datos} cobro={<FormCobro t={t} inicial={af} />} />
      </div>
    </>
  );
}
