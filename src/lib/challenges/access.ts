import "server-only";

import { getCurrentProfile } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";
import { PASSES, PASS_COURSE, type PassPlan, isFreeChallenge } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Quién puede ver qué challenge
//
//  Tres caminos, en este orden:
//    · equipo (administración y profesorado): todo, siempre;
//    · pase: matrícula activa en 'challenges' (la suscripción al corriente);
//    · compra: una fila en challenge_access para ese challenge.
//
//  Se consulta con la service role y filtrando por el id de la sesión: así
//  funciona aunque la migración de RLS no esté aplicada todavía, y el id no
//  viene del navegador sino del token verificado.
// ══════════════════════════════════════════════════════════

export type Via = "equipo" | "pase" | "compra" | "gratis";

export type MyChallenges = {
  signedIn: boolean;
  email: string | null;
  /** Pase al corriente (o equipo): abre todos. */
  pass: boolean;
  staff: boolean;
  /** Slugs comprados sueltos. */
  owned: string[];
  /** Qué pase tiene (cuántos dispositivos abre). Null sin pase o si es equipo. */
  passPlan: PassPlan | null;
};

export async function getMyChallenges(): Promise<MyChallenges> {
  const profile = await getCurrentProfile();
  if (!profile) return { signedIn: false, email: null, pass: false, staff: false, owned: [], passPlan: null };
  return challengesDeCuenta(profile);
}

/**
 * Lo que tiene la cuenta de un email, sin que haya iniciado sesión: para no
 * cobrarle otra vez a quien compra como invitado algo que ya tiene. Null si
 * ese email no tiene cuenta. `signedIn` va a true: es lo que tendría al entrar.
 */
export async function challengesPorEmail(email: string): Promise<MyChallenges | null> {
  const lower = email.trim().toLowerCase();
  if (!lower) return null;
  const { data } = await createAdminClient().from("profiles").select("id, role, email").eq("email", lower).maybeSingle();
  return data ? challengesDeCuenta(data as { id: string; role: string; email: string | null }) : null;
}

async function challengesDeCuenta(profile: { id: string; role: string; email: string | null }): Promise<MyChallenges> {
  const staff = profile.role === "administrador" || profile.role === "profesor";
  const admin = createAdminClient();
  const [pase, compras, pedido] = await Promise.all([
    admin
      .from("enrollments")
      .select("active")
      .eq("user_id", profile.id)
      .eq("course", PASS_COURSE)
      .maybeSingle(),
    admin.from("challenge_access").select("challenge").eq("user_id", profile.id),
    // El pase vivo más reciente dice cuántos dispositivos tiene.
    admin
      .from("orders")
      .select("offer")
      .eq("user_id", profile.id)
      .in("offer", Object.keys(PASSES))
      .eq("status", "suscrito")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  const active = Boolean(pase.data?.active);

  return {
    signedIn: true,
    email: profile.email,
    staff,
    pass: staff || active,
    owned: (compras.data ?? []).map((r: { challenge: string }) => r.challenge),
    // Matrícula activa sin pedido «suscrito» (dada a mano desde el panel, o un
    // cobro reintentándose): se trata como el pase básico, el de un PC.
    passPlan: staff || !active ? null : PASSES[pedido.data?.offer ?? ""]?.plan ?? "pc",
  };
}

/** Por qué vía ve esta persona este challenge, o null si no lo tiene. */
export function viaFor(mine: MyChallenges, slug: string): Via | null {
  if (mine.staff) return "equipo";
  if (mine.owned.includes(slug)) return "compra";
  if (mine.pass) return "pase";
  // El gratuito: basta con tener cuenta.
  if (mine.signedIn && isFreeChallenge(slug)) return "gratis";
  return null;
}

/** Abre un challenge suelto. Idempotente: Stripe reintenta los eventos. */
export async function grantChallenge(userId: string, slug: string, orderId: string) {
  const admin = createAdminClient();
  const { error } = await admin
    .from("challenge_access")
    .upsert({ user_id: userId, challenge: slug, order_id: orderId }, { onConflict: "user_id,challenge" });
  // Se lanza para que el webhook devuelva 500 y Stripe reintente: el pago
  // está cobrado y sin esta fila la persona no ve lo que ha pagado.
  if (error) throw new Error(`challenge_access ${slug}: ${error.message}`);
}
