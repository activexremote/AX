import Link from "next/link";
import { redirect } from "next/navigation";

import { Barras, Columnas, Linea } from "@/components/admin/kpis/graficas";
import { Icono } from "@/components/admin/publicaciones/iconos";
import { getChallengesDashboard } from "@/lib/challenges/dashboard";
import { CHALLENGE_PRICE_CENTS, PASS_PLUS_PRICE_CENTS, PASS_PRICE_CENTS } from "@/lib/challenges/catalog";
import { liberarDispositivos } from "./acciones";
import { getCurrentProfile } from "@/lib/data/profile";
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

const STATUS: Record<string, { label: string; tone: string }> = {
  iniciado: { label: "En el pago", tone: "info" },
  pagado: { label: "Pagado", tone: "ok" },
  suscrito: { label: "Pase activo", tone: "accent" },
  cancelado: { label: "Cancelado", tone: "" },
  fallido: { label: "Cobro fallido", tone: "bad" },
  expirado: { label: "Abandonado", tone: "warn" },
  reembolsado: { label: "Reembolsado", tone: "" },
};

export default async function ChallengesAdminPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  // Lleva ingresos: sólo administración (igual que los KPIs de ventas).
  if (profile.role !== "administrador") redirect("/admin");

  const locale = await getLocale();
  const d = await getChallengesDashboard(30);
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
            Últimos {d.range.days} días · {fecha(d.range.since)} – {fecha(d.range.until)}
          </span>
          <h1>45 MIN Challenges</h1>
          <p>
            Ventas y consumo de los cursos relámpago de 45 minutos: sueltos a {eur(CHALLENGE_PRICE_CENTS)}; pase a {eur(PASS_PRICE_CENTS)}/mes (PC) o {eur(PASS_PLUS_PRICE_CENTS)}/mes (PC + móvil).
          </p>
        </div>
        <div>
          <Link href="/challenges" className="axr-btn axr-btn--ghost" target="_blank">
            <Icono n="enlace" size={14} /> Ver el marketplace
          </Link>
        </div>
      </div>

      {d.missing && (
        <div className="axr-adm-note">
          <Icono n="aviso" />
          <span>
            Faltan las tablas de challenges: aplica la migración <code>supabase/migrations/0045_challenges.sql</code>. Hasta entonces el consumo sale a cero.
          </span>
        </div>
      )}
      {d.error && (
        <div className="axr-adm-note">
          <Icono n="error" />
          <span>No se pudieron leer los pedidos: {d.error}</span>
        </div>
      )}

      {/* ── Las seis cifras ── */}
      <div className="axr-adm-stats axr-kpi__stats">
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="tarjeta" /> Ventas sueltas · 30 d
          </span>
          <span className="axr-adm-stat__value">{eur(k.singles30Revenue)}</span>
          <Linea values={d.series.singles} label="Ventas sueltas por día" />
          <span className="axr-adm-stat__hint">{n(k.singles30)} challenges vendidos</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="usuarios" /> Pases activos
          </span>
          <span className="axr-adm-stat__value">{n(k.activePasses)}</span>
          <span className="axr-adm-stat__hint">
            MRR <b>{eur(k.mrr)}</b> · {n(k.activePlus)} con móvil · {n(k.cancelled)} cancelados
          </span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="euro" /> Ingresos acumulados
          </span>
          <span className="axr-adm-stat__value">{eur(k.totalRevenue)}</span>
          <span className="axr-adm-stat__hint">
            Sueltos {eur(k.singlesRevenue)} · pase {eur(k.passRevenue)}
          </span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="grafica" /> Conversión del pago
          </span>
          <span className="axr-adm-stat__value">{k.conversion === null ? "—" : `${k.conversion} %`}</span>
          <span className="axr-adm-stat__hint">
            {n(k.started)} pagos abiertos · {n(k.abandoned30)} sin terminar
          </span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="play" /> Minutos vistos
          </span>
          <span className="axr-adm-stat__value">{n(k.watchedMin, 0)}</span>
          <Linea values={d.series.starts} label="Visionados empezados por día" />
          <span className="axr-adm-stat__hint">
            {n(k.learners)} alumnos · {n(k.active7)} activos en 7 d
          </span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="ok" /> Lo terminan
          </span>
          <span className="axr-adm-stat__value">{k.completion === null ? "—" : `${k.completion} %`}</span>
          <span className="axr-adm-stat__hint">Llegan de media al {k.avgReach} % del vídeo</span>
        </div>
      </div>

      <div className="axr-chad__two">
        <section className="axr-admin-card">
          <h2>Ingresos por día</h2>
          <Columnas
            days={d.days}
            series={[
              { label: "Sueltos", color: C1, values: d.series.singles },
              { label: "Altas de pase", color: C2, values: d.series.pass },
            ]}
            fmt="eur"
            locale={locale}
            label={`Ingresos por día: ${n(revenueDaily.reduce((a, b) => a + b, 0))} € en ${d.range.days} días`}
            tablaLabel="Ver tabla"
            diaLabel="Día"
          />
          <p className="axr-chad__foot">Las renovaciones del pase cuentan en el acumulado y en el MRR, no por día.</p>
        </section>

        <section className="axr-admin-card">
          <h2>Embudo · 30 días</h2>
          <ol className="axr-chad__funnel">
            {d.funnel.map((f, i) => {
              const prev = i > 0 ? d.funnel[i - 1].value : null;
              return (
                <li key={f.key}>
                  <span className="axr-chad__funnel-label">{f.label}</span>
                  <span className="axr-chad__funnel-track">
                    <i style={{ width: `${Math.max((f.value / funnelMax) * 100, f.value ? 3 : 0)}%` }} />
                  </span>
                  <b>{n(f.value)}</b>
                  <small>{prev ? `${Math.round((f.value / prev) * 100)} %` : ""}</small>
                </li>
              );
            })}
          </ol>
          <p className="axr-chad__foot">«Abren el pago» incluye a quien compra sin pasar por la vista previa.</p>
        </section>
      </div>

      {/* ── Cada challenge ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>Por challenge</h2>
        </div>
        <div className="axr-admin-scroll">
          <table className="axr-admin-table">
            <thead>
              <tr>
                <th>Challenge</th>
                <th>Vendidos</th>
                <th>Ingresos</th>
                <th>Vistas previas</th>
                <th>Alumnos</th>
                <th>Por el pase</th>
                <th>Min. medios</th>
                <th>Lo terminan</th>
              </tr>
            </thead>
            <tbody>
              {d.rows.map((r) => (
                <tr key={r.slug}>
                  <td>
                    <b>{String(r.n).padStart(2, "0")}</b> {r.title}{" "}
                    {!r.available && <span className="axr-adm-pill">Próximamente</span>}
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
              <h2>Dónde lo dejan · {r.title}</h2>
              <Barras rows={r.chapters.map((c) => ({ label: c.label, value: c.reached }))} color={C1} locale={locale} />
              <h3 className="axr-chad__sub">Pausas de «Tu turno» hechas</h3>
              <Barras rows={r.checkpoints.map((c) => ({ label: c.title, value: c.done }))} color={C3} locale={locale} />
            </section>
          ))}
      </div>

      {/* ── Dispositivos ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>
            Dispositivos del pase · {n(d.devices.active)} registrados · {n(d.devices.blocked30)} intentos bloqueados en 30 d
          </h2>
        </div>
        <p className="axr-chad__intro">
          Quien intenta abrir el pase desde un dispositivo de más. Muchos bloqueos o muchas IP distintas en la misma cuenta suelen ser una cuenta compartida. Liberar deja que el alumno registre de nuevo sus equipos.
        </p>
        {d.devices.watch.length === 0 ? (
          <div className="axr-adm-empty">
            <Icono n="escudo" size={28} />
            <strong>Sin intentos bloqueados</strong>
          </div>
        ) : (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table">
              <thead>
                <tr>
                  <th>Alumno</th>
                  <th>Bloqueos</th>
                  <th>Dispositivos activos (IP)</th>
                  <th>IP distintas</th>
                  <th>Cambios propios</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {d.devices.watch.map((w) => (
                  <tr key={w.id}>
                    <td>
                      {w.name ?? w.email}
                      {w.name ? <small className="axr-chad__mail">{w.email}</small> : null}
                    </td>
                    <td>
                      <span className={`axr-adm-pill${w.blocked >= 5 ? " axr-adm-pill--bad" : " axr-adm-pill--warn"}`}>{n(w.blocked)}</span>
                    </td>
                    <td>{w.active.join(" · ") || "—"}</td>
                    <td>{n(w.ips)}</td>
                    <td>{n(w.changes)}</td>
                    <td>
                      <form action={liberarDispositivos}>
                        <input type="hidden" name="email" value={w.email} />
                        <button type="submit" className="axr-btn axr-btn--ghost">
                          Liberar dispositivos
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <form action={liberarDispositivos} className="axr-chad__reset">
          <input type="email" name="email" placeholder="email del alumno" required />
          <button type="submit" className="axr-btn axr-btn--ghost">
            Liberar dispositivos de este alumno
          </button>
        </form>
      </section>

      {/* ── Últimos pedidos ── */}
      <section className="axr-admin-card axr-admin-card--flush">
        <div className="axr-chad__head">
          <h2>Últimos pedidos</h2>
          <Link href="/admin/matriculas" className="axr-chad__more">
            Todos los pedidos →
          </Link>
        </div>
        {d.recent.length === 0 ? (
          <div className="axr-adm-empty">
            <Icono n="tarjeta" size={28} />
            <strong>Todavía no hay pedidos de challenges</strong>
            <span>Aparecerán aquí en cuanto alguien abra un pago desde /challenges.</span>
          </div>
        ) : (
          <div className="axr-admin-scroll">
            <table className="axr-admin-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Quién</th>
                  <th>Producto</th>
                  <th>Importe</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {d.recent.map((r) => (
                  <tr key={r.id}>
                    <td>{fecha(r.created_at, { hour: "2-digit", minute: "2-digit" })}</td>
                    <td>
                      {r.who}
                      {r.email && r.who !== r.email ? <small className="axr-chad__mail">{r.email}</small> : null}
                    </td>
                    <td>{r.product}</td>
                    <td>
                      {eur(r.amount)}
                      {r.isPass ? `/mes${r.months > 1 ? ` · ${r.months} meses` : ""}` : ""}
                    </td>
                    <td>
                      <span className={`axr-adm-pill${STATUS[r.status]?.tone ? ` axr-adm-pill--${STATUS[r.status].tone}` : ""}`}>{STATUS[r.status]?.label ?? r.status}</span>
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
