import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { leerTokenBaja } from "@/lib/ventas/plantilla";

/** Da de baja de los correos comerciales al dueño del token. Idempotente. */
export async function darDeBaja(token: string, source: string): Promise<boolean> {
  const email = leerTokenBaja(token);
  if (!email) return false;
  const { error } = await createAdminClient().from("marketing_optouts").upsert({ email, source }, { onConflict: "email", ignoreDuplicates: true });
  return !error;
}

/** Vuelve a darle de alta (si se arrepiente en la misma página). */
export async function deshacerBaja(token: string): Promise<boolean> {
  const email = leerTokenBaja(token);
  if (!email) return false;
  const { error } = await createAdminClient().from("marketing_optouts").delete().eq("email", email);
  return !error;
}
