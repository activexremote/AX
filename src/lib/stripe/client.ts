import "server-only";

import Stripe from "stripe";

import { OFFERS, type Offer } from "@/lib/stripe/catalog";

// Instancia única de Stripe. No se fija `apiVersion`: el SDK ya viene clavado
// a la versión con la que se generaron sus tipos (2026-07-29.dahlia), y
// escribir aquí otra distinta sólo consigue que los tipos mientan.
let cached: Stripe | null = null;

export function stripe(): Stripe {
  if (cached) return cached;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "Falta STRIPE_SECRET_KEY. Copia las claves de test del panel de Stripe a .env.local (ver .env.example).",
    );
  }
  cached = new Stripe(key, {
    // Aparece en el panel de Stripe junto a cada petición: ayuda a saber qué
    // la originó cuando algo falla en producción.
    appInfo: { name: "ActiveXRemote Campus", url: "https://activexremote.com" },
    maxNetworkRetries: 2,
  });
  return cached;
}

/** ¿Está Stripe configurado? Lo usan las páginas para no ofrecer un botón de
 *  pago que va a reventar. */
export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET);
}

/**
 * El price_… de una oferta. Si falta, se avisa nombrando la variable: es el
 * error más probable al montar esto por primera vez y el mensaje por defecto
 * de Stripe ("No such price: undefined") no ayuda nada.
 */
export function priceIdFor(offer: Offer): string {
  const id = process.env[offer.priceEnv];
  if (!id) {
    throw new Error(
      `Falta ${offer.priceEnv} para la oferta "${offer.key}". Ejecuta "node scripts/stripe-setup.mjs" y pega en .env.local las líneas que imprime.`,
    );
  }
  return id;
}

/**
 * El price_… de una oferta: el de su variable o, si no está puesta, el que
 * tiene en Stripe la clave de la oferta como `lookup_key`.
 */
async function resolvePriceId(offer: Offer): Promise<string> {
  if (process.env[offer.priceEnv]) return priceIdFor(offer);
  const found = await stripe().prices.list({ lookup_keys: [offer.key], active: true, limit: 1 });
  return found.data[0]?.id ?? priceIdFor(offer);
}

/**
 * El price_… de una oferta, comprobado contra Stripe antes de cobrar: su
 * importe, su moneda y cada cuánto se cobra tienen que ser los del catálogo. Si el
 * catálogo cambia de precio y nadie ha creado el price_… nuevo (ver
 * scripts/stripe-setup.mjs), la web enseñaría un importe y Stripe cobraría
 * otro; así, el pago se para en vez de cobrar mal.
 */
export async function verifiedPriceId(offer: Offer): Promise<string> {
  const id = await resolvePriceId(offer);
  const price = await stripe().prices.retrieve(id);
  const intervalo = price.recurring?.interval ?? null;
  const esperado = offer.mode === "subscription" ? (offer.interval ?? "month") : null;
  if (!price.active || price.unit_amount !== offer.unitAmount || price.currency !== offer.currency || intervalo !== esperado) {
    throw new Error(
      `${offer.priceEnv} (${id}) cobra ${price.unit_amount} ${price.currency}${intervalo ? `/${intervalo}` : ""} y el catálogo dice ${offer.unitAmount} ${offer.currency}${esperado ? `/${esperado}` : ""}. Ejecuta "node scripts/stripe-setup.mjs --write" y actualiza la variable.`,
    );
  }
  return id;
}

/** Todas las variables de precio que faltan, para avisar de una vez. */
export function missingPriceEnvs(): string[] {
  return Object.values(OFFERS)
    .map((o) => o.priceEnv)
    .filter((name) => !process.env[name]);
}

/**
 * Crea la sesión de pago con Adaptive Pricing: quien paga desde fuera de la
 * zona euro ve el importe en su moneda (México en pesos, EE. UU. en dólares…)
 * con el cambio de Stripe, garantizado 24 h, y lo paga en esa moneda. A
 * nosotros nos llega en euros y la sesión (amount_total, currency) sigue en
 * euros, así que el webhook y los KPIs no cambian.
 *
 * Si la cuenta no lo admite (país, moneda de liquidación), Stripe rechaza el
 * parámetro: entonces se crea la sesión de siempre, en euros. Un pago nunca
 * se cae por esto.
 */
export async function crearSesionCheckout(params: Stripe.Checkout.SessionCreateParams): Promise<Stripe.Checkout.Session> {
  try {
    return await stripe().checkout.sessions.create({ ...params, adaptive_pricing: { enabled: true } });
  } catch (err) {
    const e = err as { type?: string; param?: string; message?: string };
    if (e?.type === "StripeInvalidRequestError" && /adaptive/i.test(`${e.param ?? ""} ${e.message ?? ""}`)) {
      console.warn(`[stripe] Adaptive Pricing no disponible, sesión en euros: ${e.message}`);
      return stripe().checkout.sessions.create(params);
    }
    throw err;
  }
}
