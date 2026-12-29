import "server-only";

import { stripe, verifiedPriceId } from "@/lib/stripe/client";
import { ALL_OFFERS } from "@/lib/stripe/catalog";
import { createAdminClient } from "@/lib/supabase/admin";
import { notifySafely } from "@/lib/data/orders";
import {
  PASSES,
  PASS_ANUAL_OFFER,
  PASS_OFFER,
  PASS_PLUS_ANUAL_OFFER,
  PASS_PLUS_OFFER,
  isAnnualPass,
  withStripeFee,
} from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Cambio de plan: del pase PC al pase PC + móvil
//
//  Se paga HOY sólo la diferencia de lo que queda del mes en curso (si quedan
//  12 de 30 días, 12/30 de los 20 € de diferencia) más la comisión que nos
//  cobra Stripe por ese cargo. Desde la siguiente renovación, la cuota es la
//  del pase con móvil. Nada de cobrar el mes entero otra vez. El anual sube al
//  anual igual: la diferencia de lo que queda de su año.
//
//  Por qué una factura aparte y no la prorrata automática de Stripe: así el
//  importe que se cobra es exactamente el que se le enseña antes de pulsar,
//  con la comisión en su propia línea, y la suscripción sólo cambia de precio
//  si el cobro ha entrado. Si la tarjeta falla, no se toca nada.
//
//  Bajar de plan (de PC + móvil a PC) no está aquí: se hace a mano, al final
//  del periodo ya pagado, escribiendo a soporte.
// ══════════════════════════════════════════════════════════

export type UpgradeQuote = {
  /** Diferencia prorrateada, en céntimos. */
  diff: number;
  /** Comisión de Stripe que se repercute. */
  fee: number;
  /** Lo que se cobra hoy. */
  total: number;
  /** Días que quedan del periodo pagado. */
  daysLeft: number;
  /** Cuándo empieza a cobrarse la cuota nueva. */
  renewsAt: string;
  /** La cuota nueva: al mes, o al año si `yearly`. */
  newMonthly: number;
  yearly: boolean;
};

type Ctx = UpgradeQuote & {
  /** La oferta a la que se pasa. */
  target: string;
  orderId: string;
  subscriptionId: string;
  itemId: string;
  customer: string;
  paymentMethod: string | null;
};

/** A qué pase con móvil sube cada pase de PC. */
const SUBE_A: Record<string, string> = { [PASS_OFFER]: PASS_PLUS_OFFER, [PASS_ANUAL_OFFER]: PASS_PLUS_ANUAL_OFFER };

/** Stripe no cobra menos de 0,50 €: por debajo, el cambio sale gratis. */
const MIN_CHARGE = 50;

async function context(userId: string): Promise<Ctx | { error: string }> {
  const { data: order } = await createAdminClient()
    .from("orders")
    .select("id, offer, status, stripe_subscription_id, stripe_customer_id")
    .eq("user_id", userId)
    .in("offer", Object.keys(SUBE_A))
    .eq("status", "suscrito")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!order?.stripe_subscription_id) return { error: "no_pass" };

  const sub = await stripe().subscriptions.retrieve(order.stripe_subscription_id);
  if (sub.status !== "active" && sub.status !== "trialing") return { error: "no_pass" };
  const item = sub.items.data[0];
  if (!item) return { error: "no_pass" };

  const target = SUBE_A[order.offer];
  const cuota = PASSES[target].priceCents;

  const now = Math.floor(Date.now() / 1000);
  const period = Math.max(1, item.current_period_end - item.current_period_start);
  const left = Math.max(0, item.current_period_end - now);
  const diff = Math.round(((cuota - PASSES[order.offer].priceCents) * left) / period);
  const { total, fee } = diff < MIN_CHARGE ? { total: 0, fee: 0 } : withStripeFee(diff);
  const pm = sub.default_payment_method;

  return {
    orderId: order.id,
    subscriptionId: sub.id,
    itemId: item.id,
    customer: typeof sub.customer === "string" ? sub.customer : sub.customer.id,
    paymentMethod: typeof pm === "string" ? pm : pm?.id ?? null,
    diff: total ? diff : 0,
    fee,
    total,
    daysLeft: Math.ceil(left / 86_400),
    renewsAt: new Date(item.current_period_end * 1000).toISOString(),
    newMonthly: cuota,
    yearly: isAnnualPass(target),
    target,
  };
}

export async function quoteUpgrade(userId: string): Promise<UpgradeQuote | { error: string }> {
  const c = await context(userId);
  if ("error" in c) return c;
  const { diff, fee, total, daysLeft, renewsAt, newMonthly, yearly } = c;
  return { diff, fee, total, daysLeft, renewsAt, newMonthly, yearly };
}

/**
 * Cobra la diferencia y, sólo si entra, cambia la suscripción de precio.
 * `expectedTotal` es lo que se le enseñó: si el cálculo ha cambiado entre
 * medias (ha pasado la medianoche, por ejemplo), no se cobra otra cifra.
 */
export async function upgradePass(userId: string, expectedTotal: number, email: string): Promise<{ ok: true; charged: number } | { error: string }> {
  const c = await context(userId);
  if ("error" in c) return c;
  if (Math.abs(c.total - expectedTotal) > 5) return { error: "quote_changed" };

  const s = stripe();
  // El precio nuevo se busca ANTES de cobrar: si no existe, no se cobra nada.
  let price: string;
  try {
    price = await verifiedPriceId(ALL_OFFERS[c.target]);
  } catch (err) {
    console.error(`[challenges] cambio de plan sin precio: ${err}`);
    return { error: "stripe" };
  }
  if (c.total > 0) {
    const invoice = await s.invoices.create({
      customer: c.customer,
      collection_method: "charge_automatically",
      auto_advance: false,
      pending_invoice_items_behavior: "exclude",
      ...(c.paymentMethod ? { default_payment_method: c.paymentMethod } : {}),
      description: "45 MIN CHALLENGES · Cambio al pase PC + móvil",
      metadata: { axr: "challenges-upgrade", order_id: c.orderId },
    });
    await s.invoiceItems.create({
      customer: c.customer,
      invoice: invoice.id,
      currency: "eur",
      amount: c.diff,
      description: `Diferencia al pase PC + móvil · ${c.daysLeft} días restantes del ${c.yearly ? "año" : "mes"} en curso`,
    });
    await s.invoiceItems.create({
      customer: c.customer,
      invoice: invoice.id,
      currency: "eur",
      amount: c.fee,
      description: "Gastos de gestión del pago (comisión de la pasarela)",
    });
    try {
      await s.invoices.finalizeInvoice(invoice.id!);
      const paid = await s.invoices.pay(invoice.id!);
      if (paid.status !== "paid") throw new Error(paid.status ?? "sin estado");
    } catch (err) {
      // Sin cobro no hay cambio: la factura se anula y el pase sigue igual.
      try {
        await s.invoices.voidInvoice(invoice.id!);
      } catch {
        // ya estaba anulada o no se llegó a finalizar
      }
      console.error(`[challenges] cobro del cambio de plan fallido: ${err}`);
      return { error: "payment_failed" };
    }
  }

  // Cobrado: la suscripción pasa al precio nuevo desde la próxima renovación,
  // sin prorrata (la diferencia ya está pagada).
  await s.subscriptions.update(c.subscriptionId, {
    items: [{ id: c.itemId, price }],
    proration_behavior: "none",
    metadata: { plan: c.yearly ? "anual" : "mensual", upgraded: new Date().toISOString() },
  });
  await createAdminClient()
    .from("orders")
    .update({ offer: c.target, notes: `Cambio a PC + móvil el ${new Date().toISOString().slice(0, 10)}: ${c.total / 100} € (diferencia ${c.diff / 100} € + gestión ${c.fee / 100} €)` })
    .eq("id", c.orderId);

  await notifySafely({
    event: "order_paid",
    title: "Cambio de plan · pase PC + móvil",
    lines: [`*Alumno:* ${email}`, `*Cobrado hoy:* ${(c.total / 100).toFixed(2)} € (diferencia ${(c.diff / 100).toFixed(2)} € + gestión ${(c.fee / 100).toFixed(2)} €)`, `*Nueva cuota:* ${(c.newMonthly / 100).toFixed(2)} €/${c.yearly ? "año" : "mes"} desde la próxima renovación`],
  });
  return { ok: true, charged: c.total };
}
