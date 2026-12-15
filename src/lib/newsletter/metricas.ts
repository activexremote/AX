import "server-only";

import { challengeBySlug } from "@/lib/challenges/catalog";
import { correoListo, getMailSettings } from "@/lib/correo/envio";
import { FLUJO, madrid, vueltaNewsletter } from "@/lib/newsletter/motor";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Las cifras de la newsletter, para /admin/newsletter
//
//  Cada envío es una fila de sales_emails (flujo «newsletter»). De ahí:
//   · enviada o con error (y el error),
//   · abierta: el píxel (/v/<id>/abierto) o un clic. Sólo se mide desde
//     APERTURAS_DESDE, que es cuando el píxel entró en el correo,
//   · clics: cada uno, con su ruta (sales_email_clicks), para saber qué
//     challenge atrae,
//   · empezó un challenge: tras su clic, en los 3 días siguientes, abrió un
//     challenge en el campus (challenge_views),
//   · compra: la del motor de ventas (la última newsletter o correo en los 14
//     días anteriores a la compra),
//   · baja: con el id del correo en el enlace; las de antes de eso, a la
//     última newsletter que recibió en los 14 días anteriores.
// ══════════════════════════════════════════════════════════

const DIA = 86_400_000;
/** Desde cuándo lleva píxel la newsletter (16 dic. 2026, 00:00 en Madrid). */
export const APERTURAS_DESDE = "2026-12-15T23:00:00Z";

type Fila = {
  id: string;
  email: string;
  user_id: string | null;
  status: string;
  error: string | null;
  ref: string;
  sent_at: string;
  opened_at: string | null;
  opens: number | null;
  clicked_at: string | null;
  clicks: number | null;
  converted_order_id: string | null;
  converted_cents: number | null;
  unsubscribed_at: string | null;
  meta: { slug?: string; rel?: string[] } | null;
  subject: string;
};

/** Un periodo en días de Madrid, los dos incluidos (AAAA-MM-DD). */
export type Rango = { desde: string; hasta: string };

/** Suma días a un AAAA-MM-DD. */
export function masDias(dia: string, n: number): string {
  const d = new Date(`${dia}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

async function todas<T>(q: (desde: number, hasta: number) => PromiseLike<{ data: T[] | null; error?: unknown }>): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; ; i += 1000) {
    const { data } = await q(i, i + 999);
    out.push(...(data ?? []));
    if (!data || data.length < 1000) return out;
  }
}

export type Envio = {
  id: string;
  email: string;
  dia: string;
  sentAt: string;
  ok: boolean;
  error: string | null;
  principal: string | null;
  rel: string[];
  asunto: string;
  medibleApertura: boolean;
  abierto: boolean;
  aperturas: number;
  clic: boolean;
  clics: number;
  rutas: string[];
  empezo: string | null;
  compra: number | null;
  baja: boolean;
};

export type Embudo = { enviados: number; errores: number; medibles: number; abiertos: number; clics: number; clicsTotales: number; empezaron: number; compras: number; ingresos: number; bajas: number };

export type Dia = Embudo & { dia: string };

export type PorChallenge = { slug: string; titulo: string; principal: number; clicPrincipal: number; clicsHacia: number; empezaron: number; compras: number; ingresos: number };

export type Metricas = {
  rango: Rango;
  embudo: Embudo;
  porDia: Dia[];
  porChallenge: PorChallenge[];
  envios: Envio[];
  bajas: { email: string; at: string; source: string; deNewsletter: boolean }[];
  hoy: null | { dia: string; enviados: number; errores: number; pendientes: number; saltados: number; ultima: string | null; encendida: boolean; correo: boolean; enHorario: boolean };
};

const vacio = (): Embudo => ({ enviados: 0, errores: 0, medibles: 0, abiertos: 0, clics: 0, clicsTotales: 0, empezaron: 0, compras: 0, ingresos: 0, bajas: 0 });

function sumar(e: Embudo, x: Envio) {
  if (!x.ok) {
    e.errores++;
    return;
  }
  e.enviados++;
  if (x.medibleApertura) {
    e.medibles++;
    if (x.abierto) e.abiertos++;
  }
  if (x.clic) e.clics++;
  e.clicsTotales += x.clics;
  if (x.empezo) e.empezaron++;
  if (x.compra != null) {
    e.compras++;
    e.ingresos += x.compra;
  }
  if (x.baja) e.bajas++;
}

/** El primer día con newsletter (para «Todo»). */
export async function primerDia(): Promise<string | null> {
  const { data } = await createAdminClient().from("sales_emails").select("ref").eq("flow", FLUJO).order("ref").limit(1).maybeSingle();
  return (data?.ref as string | undefined) ?? null;
}

export async function metricasNewsletter(rango: Rango, locale: "es" | "en", opts: { hoy?: boolean } = {}): Promise<Metricas> {
  const admin = createAdminClient();
  // Margen de un día por la hora de Madrid; lo fino se filtra por el día de cada fila.
  const desde = `${masDias(rango.desde, -1)}T00:00:00Z`;
  const enRango = (iso: string) => {
    const d = madrid(new Date(iso).getTime()).dia;
    return d >= rango.desde && d <= rango.hasta;
  };
  const [filas, optouts, ajustes, correo, hoyPlan] = await Promise.all([
    todas<Fila>((a, b) =>
      admin
        .from("sales_emails")
        .select("id, email, user_id, status, error, ref, subject, sent_at, opened_at, opens, clicked_at, clicks, converted_order_id, converted_cents, unsubscribed_at, meta")
        .eq("flow", FLUJO)
        .gte("ref", rango.desde)
        .lte("ref", rango.hasta)
        .order("sent_at", { ascending: false })
        .range(a, b),
    ),
    todas<{ email: string; created_at: string; source: string; email_id: string | null }>((a, b) => admin.from("marketing_optouts").select("email, created_at, source, email_id").order("created_at", { ascending: false }).range(a, b)),
    admin.from("sales_flow_settings").select("flow, enabled"),
    getMailSettings(),
    opts.hoy ? vueltaNewsletter({ soloSimular: true }).catch(() => null) : Promise.resolve(null),
  ]);

  const ids = filas.map((f) => f.id);
  const usuarios = [...new Set(filas.map((f) => f.user_id).filter((u): u is string => Boolean(u)))];
  const clics: { email_id: string; ruta: string; slug: string | null; at: string }[] = [];
  const vistas: { user_id: string; challenge: string; started_at: string }[] = [];
  for (let i = 0; i < ids.length; i += 200) {
    const { data } = await admin.from("sales_email_clicks").select("email_id, ruta, slug, at").in("email_id", ids.slice(i, i + 200)).limit(5000);
    clics.push(...((data ?? []) as typeof clics));
  }
  for (let i = 0; i < usuarios.length; i += 200) {
    const { data } = await admin.from("challenge_views").select("user_id, challenge, started_at, via").in("user_id", usuarios.slice(i, i + 200)).neq("via", "equipo").gte("started_at", desde).limit(5000);
    vistas.push(...((data ?? []) as typeof vistas));
  }

  const clicsDe = new Map<string, typeof clics>();
  for (const c of clics) clicsDe.set(c.email_id, [...(clicsDe.get(c.email_id) ?? []), c]);

  // Bajas sin id de correo (de antes del enlace nuevo): a la última newsletter de los 14 días anteriores.
  const bajaDe = new Set(filas.filter((f) => f.unsubscribed_at).map((f) => f.id));
  const low = (s: string) => s.trim().toLowerCase();
  const porEmail = new Map<string, Fila[]>();
  for (const f of filas) if (f.status === "enviado") porEmail.set(low(f.email), [...(porEmail.get(low(f.email)) ?? []), f]);
  const bajas: Metricas["bajas"] = [];
  for (const o of optouts) {
    let deNewsletter = false;
    if (o.email_id) deNewsletter = filas.some((f) => f.id === o.email_id) || bajaDe.has(o.email_id);
    else {
      const t = new Date(o.created_at).getTime();
      const previa = (porEmail.get(low(o.email)) ?? []).find((f) => new Date(f.sent_at).getTime() <= t && t - new Date(f.sent_at).getTime() < 14 * DIA);
      if (previa) {
        bajaDe.add(previa.id);
        deNewsletter = true;
      }
    }
    if (enRango(o.created_at)) bajas.push({ email: o.email, at: o.created_at, source: o.source, deNewsletter });
  }

  const envios: Envio[] = filas.map((f) => {
    const cs = (clicsDe.get(f.id) ?? []).sort((a, b) => a.at.localeCompare(b.at));
    const primerClic = f.clicked_at ? new Date(f.clicked_at).getTime() : null;
    const empezo =
      primerClic && f.user_id
        ? vistas.find((v) => v.user_id === f.user_id && new Date(v.started_at).getTime() >= primerClic - 60_000 && new Date(v.started_at).getTime() - primerClic < 3 * DIA)?.challenge ?? null
        : null;
    return {
      id: f.id,
      email: f.email,
      dia: f.ref || madrid(new Date(f.sent_at).getTime()).dia,
      sentAt: f.sent_at,
      ok: f.status === "enviado",
      error: f.status === "enviado" ? null : f.error,
      principal: f.meta?.slug ?? null,
      rel: f.meta?.rel ?? [],
      asunto: f.subject,
      medibleApertura: f.sent_at >= APERTURAS_DESDE || Boolean(f.opened_at),
      abierto: Boolean(f.opened_at || f.clicked_at),
      aperturas: f.opens ?? 0,
      clic: Boolean(f.clicked_at),
      clics: Math.max(f.clicks ?? 0, f.clicked_at ? 1 : 0, cs.length),
      rutas: [...new Set(cs.map((c) => c.slug ?? c.ruta))],
      empezo,
      compra: f.converted_order_id ? f.converted_cents ?? 0 : null,
      baja: bajaDe.has(f.id),
    };
  });

  const embudo = vacio();
  const dias_ = new Map<string, Dia>();
  for (const x of envios) {
    sumar(embudo, x);
    const d = dias_.get(x.dia) ?? { ...vacio(), dia: x.dia };
    sumar(d, x);
    dias_.set(x.dia, d);
  }

  const titulo = (slug: string) => {
    const c = challengeBySlug(slug);
    return c ? (locale === "en" ? c.title_en : c.title) : slug;
  };
  const ch = new Map<string, PorChallenge>();
  const fila = (slug: string) => ch.get(slug) ?? (ch.set(slug, { slug, titulo: titulo(slug), principal: 0, clicPrincipal: 0, clicsHacia: 0, empezaron: 0, compras: 0, ingresos: 0 }), ch.get(slug)!);
  for (const x of envios) {
    if (!x.ok) continue;
    if (x.principal) {
      const c = fila(x.principal);
      c.principal++;
      if (x.clic) c.clicPrincipal++;
      if (x.compra != null) {
        c.compras++;
        c.ingresos += x.compra;
      }
    }
    if (x.empezo) fila(x.empezo).empezaron++;
  }
  for (const c of clics) if (c.slug) fila(c.slug).clicsHacia++;

  const { dia, hora } = madrid();
  // Lo de hoy va aparte del periodo elegido: siempre es de hoy.
  const { data: hoyFilas } = opts.hoy
    ? await admin.from("sales_emails").select("status, sent_at").eq("flow", FLUJO).eq("ref", dia).limit(5000)
    : { data: [] as { status: string; sent_at: string }[] };
  const deHoy = ((hoyFilas ?? []) as { status: string; sent_at: string }[]).map((x) => ({ ok: x.status === "enviado", sentAt: x.sent_at }));
  const on = new Map(((ajustes.data ?? []) as { flow: string; enabled: boolean }[]).map((a) => [a.flow, a.enabled]));

  return {
    rango,
    embudo,
    porDia: [...dias_.values()].sort((a, b) => a.dia.localeCompare(b.dia)),
    porChallenge: [...ch.values()].sort((a, b) => b.clicsHacia + b.clicPrincipal - (a.clicsHacia + a.clicPrincipal) || b.principal - a.principal),
    envios,
    bajas,
    hoy: !opts.hoy ? null : {
      dia,
      enviados: deHoy.filter((x) => x.ok).length,
      errores: deHoy.filter((x) => !x.ok).length,
      pendientes: hoyPlan?.pendientes ?? 0,
      saltados: hoyPlan?.saltados ?? 0,
      ultima: deHoy.filter((x) => x.ok).map((x) => x.sentAt).sort().pop() ?? null,
      encendida: on.get(FLUJO) === true,
      correo: correoListo(correo),
      enHorario: hora >= 9 && hora < 21,
    },
  };
}
