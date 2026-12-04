import "server-only";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import type Stripe from "stripe";

import { createAdminClient } from "@/lib/supabase/admin";
import type { Order } from "@/lib/supabase/types";
import { AJUSTES_POR_DEFECTO, CODIGO_RE, COOKIE_REF, type Ajustes } from "@/lib/afiliados/config";

// ══════════════════════════════════════════════════════════
//  Programa de afiliados · datos
//
//  Todo con la clave de servicio y desde el servidor (las tablas tienen RLS
//  sin políticas). Las comisiones las crea SÓLO el webhook de Stripe, a
//  partir de lo cobrado: nada de lo que llega del navegador decide un
//  importe. Ver la migración 0049.
// ══════════════════════════════════════════════════════════

export type Afiliado = {
  id: string;
  user_id: string;
  code: string;
  status: "activo" | "bloqueado";
  terms_accepted_at: string;
  payout_method: "transferencia" | "paypal" | null;
  payout_name: string | null;
  payout_account: string | null;
  payout_tax_id: string | null;
  payout_country: string | null;
  created_at: string;
};

export type Comision = {
  id: string;
  affiliate_id: string;
  order_id: string | null;
  kind: "primer_pago" | "renovacion";
  base_cents: number;
  rate: number;
  amount_cents: number;
  currency: string;
  status: "pendiente" | "pagada" | "anulada";
  void_reason: string | null;
  offer: string | null;
  created_at: string;
  available_at: string;
  payout_id: string | null;
};

export type Pago = { id: string; affiliate_id: string; amount_cents: number; period: string; reference: string | null; paid_at: string };

const db = () => createAdminClient();

export async function ajustes(): Promise<Ajustes> {
  const { data } = await db().from("affiliate_settings").select("*").eq("id", 1).maybeSingle();
  if (!data) return AJUSTES_POR_DEFECTO;
  return {
    enabled: Boolean(data.enabled),
    first_rate: Number(data.first_rate),
    renewal_rate: Number(data.renewal_rate),
    renewal_months: Number(data.renewal_months),
    min_payout_cents: Number(data.min_payout_cents),
    hold_days: Number(data.hold_days),
    cookie_days: Number(data.cookie_days),
  };
}

export async function afiliadoDe(userId: string): Promise<Afiliado | null> {
  const { data } = await db().from("affiliates").select("*").eq("user_id", userId).maybeSingle();
  return (data as Afiliado | null) ?? null;
}

export async function afiliadoPorCodigo(code: string): Promise<Afiliado | null> {
  const c = code.trim().toLowerCase();
  if (!CODIGO_RE.test(c)) return null;
  const { data } = await db().from("affiliates").select("*").eq("code", c).maybeSingle();
  return (data as Afiliado | null) ?? null;
}

/** Un código legible: el nombre (sin tildes) y cuatro caracteres al azar. */
function codigoNuevo(nombre: string): string {
  const base =
    nombre
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean)[0]
      ?.slice(0, 16) || "ax";
  const azar = randomBytes(4).toString("base64url").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 4).padEnd(4, "x");
  return `${base}-${azar}`;
}

/** Alta en el programa (acepta las condiciones). Si ya estaba, la devuelve. */
export async function darDeAlta(userId: string, nombre: string): Promise<Afiliado | null> {
  const ya = await afiliadoDe(userId);
  if (ya) return ya;
  for (let i = 0; i < 5; i++) {
    const { data, error } = await db()
      .from("affiliates")
      .insert({ user_id: userId, code: codigoNuevo(nombre) })
      .select("*")
      .single();
    if (data) return data as Afiliado;
    // 23505: código repetido (o alta doble a la vez): se prueba otro.
    if (error && error.code !== "23505") {
      console.error(`[afiliados] alta de ${userId}: ${error.message}`);
      return null;
    }
    const otra = await afiliadoDe(userId);
    if (otra) return otra;
  }
  return null;
}

// ── El enlace: la visita y el checkout ──────────────────

/** Lee la cookie y devuelve el afiliado activo que trajo la visita, si lo hay. */
export async function afiliadoDeLaVisita(): Promise<Afiliado | null> {
  const crudo = (await cookies()).get(COOKIE_REF)?.value ?? "";
  const [code, ts] = crudo.split(".");
  if (!code) return null;
  const a = await ajustes();
  if (!a.enabled) return null;
  if (ts && Date.now() / 1000 - Number(ts) > a.cookie_days * 86400) return null;
  const af = await afiliadoPorCodigo(code);
  return af?.status === "activo" ? af : null;
}

export async function registrarClic(af: Afiliado, datos: { path?: string; utm?: Record<string, string | undefined> }) {
  const corta = (v?: string) => (v ? v.slice(0, 120) : null);
  await db()
    .from("affiliate_clicks")
    .insert({
      affiliate_id: af.id,
      landing_path: corta(datos.path),
      utm_source: corta(datos.utm?.utm_source),
      utm_medium: corta(datos.utm?.utm_medium),
      utm_campaign: corta(datos.utm?.utm_campaign),
      utm_content: corta(datos.utm?.utm_content),
    });
}

// ── Comisiones (las crea el webhook de Stripe) ──────────

const pct = (cents: number, rate: number) => Math.round((cents * rate) / 100);
const disponibleEn = (dias: number) => new Date(Date.now() + dias * 86400_000).toISOString();

async function emailDe(userId: string): Promise<string | null> {
  const { data } = await db().from("profiles").select("email").eq("id", userId).maybeSingle();
  return (data?.email as string | undefined)?.toLowerCase() ?? null;
}

async function insertar(row: Record<string, unknown>) {
  const { error } = await db().from("affiliate_commissions").insert(row);
  // 23505: Stripe reintentó el evento y la comisión ya estaba. No es un error.
  if (error && error.code !== "23505") throw new Error(`[afiliados] comisión no guardada: ${error.message}`);
}

/** Primer pago de un pedido con afiliado: un challenge suelto o el alta del pase. */
export async function comisionPrimerPago(order: Order, session: Stripe.Checkout.Session) {
  if (!order.affiliate_id) return;
  const { data: af } = await db().from("affiliates").select("id, user_id, status").eq("id", order.affiliate_id).maybeSingle();
  if (!af) return;
  const a = await ajustes();
  const base = Math.max(0, (session.amount_total ?? 0) - (session.total_details?.amount_tax ?? 0));
  if (!base) return;
  const comprador = (session.customer_details?.email ?? order.email ?? "").toLowerCase();
  const propia = comprador && comprador === (await emailDe(af.user_id));
  const idOf = (x: string | { id: string } | null | undefined) => (typeof x === "string" ? x : x?.id ?? null);
  await insertar({
    affiliate_id: af.id,
    order_id: order.id,
    kind: "primer_pago",
    // En el pase, la factura: así un reembolso de esa factura la encuentra.
    stripe_ref: idOf(session.invoice) ?? session.id,
    stripe_payment_intent: idOf(session.payment_intent),
    base_cents: base,
    rate: a.first_rate,
    amount_cents: pct(base, a.first_rate),
    currency: session.currency ?? "eur",
    offer: order.offer,
    available_at: disponibleEn(a.hold_days),
    ...(propia || af.status !== "activo"
      ? { status: "anulada", void_reason: propia ? "Compra propia" : "Afiliado bloqueado" }
      : {}),
  });
}

/** Cada renovación del pase, durante los meses pactados. */
export async function comisionRenovacion(order: Order, invoice: Stripe.Invoice) {
  if (!order.affiliate_id || invoice.billing_reason === "subscription_create") return;
  const a = await ajustes();
  const { count } = await db()
    .from("affiliate_commissions")
    .select("id", { count: "exact", head: true })
    .eq("order_id", order.id)
    .eq("kind", "renovacion");
  if ((count ?? 0) >= a.renewal_months) return;
  const { data: af } = await db().from("affiliates").select("id, status").eq("id", order.affiliate_id).maybeSingle();
  if (!af || af.status !== "activo") return;
  const impuestos = (invoice.total_taxes ?? []).reduce((s, t) => s + (t.amount ?? 0), 0);
  const base = Math.max(0, (invoice.amount_paid ?? 0) - impuestos);
  if (!base) return;
  await insertar({
    affiliate_id: af.id,
    order_id: order.id,
    kind: "renovacion",
    stripe_ref: invoice.id,
    base_cents: base,
    rate: a.renewal_rate,
    amount_cents: pct(base, a.renewal_rate),
    currency: invoice.currency ?? "eur",
    offer: order.offer,
    available_at: disponibleEn(a.hold_days),
  });
}

/**
 * Un reembolso: la comisión de ese cobro se anula (o se reduce si es
 * parcial). Si ya se había pagado al afiliado, se deja y se avisa en el log:
 * se descuenta a mano del siguiente pago.
 */
export async function ajustarPorReembolso(charge: Stripe.Charge, buscarFactura: (pi: string) => Promise<string | null>) {
  const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
  if (!pi) return;
  let { data: filas } = await db().from("affiliate_commissions").select("*").eq("stripe_payment_intent", pi);
  if (!filas?.length) {
    const factura = await buscarFactura(pi);
    if (factura) ({ data: filas } = await db().from("affiliate_commissions").select("*").eq("stripe_ref", factura));
  }
  for (const c of (filas ?? []) as Comision[]) {
    if (c.status === "anulada") continue;
    if (c.status === "pagada") {
      console.error(`[afiliados] reembolso de una comisión ya pagada (${c.id}): descontarla del próximo pago`);
      continue;
    }
    const total = charge.amount || 1;
    const queda = charge.refunded ? 0 : Math.max(0, total - charge.amount_refunded) / total;
    if (queda <= 0) {
      await db().from("affiliate_commissions").update({ status: "anulada", void_reason: "Reembolso" }).eq("id", c.id);
    } else {
      const base = Math.round(c.base_cents * queda);
      await db()
        .from("affiliate_commissions")
        .update({ base_cents: base, amount_cents: pct(base, Number(c.rate)), void_reason: "Reembolso parcial" })
        .eq("id", c.id);
    }
  }
}

// ── Lo que ve el afiliado y el equipo ───────────────────

export type Resumen = {
  clics30: number;
  clicsTotal: number;
  ventas: number;
  /** Generado y aún en los días de garantía. */
  enEspera: number;
  /** Ya se puede cobrar (sin pagar todavía). */
  disponible: number;
  pagado: number;
  comisiones: Comision[];
  pagos: Pago[];
  porCanal: { canal: string; clics: number }[];
  /** Los últimos 30 días, del más antiguo a hoy (fecha en UTC, AAAA-MM-DD). */
  serie: { dia: string; clics: number; ventas: number; ganado: number }[];
  /** Ventas (primeros pagos) por cada 100 clics, en total. */
  conversion: number;
  /** Generado en total, sin contar lo anulado. */
  generado: number;
};

export async function resumenAfiliado(affiliateId: string): Promise<Resumen> {
  const hace30 = new Date(Date.now() - 30 * 86400_000).toISOString();
  const [c30, ctot, com, pagos, canales] = await Promise.all([
    db().from("affiliate_clicks").select("id", { count: "exact", head: true }).eq("affiliate_id", affiliateId).gte("created_at", hace30),
    db().from("affiliate_clicks").select("id", { count: "exact", head: true }).eq("affiliate_id", affiliateId),
    db().from("affiliate_commissions").select("*").eq("affiliate_id", affiliateId).order("created_at", { ascending: false }).limit(500),
    db().from("affiliate_payouts").select("*").eq("affiliate_id", affiliateId).order("paid_at", { ascending: false }),
    db().from("affiliate_clicks").select("utm_content, created_at").eq("affiliate_id", affiliateId).gte("created_at", hace30).limit(5000),
  ]);
  const comisiones = (com.data ?? []) as Comision[];
  const ahora = Date.now();
  let enEspera = 0;
  let disponible = 0;
  let pagado = 0;
  for (const c of comisiones) {
    if (c.status === "pagada") pagado += c.amount_cents;
    else if (c.status === "pendiente") {
      if (Date.parse(c.available_at) <= ahora) disponible += c.amount_cents;
      else enEspera += c.amount_cents;
    }
  }
  const mapa = new Map<string, number>();
  for (const r of canales.data ?? []) {
    const k = (r.utm_content as string | null) || "";
    mapa.set(k, (mapa.get(k) ?? 0) + 1);
  }
  const dias: string[] = [];
  for (let i = 29; i >= 0; i--) dias.push(new Date(ahora - i * 86400_000).toISOString().slice(0, 10));
  const serie = new Map(dias.map((d) => [d, { dia: d, clics: 0, ventas: 0, ganado: 0 }]));
  for (const r of canales.data ?? []) {
    const d = serie.get(String(r.created_at).slice(0, 10));
    if (d) d.clics++;
  }
  for (const c of comisiones) {
    if (c.status === "anulada") continue;
    const d = serie.get(String(c.created_at).slice(0, 10));
    if (!d) continue;
    d.ganado += c.amount_cents;
    if (c.kind === "primer_pago") d.ventas++;
  }
  const ventas = comisiones.filter((c) => c.kind === "primer_pago" && c.status !== "anulada").length;
  const clicsTotal = ctot.count ?? 0;
  return {
    serie: [...serie.values()],
    conversion: clicsTotal ? Math.round((ventas / clicsTotal) * 1000) / 10 : 0,
    generado: enEspera + disponible + pagado,
    clics30: c30.count ?? 0,
    clicsTotal,
    ventas,
    enEspera,
    disponible,
    pagado,
    comisiones,
    pagos: (pagos.data ?? []) as Pago[],
    porCanal: [...mapa].map(([canal, clics]) => ({ canal, clics })).sort((x, y) => y.clics - x.clics),
  };
}
