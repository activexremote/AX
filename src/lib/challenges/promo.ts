import { PASS_PLUS_OFFER, PASS_PLUS_PRICE_CENTS } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Promo de lanzamiento de las landings de Meta (dic. 2026)
//
//  Hasta el 31 de diciembre, el pase PC + móvil sale:
//   · mensual con un 10 % menos cada mes (cupón «forever»: el precio queda
//     bloqueado mientras se mantenga la suscripción);
//   · anual con un 20 % menos: 12 cuotas de 39,95 € menos el 20 % = 383,52 €
//     al año, que es 31,96 €/mes. Se cobra con un price_data anual sobre el
//     MISMO producto del pase, así el webhook lo trata como cualquier pase.
//
//  Lo comprueba el servidor (actions.ts): pasada la fecha, la promo deja de
//  existir aunque alguien guarde la URL con ?promo=.
//
//  El anual ya no es promo: es una oferta fija (PASS_PLUS_ANUAL_OFFER) y no
//  sale en la cuenta atrás. «enero-anual» se queda sólo para los pagos que
//  estuvieran abiertos; el enlace antiguo lleva a la oferta fija.
// ══════════════════════════════════════════════════════════

export type Promo = "enero-mes" | "enero-anual";

/** Medianoche del 1 de enero de 2027 en España peninsular (CET, UTC+1). */
export const PROMO_HASTA = "2027-01-01T00:00:00+01:00";
export const PROMO_MES_PCT = 10;
export const PROMO_ANUAL_PCT = 20;
/** El pase al que se aplica: el de ordenador + móvil, el que recomendamos. */
export const PROMO_OFFER = PASS_PLUS_OFFER;
export const CUPON_PROMO_MES = "AXR-ENERO-MES-10";

/**
 * Lo que se cobra cada mes con la promo mensual (35,95 €). Se calcula como
 * Stripe: redondea el DESCUENTO (3,995 → 4,00 €) y lo resta, así que la
 * landing enseña exactamente lo que se cobra.
 */
export const PROMO_MES_CENTS = PASS_PLUS_PRICE_CENTS - Math.round((PASS_PLUS_PRICE_CENTS * PROMO_MES_PCT) / 100);
/** Lo que costaría el año sin descuento (479,40 €). */
export const ANUAL_LISTA_CENTS = PASS_PLUS_PRICE_CENTS * 12;
/** Lo que se cobra al año con la promo anual (383,52 €). */
export const PROMO_ANUAL_CENTS = Math.round((ANUAL_LISTA_CENTS * (100 - PROMO_ANUAL_PCT)) / 100);
/** El anual, por mes (31,96 €). */
export const PROMO_ANUAL_MES_CENTS = Math.round(PROMO_ANUAL_CENTS / 12);

export function promoActiva(now: number = Date.now()): boolean {
  return now < Date.parse(PROMO_HASTA);
}

export function esPromo(v: unknown): v is Promo {
  return v === "enero-mes" || v === "enero-anual";
}
