"use server";

import { revalidatePath } from "next/cache";

import { enviarCorreo } from "@/lib/correo/envio";
import { getCurrentProfile } from "@/lib/data/profile";
import { createAdminClient } from "@/lib/supabase/admin";
import { FLUJOS, type FlujoId } from "@/lib/ventas/flujos";
import { ejemplo, vueltaVentas } from "@/lib/ventas/motor";
import { ejemploNewsletter, vueltaNewsletter } from "@/lib/newsletter/motor";
import { challengeBySlug } from "@/lib/challenges/catalog";

export type Resultado = { tono: "ok" | "bad" | "info"; msg: string } | null;

async function admin() {
  const me = await getCurrentProfile();
  return me?.role === "administrador" ? me : null;
}

/** Enciende o apaga un flujo (o «todo», el interruptor general). */
export async function cambiarFlujo(formData: FormData) {
  const me = await admin();
  if (!me) return;
  const flow = String(formData.get("flow") ?? "");
  if (flow !== "todo" && flow !== "newsletter" && !(flow in FLUJOS)) return;
  const enabled = formData.get("enabled") === "1";
  await createAdminClient().from("sales_flow_settings").upsert({ flow, enabled, updated_at: new Date().toISOString(), updated_by: me.id }, { onConflict: "flow" });
  revalidatePath("/admin/ventas-automaticas");
}

/** Me manda a mí un ejemplo de un paso de un flujo. */
export async function enviarmePrueba(_p: Resultado, formData: FormData): Promise<Resultado> {
  const me = await admin();
  if (!me?.email) return { tono: "bad", msg: "Sólo administración." };
  const flow = String(formData.get("flow") ?? "") as FlujoId;
  const paso = Number(formData.get("paso") ?? 0);
  const locale = formData.get("locale") === "en" ? "en" : "es";
  if (!(flow in FLUJOS)) return { tono: "bad", msg: "Flujo desconocido." };
  const p = ejemplo(flow, paso, locale);
  const r = await enviarCorreo({ to: me.email, subject: `[Prueba] ${p.subject}`, html: p.html, text: p.text });
  return r.ok ? { tono: "ok", msg: `Enviado a ${me.email}.` } : { tono: "bad", msg: r.error };
}

/** Qué saldría ahora mismo, sin mandar nada. */
export async function simular(): Promise<Resultado> {
  if (!(await admin())) return { tono: "bad", msg: "Sólo administración." };
  const r = await vueltaVentas({ soloSimular: true });
  const n = r.plan?.length ?? 0;
  if (!n) return { tono: "info", msg: "Ahora mismo no saldría ningún correo: nadie está en un paso pendiente." };
  const porFlujo = new Map<string, number>();
  for (const x of r.plan ?? []) porFlujo.set(x.flujo, (porFlujo.get(x.flujo) ?? 0) + 1);
  return { tono: "info", msg: `Saldrían ${n} correos: ${[...porFlujo].map(([f, k]) => `${FLUJOS[f as FlujoId].titulo.es} (${k})`).join(", ")}.` };
}

/** Me manda a mí la newsletter de un challenge, tal como le llegaría a un alumno. */
export async function enviarmeNewsletter(_p: Resultado, formData: FormData): Promise<Resultado> {
  const me = await admin();
  if (!me?.email) return { tono: "bad", msg: "Sólo administración." };
  const slug = String(formData.get("slug") ?? "");
  const locale = formData.get("locale") === "en" ? "en" : "es";
  const pase = formData.get("pase") === "1";
  const p = ejemploNewsletter(challengeBySlug(slug) ? slug : null, locale, pase);
  const r = await enviarCorreo({ to: me.email, subject: `[Prueba] ${p.subject}`, html: p.html, text: p.text });
  return r.ok ? { tono: "ok", msg: `Enviada a ${me.email}.` } : { tono: "bad", msg: r.error };
}

/** A quién le tocaría hoy y con qué challenge, sin mandar nada. */
export async function simularNewsletter(): Promise<Resultado> {
  if (!(await admin())) return { tono: "bad", msg: "Sólo administración." };
  const r = await vueltaNewsletter({ soloSimular: true });
  const m = r.muestra ?? [];
  if (!m.length) return { tono: "info", msg: `Hoy no queda nadie por recibirla (ya la tienen ${r.yaHoy}; saltados por otro correo reciente: ${r.saltados}).` };
  const cuenta = new Map<string, number>();
  for (const x of m) cuenta.set(x.slug, (cuenta.get(x.slug) ?? 0) + 1);
  const top = [...cuenta].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([s, k]) => `${challengeBySlug(s)?.title ?? s} (${k})`);
  return { tono: "info", msg: `Hoy la recibirían ${m.length} personas (ya la tienen ${r.yaHoy}; saltados por otro correo reciente: ${r.saltados}). Challenges: ${top.join(" · ")}.` };
}
