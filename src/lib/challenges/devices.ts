import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { PASSES, type PassPlan } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Dispositivos del pase
//
//  El pase de 79,99 € abre UN dispositivo, el ordenador; el de 99,99 €, un
//  ordenador y un móvil. Se aplica al pase y no al challenge suelto: es la
//  suscripción la que se presta a compartir una cuenta entre varios.
//
//  Cómo se reconoce un dispositivo: una cookie propia, `axr_dev`, que se pone
//  la primera vez que abre un vídeo. Cerrar sesión no la borra, así que
//  entrar y salir no gasta huecos. Borrar las cookies o cambiar de navegador
//  sí cuenta como otro dispositivo: para eso está «cambiar de dispositivo»
//  (una vez cada 30 días el alumno, siempre el equipo).
//
//  La IP se guarda en cada visita para auditar, pero no decide el acceso (ver
//  la migración 0045): bloquear por IP echaría a quien paga cada vez que pasa
//  del wifi a los datos.
// ══════════════════════════════════════════════════════════

export const DEVICE_COOKIE = "axr_dev";
export const RELEASE_EVERY_DAYS = 30;

export type DeviceKind = "pc" | "movil";

export type DeviceRow = {
  id: string;
  device_id: string;
  kind: DeviceKind;
  user_agent: string | null;
  last_ip: string | null;
  first_seen_at: string;
  last_seen_at: string;
  released_at: string | null;
  released_by: string | null;
};

export type DeviceCheck =
  | { ok: true; kind: DeviceKind }
  | {
      ok: false;
      kind: DeviceKind;
      /** no_mobile: su pase no incluye móvil. taken: el hueco lo ocupa otro. */
      reason: "no_mobile" | "taken";
      plan: PassPlan;
      /** El dispositivo que ocupa el hueco, para que lo reconozca. */
      holder: { label: string; lastSeen: string } | null;
      /** Desde cuándo puede liberar él mismo el hueco (null: ya puede). */
      releaseFrom: string | null;
    };

/** Móvil o tablet = 'movil'; el resto, ordenador. */
export function kindFromUA(ua: string): DeviceKind {
  return /Mobi|Android|iPhone|iPad|iPod|Tablet|Silk|Kindle/i.test(ua) ? "movil" : "pc";
}

/** «Chrome · macOS»: lo justo para que alguien reconozca su equipo. */
export function deviceLabel(ua: string | null): string {
  if (!ua) return "Dispositivo desconocido";
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Navegador";
  const os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "macOS" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "";
  return os ? `${browser} · ${os}` : browser;
}

async function lastSelfRelease(userId: string): Promise<Date | null> {
  const { data } = await createAdminClient()
    .from("challenge_devices")
    .select("released_at")
    .eq("user_id", userId)
    .eq("released_by", "alumno")
    .order("released_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data?.released_at ? new Date(data.released_at) : null;
}

function releaseFromDate(last: Date | null): string | null {
  if (!last) return null;
  const next = new Date(last.getTime() + RELEASE_EVERY_DAYS * 86_400_000);
  return next.getTime() > Date.now() ? next.toISOString() : null;
}

/**
 * ¿Puede este dispositivo abrir el pase? Si es nuevo y hay hueco, lo ocupa.
 * Idempotente: el mismo dispositivo vuelve a entrar siempre.
 */
export async function claimDevice(input: {
  userId: string;
  plan: PassPlan;
  deviceId: string;
  ua: string;
  ip: string | null;
}): Promise<DeviceCheck> {
  const admin = createAdminClient();
  const kind = kindFromUA(input.ua);
  const limits = Object.values(PASSES).find((p) => p.plan === input.plan)?.devices ?? { pc: 1, movil: 0 };

  const { data } = await admin
    .from("challenge_devices")
    .select("*")
    .eq("user_id", input.userId)
    .is("released_at", null);
  const active = (data ?? []) as DeviceRow[];

  // Ya es uno de los suyos: se apunta la visita y adelante.
  const mine = active.find((d) => d.device_id === input.deviceId);
  // Un móvil registrado con el pase PC + móvil deja de valer si el pase baja
  // al de sólo PC: el registro se conserva, pero ya no abre nada.
  if (mine && limits[mine.kind] === 0) {
    return { ok: false, kind: mine.kind, reason: "no_mobile", plan: input.plan, holder: null, releaseFrom: null };
  }
  if (mine) {
    await admin
      .from("challenge_devices")
      .update({ last_seen_at: new Date().toISOString(), last_ip: input.ip, user_agent: input.ua })
      .eq("id", mine.id);
    return { ok: true, kind: mine.kind };
  }

  const used = active.filter((d) => d.kind === kind);
  if (used.length < limits[kind]) {
    const { error } = await admin.from("challenge_devices").insert({
      user_id: input.userId,
      device_id: input.deviceId,
      kind,
      user_agent: input.ua,
      first_ip: input.ip,
      last_ip: input.ip,
    });
    if (!error) return { ok: true, kind };
    // Dos pestañas a la vez registrando el mismo equipo: la otra ya lo hizo.
    const again = await admin
      .from("challenge_devices")
      .select("id")
      .eq("user_id", input.userId)
      .eq("device_id", input.deviceId)
      .is("released_at", null)
      .maybeSingle();
    if (again.data) return { ok: true, kind };
  }

  const holder = used.sort((a, b) => b.last_seen_at.localeCompare(a.last_seen_at))[0];
  return {
    ok: false,
    kind,
    reason: limits[kind] === 0 ? "no_mobile" : "taken",
    plan: input.plan,
    holder: holder ? { label: deviceLabel(holder.user_agent), lastSeen: holder.last_seen_at } : null,
    releaseFrom: releaseFromDate(await lastSelfRelease(input.userId)),
  };
}

/**
 * El alumno cambia de equipo: libera el hueco de esa clase para que lo ocupe
 * el dispositivo desde el que lo pide. Una vez cada 30 días; si no, sería un
 * pase compartido con un clic de por medio.
 */
export async function releaseForSelf(userId: string, kind: DeviceKind): Promise<{ ok: true } | { ok: false; releaseFrom: string }> {
  const from = releaseFromDate(await lastSelfRelease(userId));
  if (from) return { ok: false, releaseFrom: from };
  await createAdminClient()
    .from("challenge_devices")
    .update({ released_at: new Date().toISOString(), released_by: "alumno" })
    .eq("user_id", userId)
    .eq("kind", kind)
    .is("released_at", null);
  return { ok: true };
}

/** El equipo libera todos los dispositivos de alguien (soporte). */
export async function releaseAllForStaff(userId: string, who: string) {
  await createAdminClient()
    .from("challenge_devices")
    .update({ released_at: new Date().toISOString(), released_by: `equipo:${who}` })
    .eq("user_id", userId)
    .is("released_at", null);
}
