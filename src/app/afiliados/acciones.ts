"use server";

import { revalidatePath } from "next/cache";

import { afiliadoDe, darDeAlta } from "@/lib/afiliados/datos";
import { getCurrentProfile } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";

export type Estado = { ok?: boolean; error?: string } | null;

/** Alta en el programa: hay que aceptar las condiciones. */
export async function unirme(_p: Estado, formData: FormData): Promise<Estado> {
  const me = await getCurrentProfile();
  if (!me) return { error: "sesion" };
  if (formData.get("acepto") !== "1") return { error: "condiciones" };
  const af = await darDeAlta(me.id, me.full_name || me.email || "ax");
  if (!af) return { error: "db" };
  revalidatePath("/afiliados");
  return { ok: true };
}

/** Datos de cobro del propio afiliado. */
export async function guardarCobro(_p: Estado, formData: FormData): Promise<Estado> {
  const me = await getCurrentProfile();
  if (!me) return { error: "sesion" };
  const af = await afiliadoDe(me.id);
  if (!af) return { error: "noafiliado" };
  const txt = (k: string, max = 120) => String(formData.get(k) ?? "").trim().slice(0, max) || null;
  const metodo = formData.get("payout_method") === "paypal" ? "paypal" : "transferencia";
  const { error } = await createAdminClient()
    .from("affiliates")
    .update({
      payout_method: metodo,
      payout_name: txt("payout_name"),
      payout_account: txt("payout_account", 80),
      payout_tax_id: txt("payout_tax_id", 40),
      payout_country: txt("payout_country", 60),
      updated_at: new Date().toISOString(),
    })
    .eq("id", af.id);
  if (error) return { error: "db" };
  revalidatePath("/afiliados");
  return { ok: true };
}
