import { redirect } from "next/navigation";

import { proximoPago } from "@/lib/afiliados/config";
import { ajustes, type Comision } from "@/lib/afiliados/datos";
import { getCurrentProfile } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatoEuros } from "@/lib/moneda/formato";
import { anularComision, cambiarEstado, guardarAjustes, marcarPagado } from "./acciones";
import "@/components/afiliados/afiliados.scss";

// ══════════════════════════════════════════════════════════
//  Panel · Afiliados (programa de los 45 MIN CHALLENGES)
//
//  Arriba, lo que hay que pagar este trimestre (disponible ≥ mínimo, con sus
//  datos de cobro) y el botón para marcarlo pagado tras la transferencia.
//  Después: totales, cada afiliado con sus números, las últimas comisiones
//  (anulables mientras no se han pagado) y los ajustes del programa.
// ══════════════════════════════════════════════════════════

export const metadata = { title: "Afiliados · Panel" };

type Fila = {
  id: string;
  code: string;
  status: string;
  user_id: string;
  created_at: string;
  payout_method: string | null;
  payout_name: string | null;
  payout_account: string | null;
  payout_tax_id: string | null;
  payout_country: string | null;
};

export default async function AdminAfiliados() {
  const me = await getCurrentProfile();
  if (me?.role !== "administrador") redirect("/admin");
  const db = createAdminClient();
  const hace30 = new Date(Date.now() - 30 * 86400_000).toISOString();
  const [a, afs, coms, clics, clics30] = await Promise.all([
    ajustes(),
    db.from("affiliates").select("*").order("created_at", { ascending: false }),
    db.from("affiliate_commissions").select("*").order("created_at", { ascending: false }).limit(5000),
    db.from("affiliate_clicks").select("affiliate_id").limit(50000),
    db.from("affiliate_clicks").select("affiliate_id").gte("created_at", hace30).limit(50000),
  ]);
  const afiliados = (afs.data ?? []) as Fila[];
  const comisiones = (coms.data ?? []) as Comision[];
  const ids = afiliados.map((x) => x.user_id);
  const { data: perfiles } = ids.length ? await db.from("profiles").select("id, full_name, email").in("id", ids) : { data: [] };
  const perfil = new Map((perfiles ?? []).map((p) => [p.id as string, p as { full_name: string | null; email: string | null }]));
  const cuenta = (rows: { affiliate_id: string }[] | null) => {
    const m = new Map<string, number>();
    for (const r of rows ?? []) m.set(r.affiliate_id, (m.get(r.affiliate_id) ?? 0) + 1);
    return m;
  };
  const nClics = cuenta(clics.data as { affiliate_id: string }[] | null);
  const nClics30 = cuenta(clics30.data as { affiliate_id: string }[] | null);
  const ahora = Date.now();
  const num = new Map<string, { ventas: number; espera: number; disp: number; pagado: number; ingresos: number }>();
  for (const c of comisiones) {
    const n = num.get(c.affiliate_id) ?? { ventas: 0, espera: 0, disp: 0, pagado: 0, ingresos: 0 };
    if (c.status !== "anulada") {
      if (c.kind === "primer_pago") n.ventas++;
      n.ingresos += c.base_cents;
    }
    if (c.status === "pagada") n.pagado += c.amount_cents;
    else if (c.status === "pendiente") {
      if (Date.parse(c.available_at) <= ahora) n.disp += c.amount_cents;
      else n.espera += c.amount_cents;
    }
    num.set(c.affiliate_id, n);
  }
  const vacio = { ventas: 0, espera: 0, disp: 0, pagado: 0, ingresos: 0 };
  const eur = (x: number) => formatoEuros(x, "es");
  const fecha = (d: string | Date) => new Date(d).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
  const nombre = (f: Fila) => perfil.get(f.user_id)?.full_name || perfil.get(f.user_id)?.email || f.code;
  const aPagar = afiliados.filter((f) => (num.get(f.id)?.disp ?? 0) >= a.min_payout_cents);
  const tot = [...num.values()].reduce((s, n) => ({ ventas: s.ventas + n.ventas, espera: s.espera + n.espera, disp: s.disp + n.disp, pagado: s.pagado + n.pagado, ingresos: s.ingresos + n.ingresos }), vacio);
  const porId = new Map(afiliados.map((f) => [f.id, f]));

  return (
    <div className="axr-af" style={{ maxWidth: 1200 }}>
      <header className="axr-af__head">
        <h1>Afiliados</h1>
        <p>
          Programa de los 45 MIN CHALLENGES: {a.first_rate} % del primer pago, {a.renewal_rate} % de las renovaciones del pase durante {a.renewal_months} meses.
          Cada comisión espera {a.hold_days} días; se paga cada trimestre desde {eur(a.min_payout_cents)}. Próximo pago: {fecha(proximoPago())}.
          {a.enabled ? "" : " · El programa está APAGADO: los enlaces no cuentan."}
        </p>
      </header>

      <div className="axr-af__stats">
        <div className="axr-af__stat"><b>{afiliados.length}</b><span>afiliados</span></div>
        <div className="axr-af__stat"><b>{tot.ventas}</b><span>ventas atribuidas</span></div>
        <div className="axr-af__stat"><b>{eur(tot.ingresos)}</b><span>ingresos atribuidos</span></div>
        <div className="axr-af__stat axr-af__stat--hi"><b>{eur(tot.disp)}</b><span>disponible por pagar</span></div>
        <div className="axr-af__stat"><b>{eur(tot.pagado)}</b><span>pagado</span></div>
      </div>

      <section className="axr-af__card">
        <h2>Por pagar este trimestre</h2>
        {aPagar.length ? (
          <div className="axr-af__scroll">
            <table className="axr-af__table">
              <thead>
                <tr><th>Afiliado</th><th>Datos de cobro</th><th className="num">Disponible</th><th>Marcar pagado</th></tr>
              </thead>
              <tbody>
                {aPagar.map((f) => (
                  <tr key={f.id}>
                    <td>{nombre(f)}<br /><small>{perfil.get(f.user_id)?.email} · {f.code}</small></td>
                    <td>
                      {f.payout_account ? (
                        <>
                          {f.payout_method === "paypal" ? "PayPal" : "Transferencia"}: {f.payout_account}
                          <br />
                          <small>{[f.payout_name, f.payout_tax_id, f.payout_country].filter(Boolean).join(" · ")}</small>
                        </>
                      ) : (
                        <span className="axr-af__pill axr-af__pill--void" style={{ textDecoration: "none" }}>Sin datos de cobro</span>
                      )}
                    </td>
                    <td className="num"><b>{eur(num.get(f.id)?.disp ?? 0)}</b></td>
                    <td>
                      <form action={marcarPagado} style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <input type="hidden" name="affiliate_id" value={f.id} />
                        <input type="text" name="reference" placeholder="Referencia de la transferencia" style={{ maxWidth: 220 }} />
                        <button className="axr-af__btn" type="submit">Pagado</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Nadie llega todavía al mínimo de {eur(a.min_payout_cents)} disponible.</p>
        )}
      </section>

      <section className="axr-af__card">
        <h2>Afiliados</h2>
        {afiliados.length ? (
          <div className="axr-af__scroll">
            <table className="axr-af__table">
              <thead>
                <tr><th>Afiliado</th><th>Alta</th><th className="num">Clics 30 d</th><th className="num">Clics</th><th className="num">Ventas</th><th className="num">Ingresos</th><th className="num">En espera</th><th className="num">Disponible</th><th className="num">Pagado</th><th /></tr>
              </thead>
              <tbody>
                {afiliados.map((f) => {
                  const n = num.get(f.id) ?? vacio;
                  return (
                    <tr key={f.id}>
                      <td>{nombre(f)}<br /><small>{f.code}{f.status !== "activo" ? " · BLOQUEADO" : ""}</small></td>
                      <td>{fecha(f.created_at)}</td>
                      <td className="num">{nClics30.get(f.id) ?? 0}</td>
                      <td className="num">{nClics.get(f.id) ?? 0}</td>
                      <td className="num">{n.ventas}</td>
                      <td className="num">{eur(n.ingresos)}</td>
                      <td className="num">{eur(n.espera)}</td>
                      <td className="num">{eur(n.disp)}</td>
                      <td className="num">{eur(n.pagado)}</td>
                      <td>
                        <form action={cambiarEstado}>
                          <input type="hidden" name="affiliate_id" value={f.id} />
                          <input type="hidden" name="status" value={f.status === "activo" ? "bloqueado" : "activo"} />
                          <button className="axr-af__btn axr-af__btn--ghost" type="submit">{f.status === "activo" ? "Bloquear" : "Activar"}</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Todavía no hay afiliados. La página del programa es /challenges/afiliados.</p>
        )}
      </section>

      <section className="axr-af__card">
        <h2>Últimas comisiones</h2>
        {comisiones.length ? (
          <div className="axr-af__scroll">
            <table className="axr-af__table">
              <thead>
                <tr><th>Fecha</th><th>Afiliado</th><th>Oferta</th><th className="num">Base</th><th className="num">Comisión</th><th>Estado</th><th /></tr>
              </thead>
              <tbody>
                {comisiones.slice(0, 100).map((c) => {
                  const f = porId.get(c.affiliate_id);
                  return (
                    <tr key={c.id}>
                      <td>{fecha(c.created_at)}</td>
                      <td>{f ? nombre(f) : "—"}</td>
                      <td>{c.offer}<br /><small>{c.kind === "primer_pago" ? "Primer pago" : "Renovación"} · {Number(c.rate)} %</small></td>
                      <td className="num">{eur(c.base_cents)}</td>
                      <td className="num"><b>{eur(c.amount_cents)}</b></td>
                      <td>
                        {c.status === "anulada" ? `Anulada${c.void_reason ? ` (${c.void_reason})` : ""}` : c.status === "pagada" ? "Pagada" : Date.parse(c.available_at) <= ahora ? "Disponible" : `En espera hasta ${fecha(c.available_at)}`}
                      </td>
                      <td>
                        {c.status === "pendiente" ? (
                          <form action={anularComision}>
                            <input type="hidden" name="id" value={c.id} />
                            <button className="axr-af__btn axr-af__btn--ghost" type="submit">Anular</button>
                          </form>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Todavía no hay comisiones.</p>
        )}
      </section>

      <form action={guardarAjustes} className="axr-af__card">
        <h2>Ajustes del programa</h2>
        <p>Los cambios valen para las comisiones nuevas; las ya generadas no cambian. La página pública y el panel del afiliado leen estas cifras.</p>
        <div className="axr-af__form">
          <label className="full axr-af__check">
            <input type="checkbox" name="enabled" value="1" defaultChecked={a.enabled} /> Programa activo (los enlaces cuentan)
          </label>
          <label>% primer pago<input type="text" name="first_rate" defaultValue={String(a.first_rate)} /></label>
          <label>% renovaciones del pase<input type="text" name="renewal_rate" defaultValue={String(a.renewal_rate)} /></label>
          <label>Meses de renovaciones con comisión<input type="text" name="renewal_months" defaultValue={String(a.renewal_months)} /></label>
          <label>Mínimo para cobrar (€)<input type="text" name="min_payout_eur" defaultValue={String(a.min_payout_cents / 100)} /></label>
          <label>Días de espera (devoluciones)<input type="text" name="hold_days" defaultValue={String(a.hold_days)} /></label>
          <label>Días que dura el enlace (cookie)<input type="text" name="cookie_days" defaultValue={String(a.cookie_days)} /></label>
        </div>
        <div><button className="axr-af__btn" type="submit">Guardar ajustes</button></div>
      </form>
    </div>
  );
}
