// ══════════════════════════════════════════════════════════
//  El embudo de compra de los challenges, para Tag Manager
//
//  Eventos de comercio electrónico de GA4, con sus nombres estándar, en el
//  dataLayer. Desde GTM los recoge una sola etiqueta de GA4 («GA4 -
//  ecommerce»), así que los informes de embudo y de compras de GA4 salen
//  solos:
//
//    view_item / view_item_list → la landing (/oferta/…) con su producto
//    select_item                → clic en un botón de compra de la landing
//    begin_checkout             → se abre la página de pago con Stripe
//    add_payment_info           → pulsa «Pagar» en el formulario de Stripe
//    purchase                   → vuelta de Stripe con el pago confirmado
//
//  Google Ads y Meta van aparte, en código (ver config.ts): nada de esto se
//  duplica en GTM como etiqueta de Ads o de Meta.
// ══════════════════════════════════════════════════════════

export type ItemEcommerce = {
  item_id: string;
  item_name: string;
  item_category?: string;
  item_variant?: string;
  item_list_id?: string;
  price?: number;
  quantity?: number;
};

export const CATEGORIA_CHALLENGES = "45 MIN CHALLENGES";

type Datos = {
  currency?: string;
  value?: number;
  transaction_id?: string;
  item_list_id?: string;
  item_list_name?: string;
  coupon?: string;
  items: ItemEcommerce[];
};

/**
 * Un evento de comercio electrónico. Se vacía `ecommerce` antes, como pide
 * Google, para que los artículos de un evento no se cuelen en el siguiente.
 */
export function pushEcommerce(evento: string, datos: Datos, extra: Record<string, unknown> = {}): void {
  const dl = window.dataLayer;
  if (!dl) return;
  dl.push({ ecommerce: null });
  dl.push({ event: evento, ecommerce: { currency: "EUR", ...datos }, ...extra });
}
