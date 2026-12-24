import Link from "next/link";

import { Columnas, Linea } from "@/components/admin/kpis/graficas";
import { ActualizarMarketing } from "@/components/admin/marketing/actualizar";
import { Apiladas, Embudo } from "@/components/admin/marketing/graficas";
import { Icono } from "@/components/admin/publicaciones/iconos";
import { challengeBySlug, challengeTitle } from "@/lib/challenges/catalog";
import type { Locale } from "@/lib/i18n/config";
import { rellenar } from "@/lib/i18n/dry-run";
import { marketingCopy, type MarketingCopy } from "@/lib/i18n/marketing";
import { ORDEN_TIPOS } from "@/lib/marketing/canales";
import { CLARITY_PROYECTO } from "@/lib/marketing/clarity-proyecto";
import { getMarketingDataCached } from "@/lib/marketing/panel";
import type { CampanaFila, CanalFila, DineroData, Fuente, MarketingData, Paso, SaldoStripe, UsabilidadGrupo } from "@/lib/marketing/types";

// ══════════════════════════════════════════════════════════
//  Marketing (/admin/marketing)
//
//  Siete vistas en pestañas (?vista=): Resumen, Dinero (todos los cobros de
//  Stripe), Programas, Challenges, Canales, Web y Usabilidad (Microsoft Clarity). Arriba siempre las fuentes y cuándo se actualizó; en cada
//  vista, primero las cifras, luego el embudo y las gráficas, y al final las
//  tablas. Programas y Challenges van separados: son dos negocios distintos
//  (venta por llamada y venta directa). Canales los junta por tipo: pago,
//  email y newsletters, orgánico.
//
//  Sólo administración. Colores: los mismos cuatro del panel de KPIs, cada
//  uno siempre para lo mismo (violeta Meta y lo principal, ámbar Google,
//  verde lo que acaba bien, coral lo que se pierde).
// ══════════════════════════════════════════════════════════

const C1 = "#5b4bf5";
const C2 = "#f59e0b";
const C3 = "#0f9d8a";
const C4 = "#e4462f";
const GRIS = "#b9b9c2";

export type Vista = "resumen" | "dinero" | "programas" | "challenges" | "canales" | "web" | "usabilidad";
const VISTAS: Vista[] = ["resumen", "dinero", "programas", "challenges", "canales", "web", "usabilidad"];
export const vistaDe = (v: string | undefined): Vista => (VISTAS.includes(v as Vista) ? (v as Vista) : "resumen");

type Fmt = {
  n: (v: number) => string;
  eur: (v: number) => string;
  eur0: (v: number) => string;
  pct: (v: number) => string;
  /** Un importe en otra moneda (el saldo de Stripe va en dírhams). */
  moneda: (v: number, code: string) => string;
  /** «+12,50 €» / «−3,00 €»: para diferencias. */
  dif: (v: number) => string;
  opt: (v: number | null | undefined, f: (v: number) => string) => string;
  fecha: (iso: string, extra?: Intl.DateTimeFormatOptions) => string;
};

function formatos(locale: Locale, none: string): Fmt {
  const tag = locale === "en" ? "en-IE" : "es-ES";
  const nf = new Intl.NumberFormat(tag, { maximumFractionDigits: 1, useGrouping: "always" });
  const ef = new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });
  const e0 = new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" });
  return {
    n: (v) => nf.format(v),
    eur: (v) => ef.format(v),
    eur0: (v) => e0.format(v),
    pct: (v) => `${nf.format(v)} %`,
    moneda: (v, code) => new Intl.NumberFormat(tag, { style: "currency", currency: code.toUpperCase(), minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }).format(v),
    dif: (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${ef.format(Math.abs(v))}`,
    opt: (v, f) => (v == null || Number.isNaN(v) ? none : f(v)),
    fecha: (iso, extra = {}) =>
      new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "es-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "short", ...extra }).format(
        new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso),
      ),
  };
}

export async function PanelMarketing({ locale, vista }: { locale: Locale; vista: Vista }) {
  const d = await getMarketingDataCached();
  const c = marketingCopy[locale];
  const f = formatos(locale, c.none);
  const estado = (k: Fuente) => d.fuentes.find((x) => x.key === k)?.status ?? "not_configured";

  return (
    <div className="axr-admin-page axr-com axr-kpi axr-mk">
      <div className="axr-admin-page__header">
        <div>
          <span className="axr-kpi__range">{rellenar(c.range, { a: f.fecha(d.range.since), b: f.fecha(d.range.until) })}</span>
          <h1>{c.title}</h1>
          <p>{c.lead}</p>
        </div>
        <div className="axr-kpi__refresh">
          <ActualizarMarketing label={c.refresh} busy={c.refreshing} />
          <small title={c.cacheHint}>{rellenar(c.updated, { t: f.fecha(d.generatedAt, { hour: "2-digit", minute: "2-digit" }) })}</small>
          {d.hojaActualizada ? <small>{rellenar(c.sheetUpdated, { t: f.fecha(d.hojaActualizada, { hour: "2-digit", minute: "2-digit" }) })}</small> : null}
        </div>
      </div>

      <ul className="axr-kpi__sources" aria-label={c.sources}>
        {d.fuentes.map((s) => (
          <li key={s.key} className={`axr-kpi__source axr-kpi__source--${s.status}`} title={s.message}>
            <Icono n={s.status === "ok" ? "ok" : s.status === "error" ? "error" : "enchufe"} size={14} />
            <strong>{c.src[s.key]}</strong>
            <span>{s.status === "ok" ? c.stOk : s.status === "error" ? c.stError : c.stOff}</span>
          </li>
        ))}
      </ul>

      <nav className="axr-mk-tabs" aria-label={c.title}>
        {VISTAS.map((v) => (
          <Link key={v} href={v === "resumen" ? "/admin/marketing" : `/admin/marketing?vista=${v}`} className={v === vista ? "is-on" : undefined} aria-current={v === vista ? "page" : undefined}>
            <strong>{c.tabs[v]}</strong>
            <small>{c.tabHint[v]}</small>
          </Link>
        ))}
      </nav>

      {estado("hoja") !== "ok" ? <p className="axr-mk-note">{rellenar(c.notConnected, { s: c.src.hoja })}</p> : null}

      {vista === "resumen" ? <Resumen d={d} c={c} f={f} locale={locale} /> : null}
      {vista === "dinero" ? <Dinero d={d} c={c} f={f} locale={locale} /> : null}
      {vista === "programas" ? <Programas d={d} c={c} f={f} locale={locale} /> : null}
      {vista === "challenges" ? <Challenges d={d} c={c} f={f} locale={locale} /> : null}
      {vista === "canales" ? <Canales d={d} c={c} f={f} /> : null}
      {vista === "web" ? <Web d={d} c={c} f={f} locale={locale} /> : null}
      {vista === "usabilidad" ? <Usabilidad d={d} c={c} f={f} locale={locale} /> : null}

      <details className="axr-admin-card axr-mk-defs">
        <summary>{c.defs}</summary>
        <dl>
          {c.defsList.map(([t, x]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{x}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

type VistaProps = { d: MarketingData; c: MarketingCopy; f: Fmt; locale: Locale };

// ───────────── Piezas ─────────────

function Cifra({ label, value, hint, children, tone }: { label: string; value: string; hint?: React.ReactNode; children?: React.ReactNode; tone?: "warn" | "ok" }) {
  return (
    <div className={`axr-adm-stat${tone ? ` axr-mk-stat--${tone}` : ""}`}>
      <span className="axr-adm-stat__label">{label}</span>
      <span className="axr-adm-stat__value">{value}</span>
      {children}
      {hint ? <span className="axr-adm-stat__hint">{hint}</span> : null}
    </div>
  );
}

function embudo(pasos: Paso[], c: MarketingCopy, f: Fmt) {
  return pasos.map((p) => ({
    label: c.steps[p.key] ?? p.key,
    value: p.value,
    text: p.value == null ? c.noSource : f.n(p.value),
    hint: p.value == null ? undefined : p.rate != null ? `${rellenar(c.ofPrev, { p: f.pct(p.rate) })} · ${p.fuente}` : p.fuente,
  }));
}

function TablaCampanas({ rows, c, f, linea }: { rows: CampanaFila[]; c: MarketingCopy; f: Fmt; linea: "programas" | "challenges" }) {
  if (!rows.length) return <p className="axr-kpi__muted">{c.campaignsEmpty}</p>;
  return (
    <div className="axr-admin-scroll">
      <table className="axr-admin-table axr-kpi__table">
        <thead>
          <tr>
            <th>{c.colCampaign}</th>
            <th>{c.colChannel}</th>
            <th>{c.colSpend}</th>
            <th>{c.colClicks}</th>
            <th>{c.colCtr}</th>
            <th>{linea === "programas" ? c.colLeadsPixel : c.colPurchasesPixel}</th>
            <th>{linea === "programas" ? c.colCpl : c.colCpa}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.canal}-${r.campaign}`}>
              <td>{r.campaign}</td>
              <td>{c.canales[r.canal]}</td>
              <td>{f.eur(r.inversion)}</td>
              <td>{f.n(r.clics)}</td>
              <td>{f.opt(r.ctr, f.pct)}</td>
              <td>{f.n(r.resultados)}</td>
              <td>{f.opt(r.coste, f.eur)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TablaCanales({ rows, c, f, conLeads }: { rows: CanalFila[]; c: MarketingCopy; f: Fmt; conLeads: boolean }) {
  if (!rows.length) return <p className="axr-kpi__muted">{c.channelsEmpty}</p>;
  const grupos = ORDEN_TIPOS.map((t) => ({ tipo: t, filas: rows.filter((r) => r.tipo === t) })).filter((g) => g.filas.length);
  const coste = (r: { inversion: number | null; ventas: number; leads: number }) =>
    r.inversion ? (r.ventas ? f.eur(r.inversion / r.ventas) : conLeads && r.leads ? f.eur(r.inversion / r.leads) : c.none) : c.none;
  return (
    <div className="axr-admin-scroll">
      <table className="axr-admin-table axr-kpi__table axr-mk-channels">
        <thead>
          <tr>
            <th>{c.colChannel}</th>
            <th>{c.colVisits}</th>
            {conLeads ? <th>{c.colLeads}</th> : null}
            <th>{c.colCheckouts}</th>
            <th>{c.colSales}</th>
            <th>{c.colRevenue}</th>
            <th>{c.colSpend}</th>
            <th>{c.colCostResult}</th>
          </tr>
        </thead>
        {grupos.map((g) => {
          const t = {
            visitas: g.filas.reduce((s, r) => s + r.visitas, 0),
            leads: g.filas.reduce((s, r) => s + r.leads, 0),
            pagosAbiertos: g.filas.reduce((s, r) => s + r.pagosAbiertos, 0),
            ventas: g.filas.reduce((s, r) => s + r.ventas, 0),
            ingresos: g.filas.reduce((s, r) => s + r.ingresos, 0),
            inversion: g.filas.some((r) => r.inversion != null) ? g.filas.reduce((s, r) => s + (r.inversion ?? 0), 0) : null,
          };
          return (
            <tbody key={g.tipo}>
              <tr className="axr-mk-channels__group">
                <th scope="rowgroup" colSpan={conLeads ? 8 : 7}>
                  <i className={`axr-mk-dot axr-mk-dot--${g.tipo}`} aria-hidden /> {c.types[g.tipo]}
                </th>
              </tr>
              {g.filas.map((r) => (
                <tr key={r.canal}>
                  <td>{c.canales[r.canal]}</td>
                  <td>{f.n(r.visitas)}</td>
                  {conLeads ? <td>{f.n(r.leads)}</td> : null}
                  <td>{f.n(r.pagosAbiertos)}</td>
                  <td>{f.n(r.ventas)}</td>
                  <td>{r.ingresos ? f.eur(r.ingresos) : c.none}</td>
                  <td>{f.opt(r.inversion, f.eur)}</td>
                  <td>{coste(r)}</td>
                </tr>
              ))}
              {g.filas.length > 1 ? (
                <tr className="axr-mk-channels__total">
                  <td>{rellenar(c.subtotal, { t: c.types[g.tipo].toLowerCase() })}</td>
                  <td>{f.n(t.visitas)}</td>
                  {conLeads ? <td>{f.n(t.leads)}</td> : null}
                  <td>{f.n(t.pagosAbiertos)}</td>
                  <td>{f.n(t.ventas)}</td>
                  <td>{t.ingresos ? f.eur(t.ingresos) : c.none}</td>
                  <td>{f.opt(t.inversion, f.eur)}</td>
                  <td>{coste(t)}</td>
                </tr>
              ) : null}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

// ───────────── Resumen ─────────────

function Resumen({ d, c, f, locale }: VistaProps) {
  const p = d.programas.kpi;
  const ch = d.challenges.kpi;
  const days = d.inversionDiaria.map((x) => x.day);
  const m = d.dinero?.kpi;
  return (
    <>
      {m ? (
        <>
          <h2 className="axr-kpi__section">
            <Link href="/admin/marketing?vista=dinero">{c.resumenMoney} →</Link>
          </h2>
          <div className="axr-adm-stats axr-mk-stats">
            <Cifra label={c.mnCollected} value={f.eur(m.cobrado)} hint={<VsPrev m={m} c={c} f={f} />} tone={m.cobrado ? "ok" : undefined}>
              <Linea values={d.dinero!.diario.map((x) => x.programas + x.challenges)} label={c.mnDaily} />
            </Cifra>
            <Cifra label={c.mnFees} value={f.eur(m.comisiones)} hint={rellenar(c.mnFeesHint, { p: f.opt(m.comisionPct, f.pct), c: f.eur(m.comisionCambio), i: f.eur(m.comisionIva) })} />
            <Cifra label={c.mnRefunds} value={f.eur(m.reembolsado)} hint={rellenar(c.mnRefundsHint, { n: m.reembolsos })} tone={m.reembolsado ? "warn" : undefined} />
            <Cifra label={c.mnNet} value={f.eur(m.neto)} hint={c.mnNetHint} />
            <Cifra
              label={c.mnResult}
              value={f.opt(m.resultado, f.dif)}
              hint={`${c.mnSpend} ${f.opt(m.inversion, f.eur0)} · ROAS ${f.opt(m.roas, f.n)}`}
              tone={m.resultado == null ? undefined : m.resultado < 0 ? "warn" : "ok"}
            />
          </div>
        </>
      ) : null}

      <h2 className="axr-kpi__section">
        <Link href="/admin/marketing?vista=programas">{c.resumenProg} →</Link>
      </h2>
      <div className="axr-adm-stats axr-mk-stats">
        <Cifra label={c.spend} value={f.opt(p.inversion, f.eur0)} hint={rellenar(c.spendHint, { m: f.opt(p.meta, f.eur0), g: f.opt(p.google, f.eur0) })} />
        <Cifra label={c.leads} value={f.opt(p.leads, f.n)}>
          <Linea values={d.programas.diario.map((x) => x.leads)} label={c.leadsDaily} />
        </Cifra>
        <Cifra label={c.cpl} value={f.opt(p.cpl, f.eur)} hint={c.cplHint} />
        <Cifra label={c.enrol} value={f.opt(p.matriculas, f.n)} hint={rellenar(c.enrolHint, { x: f.opt(p.cobrado, f.eur0) })} />
        <Cifra label={c.cac} value={f.opt(p.cac, f.eur0)} hint={rellenar(c.cacHint, { r: f.opt(p.roas, f.n) })} />
      </div>

      <h2 className="axr-kpi__section">
        <Link href="/admin/marketing?vista=challenges">{c.resumenCh} →</Link>
      </h2>
      <div className="axr-adm-stats axr-mk-stats">
        <Cifra label={c.spend} value={f.opt(ch.inversion, f.eur0)} />
        <Cifra label={c.visits} value={f.opt(ch.visitas, f.n)} hint={rellenar(c.visitsHint, { n: f.opt(ch.clicsComprar, f.n) })} />
        <Cifra label={c.checkouts} value={f.opt(ch.pagosAbiertos, f.n)} hint={rellenar(c.checkoutsHint, { n: f.opt(ch.sinTerminar, f.n) })} />
        <Cifra label={c.sales} value={f.opt(ch.ventas, f.n)} hint={rellenar(c.salesHint, { x: f.opt(ch.ingresos, f.eur0) })} />
        <Cifra label={c.passes} value={f.opt(ch.pasesActivos, f.n)} hint={rellenar(c.passesHint, { x: f.opt(ch.mrr, f.eur0) })} />
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.spendDaily}</h3>
          <Columnas
            days={days}
            series={[
              { label: c.resumenProg, color: C1, values: d.inversionDiaria.map((x) => x.programas) },
              { label: c.resumenCh, color: C3, values: d.inversionDiaria.map((x) => x.challenges) },
            ]}
            fmt="eur"
            locale={locale}
            label={c.spendDaily}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
        <section className="axr-admin-card">
          <h3>
            <Link href="/admin/marketing?vista=canales">{c.byType} →</Link>
          </h3>
          {d.canales.porTipo.length ? (
            <Apiladas
              rows={d.canales.porTipo.map((t) => ({ label: c.types[t.tipo], values: { visitas: t.visitas } }))}
              segmentos={[{ key: "visitas", label: c.colVisits, color: C1 }]}
              label={c.byType}
              fmt={f.n}
            />
          ) : (
            <p className="axr-kpi__muted">{c.channelsEmpty}</p>
          )}
          {d.canales.porTipo.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table axr-kpi__table">
                <thead>
                  <tr>
                    <th>{c.colChannel}</th>
                    <th>{c.colLeads}</th>
                    <th>{c.colSales}</th>
                    <th>{c.colRevenue}</th>
                    <th>{c.colSpend}</th>
                  </tr>
                </thead>
                <tbody>
                  {d.canales.porTipo.map((t) => (
                    <tr key={t.tipo}>
                      <td>{c.types[t.tipo]}</td>
                      <td>{f.n(t.leads)}</td>
                      <td>{f.n(t.ventas)}</td>
                      <td>{t.ingresos ? f.eur(t.ingresos) : c.none}</td>
                      <td>{t.inversion ? f.eur(t.inversion) : c.none}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      </div>
    </>
  );
}

// ───────────── Dinero ─────────────

function VsPrev({ m, c, f }: { m: DineroData["kpi"]; c: MarketingCopy; f: Fmt }) {
  const dlt = Math.round((m.cobrado - m.cobradoPrev) * 100) / 100;
  return (
    <>
      {rellenar(c.mnCollectedHint, { n: m.cobros, t: f.opt(m.ticketMedio, f.eur) })}
      {" · "}
      <b className={dlt > 0 ? "is-up" : dlt < 0 ? "is-down" : undefined}>{rellenar(c.mnVsPrev, { d: f.dif(dlt) })}</b>
    </>
  );
}

/** El nombre de lo que se vendió, en el idioma del panel. */
function productoLabel(clave: string, c: MarketingCopy, locale: Locale): string {
  if (clave.startsWith("challenge:")) {
    const slug = clave.slice("challenge:".length);
    const x = challengeBySlug(slug);
    return `45 MIN · ${x ? challengeTitle(x, locale) : slug}`;
  }
  if (clave.startsWith("programa:")) {
    const k = clave.slice("programa:".length);
    return c.ofertas[k] ?? (k.startsWith("relampago-") ? c.flash : c.legacy);
  }
  return c.productos[clave] ?? clave;
}

function saldoTexto(s: SaldoStripe, f: Fmt, c: MarketingCopy, v: number) {
  const base = f.moneda(v, s.moneda);
  return s.eurPorUnidad && s.moneda !== "eur" ? `${base} (${rellenar(c.mnBalanceEur, { x: f.eur(v * s.eurPorUnidad) })})` : base;
}

function Dinero({ d, c, f, locale }: VistaProps) {
  const x = d.dinero;
  if (!x) return <p className="axr-mk-note">{rellenar(c.notConnected, { s: c.src.stripe })}</p>;
  const k = x.kpi;
  const days = x.diario.map((r) => r.day);
  const tot = x.porLinea.reduce(
    (t, l) => ({ cobros: t.cobros + l.cobros, cobrado: t.cobrado + l.cobrado, comisiones: t.comisiones + l.comisiones, reembolsado: t.reembolsado + l.reembolsado, neto: t.neto + l.neto }),
    { cobros: 0, cobrado: 0, comisiones: 0, reembolsado: 0, neto: 0 },
  );
  const pill = (e: string) => (e === "cobrado" ? "axr-adm-pill axr-adm-pill--ok" : e === "fallido" ? "axr-adm-pill axr-adm-pill--bad" : "axr-adm-pill axr-adm-pill--warn");
  return (
    <>
      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--6">
        <Cifra label={c.mnCollected} value={f.eur(k.cobrado)} hint={<VsPrev m={k} c={c} f={f} />} tone={k.cobrado ? "ok" : undefined}>
          <Linea values={x.diario.map((r) => r.programas + r.challenges)} label={c.mnDaily} />
        </Cifra>
        <Cifra label={c.mnFees} value={f.eur(k.comisiones)} hint={rellenar(c.mnFeesHint, { p: f.opt(k.comisionPct, f.pct), c: f.eur(k.comisionCambio), i: f.eur(k.comisionIva) })} />
        <Cifra label={c.mnRefunds} value={f.eur(k.reembolsado)} hint={rellenar(c.mnRefundsHint, { n: k.reembolsos })} tone={k.reembolsado ? "warn" : undefined} />
        <Cifra label={c.mnNet} value={f.eur(k.neto)} hint={c.mnNetHint} />
        <Cifra
          label={c.mnSpend}
          value={f.opt(k.inversion, f.eur)}
          hint={rellenar(c.mnSpendHint, { p: f.opt(x.porLinea.find((l) => l.linea === "programas")?.inversion, f.eur0), c: f.opt(x.porLinea.find((l) => l.linea === "challenges")?.inversion, f.eur0) })}
        />
        <Cifra label={c.mnResult} value={f.opt(k.resultado, f.dif)} hint={rellenar(c.mnResultHint, { r: f.opt(k.roas, f.n) })} tone={k.resultado == null ? undefined : k.resultado < 0 ? "warn" : "ok"} />
      </div>

      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--3">
        <Cifra
          label={c.mnBalance}
          value={x.saldo ? saldoTexto(x.saldo, f, c, x.saldo.disponible + x.saldo.pendiente) : c.none}
          hint={
            x.saldo ? (
              <>
                {rellenar(c.mnBalanceHint, { a: f.moneda(x.saldo.disponible, x.saldo.moneda), p: f.moneda(x.saldo.pendiente, x.saldo.moneda) })}
                {k.proximoDisponible ? <> · {rellenar(c.mnBalanceSoon, { d: f.fecha(k.proximoDisponible) })}</> : null} {c.mnPayout}
              </>
            ) : undefined
          }
        />
        <Cifra label={c.mnPasses} value={f.opt(k.pasesActivos, f.n)} hint={rellenar(c.mnPassesHint, { x: f.opt(k.mrr, f.eur0), n: k.renovaciones, r: f.eur(k.renovado) })} />
        <Cifra label={c.mnFailed} value={f.n(k.fallidos)} hint={rellenar(c.mnFailedHint, { x: f.eur(k.fallidoImporte) })} tone={k.fallidos ? "warn" : undefined} />
      </div>

      {x.otrasMonedas ? <p className="axr-mk-note">{rellenar(c.mnOther, { n: x.otrasMonedas })}</p> : null}
      {x.recortado ? <p className="axr-mk-note">{c.mnCapped}</p> : null}

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.mnDaily}</h3>
          <Columnas
            days={days}
            series={[
              { label: c.lines.programas, color: C1, values: x.diario.map((r) => r.programas) },
              { label: c.lines.challenges, color: C3, values: x.diario.map((r) => r.challenges) },
            ]}
            fmt="eur"
            locale={locale}
            label={c.mnDaily}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
        <section className="axr-admin-card">
          <h3>{c.mnVsSpendDaily}</h3>
          <Columnas
            days={days}
            series={[
              { label: c.mnCollectedSeries, color: C3, values: x.diario.map((r) => Math.round((r.programas + r.challenges) * 100) / 100) },
              { label: c.mnRefundSeries, color: C4, values: x.diario.map((r) => r.reembolsos) },
              { label: c.mnSpendSeries, color: C2, values: x.diario.map((r) => r.inversion) },
            ]}
            fmt="eur"
            locale={locale}
            label={c.mnVsSpendDaily}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.mnByLine}</h3>
        <p className="axr-kpi__lead">{c.mnByLineLead}</p>
        {x.porLinea.length ? (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table axr-mk-channels">
              <thead>
                <tr>
                  <th>{c.colLine}</th>
                  <th>{c.colCharges}</th>
                  <th>{c.colCollected}</th>
                  <th>{c.colFees}</th>
                  <th>{c.colRefunded}</th>
                  <th>{c.colNet}</th>
                  <th>{c.colSpend}</th>
                  <th>{c.colResult}</th>
                  <th>{c.colRoas}</th>
                </tr>
              </thead>
              <tbody>
                {x.porLinea.map((l) => (
                  <tr key={l.linea}>
                    <td>{c.lines[l.linea]}</td>
                    <td>{f.n(l.cobros)}</td>
                    <td>{f.eur(l.cobrado)}</td>
                    <td>{f.eur(l.comisiones)}</td>
                    <td>{l.reembolsado ? f.eur(l.reembolsado) : c.none}</td>
                    <td>{f.eur(l.neto)}</td>
                    <td>{f.opt(l.inversion, f.eur)}</td>
                    <td className={l.resultado != null && l.resultado < 0 ? "is-bad" : undefined}>{f.opt(l.resultado, f.dif)}</td>
                    <td>{l.roas != null ? `${f.n(l.roas)}×` : c.none}</td>
                  </tr>
                ))}
                <tr className="axr-mk-channels__total">
                  <td>{c.total}</td>
                  <td>{f.n(tot.cobros)}</td>
                  <td>{f.eur(tot.cobrado)}</td>
                  <td>{f.eur(tot.comisiones)}</td>
                  <td>{tot.reembolsado ? f.eur(tot.reembolsado) : c.none}</td>
                  <td>{f.eur(tot.neto)}</td>
                  <td>{f.opt(k.inversion, f.eur)}</td>
                  <td>{f.opt(k.inversion != null ? Math.round((tot.neto - k.inversion) * 100) / 100 : null, f.dif)}</td>
                  <td>{k.roas != null ? `${f.n(k.roas)}×` : c.none}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="axr-kpi__muted">{c.mnEmpty}</p>
        )}
      </section>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.mnByProduct}</h3>
          {x.porProducto.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table axr-kpi__table">
                <thead>
                  <tr>
                    <th>{c.colProduct}</th>
                    <th>{c.colLine}</th>
                    <th>{c.colCharges}</th>
                    <th>{c.colCollected}</th>
                    <th>{c.colRefunded}</th>
                    <th>{c.colNet}</th>
                  </tr>
                </thead>
                <tbody>
                  {x.porProducto.map((p) => (
                    <tr key={p.clave}>
                      <td>{productoLabel(p.clave, c, locale)}</td>
                      <td>{c.lines[p.linea]}</td>
                      <td>{f.n(p.cobros)}</td>
                      <td>{f.eur(p.cobrado)}</td>
                      <td>{p.reembolsado ? f.eur(p.reembolsado) : c.none}</td>
                      <td>{f.eur(p.neto)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="axr-kpi__muted">{c.mnEmpty}</p>
          )}
        </section>
        <section className="axr-admin-card">
          <h3>{c.mnByChannel}</h3>
          <p className="axr-kpi__lead">{c.mnByChannelLead}</p>
          {x.porCanal.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table axr-kpi__table">
                <thead>
                  <tr>
                    <th>{c.colChannel}</th>
                    <th>{c.colSales}</th>
                    <th>{c.colCollected}</th>
                    <th>{c.colSpend}</th>
                    <th>{c.colCostSale}</th>
                    <th>{c.colRoas}</th>
                  </tr>
                </thead>
                <tbody>
                  {x.porCanal.map((r) => (
                    <tr key={r.canal}>
                      <td>{c.canales[r.canal]}</td>
                      <td>{f.n(r.cobros)}</td>
                      <td>{r.cobrado ? f.eur(r.cobrado) : c.none}</td>
                      <td>{f.opt(r.inversion, f.eur)}</td>
                      <td>{f.opt(r.costeVenta, f.eur)}</td>
                      <td>{r.roas != null ? `${f.n(r.roas)}×` : c.none}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="axr-kpi__muted">{c.mnEmpty}</p>
          )}
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.mnLast}</h3>
        <p className="axr-kpi__lead">{c.mnLastLead}</p>
        {x.ultimos.length ? (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table">
              <thead>
                <tr>
                  <th>{c.colDate}</th>
                  <th>{c.colProduct}</th>
                  <th>{c.colChannel}</th>
                  <th>{c.colAmount}</th>
                  <th>{c.colFees}</th>
                  <th>{c.colNet}</th>
                  <th>{c.colStatus}</th>
                  <th>{c.colCountry}</th>
                </tr>
              </thead>
              <tbody>
                {x.ultimos.map((r, i) => (
                  <tr key={`${r.day}-${i}`}>
                    <td>{f.fecha(r.day)}</td>
                    <td>
                      {productoLabel(r.clave, c, locale)}
                      {r.renovacion ? <> <span className="axr-adm-pill axr-adm-pill--info">{c.tagRenewal}</span></> : null}
                    </td>
                    <td>{r.canal ? c.canales[r.canal] : c.none}</td>
                    <td>{f.eur(r.importe)}</td>
                    <td>{r.comision ? f.eur(r.comision) : c.none}</td>
                    <td>{r.estado === "fallido" ? c.none : f.eur(r.neto)}</td>
                    <td>
                      <span className={pill(r.estado)}>{c.estados[r.estado]}</span>
                      {r.estado === "fallido" && r.motivo ? <small> {c.motivos[r.motivo] ?? r.motivo}</small> : null}
                      {r.pendiente && r.estado !== "fallido" ? <small> · {c.tagPending}</small> : null}
                    </td>
                    <td>{r.pais ?? c.none}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="axr-kpi__muted">{c.mnEmpty}</p>
        )}
        <p className="axr-mk-foot">
          <a href="https://dashboard.stripe.com/payments" target="_blank" rel="noopener">
            {c.mnOpenStripe} →
          </a>
        </p>
      </section>

      {x.fallos.length ? (
        <section className="axr-admin-card">
          <h3>{c.mnFailures}</h3>
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table">
              <thead>
                <tr>
                  <th>{c.colReason}</th>
                  <th>{c.colTimes}</th>
                  <th>{c.colAmount}</th>
                </tr>
              </thead>
              <tbody>
                {x.fallos.map((r) => (
                  <tr key={r.motivo}>
                    <td>{c.motivos[r.motivo] ?? r.motivo}</td>
                    <td>{f.n(r.n)}</td>
                    <td>{f.eur(r.importe)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </>
  );
}

// ───────────── Programas ─────────────

function Programas({ d, c, f, locale }: VistaProps) {
  const p = d.programas;
  const k = p.kpi;
  const delta = k.leads7 != null && k.leadsPrev7 != null ? k.leads7 - k.leadsPrev7 : null;
  const days = p.diario.map((x) => x.day);
  return (
    <>
      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--6">
        <Cifra label={c.spend} value={f.opt(k.inversion, f.eur0)} hint={rellenar(c.spendHint, { m: f.opt(k.meta, f.eur0), g: f.opt(k.google, f.eur0) })} />
        <Cifra
          label={c.leads}
          value={f.opt(k.leads, f.n)}
          hint={
            k.leads7 != null ? (
              <>
                {rellenar(c.leadsHint, { n: k.leads7 })}
                {delta != null ? (
                  <>
                    {" · "}
                    <b className={delta > 0 ? "is-up" : delta < 0 ? "is-down" : undefined}>{rellenar(c.vs, { d: delta > 0 ? `+${delta}` : String(delta) })}</b>
                  </>
                ) : null}
              </>
            ) : undefined
          }
        >
          <Linea values={p.diario.map((x) => x.leads)} label={c.leadsDaily} />
        </Cifra>
        <Cifra label={c.cpl} value={f.opt(k.cpl, f.eur)} hint={c.cplHint} />
        <Cifra
          label={c.called}
          value={f.opt(k.llamadosPct, f.pct)}
          tone={k.sinLlamar ? "warn" : undefined}
          hint={rellenar(c.calledHint, { n: f.opt(k.sinLlamar, f.n), h: f.opt(k.primeraLlamadaH, f.n) })}
        />
        <Cifra label={c.enrol} value={f.opt(k.matriculas, f.n)} hint={rellenar(c.enrolHint, { x: f.opt(k.cobrado, f.eur0) })} />
        <Cifra label={c.cac} value={f.opt(k.cac, f.eur0)} hint={rellenar(c.cacHint, { r: f.opt(k.roas, f.n) })} />
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.funnel}</h3>
          <p className="axr-kpi__lead">{c.funnelHint}</p>
          <Embudo pasos={embudo(p.embudo, c, f)} label={c.funnel} color={C1} colorFinal={C3} />
        </section>
        <section className="axr-admin-card">
          <h3>{c.leadsByChannel}</h3>
          {p.porCanal?.length ? (
            <Apiladas
              rows={p.porCanal.map((r) => ({ label: c.leadChannel[r.canal] ?? r.canal, values: { seguimiento: r.seguimiento, pendiente: r.pendiente, descartado: r.descartado, sinGestionar: r.sinGestionar } }))}
              segmentos={[
                { key: "seguimiento", label: c.states.seguimiento, color: C3 },
                { key: "pendiente", label: c.states.pendiente, color: GRIS },
                { key: "descartado", label: c.states.descartado, color: "#5f5f6b" },
                { key: "sinGestionar", label: c.states.sinGestionar, color: C2 },
              ]}
              label={c.leadsByChannel}
              fmt={f.n}
            />
          ) : (
            <p className="axr-kpi__muted">{c.none}</p>
          )}
        </section>
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.leadsDaily}</h3>
          <Columnas days={days} series={[{ label: c.leads, color: C1, values: p.diario.map((x) => x.leads) }]} locale={locale} label={c.leadsDaily} tablaLabel={c.table} diaLabel={c.day} />
        </section>
        <section className="axr-admin-card">
          <h3>{c.spendDailyProg}</h3>
          <Columnas
            days={days}
            series={[
              { label: "Meta", color: C1, values: p.diario.map((x) => x.meta) },
              { label: "Google", color: C2, values: p.diario.map((x) => x.google) },
            ]}
            fmt="eur"
            locale={locale}
            label={c.spendDailyProg}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.campaigns}</h3>
        <TablaCampanas rows={p.campanas} c={c} f={f} linea="programas" />
      </section>
    </>
  );
}

// ───────────── Challenges ─────────────

function Challenges({ d, c, f, locale }: VistaProps) {
  const ch = d.challenges;
  const k = ch.kpi;
  const days = ch.diario.map((x) => x.day);
  return (
    <>
      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--6">
        <Cifra label={c.spend} value={f.opt(k.inversion, f.eur0)} />
        <Cifra label={c.visits} value={f.opt(k.visitas, f.n)} hint={rellenar(c.visitsHint, { n: f.opt(k.clicsComprar, f.n) })} />
        <Cifra label={c.checkouts} value={f.opt(k.pagosAbiertos, f.n)} hint={rellenar(c.checkoutsHint, { n: f.opt(k.sinTerminar, f.n) })} tone={k.sinTerminar ? "warn" : undefined} />
        <Cifra label={c.sales} value={f.opt(k.ventas, f.n)} hint={rellenar(c.salesHint, { x: f.opt(k.ingresos, f.eur0) })} tone={k.ventas ? "ok" : undefined} />
        <Cifra label={c.cps} value={f.opt(k.costeVenta, f.eur)} hint={rellenar(c.cpsHint, { r: f.opt(k.roas, f.n) })} />
        <Cifra label={c.passes} value={f.opt(k.pasesActivos, f.n)} hint={rellenar(c.passesHint, { x: f.opt(k.mrr, f.eur0) })} />
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.funnelCh}</h3>
          <p className="axr-kpi__lead">{c.funnelHint}</p>
          <Embudo pasos={embudo(ch.embudo, c, f)} label={c.funnelCh} color={C1} colorFinal={C3} />
        </section>
        <section className="axr-admin-card">
          <h3>{c.salesDaily}</h3>
          <Columnas
            days={days}
            series={[
              { label: c.paidSeries, color: C3, values: ch.diario.map((x) => x.ventas) },
              { label: c.unpaidSeries, color: GRIS, values: ch.diario.map((x) => x.sinPagar) },
            ]}
            locale={locale}
            label={c.salesDaily}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.salesByChannel}</h3>
        <p className="axr-kpi__lead">{c.channelsLead}</p>
        <TablaCanales rows={ch.porCanal} c={c} f={f} conLeads={false} />
      </section>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.landings}</h3>
          {ch.landings.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table axr-kpi__table">
                <thead>
                  <tr>
                    <th>{c.colLanding}</th>
                    <th>{c.colVisits}</th>
                    <th>{c.colBuyClicks}</th>
                    <th>{c.colCheckouts}</th>
                    <th>{c.colPurchases}</th>
                  </tr>
                </thead>
                <tbody>
                  {ch.landings.map((r) => (
                    <tr key={r.landing}>
                      <td>
                        <a href={r.landing} target="_blank" rel="noopener">
                          {r.landing}
                        </a>
                      </td>
                      <td>{f.n(r.visitas)}</td>
                      <td>{f.n(r.clicsComprar)}</td>
                      <td>{f.n(r.pagosAbiertos)}</td>
                      <td>{f.n(r.compras)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="axr-kpi__muted">{c.landingsEmpty}</p>
          )}
          <p className="axr-mk-foot">
            <a href={`https://clarity.microsoft.com/projects/view/${CLARITY_PROYECTO}/heatmaps`} target="_blank" rel="noopener">
              {c.heatmap}
            </a>
          </p>
        </section>
        <section className="axr-admin-card">
          <h3>{c.topChallenges}</h3>
          {ch.top.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table axr-kpi__table">
                <thead>
                  <tr>
                    <th>Challenge</th>
                    <th>{c.colSales}</th>
                    <th>{c.colRevenue}</th>
                  </tr>
                </thead>
                <tbody>
                  {ch.top.map((r) => {
                    const x = challengeBySlug(r.slug);
                    return (
                      <tr key={r.slug}>
                        <td>{x ? challengeTitle(x, locale) : r.slug}</td>
                        <td>{f.n(r.n)}</td>
                        <td>{f.eur(r.cobrado / 100)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="axr-kpi__muted">{c.topEmpty}</p>
          )}
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.campaigns}</h3>
        <TablaCampanas rows={ch.campanas} c={c} f={f} linea="challenges" />
      </section>
    </>
  );
}

// ───────────── Canales ─────────────

function Canales({ d, c, f }: { d: MarketingData; c: MarketingCopy; f: Fmt }) {
  const nl = d.canales.newsletter;
  const filas = d.canales.filas;
  return (
    <>
      <div className="axr-adm-stats axr-mk-stats">
        {d.canales.porTipo.map((t) => (
          <Cifra
            key={t.tipo}
            label={c.types[t.tipo]}
            value={f.n(t.visitas)}
            hint={`${f.n(t.leads)} ${c.colLeads.toLowerCase()} · ${f.n(t.ventas)} ${c.colSales.toLowerCase()}${t.inversion ? ` · ${f.eur0(t.inversion)}` : ""}`}
          />
        ))}
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.colVisits}</h3>
          {filas.length ? (
            <Apiladas
              rows={filas.map((r) => ({ label: c.canales[r.canal], values: { [r.tipo]: r.visitas } }))}
              segmentos={[
                { key: "pago", label: c.types.pago, color: C1 },
                { key: "email", label: c.types.email, color: C3 },
                { key: "organico", label: c.types.organico, color: C2 },
                { key: "sin", label: c.types.sin, color: GRIS },
              ]}
              label={c.colVisits}
              fmt={f.n}
            />
          ) : (
            <p className="axr-kpi__muted">{c.channelsEmpty}</p>
          )}
        </section>
        <section className="axr-admin-card">
          <h3>{c.newsletterTitle}</h3>
          <p className="axr-kpi__lead">{c.newsletterLead}</p>
          {nl ? (
            <>
              <Embudo
                pasos={[
                  { label: c.nlSent, value: nl.enviados, text: f.n(nl.enviados) },
                  { label: c.nlOpen, value: nl.abiertos, text: f.n(nl.abiertos), hint: nl.medibles ? rellenar(c.nlOpenHint, { p: f.pct(Math.round((nl.abiertos / nl.medibles) * 1000) / 10) }) : undefined },
                  { label: c.nlClick, value: nl.clics, text: f.n(nl.clics), hint: nl.enviados ? rellenar(c.nlClickHint, { p: f.pct(Math.round((nl.clics / nl.enviados) * 1000) / 10) }) : undefined },
                  { label: c.nlStarted, value: nl.empezaron, text: f.n(nl.empezaron) },
                  { label: c.nlBought, value: nl.compras, text: f.n(nl.compras), hint: nl.ingresos ? f.eur(nl.ingresos) : undefined },
                ]}
                label={c.newsletterTitle}
                color={C3}
                colorFinal={C3}
              />
              <p className="axr-mk-foot">
                {c.nlUnsub}: {f.n(nl.bajas)} · <Link href="/admin/newsletter">{c.nlLink}</Link>
              </p>
            </>
          ) : (
            <p className="axr-kpi__muted">{rellenar(c.notConnected, { s: c.src.newsletter })}</p>
          )}
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.channelsTable}</h3>
        <p className="axr-kpi__lead">{c.channelsLead}</p>
        <TablaCanales rows={filas} c={c} f={f} conLeads />
      </section>
    </>
  );
}

// ───────────── Web ─────────────

function Web({ d, c, f, locale }: VistaProps) {
  const w = d.web;
  if (!w) return <p className="axr-kpi__muted">{rellenar(c.notConnected, { s: c.src.hoja })}</p>;
  return (
    <>
      <div className="axr-adm-stats axr-mk-stats">
        <Cifra label={c.webSessions} value={f.n(w.sesiones)}>
          <Linea values={w.diario.map((x) => x.sesiones)} label={c.webDaily} />
        </Cifra>
        <Cifra label={c.webEngaged} value={f.opt(w.interaccionPct, f.pct)} />
        <Cifra label={c.webLeads} value={f.n(w.leads)} />
      </div>
      <section className="axr-admin-card">
        <h3>{c.webDaily}</h3>
        <Columnas days={w.diario.map((x) => x.day)} series={[{ label: c.webSessions, color: C1, values: w.diario.map((x) => x.sesiones) }]} locale={locale} label={c.webDaily} tablaLabel={c.table} diaLabel={c.day} />
      </section>
      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.webLandings}</h3>
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table">
              <thead>
                <tr>
                  <th>{c.colLanding}</th>
                  <th>{c.webSessions}</th>
                  <th>{c.colLeads}</th>
                  <th>{c.colCheckouts}</th>
                </tr>
              </thead>
              <tbody>
                {w.landings.map((r) => (
                  <tr key={r.landing}>
                    <td>{r.landing}</td>
                    <td>{f.n(r.sesiones)}</td>
                    <td>{f.n(r.leads)}</td>
                    <td>{f.n(r.pagosAbiertos)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="axr-admin-card">
          <h3>{c.webSources}</h3>
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table">
              <thead>
                <tr>
                  <th>{c.colSource}</th>
                  <th>{c.colChannel}</th>
                  <th>{c.webSessions}</th>
                  <th>{c.colLeads}</th>
                </tr>
              </thead>
              <tbody>
                {w.origenes.map((r) => (
                  <tr key={`${r.origen}|${r.medio}`}>
                    <td>
                      {r.origen} / {r.medio}
                    </td>
                    <td>{c.canales[r.canal]}</td>
                    <td>{f.n(r.sesiones)}</td>
                    <td>{f.n(r.leads)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

// ───────────── Usabilidad (Clarity) ─────────────

/** Umbrales a partir de los que una señal sale en rojo. */
const UMBRAL = { rage: 3, dead: 10, quickback: 10, erroresJs: 5 } as const;

function Usabilidad({ d, c, f, locale }: VistaProps) {
  const u = d.usabilidad;
  if (!u) return <p className="axr-mk-note">{rellenar(c.notConnected, { s: c.src.clarity })}</p>;
  const k = u.kpi;
  const base = `https://clarity.microsoft.com/projects/view/${CLARITY_PROYECTO}`;
  const seg = (s: number | null) => (s == null ? c.none : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`);
  const pctCelda = (v: number | null, umbral?: number) => (
    <td className={umbral != null && v != null && v > umbral ? "is-bad" : undefined}>{f.opt(v, f.pct)}</td>
  );
  const enlaces = (
    <p className="axr-mk-foot">
      {c.uxOpen}{" "}
      <a href={`${base}/impressions`} target="_blank" rel="noopener">
        {c.uxRecordings}
      </a>
      {" · "}
      <a href={`${base}/heatmaps`} target="_blank" rel="noopener">
        {c.uxHeatmaps}
      </a>
      {" · "}
      <a href={`${base}/dashboard`} target="_blank" rel="noopener">
        {c.uxDashboard}
      </a>
    </p>
  );

  if (!k.sesiones) {
    return (
      <section className="axr-admin-card">
        <p className="axr-kpi__muted">{c.uxEmpty}</p>
        {enlaces}
      </section>
    );
  }

  const fila = (g: UsabilidadGrupo, primera: React.ReactNode) => (
    <tr key={g.clave}>
      <td>{primera}</td>
      <td>{f.n(g.sesiones)}</td>
      <td>{f.opt(g.scroll, f.pct)}</td>
      <td>{seg(g.tiempoActivo)}</td>
      {pctCelda(g.pct.rage, UMBRAL.rage)}
      {pctCelda(g.pct.dead, UMBRAL.dead)}
      {pctCelda(g.pct.quickback, UMBRAL.quickback)}
      {pctCelda(g.pct.erroresJs, UMBRAL.erroresJs)}
    </tr>
  );
  const cabecera = (primera: string, extra?: string) => (
    <thead>
      <tr>
        <th>{primera}</th>
        <th>{c.colSessions}</th>
        <th>{c.colScroll}</th>
        <th>{c.colTime}</th>
        <th>{c.colRage}</th>
        <th>{c.colDead}</th>
        <th>{c.colQuickback}</th>
        <th>{c.colJs}</th>
        {extra ? <th>{extra}</th> : null}
      </tr>
    </thead>
  );
  const senal = (label: string, key: keyof typeof k.pct, umbral?: number) => (
    <Cifra
      label={label}
      value={f.opt(k.pct[key], f.pct)}
      hint={rellenar(c.uxPctHint, { n: f.n(k.veces[key]) })}
      tone={umbral != null && (k.pct[key] ?? 0) > umbral ? "warn" : undefined}
    />
  );

  return (
    <>
      <p className="axr-kpi__lead">
        {rellenar(c.uxLead, { d: u.desde ? f.fecha(u.desde) : c.none })} {rellenar(c.uxDays, { n: u.dias })}.
      </p>
      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--6">
        <Cifra label={c.uxSessions} value={f.n(k.sesiones)} hint={rellenar(c.uxSessionsHint, { u: f.n(k.usuarios), p: f.opt(k.paginasSesion, f.n) })}>
          <Linea values={u.diario.map((x) => x.sesiones)} label={c.uxDaily} />
        </Cifra>
        <Cifra label={c.uxScroll} value={f.opt(k.scroll, f.pct)} hint={c.uxScrollHint} />
        <Cifra label={c.uxTime} value={seg(k.tiempoActivo)} hint={c.uxTimeHint} />
        {senal(c.uxRage, "rage", UMBRAL.rage)}
        {senal(c.uxDead, "dead", UMBRAL.dead)}
        {senal(c.uxQuickback, "quickback", UMBRAL.quickback)}
      </div>
      <div className="axr-adm-stats axr-mk-stats axr-mk-stats--3">
        {senal(c.uxExcessive, "scrollExcesivo")}
        {senal(c.uxJs, "erroresJs", UMBRAL.erroresJs)}
        {senal(c.uxErrClicks, "errorClicks")}
      </div>

      <div className="axr-kpi__grid">
        <section className="axr-admin-card">
          <h3>{c.uxDaily}</h3>
          <Columnas days={u.diario.map((x) => x.day)} series={[{ label: c.uxSessions, color: C1, values: u.diario.map((x) => x.sesiones) }]} locale={locale} label={c.uxDaily} tablaLabel={c.table} diaLabel={c.day} />
        </section>
        <section className="axr-admin-card">
          <h3>{c.uxFrictionDaily}</h3>
          <Columnas
            days={u.diario.map((x) => x.day)}
            series={[
              { label: c.uxRage, color: C4, values: u.diario.map((x) => x.rage) },
              { label: c.uxDead, color: C2, values: u.diario.map((x) => x.dead) },
              { label: c.uxQuickback, color: GRIS, values: u.diario.map((x) => x.quickback) },
            ]}
            locale={locale}
            label={c.uxFrictionDaily}
            tablaLabel={c.table}
            diaLabel={c.day}
          />
        </section>
      </div>

      <section className="axr-admin-card">
        <h3>{c.uxPages}</h3>
        <p className="axr-kpi__lead">{c.uxPagesLead}</p>
        <div className="axr-admin-scroll">
          <table className="axr-admin-table axr-kpi__table axr-mk-ux">
            {cabecera(c.colPage)}
            <tbody>
              {u.paginas.map((g) =>
                fila(
                  g,
                  g.url ? (
                    <a href={`${base}/heatmaps?url=${encodeURIComponent(g.url)}`} target="_blank" rel="noopener" title={c.colHeatmap}>
                      {g.clave}
                    </a>
                  ) : (
                    g.clave
                  ),
                ),
              )}
            </tbody>
          </table>
        </div>
        {enlaces}
      </section>

      {u.dispositivos.length ? (
        <section className="axr-admin-card">
          <h3>{c.uxDevices}</h3>
          <div className="axr-admin-scroll">
            <table className="axr-admin-table axr-kpi__table axr-mk-ux">
              {cabecera(c.colDevice)}
              <tbody>{u.dispositivos.map((g) => fila(g, g.clave))}</tbody>
            </table>
          </div>
        </section>
      ) : null}
    </>
  );
}
