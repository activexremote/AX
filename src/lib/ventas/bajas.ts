import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import { leerTokenBaja } from "@/lib/ventas/plantilla";

const UUID = /^[0-9a-f-]{36}$/i;

/**
 * Da de baja de los correos comerciales al dueño del token. Idempotente.
 * `emailId` (el &e= del enlace) dice qué correo la trajo: sólo cuenta si ese
 * correo es de la misma persona.
 */
export async function darDeBaja(token: string, source: string, emailId?: string | null): Promise<boolean> {
  const email = leerTokenBaja(token);
  if (!email) return false;
  const admin = createAdminClient();
  let id: string | null = null;
  if (emailId && UUID.test(emailId)) {
    const { data } = await admin.from("sales_emails").select("id, email").eq("id", emailId).maybeSingle();
    if (data && (data.email as string).trim().toLowerCase() === email) id = data.id as string;
  }
  const { error } = await admin.from("marketing_optouts").upsert({ email, source, email_id: id }, { onConflict: "email", ignoreDuplicates: true });
  if (!error && id) await admin.from("sales_emails").update({ unsubscribed_at: new Date().toISOString() }).eq("id", id).is("unsubscribed_at", null);
  return !error;
}

/** Vuelve a darle de alta (si se arrepiente en la misma página). */
export async function deshacerBaja(token: string): Promise<boolean> {
  const email = leerTokenBaja(token);
  if (!email) return false;
  const admin = createAdminClient();
  const { data } = await admin.from("marketing_optouts").select("email_id").eq("email", email).maybeSingle();
  const { error } = await admin.from("marketing_optouts").delete().eq("email", email);
  if (!error && data?.email_id) await admin.from("sales_emails").update({ unsubscribed_at: null }).eq("id", data.email_id);
  return !error;
}
