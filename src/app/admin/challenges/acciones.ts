"use server";

import { revalidatePath } from "next/cache";

import { getCurrentProfile } from "@/lib/data/profile";
import { challengeBySlug, challengeTitle, isFreeChallenge } from "@/lib/challenges/catalog";
import { adminChallengesCopy, fmt } from "@/lib/i18n/admin-challenges";
import { getLocale } from "@/lib/i18n/server";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Acciones del panel de challenges (sólo administración)
//
//  Las dos devuelven un mensaje ya traducido para enseñarlo junto al
//  formulario (useActionState): el equipo tiene que saber si ha funcionado
//  y, si no, por qué (un email mal escrito es lo más habitual).
// ══════════════════════════════════════════════════════════

export type Resultado = { tono: "ok" | "bad" | "info"; msg: string } | null;

async function contexto() {
  const [me, locale] = await Promise.all([getCurrentProfile(), getLocale()]);
  return { me: me?.role === "administrador" ? me : null, c: adminChallengesCopy[locale], locale };
}

async function cuentaPorEmail(email: string) {
  const { data, error } = await createAdminClient().from("profiles").select("id").eq("email", email).maybeSingle();
  return { id: (data?.id as string | undefined) ?? null, error: error?.message ?? null };
}

/** Soporte: libera todos los dispositivos de un alumno (por email). */
export async function liberarDispositivos(_prev: Resultado, formData: FormData): Promise<Resultado> {
  const { me, c } = await contexto();
  if (!me) return { tono: "bad", msg: c.errForbidden };
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) return { tono: "bad", msg: c.errNoEmail };

  const cuenta = await cuentaPorEmail(email);
  if (cuenta.error) return { tono: "bad", msg: fmt(c.errGeneric, { e: cuenta.error }) };
  if (!cuenta.id) return { tono: "bad", msg: fmt(c.errUnknownEmail, { e: email }) };

  // Lo mismo que releaseAllForStaff (lib/challenges/devices.ts), pero
  // devolviendo cuántos se liberaron y el error, si lo hay.
  const { data, error } = await createAdminClient()
    .from("challenge_devices")
    .update({ released_at: new Date().toISOString(), released_by: `equipo:${me.email}` })
    .eq("user_id", cuenta.id)
    .is("released_at", null)
    .select("id");
  if (error) return { tono: "bad", msg: fmt(c.errGeneric, { e: error.message }) };

  revalidatePath("/admin/challenges");
  const n = data?.length ?? 0;
  return n ? { tono: "ok", msg: fmt(c.releaseOk, { n, e: email }) } : { tono: "info", msg: fmt(c.releaseNone, { e: email }) };
}

/**
 * Da o quita a mano un challenge suelto (una fila de challenge_access sin
 * pedido). Quitar sólo borra el acceso suelto: si la persona tiene el pase,
 * lo sigue viendo por el pase.
 */
export async function concederChallenge(_prev: Resultado, formData: FormData): Promise<Resultado> {
  const { me, c, locale } = await contexto();
  if (!me) return { tono: "bad", msg: c.errForbidden };
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const slug = String(formData.get("challenge") ?? "");
  const accion = formData.get("accion") === "quitar" ? "quitar" : "dar";
  if (!email) return { tono: "bad", msg: c.errNoEmail };
  const ch = challengeBySlug(slug);
  if (!ch) return { tono: "bad", msg: c.errUnknownChallenge };
  const titulo = challengeTitle(ch, locale);

  const cuenta = await cuentaPorEmail(email);
  if (cuenta.error) return { tono: "bad", msg: fmt(c.errGeneric, { e: cuenta.error }) };
  if (!cuenta.id) return { tono: "bad", msg: fmt(c.errUnknownEmail, { e: email }) };

  const admin = createAdminClient();
  if (accion === "dar") {
    const { error } = await admin
      .from("challenge_access")
      .upsert({ user_id: cuenta.id, challenge: slug, order_id: null }, { onConflict: "user_id,challenge" });
    if (error) return { tono: "bad", msg: fmt(c.errGeneric, { e: error.message }) };
    revalidatePath("/admin/challenges");
    return { tono: "ok", msg: fmt(isFreeChallenge(slug) ? c.grantFreeNote : c.grantOkGive, { c: titulo, e: email }) };
  }

  const { data, error } = await admin.from("challenge_access").delete().eq("user_id", cuenta.id).eq("challenge", slug).select("challenge");
  if (error) return { tono: "bad", msg: fmt(c.errGeneric, { e: error.message }) };
  revalidatePath("/admin/challenges");
  return data?.length
    ? { tono: "ok", msg: fmt(c.grantOkRemove, { c: titulo, e: email }) }
    : { tono: "info", msg: fmt(c.grantNotOwned, { c: titulo, e: email }) };
}
