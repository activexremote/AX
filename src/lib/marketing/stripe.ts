import "server-only";

import { madridDay } from "@/lib/kpis/util";
import type { Cobro, CobrosRaw, PedidoCobro, Reembolso, SaldoStripe, SesionPago } from "@/lib/marketing/types";
import { stripe, stripeConfigured } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Stripe en el panel de marketing
//
//  · Las sesiones de pago de los challenges (loadSesiones): cada vez que
//    alguien llega a /challenges/pagar se abre una sesión de Checkout
//    (metadata.origen = «challenges»); si paga, queda «complete». La web
//    guarda en sus metadatos de dónde venía la visita (utm, página de
//    entrada y la red del clic): con eso se reparten las ventas por canal.
//  · El dinero (loadCobros): todos los cobros de la cuenta, de cualquier
//    producto, con lo que se queda Stripe, los reembolsos y el saldo.
//
//  No se lee nada de la persona (ni correo ni nombre).
// ══════════════════════════════════════════════════════════

export const stripeMissing = (): string[] => (stripeConfigured() ? [] : ["STRIPE_SECRET_KEY"]);

const MAX = 3000;
const DIA = 86_400;

/** Segundos Unix del inicio de `since` (YYYY-MM-DD), con un día de margen por la hora de Madrid. */
const desde = (since: string) => Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000) - DIA;
const diaDe = (unix: number) => madridDay(new Date(unix * 1000).toISOString());
type Cliente = ReturnType<typeof stripe>;
type Comision = { amount: number; type: string; description: string | null };

const idOf = (x: string | { id: string } | null | undefined): string | null => (x == null ? null : typeof x === "string" ? x : x.id);

/** Sesiones de challenges abiertas desde `since` (YYYY-MM-DD, hora de Madrid), hasta 3.000. */
export async function loadSesiones(since: string): Promise<SesionPago[]> {
  const out: SesionPago[] = [];
  for await (const s of stripe().checkout.sessions.list({ created: { gte: desde(since) }, limit: 100 })) {
    const m = s.metadata ?? {};
    if (m.origen === "challenges") {
      out.push({
        day: diaDe(s.created),
        status: s.status ?? "",
        paid: s.status === "complete" && (s.payment_status === "paid" || s.payment_status === "no_payment_required"),
        amountEur: String(s.currency ?? "").toLowerCase() === "eur" ? (s.amount_total ?? 0) / 100 : 0,
        offer: m.offer ?? null,
        utmSource: m.utm_source ?? null,
        utmMedium: m.utm_medium ?? null,
        landingPage: m.landing_page ?? null,
        clickId: m.click_id ?? null,
        orderId: m.order_id ?? s.client_reference_id ?? null,
      });
    }
    if (out.length >= MAX) break;
  }
  return out;
}

/**
 * Todos los cobros de Stripe desde `since` (la ventana y los 30 días de antes,
 * para comparar), los reembolsos de esos días, qué pedido es cada cobro y el
 * saldo de la cuenta.
 *
 * Los cobros de un pago único llevan el pedido en metadata.order_id. Los de
 * una suscripción (pase y plazos) no: se sacan de su factura, que lleva los
 * metadatos de la suscripción. La cuenta cobra en euros pero liquida en
 * dírhams: la comisión se pasa a euros con el cambio de cada cobro.
 */
export async function loadCobros(since: string): Promise<CobrosRaw> {
  const s = stripe();
  const gte = desde(since);

  // Si la clave no deja leer facturas o saldo, el resto sigue: sin facturas,
  // los cobros de suscripción salen por su descripción; sin saldo, sin saldo.
  const [facturas, saldo] = await Promise.all([
    leerFacturas(s, gte - 3 * DIA).catch((e) => {
      console.error("[marketing] facturas de Stripe", e);
      return new Map<string, DeFactura>();
    }),
    leerSaldo(s).catch((e) => {
      console.error("[marketing] saldo de Stripe", e);
      return null;
    }),
  ]);

  const cobros: Cobro[] = [];
  let otrasMonedas = 0;
  let recortado = false;
  let eurPorUnidad: number | null = null;
  for await (const ch of s.charges.list({ created: { gte }, limit: 100, expand: ["data.balance_transaction"] })) {
    if (cobros.length >= MAX) {
      recortado = true;
      break;
    }
    if (ch.status === "pending") continue;
    if (ch.currency.toLowerCase() !== "eur") {
      otrasMonedas++;
      continue;
    }
    const bt = ch.balance_transaction && typeof ch.balance_transaction === "object" ? ch.balance_transaction : null;
    // Lo de la transacción va en la moneda de la cuenta: a euros con su cambio.
    const cambio = bt && bt.currency !== ch.currency && bt.exchange_rate ? bt.exchange_rate : 1;
    if (bt && cambio !== 1 && eurPorUnidad == null && saldo && bt.currency === saldo.moneda) eurPorUnidad = 1 / cambio;
    const aEur = (v: number) => v / cambio / 100;
    const fees: Comision[] = bt?.fee_details ?? [];
    const factura = ch.payment_intent ? facturas.get(idOf(ch.payment_intent) ?? "") : undefined;
    const ok = ch.status === "succeeded" && ch.paid;
    cobros.push({
      day: diaDe(ch.created),
      estado: ok ? "cobrado" : "fallido",
      importe: (ok ? ch.amount_captured || ch.amount : ch.amount) / 100,
      comision: ok && bt ? round2(aEur(bt.fee)) : 0,
      comisionCambio: ok ? round2(aEur(fees.filter((x) => /conversion|cambio/i.test(x.description ?? "")).reduce((t, x) => t + x.amount, 0))) : 0,
      comisionIva: ok ? round2(aEur(fees.filter((x) => x.type === "tax").reduce((t, x) => t + x.amount, 0))) : 0,
      reembolsado: (ch.amount_refunded ?? 0) / 100,
      pendiente: ok && bt?.status === "pending",
      disponibleDia: ok && bt?.status === "pending" && bt.available_on ? diaDe(bt.available_on) : null,
      orderId: ch.metadata?.order_id ?? factura?.orderId ?? null,
      renovacion: factura?.renovacion ?? false,
      descripcion: ch.description ?? factura?.descripcion ?? "",
      pais: ch.payment_method_details?.card?.country ?? null,
      motivo: ok ? null : (ch.outcome?.reason ?? ch.failure_code ?? ch.outcome?.type ?? "desconocido"),
    });
  }

  const reembolsos: Reembolso[] = [];
  for await (const r of s.refunds.list({ created: { gte }, limit: 100 })) {
    if (r.status !== "succeeded" && r.status !== "pending") continue;
    if (r.currency.toLowerCase() !== "eur") continue;
    reembolsos.push({ day: diaDe(r.created), importe: r.amount / 100 });
    if (reembolsos.length >= MAX) break;
  }

  const ids = [...new Set(cobros.map((c) => c.orderId).filter((x): x is string => Boolean(x)))];
  const pedidos: PedidoCobro[] = [];
  const db = createAdminClient();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db.from("orders").select("id, offer, plan, extra_challenges").in("id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const o of data ?? []) pedidos.push({ id: o.id, offer: o.offer, plan: o.plan, extras: (o.extra_challenges as string[] | null) ?? [] });
  }

  return { cobros, reembolsos, pedidos, saldo: saldo ? { ...saldo, eurPorUnidad } : null, otrasMonedas, recortado };
}

type DeFactura = { orderId: string | null; renovacion: boolean; descripcion: string };

/** payment_intent → el pedido de la suscripción y si es una renovación. */
async function leerFacturas(s: Cliente, gte: number): Promise<Map<string, DeFactura>> {
  const out = new Map<string, DeFactura>();
  let n = 0;
  for await (const inv of s.invoices.list({ created: { gte }, limit: 100, expand: ["data.payments"] })) {
    const sub = inv.parent?.subscription_details;
    const meta = (sub?.metadata ?? {}) as Record<string, string>;
    const de: DeFactura = {
      orderId: meta.order_id ?? null,
      // La primera factura es la compra; las demás, renovaciones o plazos.
      renovacion: inv.billing_reason === "subscription_cycle",
      descripcion: inv.lines?.data?.[0]?.description ?? "",
    };
    for (const p of inv.payments?.data ?? []) {
      const pi = p.payment?.type === "payment_intent" ? idOf(p.payment.payment_intent) : null;
      if (pi) out.set(pi, de);
    }
    if (++n >= MAX) break;
  }
  return out;
}

/** El saldo en la moneda principal de la cuenta (la del primer saldo que tenga). */
async function leerSaldo(s: Cliente): Promise<Omit<SaldoStripe, "eurPorUnidad"> | null> {
  const b = await s.balance.retrieve();
  const moneda = b.available[0]?.currency ?? b.pending[0]?.currency;
  if (!moneda) return null;
  const de = (xs: { currency: string; amount: number }[]) => xs.filter((x) => x.currency === moneda).reduce((t, x) => t + x.amount, 0) / 100;
  return { moneda, disponible: de(b.available), pendiente: de(b.pending) };
}

const round2 = (v: number) => Math.round(v * 100) / 100;
