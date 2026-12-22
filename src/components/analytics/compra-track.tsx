"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { CATEGORIA_CHALLENGES, pushEcommerce } from "@/lib/analytics/ecommerce";
import { marketingAllowed } from "@/lib/consent/client";

// ══════════════════════════════════════════════════════════
//  La compra, en la página de gracias de los challenges
//
//  · GA4 (vía GTM): `purchase` con el id del pedido como transaction_id.
//  · Meta: `Purchase`, sólo con permiso de marketing, con el mismo id como
//    eventID para que no cuente dos veces si se recarga.
//
//  Una vez por pedido y navegador: recargar la página o volver a ella no
//  suma otra venta.
// ══════════════════════════════════════════════════════════

export type CompraAnalitica = {
  orderId: string;
  value: number;
  currency: string;
  itemId: string;
  itemName: string;
  plan: string;
  coupon?: string;
};

export function CompraTrack({ compra }: { compra: CompraAnalitica }) {
  useEffect(() => {
    const clave = `axr_compra_${compra.orderId}`;
    try {
      if (window.localStorage.getItem(clave)) return;
      window.localStorage.setItem(clave, "1");
    } catch {
      // Sin almacenamiento: se manda igual; GA4 descarta transaction_id repetidos.
    }
    pushEcommerce(
      "purchase",
      {
        transaction_id: compra.orderId,
        value: compra.value,
        currency: compra.currency,
        ...(compra.coupon ? { coupon: compra.coupon } : {}),
        items: [
          {
            item_id: compra.itemId,
            item_name: compra.itemName,
            item_category: CATEGORIA_CHALLENGES,
            item_variant: compra.plan,
            price: compra.value,
            quantity: 1,
          },
        ],
      },
      { axr_plan: compra.plan },
    );
    if (marketingAllowed()) {
      window.fbq?.("track", "Purchase", { value: compra.value, currency: compra.currency, content_name: compra.itemName, content_category: CATEGORIA_CHALLENGES }, { eventID: compra.orderId });
    }
  }, [compra]);
  return null;
}

/**
 * Stripe vuelve a la página de gracias a la vez que avisa al webhook: a veces
 * se llega antes de que el pedido esté marcado como pagado. Mientras tanto,
 * la página se recarga sola unas pocas veces (y entonces sale la compra).
 */
export function EsperaConfirmacion({ intentos = 6, cadaMs = 2500 }: { intentos?: number; cadaMs?: number }) {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      router.refresh();
      if (n >= intentos) window.clearInterval(id);
    }, cadaMs);
    return () => window.clearInterval(id);
  }, [router, intentos, cadaMs]);
  return null;
}
