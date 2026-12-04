"use server";

import { revalidatePath } from "next/cache";

import { trimestre } from "@/lib/afiliados/config";
import { getCurrentProfile } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";

async function admin() {
  const me = await getCurrentProfile();
  return me?.role === "administrador" ? me : null;
}

const RUTA = "/admin/afiliados";

/** Tasas, mínimo, días de espera y duración de la cookie. */
export async function guardarAjustes(formData: FormData) {
  if (!(await admin())) return;
  const num = (k: string, min: number, max: number) => {
    const v = Number(String(formData.get(k) ?? "").replace(",", "."));
    return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : null;
  };
  const patch = {
    enabled: formData.get("enabled") === "1",
    first_rate: num("first_rate", 0, 90),
    renewal_rate: num("renewal_rate", 0, 90),
    renewal_months: num("renewal_months", 0, 120),
    min_payout_cents: (() => {
      const e = num("min_payout_eur", 0, 100000);
      return e === null ? null : Math.round(e * 100);
    })(),
    hold_days: num("hold_days", 0, 180),
    cookie_days: num("cookie_days", 1, 365),
  };
  const limpio = Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== null));
  await createAdminClient().from("affiliate_settings").update({ ...limpio, updated_at: new Date().toISOString() }).eq("id", 1);
  revalidatePath(RUTA);
}

/**
 * Marca como pagado todo lo disponible de un afiliado: crea el pago y
 * enlaza sus comisiones. La transferencia la hace el equipo fuera.
 */
export async function marcarPagado(formData: FormData) {
  const me = await admin();
  if (!me) return;
  const id = String(formData.get("affiliate_id") ?? "");
  const referencia = String(formData.get("reference") ?? "").trim().slice(0, 120) || null;
  const db = createAdminClient();
  const { data: filas } = await db
    .from("affiliate_commissions")
    .select("id, amount_cents")
    .eq("affiliate_id", id)
    .eq("status", "pendiente")
    .lte("available_at", new Date().toISOString());
  const total = (filas ?? []).reduce((s, f) => s + Number(f.amount_cents), 0);
  if (!filas?.length || total <= 0) return;
  const { data: pago, error } = await db
    .from("affiliate_payouts")
    .insert({ affiliate_id: id, amount_cents: total, period: trimestre(new Date(Date.now() - 20 * 86400_000)), reference: referencia, created_by: me.id })
    .select("id")
    .single();
  if (error || !pago) return;
  await db
    .from("affiliate_commissions")
    .update({ status: "pagada", payout_id: pago.id })
    .in("id", filas.map((f) => f.id));
  revalidatePath(RUTA);
}

export async function anularComision(formData: FormData) {
  if (!(await admin())) return;
  const id = String(formData.get("id") ?? "");
  const motivo = String(formData.get("motivo") ?? "").trim().slice(0, 200) || "Anulada por el equipo";
  await createAdminClient().from("affiliate_commissions").update({ status: "anulada", void_reason: motivo }).eq("id", id).eq("status", "pendiente");
  revalidatePath(RUTA);
}

export async function cambiarEstado(formData: FormData) {
  if (!(await admin())) return;
  const id = String(formData.get("affiliate_id") ?? "");
  const status = formData.get("status") === "bloqueado" ? "bloqueado" : "activo";
  await createAdminClient().from("affiliates").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  revalidatePath(RUTA);
}
