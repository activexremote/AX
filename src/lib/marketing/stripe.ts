import "server-only";

import { madridDay } from "@/lib/kpis/util";
import type { SesionPago } from "@/lib/marketing/types";
import { stripe, stripeConfigured } from "@/lib/stripe/client";

// ══════════════════════════════════════════════════════════
//  Las sesiones de pago de los challenges, de Stripe
//
//  Cada vez que alguien llega a /challenges/pagar se abre una sesión de
//  Checkout (metadata.origen = «challenges»); si paga, queda «complete».
//  La web guarda en sus metadatos de dónde venía la visita (utm, página de
//  entrada y la red del clic): con eso se reparten las ventas por canal.
//  No se lee nada de la persona (ni correo ni nombre).
// ══════════════════════════════════════════════════════════

export const stripeMissing = (): string[] => (stripeConfigured() ? [] : ["STRIPE_SECRET_KEY"]);

/** Sesiones de challenges abiertas desde `since` (YYYY-MM-DD, hora de Madrid), hasta 3.000. */
export async function loadSesiones(since: string): Promise<SesionPago[]> {
  // Un día de margen por la hora de Madrid; lo fino se filtra por el día de cada sesión.
  const gte = Math.floor(Date.parse(`${since}T00:00:00Z`) / 1000) - 86_400;
  const out: SesionPago[] = [];
  for await (const s of stripe().checkout.sessions.list({ created: { gte }, limit: 100 })) {
    const m = s.metadata ?? {};
    if (m.origen === "challenges") {
      const day = madridDay(new Date(s.created * 1000).toISOString());
      out.push({
        day,
        status: s.status ?? "",
        paid: s.status === "complete" && (s.payment_status === "paid" || s.payment_status === "no_payment_required"),
        amountEur: String(s.currency ?? "").toLowerCase() === "eur" ? (s.amount_total ?? 0) / 100 : 0,
        offer: m.offer ?? null,
        utmSource: m.utm_source ?? null,
        utmMedium: m.utm_medium ?? null,
        landingPage: m.landing_page ?? null,
        clickId: m.click_id ?? null,
      });
    }
    if (out.length >= 3000) break;
  }
  return out;
}
