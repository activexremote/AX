"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getLocale } from "@/lib/i18n/server";
import { notify } from "@/lib/slack/notify";
import { validateEmail, validateName, validatePhone } from "@/lib/leads/validate";
import { upsertZohoLead, type LeadOrigin } from "@/lib/zoho/crm";

// ══════════════════════════════════════════════════════════
//  «Quiero que me llame un agente», desde las landings de anuncios
//
//  Tres campos (nombre, teléfono, email) en vez de los cinco del formulario
//  del programa: en el móvil, cada campo de más es gente que se va. Va a la
//  misma tabla `leads`, a Zoho y a Slack, con la landing en las notas para
//  que quien llame sepa de qué viene.
// ══════════════════════════════════════════════════════════

export type LlamadaResult = { ok: true } | { error: "bad_name" | "bad_email" | "bad_phone" | "too_many" | "db" };

const MAX_POR_DIA = 5;

export async function pedirLlamada(input: {
  name: string;
  phone: string;
  email: string;
  /** La landing: «challenge cv-ats», «empleo», «chatbots», «remoteandtalent». */
  interes: string;
  origin: LeadOrigin;
  /** Campo trampa: una persona lo deja vacío. */
  website?: string;
  /** Milisegundos desde que se abrió el formulario. */
  ms?: number;
}): Promise<LlamadaResult> {
  // Bots: se les dice que sí y no se guarda nada.
  if (input.website || (typeof input.ms === "number" && input.ms < 1500)) return { ok: true };

  const nombre = validateName(String(input.name ?? ""));
  if (!nombre) return { error: "bad_name" };
  const email = validateEmail(String(input.email ?? ""));
  if (!email) return { error: "bad_email" };
  const phone = validatePhone(String(input.phone ?? ""));
  if (!phone) return { error: "bad_phone" };

  const interes = String(input.interes ?? "").replace(/[^\w\s:·-]/g, "").slice(0, 80);
  const origin: LeadOrigin = {};
  for (const [k, v] of Object.entries(input.origin ?? {})) {
    const limpio = String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 255);
    if (limpio) origin[k as keyof LeadOrigin] = limpio;
  }

  const [firstName, ...resto] = nombre.split(" ");
  const lastName = resto.join(" ");
  const locale = await getLocale();
  const admin = createAdminClient();

  const desdeAyer = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await admin.from("leads").select("id", { count: "exact", head: true }).eq("email", email).gte("created_at", desdeAyer);
  if ((count ?? 0) >= MAX_POR_DIA) return { error: "too_many" };

  const notas = `Pide que le llame un agente · landing de anuncios: ${interes}`;
  const { data: fila, error } = await admin
    .from("leads")
    .insert({ first_name: firstName, last_name: lastName, email, phone, city: "", courses: [], locale, notes: notas })
    .select("id")
    .single();
  if (error) {
    console.error(`[oferta] no se pudo guardar el lead ${email}: ${error.message}`);
    return { error: "db" };
  }

  try {
    const zohoId = await upsertZohoLead({
      firstName,
      lastName,
      email,
      phone,
      city: "",
      courses: [`45 MIN CHALLENGES · ${interes}`],
      locale,
      origin,
    });
    if (zohoId && fila?.id) await admin.from("leads").update({ zoho_lead_id: zohoId }).eq("id", fila.id);
  } catch (e) {
    console.error(`[zoho] fallo guardando el lead ${email}: ${(e as Error).message}`);
  }

  try {
    await notify({
      event: "lead_created",
      title: "Quiere que le llame un agente (landing de anuncios)",
      lines: [
        `*Nombre:* ${nombre}`,
        `*Teléfono:* ${phone}`,
        `*Email:* ${email}`,
        `*Landing:* ${interes}`,
        `*Origen:* ${[origin.source, origin.medium, origin.campaign].filter(Boolean).join(" / ") || "directo"}`,
      ],
    });
  } catch {
    // El lead ya está guardado: Slack no puede tumbar el envío.
  }

  return { ok: true };
}
