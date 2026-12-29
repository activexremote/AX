"use server";

import { randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";

import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { stripe, stripeConfigured, verifiedPriceId, crearSesionCheckout } from "@/lib/stripe/client";
import { ALL_OFFERS, isOfferAvailable, totalAmount } from "@/lib/stripe/catalog";
import { attachSession, createPendingOrder, enlaceDeEntrada, getOrderBySession, updateOrder } from "@/lib/data/orders";
import { enviarEnlaceEntrada } from "@/lib/correo/compra-challenge";
import { LINK_URL } from "@/lib/seo";
import { getCurrentProfile } from "@/lib/data/profile";
import { usuarioActual } from "@/lib/data/usuario";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Order } from "@/lib/supabase/types";
import { challengesPorEmail, getMyChallenges, viaFor } from "@/lib/challenges/access";
import {
  CHALLENGE_PRICE_CENTS,
  PASS_COURSE,
  PASS_OFFER,
  PASS_PLUS_OFFER,
  PASSES,
  challengeOfferKey,
  isAnnualPass,
  isPassOffer,
  challengeBySlug,
  challengeTitle,
  isAvailable,
  isChallengeOffer,
  slugFromOffer,
} from "@/lib/challenges/catalog";
import { videoMeta } from "@/lib/challenges/videos";
import {
  CUPON_PROMO_MES,
  PROMO_ANUAL_CENTS,
  PROMO_ANUAL_PCT,
  PROMO_MES_CENTS,
  PROMO_MES_PCT,
  PROMO_OFFER,
  esPromo,
  promoActiva,
  type Promo,
} from "@/lib/challenges/promo";
import { afiliadoDeLaVisita } from "@/lib/afiliados/datos";
import { quoteUpgrade, upgradePass, type UpgradeQuote } from "@/lib/challenges/upgrade";
import {
  DEVICE_COOKIE,
  claimDevice,
  kindFromUA,
  releaseForSelf,
  type DeviceCheck,
} from "@/lib/challenges/devices";

export type ChallengeCheckoutResult =
  | { url: string }
  /** Pago dentro de la página (Stripe Elements): el formulario de tarjeta va en la misma tarjeta del botón. */
  | { clientSecret: string; needsEmail: boolean }
  | { error: string };

// ══════════════════════════════════════════════════════════
//  Compra de un challenge (o del pase), sin formulario
//
//  Un botón → Stripe. El email lo pide la pasarela y llega en el webhook,
//  igual que la compra directa del relámpago (ver matricula/actions.ts). Si la
//  persona ya tiene sesión, se le pasa a Stripe su correo: así la compra cae
//  en SU cuenta y no en una nueva por una errata.
//
//  El importe nunca llega del navegador: sólo la clave de la oferta, que se
//  resuelve contra el catálogo del servidor.
// ══════════════════════════════════════════════════════════

/**
 * Lo que la página de pago ofrece añadir, con un 10 % (ver pagina-pago.tsx):
 *  · `extra`: un segundo challenge suelto en el mismo pago, con un 10 % menos (8,96 € con el precio de 9,95 €);
 *  · `pase`: cambiar la compra por el pase (suelto → pase PC, pase PC →
 *    PC + móvil) con el primer mes al 10 % menos. Desde el segundo mes, precio normal.
 */
export type MejoraPago = { extra?: string | null; pase?: boolean; promo?: Promo | null };

/**
 * De dónde viene la compra (lo que guarda lib/analytics/atribucion.ts en el
 * navegador). Viaja a los metadatos de la sesión de Stripe para poder sumar
 * las ventas por campaña, por newsletter o por landing.
 */
export type OrigenCompra = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landing_page?: string;
};

/** Sólo texto corto y conocido: los metadatos de Stripe admiten 500 caracteres por valor. */
function metadatosOrigen(o: OrigenCompra | undefined): Record<string, string> {
  if (!o || typeof o !== "object") return {};
  const limpio = (v: unknown, max = 120) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, "").trim().slice(0, max) : "");
  const m: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
    const v = limpio(o[k]);
    if (v) m[k] = v;
  }
  const landing = limpio(o.landing_page, 200);
  if (landing) m.landing_page = landing;
  // El identificador de clic sólo dice de qué red viene; el valor no hace falta.
  const clic = o.gclid ? "gclid" : o.fbclid ? "fbclid" : "";
  if (clic) m.click_id = clic;
  return m;
}

/** El descuento de las ofertas de la página de pago, en %. */
const DESCUENTO_MEJORA = 10;
const CUPON_PRIMER_MES = "AXR-PRIMER-MES-10";

/** A qué pase se sube desde cada compra. */
function paseMejora(offerKey: string): string | null {
  if (offerKey === PASS_OFFER) return PASS_PLUS_OFFER;
  if (slugFromOffer(offerKey)) return PASS_OFFER;
  return null;
}

/** El cupón «primer mes -10 %». Se crea en Stripe la primera vez que hace falta. */
async function cuponPrimerMes(): Promise<string> {
  try {
    return (await stripe().coupons.retrieve(CUPON_PRIMER_MES)).id;
  } catch {
    const c = await stripe().coupons.create({
      id: CUPON_PRIMER_MES,
      percent_off: DESCUENTO_MEJORA,
      duration: "once",
      name: `Primer mes -${DESCUENTO_MEJORA} %`,
    });
    return c.id;
  }
}

/** El cupón de la promo mensual de las landings: -10 % cada mes, para siempre. */
async function cuponPromoMes(): Promise<string> {
  try {
    return (await stripe().coupons.retrieve(CUPON_PROMO_MES)).id;
  } catch {
    const c = await stripe().coupons.create({
      id: CUPON_PROMO_MES,
      percent_off: PROMO_MES_PCT,
      duration: "forever",
      name: `Pase -${PROMO_MES_PCT} % cada mes (promo de enero)`,
    });
    return c.id;
  }
}

export async function startChallengeCheckout(
  offerKey: string,
  embedded = false,
  mejora: MejoraPago = {},
  /** El client_secret de la sesión que se está cambiando (página de pago). */
  anterior?: string,
  /** UTM y página de entrada de la visita, para atribuir la venta. */
  origen?: OrigenCompra,
): Promise<ChallengeCheckoutResult> {
  const locale = await getLocale();
  if (!stripeConfigured()) return { error: "not_configured" };
  if (!isChallengeOffer(offerKey)) return { error: "missing_offer" };

  // La promo de las landings: sólo sobre el pase PC + móvil y antes de la
  // fecha límite. Fuera de eso se ignora y se cobra el precio normal.
  const promo: Promo | null = esPromo(mejora.promo) && offerKey === PROMO_OFFER && promoActiva() ? mejora.promo : null;
  if (promo) mejora = { promo };

  // La oferta que se cobra: la del botón o, si se acepta la mejora, el pase.
  const efectiva = mejora.pase ? paseMejora(offerKey) : offerKey;
  if (!efectiva) return { error: "missing_offer" };
  const offer = ALL_OFFERS[efectiva];
  if (!offer || !isOfferAvailable(offer)) return { error: "missing_offer" };

  const slug = slugFromOffer(efectiva);
  const challenge = slug ? challengeBySlug(slug) : undefined;
  if (slug && (!challenge || !isAvailable(challenge))) return { error: "missing_offer" };

  // El segundo challenge: sólo junto a otro suelto, disponible y de pago.
  const extraSlug = slug && mejora.extra && mejora.extra !== slug ? mejora.extra : null;
  const extra = extraSlug ? challengeBySlug(extraSlug) : undefined;
  if (extraSlug && (!extra || !isAvailable(extra) || !ALL_OFFERS[challengeOfferKey(extraSlug)])) return { error: "missing_offer" };

  // Pagar dos veces lo mismo es la reclamación más fácil de evitar.
  const mine = await getMyChallenges();
  // Con un pase vivo no se abre otro: pasar de PC a PC + móvil se hace
  // cambiando la suscripción, no sumando una segunda.
  if (isPassOffer(efectiva) && mine.pass) return { error: mine.staff ? "already_owned" : "pass_active" };
  if (slug && viaFor(mine, slug)) return { error: "already_owned" };
  if (extraSlug && viaFor(mine, extraSlug)) return { error: "already_owned" };

  const profile = mine.signedIn ? await getCurrentProfile() : null;
  const email = profile?.email ?? null;
  const [first, ...rest] = (profile?.full_name ?? "").split(" ");

  const extraCents = Math.round((CHALLENGE_PRICE_CENTS * (100 - DESCUENTO_MEJORA)) / 100);
  const base = totalAmount(offer);
  const amountTotal =
    promo === "enero-anual"
      ? PROMO_ANUAL_CENTS
      : promo === "enero-mes"
        ? PROMO_MES_CENTS
        : mejora.pase
          ? Math.round((base * (100 - DESCUENTO_MEJORA)) / 100)
          : base + (extra ? extraCents : 0);

  // Al cambiar lo que se compra en la página de pago se sigue con el MISMO
  // pedido: si no, cada cambio dejaría un pedido «abandonado».
  const previa = anterior ? anterior.split("_secret_")[0] : null;
  const pedidoPrevio = previa ? await getOrderBySession(previa) : null;
  let orderId: string | null = null;
  if (pedidoPrevio && pedidoPrevio.status === "iniciado" && !pedidoPrevio.user_id) {
    orderId = pedidoPrevio.id;
    await updateOrder(orderId, {
      offer: offer.key,
      plan: offer.plan,
      amount_total: amountTotal,
      extra_challenges: extra ? [extra.slug] : [],
    });
  }

  // El afiliado cuyo enlace trajo esta visita (cookie axr_ref). Nunca uno
  // mismo: comprar con tu propio enlace no genera comisión.
  const afiliado = await afiliadoDeLaVisita().catch(() => null);
  const affiliateId = afiliado && afiliado.user_id !== profile?.id ? afiliado.id : null;

  if (!orderId) {
    orderId = await createPendingOrder({
      affiliateId,
      email,
      firstName: first || null,
      lastName: rest.join(" ") || null,
      locale,
      // La columna no admite vacío. El webhook distingue suelto y pase por la
      // OFERTA, y sólo el pase concede esta matrícula.
      courses: [PASS_COURSE],
      plan: offer.plan,
      offer: offer.key,
      amountTotal,
      currency: offer.currency,
    });
    if (orderId && extra) await updateOrder(orderId, { extra_challenges: [extra.slug] });
  }
  if (!orderId) return { error: "db" };

  const origin = await getOrigin();
  const back = (path: string) => `${origin}${withLocale(locale, path)}`;
  // El pase que se paga al año: por la oferta normal o por la promo de las landings.
  const anual = promo === "enero-anual" || isAnnualPass(efectiva);
  const description = challenge
    ? `45 MIN CHALLENGE · ${challenge.title}${extra ? ` + ${extra.title}` : ""}`
    : `45 MIN CHALLENGES · Pase ${anual ? "anual" : "mensual"} · ${PASSES[efectiva]?.plan === "pc_movil" ? "PC + móvil" : "PC"}`;

  try {
    const thanks = `${back("/challenges/gracias")}?session_id={CHECKOUT_SESSION_ID}${slug ? `&c=${slug}` : ""}`;
    // Dos maneras de pagar con la MISMA sesión y el mismo webhook:
    //  · incrustado (ui_mode "elements"): la tarjeta se rellena en nuestra
    //    página de pago y Stripe vuelve a `return_url` al confirmar;
    //  · página de Stripe (por defecto), si falta la clave publicable.
    // El incrustado no pide dirección ni NIF: menos campos, menos abandono.
    const ui = embedded
      ? { ui_mode: "elements" as const, return_url: thanks }
      : {
          success_url: thanks,
          cancel_url: `${back(slug ? `/challenges/${slug}` : "/challenges")}?cancelado=1`,
          billing_address_collection: "required" as const,
          tax_id_collection: { enabled: true },
        };
    const priceId = await verifiedPriceId(offer);
    const lineItems: NonNullable<Parameters<typeof crearSesionCheckout>[0]["line_items"]> = [{ price: priceId, quantity: 1 }];
    if (promo === "enero-anual") {
      // El anual no tiene price_… propio: se cobra sobre el producto del pase
      // con un precio anual en línea. Mismo producto, mismo webhook.
      const product = (await stripe().prices.retrieve(priceId)).product;
      lineItems[0] = {
        quantity: 1,
        price_data: {
          currency: offer.currency,
          unit_amount: PROMO_ANUAL_CENTS,
          recurring: { interval: "year" },
          product: typeof product === "string" ? product : product.id,
        },
      };
    }
    if (extra) {
      lineItems.push({
        quantity: 1,
        price_data: {
          currency: offer.currency,
          unit_amount: extraCents,
          product_data: { name: `45 MIN CHALLENGE · ${locale === "en" ? extra.title_en : extra.title} (-${DESCUENTO_MEJORA} %)` },
        },
      });
    }
    // Un cupón y los códigos promocionales no van juntos en Stripe: con la
    // mejora del pase manda el cupón.
    const descuento =
      promo === "enero-mes"
        ? { discounts: [{ coupon: await cuponPromoMes() }] }
        : promo === "enero-anual"
          ? {}
          : mejora.pase
            ? { discounts: [{ coupon: await cuponPrimerMes() }] }
            : { allow_promotion_codes: true };
    const session = await crearSesionCheckout({
      ...ui,
      mode: offer.mode,
      line_items: lineItems,
      ...(email ? { customer_email: email } : {}),
      locale: locale === "en" ? "en" : "es",
      client_reference_id: orderId,
      integration_identifier: "axr-challenges-qbnvxw",
      metadata: {
        order_id: orderId,
        offer: offer.key,
        courses: PASS_COURSE,
        locale,
        origen: "challenges",
        ...(extra ? { extra: extra.slug } : {}),
        ...(mejora.pase ? { mejora: "pase-primer-mes-10" } : {}),
        ...(promo ? { promo: promo === "enero-anual" ? `anual-${PROMO_ANUAL_PCT}` : `mes-${PROMO_MES_PCT}` } : {}),
        ...(afiliado && affiliateId ? { afiliado: afiliado.code } : {}),
        ...metadatosOrigen(origen),
      },
      ...(offer.mode === "subscription"
        ? { subscription_data: { metadata: { order_id: orderId, plan: anual ? "anual" : "mensual" }, description } }
        : {
            payment_intent_data: { metadata: { order_id: orderId }, description },
            customer_creation: "always" as const,
          }),
      expires_at: Math.floor(Date.now() / 1000) + 2 * 60 * 60,
      ...descuento,
    });
    await attachSession(orderId, session.id);
    // La sesión anterior ya no sirve: se cierra para que no se pueda pagar dos veces.
    if (previa && previa !== session.id) await stripe().checkout.sessions.expire(previa).catch(() => null);
    if (!anterior) await logEvent(slug, offer.mode === "subscription" ? "pass_click" : "buy_click");
    if (embedded) {
      if (!session.client_secret) return { error: "stripe" };
      return { clientSecret: session.client_secret, needsEmail: !email };
    }
    if (!session.url) return { error: "stripe" };
    return { url: session.url };
  } catch (err) {
    console.error(`[challenges] no se pudo abrir el pago: ${err}`);
    return { error: "stripe" };
  }
}

/**
 * El contacto de quien está en la página de pago, en cuanto lo escribe (antes
 * de pagar). Si no termina la compra, el pedido se queda en «iniciado» CON su
 * email, y la secuencia de carrito abandonado (lib/ventas) puede escribirle.
 * Sólo toca pedidos sin pagar de esa misma sesión de Stripe.
 */
export async function guardarContactoPago(clientSecret: string, email: string, phone: string): Promise<{ ok: boolean }> {
  const sessionId = String(clientSecret ?? "").split("_secret_")[0];
  if (!sessionId.startsWith("cs_")) return { ok: false };
  const mail = String(email ?? "").trim().toLowerCase().slice(0, 254);
  const tel = String(phone ?? "").replace(/[^\d+()\s.-]/g, "").trim().slice(0, 32);
  const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail);
  if (!mailOk && !tel) return { ok: false };
  const order = await getOrderBySession(sessionId);
  if (!order || order.status !== "iniciado") return { ok: false };
  const patch: Partial<Order> = {};
  // Con sesión iniciada el email ya es el de la cuenta: no se cambia.
  if (mailOk && order.email !== mail && !order.user_id && !(await getCurrentProfile())) patch.email = mail;
  if (tel.replace(/\D/g, "").length >= 6) patch.phone = tel;
  if (Object.keys(patch).length) await updateOrder(order.id, patch);
  return { ok: true };
}

/**
 * El teléfono (opcional) que se deja en la página de gracias, después de
 * pagar. Sólo en un pedido de las últimas 48 h que aún no lo tenga.
 */
export async function guardarTelefonoPedido(sessionId: string, phone: string): Promise<{ ok: boolean }> {
  const id = String(sessionId ?? "");
  const tel = String(phone ?? "").replace(/[^\d+()\s.-]/g, "").trim().slice(0, 32);
  if (!id.startsWith("cs_") || tel.replace(/\D/g, "").length < 6) return { ok: false };
  const order = await getOrderBySession(id);
  if (!order || order.phone || Date.now() - new Date(order.created_at).getTime() > 48 * 3_600_000) return { ok: false };
  await updateOrder(order.id, { phone: tel });
  return { ok: true };
}

// ── Quien paga como invitado algo que ya tiene ────────────
//  Sin sesión, la web no sabe quién es hasta que escribe su email. Si esa
//  cuenta ya tiene lo que va a pagar (el challenge, el pase o el segundo
//  challenge que ha añadido), la página de pago se lo dice y, en vez de
//  cobrarle otra vez, le manda el enlace que entra directo. Sólo responde
//  sobre una sesión de pago abierta y sólo dice «ya lo tiene» o nada.

export type YaLoTiene = { tiene: null } | { tiene: "este" | "pase" | "extra"; titulo: string };

const NADA: YaLoTiene = { tiene: null };

async function queTiene(clientSecret: string, email: string): Promise<{ r: YaLoTiene; mail: string; destino: string; esPase: boolean } | null> {
  const sessionId = String(clientSecret ?? "").split("_secret_")[0];
  const mail = String(email ?? "").trim().toLowerCase().slice(0, 254);
  if (!sessionId.startsWith("cs_") || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return null;
  const order = await getOrderBySession(sessionId);
  if (!order || order.status !== "iniciado") return null;
  const mine = await challengesPorEmail(mail);
  if (!mine) return { r: NADA, mail, destino: "/mis-challenges", esPase: false };
  const locale = await getLocale();
  const titulo = (slug: string) => {
    const ch = challengeBySlug(slug);
    return ch ? challengeTitle(ch, locale) : slug;
  };
  if (isPassOffer(order.offer)) {
    return { r: mine.pass ? { tiene: "pase", titulo: "45 MIN CHALLENGES" } : NADA, mail, destino: "/mis-challenges", esPase: true };
  }
  const slug = slugFromOffer(order.offer);
  if (slug && viaFor(mine, slug)) {
    return { r: { tiene: mine.owned.includes(slug) ? "este" : "pase", titulo: titulo(slug) }, mail, destino: `/challenges/${slug}/ver`, esPase: false };
  }
  const extra = (order.extra_challenges ?? []).find((x) => viaFor(mine, x));
  if (extra) return { r: { tiene: "extra", titulo: titulo(extra) }, mail, destino: `/challenges/${extra}/ver`, esPase: false };
  return { r: NADA, mail, destino: "/mis-challenges", esPase: false };
}

/** ¿La cuenta de ese email ya tiene lo que se está pagando en esta sesión? */
export async function correoYaLoTiene(clientSecret: string, email: string): Promise<YaLoTiene> {
  return (await queTiene(clientSecret, email))?.r ?? NADA;
}

/** Manda a ese email el enlace que entra directo a lo que ya tiene. Sólo si de verdad lo tiene. */
export async function enviarEnlaceYaLoTiene(clientSecret: string, email: string): Promise<{ ok: boolean }> {
  const q = await queTiene(clientSecret, email);
  if (!q || !q.r.tiene) return { ok: false };
  const locale = await getLocale();
  const destino = withLocale(locale, q.destino);
  const enlace = await enlaceDeEntrada(q.mail, destino);
  const login = `${LINK_URL}${withLocale(locale, "/login")}?redirect=${encodeURIComponent(destino)}`;
  const r = await enviarEnlaceEntrada({ to: q.mail, locale, titulo: q.r.titulo, esPase: q.esPase || q.r.tiene === "pase", enlace, login });
  if (!r.ok) console.error(`[challenges] enlace de entrada a ${q.mail}: ${r.error}`);
  return { ok: r.ok };
}

async function getOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

// ── Embudo y consumo ──────────────────────────────────────

const EVENT_KINDS = new Set(["preview_play", "preview_end", "buy_click", "pass_click", "device_blocked"]);

async function logEvent(slug: string | null, kind: string) {
  try {
    const user = await usuarioActual();
    await createAdminClient()
      .from("challenge_events")
      .insert({ challenge: slug, kind, user_id: user?.id ?? null });
  } catch {
    // Medir nunca puede romper una compra ni un vídeo.
  }
}

/** La vista previa (abierta, sin cuenta): que empezó y que llegó al final. */
export async function trackPreview(slug: string, kind: "preview_play" | "preview_end") {
  if (!challengeBySlug(slug) || !EVENT_KINDS.has(kind)) return;
  await logEvent(slug, kind);
}

export type ViewPing = {
  slug: string;
  /** Dónde está ahora el cabezal. */
  positionMs: number;
  /** Cuánto ha corrido el vídeo desde el último aviso (sólo reproduciendo). */
  deltaMs: number;
  /** Pausa de «tu turno» que acaba de marcar como hecha. */
  checkpoint?: string;
  /** Primer aviso de esta sesión de visionado. */
  start?: boolean;
};

/**
 * El consumo del vídeo completo.
 *
 * Lo manda el reproductor cada pocos segundos, al cambiar de capítulo, al
 * marcar un «tu turno» y al salir. Sólo cuenta a quien tiene acceso: los
 * números del panel son de alumnos, no de curiosos con la URL.
 */
export async function trackView(ping: ViewPing): Promise<void> {
  const c = challengeBySlug(ping.slug);
  const meta = c ? videoMeta(c.slug) : null;
  if (!c || !meta) return;

  const user = await usuarioActual();
  if (!user) return;
  const mine = await getMyChallenges();
  const via = viaFor(mine, c.slug);
  if (!via) return;
  // Con el pase, sólo cuenta lo que se ve desde un dispositivo suyo.
  if (via === "pase") {
    const dev = (await cookies()).get(DEVICE_COOKIE)?.value;
    if (!dev) return;
    const { data: ok } = await createAdminClient()
      .from("challenge_devices")
      .select("id")
      .eq("user_id", user.id)
      .eq("device_id", dev)
      .is("released_at", null)
      .maybeSingle();
    if (!ok) return;
  }

  // Un aviso no puede contar más tiempo del que ha pasado entre dos avisos
  // (el reproductor manda cada 15 s; con 2× serían 30 s de vídeo). El tope
  // evita que un error del cliente infle los minutos vistos.
  const delta = Math.max(0, Math.min(Math.round(ping.deltaMs), 65_000));
  const pos = Math.max(0, Math.min(Math.round(ping.positionMs), meta.durationMs));

  const admin = createAdminClient();
  const { data: prev } = await admin
    .from("challenge_views")
    .select("*")
    .eq("user_id", user.id)
    .eq("challenge", c.slug)
    .maybeSingle();

  const now = new Date().toISOString();
  const done = new Set<string>(prev?.checkpoints_done ?? []);
  if (ping.checkpoint && meta.checkpoints.includes(ping.checkpoint)) done.add(ping.checkpoint);
  const maxPos = Math.max(prev?.max_position_ms ?? 0, pos);
  // Terminado = llegó al último capítulo y vio casi todo. Se queda puesto
  // aunque luego vuelva a verlo desde el principio.
  const completed = prev?.completed_at ?? (maxPos >= meta.durationMs * 0.95 ? now : null);

  const row = {
    user_id: user.id,
    challenge: c.slug,
    via,
    last_seen_at: now,
    sessions: (prev?.sessions ?? 0) + (ping.start || !prev ? 1 : 0),
    watched_ms: (prev?.watched_ms ?? 0) + delta,
    max_position_ms: maxPos,
    duration_ms: meta.durationMs,
    checkpoints_done: [...done],
    completed_at: completed,
  };
  const { error } = await admin.from("challenge_views").upsert(row, { onConflict: "user_id,challenge" });
  if (error) console.error(`[challenges] visionado no guardado: ${error.message}`);
}

// ── Dispositivos del pase ─────────────────────────────────

/** Id del dispositivo: la cookie `axr_dev`, que se crea la primera vez. */
async function deviceId(): Promise<string> {
  const jar = await cookies();
  const have = jar.get(DEVICE_COOKIE)?.value;
  if (have && /^[0-9a-f-]{36}$/.test(have)) return have;
  const id = randomUUID();
  jar.set(DEVICE_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 730,
  });
  return id;
}

async function clientInfo() {
  const h = await headers();
  const ua = h.get("user-agent") ?? "";
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || h.get("x-real-ip") || null;
  return { ua, ip };
}

export type DeviceGate = DeviceCheck | { ok: true; kind: "pc" | "movil"; exempt: true } | { ok: false; reason: "no_access" };

/**
 * ¿Puede ESTE dispositivo ver el challenge? La llama el reproductor antes de
 * enseñar nada. Sólo limita el pase: lo comprado suelto y el equipo, libres.
 */
export async function checkChallengeDevice(slug: string): Promise<DeviceGate> {
  const user = await usuarioActual();
  const c = challengeBySlug(slug);
  if (!user || !c) return { ok: false, reason: "no_access" };
  const mine = await getMyChallenges();
  const via = viaFor(mine, c.slug);
  const { ua, ip } = await clientInfo();
  if (!via) return { ok: false, reason: "no_access" };
  if (via !== "pase" || !mine.passPlan) return { ok: true, kind: kindFromUA(ua), exempt: true };

  const result = await claimDevice({ userId: user.id, plan: mine.passPlan, deviceId: await deviceId(), ua, ip });
  if (!result.ok) {
    try {
      await createAdminClient().from("challenge_events").insert({ challenge: c.slug, kind: "device_blocked", user_id: user.id });
    } catch {
      // medir no bloquea
    }
  }
  return result;
}

/** «Usar este dispositivo»: libera el hueco y lo ocupa éste. */
export async function switchToThisDevice(slug: string): Promise<DeviceGate | { ok: false; reason: "too_soon"; releaseFrom: string }> {
  const user = await usuarioActual();
  if (!user) return { ok: false, reason: "no_access" };
  const { ua } = await clientInfo();
  const r = await releaseForSelf(user.id, kindFromUA(ua));
  if (!r.ok) return { ok: false, reason: "too_soon", releaseFrom: r.releaseFrom };
  return checkChallengeDevice(slug);
}

// ── Cambio de plan: PC → PC + móvil ───────────────────────

/** Lo que costaría hoy pasar al pase con móvil (sin cobrar nada). */
export async function previewPassUpgrade(): Promise<UpgradeQuote | { error: string }> {
  const user = await usuarioActual();
  if (!user) return { error: "no_pass" };
  try {
    return await quoteUpgrade(user.id);
  } catch (err) {
    console.error(`[challenges] no se pudo calcular el cambio de plan: ${err}`);
    return { error: "stripe" };
  }
}

/** Cobra la diferencia + la comisión y cambia el pase. */
export async function confirmPassUpgrade(expectedTotal: number): Promise<{ ok: true; charged: number } | { error: string }> {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "no_pass" };
  try {
    return await upgradePass(profile.id, Math.round(expectedTotal), profile.email);
  } catch (err) {
    console.error(`[challenges] cambio de plan fallido: ${err}`);
    return { error: "stripe" };
  }
}
