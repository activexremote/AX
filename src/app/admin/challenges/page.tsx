import Link from "next/link";
import { redirect } from "next/navigation";

import { Barras, Columnas, Linea } from "@/components/admin/kpis/graficas";
import { Icono } from "@/components/admin/publicaciones/iconos";
import { ConcederChallenge, LiberarDispositivos } from "@/components/admin/challenges/formularios";
import { getChallengesDashboard } from "@/lib/challenges/dashboard";
import { CHALLENGES, CHALLENGE_PRICE_CENTS, FREE_CHALLENGE, PASS_PLUS_PRICE_CENTS, PASS_PRICE_CENTS, challengeBySlug, challengeTitle } from "@/lib/challenges/catalog";
import { getCurrentProfile } from "@/lib/data/profile";
import { adminChallengesCopy, fmt } from "@/lib/i18n/admin-challenges";
import { getLocale } from "@/lib/i18n/server";
import "@/app/admin/comercial/comercial.scss";
import "@/app/admin/comercial/kpis/kpis.scss";
import "./challenges-admin.scss";

// ══════════════════════════════════════════════════════════
//  Panel · 45 MIN CHALLENGES
//
//  Arriba, seis cifras: lo vendido suelto, los pases vivos (y su MRR), el
//  acumulado, la conversión del pago, el consumo y quién lo termina. Debajo,
//  cada día, el embudo de la vista previa al pago, cada challenge por
//  separado con su curva de abandono por capítulo, y los últimos pedidos.
//
//  Colores de series en el orden del panel de KPIs (validados para
//  daltonismo): violeta = ventas sueltas, ámbar = pase.
// ══════════════════════════════════════════════════════════

const C1 = "#5b4bf5";
const C2 = "#f59e0b";
const C3 = "#0f9d8a";

const TONE: Record<string, string> = {
  iniciado: "info",
  pagado: "ok",
  suscrito: "accent",
  cancelado: "",
  fallido: "bad",
  expirado: "warn",
  reembolsado: "",
};

export default async function ChallengesAdminPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  // Lleva ingresos: sólo administración (igual que los KPIs de ventas).
  if (profile.role !== "administrador") redirect("/admin");

  const locale = await getLocale();
  const c = adminChallengesCopy[locale];
  const d = await getChallengesDashboard(30);
  const free = challengeBySlug(FREE_CHALLENGE);
  const tag = locale === "en" ? "en-IE" : "es-ES";
  const n = (v: number, max = 1) => new Intl.NumberFormat(tag, { maximumFractionDigits: max, useGrouping: "always" }).format(v);
  const eur = (cents: number) =>
    new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: cents % 100 ? 2 : 0, useGrouping: "always" }).format(cents / 100);
  const fecha = (iso: string, extra: Intl.DateTimeFormatOptions = {}) =>
    new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "short", ...extra }).format(new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso));
  const k = d.kpis;
  const revenueDaily = d.series.singles.map((v, i) => v + d.series.pass[i]);
  const funnelMax = Math.max(...d.funnel.map((f) => f.value), 1);

  return (
    <div className="axr-admin-page axr-com axr-kpi axr-chad">
      <div className="axr-admin-page__header">
        <div>
          <span className="axr-kpi__range">
            {fmt(c.range, { d: d.range.days, a: fecha(d.range.since), b: fecha(d.range.until) })}
          </span>
          <h1>{c.title}</h1>
          <p>{fmt(c.lead, { s: eur(CHALLENGE_PRICE_CENTS), p: eur(PASS_PRICE_CENTS), pp: eur(PASS_PLUS_PRICE_CENTS) })}</p>
        </div>
        <div>
          <Link href="/challenges" className="axr-btn axr-btn--ghost" target="_blank">
            <Icono n="enlace" size={14} /> {c.viewMarketplace}
          </Link>
        </div>
      </div>

      {d.missing && (
        <div className="axr-adm-note">
          <Icono n="aviso" />
          <span>
            {c.missingA} <code>supabase/migrations/0045_challenges.sql</code>. {c.missingB}
          </span>
        </div>
      )}
      {d.error && (
        <div className="axr-adm-note">
          <Icono n="error" />
          <span>{fmt(c.ordersError, { e: d.error })}</span>
        </div>
      )}

      {/* ── Las seis cifras ── */}
      <div className="axr-adm-stats axr-kpi__stats">
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="tarjeta" /> {c.kSingles}
          </span>
          <span className="axr-adm-stat__value">{eur(k.singles30Revenue)}</span>
          <Linea values={d.series.singles} label={c.kSinglesLine} />
          <span className="axr-adm-stat__hint">{fmt(c.kSinglesHint, { n: n(k.singles30) })}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="usuarios" /> {c.kPasses}
          </span>
          <span className="axr-adm-stat__value">{n(k.activePasses)}</span>
          <span className="axr-adm-stat__hint">
            {c.kPassesMrr} <b>{eur(k.mrr)}</b> · {fmt(c.kPassesHint, { plus: n(k.activePlus), c: n(k.cancelled) })}
          </span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="euro" /> {c.kTotal}
          </span>
          <span className="axr-adm-stat__value">{eur(k.totalRevenue)}</span>
          <span className="axr-adm-stat__hint">{fmt(c.kTotalHint, { s: eur(k.singlesRevenue), p: eur(k.passRevenue) })}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="grafica" /> {c.kConversion}
          </span>
          <span className="axr-adm-stat__value">{k.conversion === null ? "—" : `${k.conversion} %`}</span>
          <span className="axr-adm-stat__hint">{fmt(c.kConversionHint, { a: n(k.started), b: n(k.abandoned30) })}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="play" /> {c.kMinutes}
          </span>
          <span className="axr-adm-stat__value">{n(k.watchedMin, 0)}</span>
          <Linea values={d.series.starts} label={c.kMinutesLine} />
          <span className="axr-adm-stat__hint">{fmt(c.kMinutesHint, { a: n(k.learners), b: n(k.active7) })}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="ok" /> {c.kFinish}
          </span>
          <span className="axr-adm-stat__value">{k.completion === null ? "—" : `${k.completion} %`}</span>
          <span className="axr-adm-stat__hint">{fmt(c.kFinishHint, { n: k.avgReach })}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="chispa" /> {c.kFree}
          </span>
          <span className="axr-adm-stat__value">{n(k.freeAccounts)}</span>
          <span className="axr-adm-stat__hint">{free ? fmt(c.kFreeHint, { t: challengeTitle(free, locale) }) : ""}</span>
        </div>
      </div>
      <p className="axr-chad__foot axr-chad__team">{c.teamExcluded}</p>

      <div className="axr-chad__two">
        <section className="axr-admin-card">
          <h2>{c.revenueTitle}</h2>
          <Columnas
            days={d.days}
            series={[
              { label: c.seriesSingles, color: C1, values: d.series.singles },
              { label: c.seriesPass, color: C2, values: d.series.pass },
            ]}
            fmt="eur"
            locale={locale}
            label={fmt(c.revenueAria, { n: n(revenueDaily.reduce((a, b) => a + b, 0)), d: d.range.days })}
            tablaLabel={c.seeTable}
            diaLabel={c.day}
          />
          <p className="axr-chad__foot">{c.revenueFoot}</p>
        </section>

        <section className="axr-admin-card">
          <h2>{fmt(c.funnelTitle, { d: d.range.days })}</h2>
          <ol className="axr-chad__funnel">
            {d.funnel.map((f, i) => {
              const prev = i > 0 ? d.funnel[i - 1].value : null;
              return (
                <li key={f.key}>
                  <span className="axr-chad__funnel-label">{c.funnel[f.key] ?? f.key}</span>
                  <span className="axr-chad__funnel-track">
                    <i style={{ width: `${Math.max((f.value / funnelMax) * 100, f.value ? 3 : 0)}%` }} />
                  </span>
                  <b>{n(f.value)}</b>
                  <small>{prev ? `${Math.round((f.value / prev) * 100)} %` : ""}</small>
                </li>
              );
            })}
          </ol>
          <p className="axr-chad__foot">{c.funnelFoot}</p>
        </section>
      </div>

      {/* ── Cada challenge ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>{c.byChallenge}</h2>
        </div>
        <div className="axr-admin-scroll">
          <table className="axr-admin-table">
            <thead>
              <tr>
                <th>{c.colChallenge}</th>
                <th>{c.colSold}</th>
                <th>{c.colRevenue}</th>
                <th>{c.colPreviews}</th>
                <th>{c.colLearners}</th>
                <th>{c.colViaPass}</th>
                <th>{c.colAvgMin}</th>
                <th>{c.colFinish}</th>
              </tr>
            </thead>
            <tbody>
              {d.rows.map((r) => (
                <tr key={r.slug}>
                  <td>
                    <b>{String(r.n).padStart(2, "0")}</b> {locale === "en" ? r.title_en : r.title}{" "}
                    {r.free && <span className="axr-adm-pill axr-adm-pill--ok axr-chad__free">{c.free}</span>}
                    {!r.available && <span className="axr-adm-pill">{c.soon}</span>}
                  </td>
                  <td>{n(r.sales)}</td>
                  <td>{eur(r.revenue)}</td>
                  <td>{n(r.previews)}</td>
                  <td>{n(r.learners)}</td>
                  <td>{n(r.viaPass)}</td>
                  <td>{n(r.avgMin)}</td>
                  <td>{r.learners ? `${Math.round((r.completed / r.learners) * 100)} %` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="axr-chad__two">
        {d.rows
          .filter((r) => r.chapters.length)
          .map((r) => (
            <section key={r.slug} className="axr-admin-card">
              <h2>{fmt(c.dropTitle, { t: locale === "en" ? r.title_en : r.title })}</h2>
              <Barras rows={r.chapters.map((ch) => ({ label: locale === "en" ? ch.label_en : ch.label, value: ch.reached }))} color={C1} locale={locale} />
              <h3 className="axr-chad__sub">{c.checkpointsTitle}</h3>
              <Barras rows={r.checkpoints.map((cp) => ({ label: cp.title, value: cp.done }))} color={C3} locale={locale} />
            </section>
          ))}
      </div>

      {/* ── Dispositivos ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>{fmt(c.devicesTitle, { a: n(d.devices.active), b: n(d.devices.blocked30) })}</h2>
        </div>
        <p className="axr-chad__intro">{c.devicesIntro}</p>
        {d.devices.watch.length === 0 ? (
          <div className="axr-adm-empty">
            <Icono n="escudo" size={28} />
            <strong>{c.devicesNone}</strong>
          </div>
        ) : (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table">
              <thead>
                <tr>
                  <th>{c.colStudent}</th>
                  <th>{c.colBlocked}</th>
                  <th>{c.colActiveDevices}</th>
                  <th>{c.colIps}</th>
                  <th>{c.colChanges}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {d.devices.watch.map((w) => (
                  <tr key={w.id}>
                    <td>
                      <Link href={`/admin/respuestas/alumnos/${w.id}`}>{w.name ?? w.email}</Link>
                      {w.name ? <small className="axr-chad__mail">{w.email}</small> : null}
                    </td>
                    <td>
                      <span className={`axr-adm-pill${w.blocked >= 5 ? " axr-adm-pill--bad" : " axr-adm-pill--warn"}`}>{n(w.blocked)}</span>
                    </td>
                    <td>{w.active.map((a) => `${c.deviceKind[a.kind]} ${a.ip ?? "—"}`).join(" · ") || "—"}</td>
                    <td>{n(w.ips)}</td>
                    <td>{n(w.changes)}</td>
                    <td>
                      <LiberarDispositivos email={w.email} label={c.release} working={c.working} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <LiberarDispositivos label={c.releaseOne} working={c.working} placeholder={c.emailPh} className="axr-chad__reset" />
      </section>

      {/* ── Dar o quitar a mano ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>{c.grantTitle}</h2>
        </div>
        <p className="axr-chad__intro">{c.grantIntro}</p>
        <ConcederChallenge
          challenges={CHALLENGES.map((ch) => ({ slug: ch.slug, label: `${String(ch.n).padStart(2, "0")} · ${challengeTitle(ch, locale)}` }))}
          t={{
            email: c.grantEmail,
            challenge: c.grantChallenge,
            choose: c.grantChoose,
            action: c.grantAction,
            give: c.grantGive,
            remove: c.grantRemove,
            submit: c.grantSubmit,
            working: c.working,
            emailPh: c.emailPh,
          }}
        />
      </section>

      {/* ── Últimos pedidos ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>{c.recentTitle}</h2>
          <Link href="/admin/matriculas" className="axr-chad__more">
            {c.allOrders}
          </Link>
        </div>
        {d.recent.length === 0 ? (
          <div className="axr-adm-empty">
            <Icono n="tarjeta" size={28} />
            <strong>{c.recentEmpty}</strong>
            <span>{c.recentEmptyHint}</span>
          </div>
        ) : (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table">
              <thead>
                <tr>
                  <th>{c.colDate}</th>
                  <th>{c.colWho}</th>
                  <th>{c.colProduct}</th>
                  <th>{c.colAmount}</th>
                  <th>{c.colState}</th>
                </tr>
              </thead>
              <tbody>
                {d.recent.map((r) => (
                  <tr key={r.id}>
                    <td>{fecha(r.created_at, { hour: "2-digit", minute: "2-digit" })}</td>
                    <td>
                      {r.userId ? <Link href={`/admin/respuestas/alumnos/${r.userId}`} title={c.openFile}>{r.who}</Link> : r.who}
                      {r.email && r.who !== r.email ? <small className="axr-chad__mail">{r.email}</small> : null}
                      {r.phone ? <small className="axr-chad__mail"><a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a></small> : null}
                    </td>
                    <td>{r.passPlan ? (r.passPlan === "pc_movil" ? c.passPlus : c.passPc) : r.challenge ? challengeTitle(r.challenge, locale) : r.offer}</td>
                    <td>
                      {eur(r.amount)}
                      {r.isPass ? `${r.yearly ? c.perYear : c.perMonth}${r.months > 1 && !r.yearly ? ` · ${fmt(c.months, { n: r.months })}` : ""}` : ""}
                    </td>
                    <td>
                      <span className={`axr-adm-pill${TONE[r.status] ? ` axr-adm-pill--${TONE[r.status]}` : ""}`}>{c.status[r.status] ?? r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
