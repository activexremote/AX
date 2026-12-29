import "server-only";

import Link from "next/link";

import { PASSES, PASS_COURSE, challengeBySlug, challengeTitle, isChallengeOffer, isFreeChallenge, isPassOffer, slugFromOffer } from "@/lib/challenges/catalog";
import { videoMeta } from "@/lib/challenges/videos";
import { adminChallengesCopy, fmt } from "@/lib/i18n/admin-challenges";
import type { Locale } from "@/lib/i18n/config";
import { formatAmount } from "@/lib/stripe/catalog";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Ficha del alumno · 45 MIN CHALLENGES
//
//  Qué challenges tiene y por qué vía (compra, dado a mano, pase o el
//  gratuito), cuánto ha visto de cada uno, el estado del pase, sus
//  dispositivos y, para administración, sus pedidos de challenges.
//  Lee con la service role: quien llega aquí ya ha pasado `puedeVer`.
// ══════════════════════════════════════════════════════════

type Acceso = { challenge: string; order_id: string | null; granted_at: string };
type Vista = { challenge: string; via: string; max_position_ms: number; duration_ms: number; completed_at: string | null; last_seen_at: string };
type Dispositivo = { id: string; kind: string; last_ip: string | null; last_seen_at: string; released_at: string | null };
type Pedido = { id: string; created_at: string; offer: string; status: string; amount_total: number | null; instalments_paid: number };

const TONE: Record<string, string> = { iniciado: "info", pagado: "ok", suscrito: "accent", fallido: "bad", expirado: "warn" };

export async function FichaChallenges({ userId, locale, admin }: { userId: string; locale: Locale; admin: boolean }) {
  const c = adminChallengesCopy[locale];
  const db = createAdminClient();
  const [acc, vis, dev, ped, mat] = await Promise.all([
    db.from("challenge_access").select("challenge, order_id, granted_at").eq("user_id", userId),
    db.from("challenge_views").select("challenge, via, max_position_ms, duration_ms, completed_at, last_seen_at").eq("user_id", userId),
    db.from("challenge_devices").select("id, kind, last_ip, last_seen_at, released_at").eq("user_id", userId).order("last_seen_at", { ascending: false }),
    db
      .from("orders")
      .select("id, created_at, offer, status, amount_total, instalments_paid")
      .eq("user_id", userId)
      .like("offer", "challenge%")
      .order("created_at", { ascending: false }),
    db.from("enrollments").select("active").eq("user_id", userId).eq("course", PASS_COURSE).maybeSingle(),
  ]);
  const accesos = (acc.data ?? []) as Acceso[];
  const vistas = (vis.data ?? []) as Vista[];
  const dispositivos = (dev.data ?? []) as Dispositivo[];
  const pedidos = ((ped.data ?? []) as Pedido[]).filter((o) => isChallengeOffer(o.offer));
  const paseActivo = Boolean(mat.data?.active);

  const tag = locale === "en" ? "en-GB" : "es-ES";
  const fecha = (iso: string) => new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

  // ── El pase ──
  const ultimoPase = pedidos.find((o) => isPassOffer(o.offer) && ["suscrito", "fallido", "cancelado"].includes(o.status));
  const plan = ultimoPase ? c.fPlan[PASSES[ultimoPase.offer].plan] : c.fPlan.pc;
  let pase: { texto: string; tono: string };
  if (paseActivo && ultimoPase?.status === "fallido") pase = { texto: fmt(c.fPassFailed, { p: plan }), tono: "bad" };
  else if (paseActivo && ultimoPase?.status === "suscrito") pase = { texto: fmt(c.fPassActive, { p: plan }), tono: "accent" };
  else if (paseActivo) pase = { texto: c.fPassManual, tono: "accent" };
  else if (ultimoPase?.status === "cancelado") pase = { texto: c.fPassCancelled, tono: "" };
  else pase = { texto: c.fPassNone, tono: "" };

  // ── Cada challenge: los que tiene y los que ha empezado ──
  const slugs = [...new Set([...accesos.map((a) => a.challenge), ...vistas.map((v) => v.challenge)])];
  const filas = slugs
    .map((slug) => {
      const ch = challengeBySlug(slug);
      const a = accesos.find((x) => x.challenge === slug);
      const v = vistas.find((x) => x.challenge === slug);
      const como = a ? (a.order_id ? "compra" : "manual") : paseActivo ? "pase" : isFreeChallenge(slug) ? "gratis" : (v?.via ?? "pase");
      const total = videoMeta(slug)?.durationMs || v?.duration_ms || 0;
      const pct = v && total ? Math.min(100, Math.round((v.max_position_ms / total) * 100)) : null;
      return { slug, n: ch?.n ?? 99, titulo: ch ? challengeTitle(ch, locale) : slug, como, pct, visto: Boolean(v), completado: v?.completed_at ?? null };
    })
    .sort((x, y) => x.n - y.n);

  const producto = (o: Pedido) => {
    if (isPassOffer(o.offer)) return PASSES[o.offer].plan === "pc_movil" ? c.passPlus : c.passPc;
    const ch = challengeBySlug(slugFromOffer(o.offer) ?? "");
    return ch ? challengeTitle(ch, locale) : o.offer;
  };
  const importe = (o: Pedido) =>
    isPassOffer(o.offer)
      ? `${formatAmount(PASSES[o.offer].priceCents, locale)}${PASSES[o.offer].months === 12 ? c.perYear : c.perMonth}${o.instalments_paid ? ` · ${fmt(c.fMonths, { n: o.instalments_paid })}` : ""}`
      : o.amount_total != null
        ? formatAmount(o.amount_total, locale)
        : "—";

  return (
    <section className="axr-resp-card">
      <header className="axr-resp-card__head">
        <h2>
          {c.fTitle}
          <span className="axr-resp-count">{filas.length}</span>
        </h2>
        {admin ? (
          <Link href="/admin/challenges" className="axr-btn axr-btn--small axr-btn--ghost">
            {c.fManage}
          </Link>
        ) : null}
      </header>

      <p>
        <span className="axr-resp-muted">{c.fPass}:</span> <span className={`axr-adm-pill${pase.tono ? ` axr-adm-pill--${pase.tono}` : ""}`}>{pase.texto}</span>
      </p>

      {filas.length ? (
        <div className="axr-admin-scroll">
          <table className="axr-admin-table">
            <thead>
              <tr>
                <th>{c.fColChallenge}</th>
                <th>{c.fColHow}</th>
                <th>{c.fColSeen}</th>
                <th>{c.fColDone}</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={f.slug}>
                  <td>
                    <b>{String(f.n).padStart(2, "0")}</b> {f.titulo}
                  </td>
                  <td>
                    <span className="axr-adm-pill">{c.fHow[f.como] ?? f.como}</span>
                  </td>
                  <td>{f.visto ? (f.pct === null ? "—" : `${f.pct} %`) : <span className="axr-resp-muted">{c.fNotStarted}</span>}</td>
                  <td>{f.completado ? fecha(f.completado) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="axr-resp-muted">{c.fNone}</p>
      )}

      <h3>{c.fDevices}</h3>
      {dispositivos.length ? (
        <ul>
          {dispositivos.map((d) => (
            <li key={d.id}>
              <b>{c.deviceKind[d.kind] ?? d.kind}</b> · {d.released_at ? fmt(c.fDeviceReleased, { d: fecha(d.released_at) }) : fmt(c.fDeviceActive, { ip: d.last_ip ?? "—" })}
              <span className="axr-resp-muted"> · {fecha(d.last_seen_at)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="axr-resp-muted">{c.fNoDevices}</p>
      )}

      {admin ? (
        <>
          <h3>{c.fOrders}</h3>
          {pedidos.length ? (
            <div className="axr-admin-scroll">
              <table className="axr-admin-table">
                <thead>
                  <tr>
                    <th>{c.colDate}</th>
                    <th>{c.colProduct}</th>
                    <th>{c.colAmount}</th>
                    <th>{c.colState}</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((o) => (
                    <tr key={o.id}>
                      <td>{fecha(o.created_at)}</td>
                      <td>{producto(o)}</td>
                      <td>{importe(o)}</td>
                      <td>
                        <span className={`axr-adm-pill${TONE[o.status] ? ` axr-adm-pill--${TONE[o.status]}` : ""}`}>{c.status[o.status] ?? o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="axr-resp-muted">{c.fNoOrders}</p>
          )}
        </>
      ) : null}
    </section>
  );
}
