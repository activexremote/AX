import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { CampusHeader } from "@/components/campus-header";
import { FormCobro, FormUnirme, GeneradorEnlace } from "@/components/afiliados/panel-cliente";
import { afiliadosCopy, rellenar } from "@/lib/afiliados/copy";
import { proximoPago } from "@/lib/afiliados/config";
import { afiliadoDe, ajustes, resumenAfiliado, type Comision } from "@/lib/afiliados/datos";
import { CHALLENGES, challengeTitle, isAvailable, slugFromOffer, challengeBySlug } from "@/lib/challenges/catalog";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { formatoEuros } from "@/lib/moneda/formato";
import { LINK_URL } from "@/lib/seo";
import "@/app/(campus)/campus.scss";
import "@/components/afiliados/afiliados.scss";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: `${afiliadosCopy[locale].panelTitle} · ActiveXRemote`, robots: { index: false, follow: false } };
}

// ══════════════════════════════════════════════════════════
//  /afiliados · el panel del afiliado, dentro del campus
//
//  Cualquiera con cuenta. Sin alta: el formulario para unirse (acepta las
//  condiciones). Con alta: sus números (clics, ventas, en espera,
//  disponible, cobrado), el camino al mínimo de pago, el generador de
//  enlaces, los clics por canal, sus comisiones, sus datos de cobro y los
//  pagos recibidos. Fuera de (campus) a propósito: ese layout manda a
//  «acceso pendiente» a quien no tiene nada comprado, y un afiliado no tiene
//  por qué haber comprado.
// ══════════════════════════════════════════════════════════

/** Solo las cadenas: lo que viaja a los componentes de cliente. */
function textos(c: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(Object.entries(c).filter(([, v]) => typeof v === "string")) as Record<string, string>;
}

export default async function PanelAfiliado() {
  const profile = await getCurrentProfile();
  if (!profile) redirect(`/login?redirect=${encodeURIComponent("/afiliados")}`);
  const { locale } = await getI18n();
  const c = afiliadosCopy[locale];
  const [a, af] = await Promise.all([ajustes(), afiliadoDe(profile.id)]);
  const t = Object.fromEntries(Object.entries(textos(c)).map(([k, v]) => [k, rellenar(v, a, locale)]));
  const eur = (cents: number) => formatoEuros(cents, locale);
  const fecha = (d: Date | string) => new Date(d).toLocaleDateString(locale === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "short", year: "numeric" });
  const condiciones = withLocale(locale, "/challenges/afiliados#condiciones");

  const cabecera = (
    <header className="axr-af__head">
      <span className="axr-ch-kicker" style={{ color: "#a15c00" }}>{c.kicker}</span>
      <h1>{c.panelTitle}</h1>
      <p>{c.panelLead}</p>
    </header>
  );

  if (!af) {
    return (
      <>
        <CampusHeader />
        <div className="axr-c-wrap axr-af">
          {cabecera}
          <FormUnirme t={t} condiciones={condiciones} />
        </div>
      </>
    );
  }

  if (af.status !== "activo") {
    return (
      <>
        <CampusHeader />
        <div className="axr-c-wrap axr-af">
          {cabecera}
          <p className="axr-af__warn">{c.blocked}</p>
        </div>
      </>
    );
  }

  const r = await resumenAfiliado(af.id);
  const pago = proximoPago();
  const pct = Math.min(100, Math.round((r.disponible / Math.max(1, a.min_payout_cents)) * 100));
  const destinos = [
    { path: withLocale(locale, "/challenges"), label: c.genAll },
    { path: `${withLocale(locale, "/challenges")}#precio`, label: c.genPass },
    ...CHALLENGES.filter(isAvailable).map((ch) => ({
      path: withLocale(locale, `/challenges/${ch.slug}`),
      label: `${String(ch.n).padStart(2, "0")} · ${challengeTitle(ch, locale)}`,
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
  const estado = (x: Comision) => {
    if (x.status === "anulada") return <span className="axr-af__pill axr-af__pill--void" title={x.void_reason ?? ""}>{c.stVoid}</span>;
    if (x.status === "pagada") return <span className="axr-af__pill axr-af__pill--paid">{c.stPaid}</span>;
    if (Date.parse(x.available_at) <= Date.now()) return <span className="axr-af__pill axr-af__pill--ok">{c.stAvailable}</span>;
    return <span className="axr-af__pill">{c.stWaiting.replace("{date}", fecha(x.available_at))}</span>;
  };

  return (
    <>
      <CampusHeader />
      <div className="axr-c-wrap axr-af">
        {cabecera}

        <div className="axr-af__stats">
          <div className="axr-af__stat"><b>{r.clics30}</b><span>{c.statClicks}</span></div>
          <div className="axr-af__stat"><b>{r.ventas}</b><span>{c.statSales}</span></div>
          <div className="axr-af__stat"><b>{eur(r.enEspera)}</b><span>{c.statWaiting}</span></div>
          <div className="axr-af__stat axr-af__stat--hi"><b>{eur(r.disponible)}</b><span>{c.statAvailable}</span></div>
          <div className="axr-af__stat"><b>{eur(r.pagado)}</b><span>{c.statPaid}</span></div>
        </div>

        <div className="axr-af__card">
          <div className="axr-af__bar" aria-hidden><i style={{ width: `${pct}%` }} /></div>
          <div className="axr-af__meta">
            <span>
              {r.disponible >= a.min_payout_cents
                ? c.progressOk.replace("{date}", fecha(pago))
                : c.progress.replace("{have}", eur(r.disponible)).replace("{min}", eur(a.min_payout_cents))}
            </span>
            <span>{c.nextPay.replace("{date}", fecha(pago))}</span>
            <span>
              {c.code}: <span className="axr-af__code">{af.code}</span>
            </span>
          </div>
        </div>

        <GeneradorEnlace base={LINK_URL} codigo={af.code} destinos={destinos} t={t} />

        <div className="axr-af__card">
          <h2>{c.channelsTitle}</h2>
          {r.porCanal.length ? (
            <ul className="axr-af__channels">
              {r.porCanal.map((x) => (
                <li key={x.canal}>
                  <span>{x.canal || c.channelNone}</span>
                  <b>{x.clics}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p>{c.noClicks}</p>
          )}
        </div>

        <div className="axr-af__card">
          <h2>{c.salesTitle}</h2>
          {r.comisiones.length ? (
            <div className="axr-af__scroll">
              <table className="axr-af__table">
                <thead>
                  <tr>
                    <th>{c.colDate}</th>
                    <th>{c.colWhat}</th>
                    <th className="num">{c.colBase}</th>
                    <th className="num">{c.colFee}</th>
                    <th>{c.colState}</th>
                  </tr>
                </thead>
                <tbody>
                  {r.comisiones.map((x) => (
                    <tr key={x.id}>
                      <td>{fecha(x.created_at)}</td>
                      <td>
                        {queCompra(x)}
                        <br />
                        <small>{x.kind === "primer_pago" ? c.kindFirst : c.kindRenewal} · {Number(x.rate)} %</small>
                      </td>
                      <td className="num">{eur(x.base_cents)}</td>
                      <td className="num"><b>{eur(x.amount_cents)}</b></td>
                      <td>{estado(x)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>{c.noSales}</p>
          )}
        </div>

        <FormCobro t={t} inicial={af} />

        {r.pagos.length ? (
          <div className="axr-af__card">
            <h2>{c.paysTitle}</h2>
            <ul className="axr-af__channels">
              {r.pagos.map((p) => (
                <li key={p.id}>
                  <span>{fecha(p.paid_at)} · {p.period}</span>
                  <b>{eur(p.amount_cents)}</b>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </>
  );
}
