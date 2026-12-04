"use server";

import { randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";

import { getLocale } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { stripe, stripeConfigured, verifiedPriceId, crearSesionCheckout } from "@/lib/stripe/client";
import { ALL_OFFERS, isOfferAvailable, totalAmount } from "@/lib/stripe/catalog";
import { attachSession, createPendingOrder } from "@/lib/data/orders";
import { getCurrentProfile } from "@/lib/data/profile";
import { usuarioActual } from "@/lib/data/usuario";
import { createAdminClient } from "@/lib/supabase/admin";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import {
  PASS_COURSE,
  isPassOffer,
  challengeBySlug,
  isAvailable,
  isChallengeOffer,
  slugFromOffer,
} from "@/lib/challenges/catalog";
import { videoMeta } from "@/lib/challenges/videos";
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

export async function startChallengeCheckout(offerKey: string, embedded = false): Promise<ChallengeCheckoutResult> {
  const locale = await getLocale();
  if (!stripeConfigured()) return { error: "not_configured" };
  if (!isChallengeOffer(offerKey)) return { error: "missing_offer" };

  const offer = ALL_OFFERS[offerKey];
  if (!offer || !isOfferAvailable(offer)) return { error: "missing_offer" };

  const slug = slugFromOffer(offerKey);
  const challenge = slug ? challengeBySlug(slug) : undefined;
  if (slug && (!challenge || !isAvailable(challenge))) return { error: "missing_offer" };

  // Pagar dos veces lo mismo es la reclamación más fácil de evitar.
  const mine = await getMyChallenges();
  // Con un pase vivo no se abre otro: pasar de PC a PC + móvil se hace
  // cambiando la suscripción, no sumando una segunda.
  if (isPassOffer(offerKey) && mine.pass) return { error: mine.staff ? "already_owned" : "pass_active" };
  if (slug && viaFor(mine, slug)) return { error: "already_owned" };

  const profile = mine.signedIn ? await getCurrentProfile() : null;
  const email = profile?.email ?? null;
  const [first, ...rest] = (profile?.full_name ?? "").split(" ");

  // El afiliado cuyo enlace trajo esta visita (cookie axr_ref). Nunca uno
  // mismo: comprar con tu propio enlace no genera comisión.
  const afiliado = await afiliadoDeLaVisita().catch(() => null);
  const affiliateId = afiliado && afiliado.user_id !== profile?.id ? afiliado.id : null;

  const orderId = await createPendingOrder({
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
    amountTotal: totalAmount(offer),
    currency: offer.currency,
  });
  if (!orderId) return { error: "db" };

  const origin = await getOrigin();
  const back = (path: string) => `${origin}${withLocale(locale, path)}`;
  const description = challenge
    ? `45 MIN CHALLENGE · ${challenge.title}`
    : offerKey === "challenges-pass-plus"
      ? "45 MIN CHALLENGES · Pase mensual · PC + móvil"
      : "45 MIN CHALLENGES · Pase mensual · PC";

  try {
    const thanks = `${back("/challenges/gracias")}?session_id={CHECKOUT_SESSION_ID}${slug ? `&c=${slug}` : ""}`;
    // Dos maneras de pagar con la MISMA sesión y el mismo webhook:
    //  · incrustado (ui_mode "elements"): la tarjeta se rellena en nuestra
    //    página y Stripe vuelve a `return_url` sólo si el banco pide 3DS;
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
    const session = await crearSesionCheckout({
      ...ui,
      mode: offer.mode,
      line_items: [{ price: await verifiedPriceId(offer), quantity: 1 }],
      ...(email ? { customer_email: email } : {}),
      locale: locale === "en" ? "en" : "es",
      client_reference_id: orderId,
      integration_identifier: "axr-challenges-qbnvxw",
      metadata: { order_id: orderId, offer: offer.key, courses: PASS_COURSE, locale, origen: "challenges", ...(afiliado && affiliateId ? { afiliado: afiliado.code } : {}) },
      ...(offer.mode === "subscription"
        ? { subscription_data: { metadata: { order_id: orderId, plan: "mensual" }, description } }
        : {
            payment_intent_data: { metadata: { order_id: orderId }, description },
            customer_creation: "always" as const,
          }),
      expires_at: Math.floor(Date.now() / 1000) + 2 * 60 * 60,
      allow_promotion_codes: true,
    });
    await attachSession(orderId, session.id);
    await logEvent(slug, offer.mode === "subscription" ? "pass_click" : "buy_click");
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
