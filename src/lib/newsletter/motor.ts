import "server-only";

import { GANCHOS } from "@/lib/banners/ganchos";
import {
  CHALLENGES,
  FREE_CHALLENGE,
  PASS_COURSE,
  challengeBySlug,
  isAvailable,
  isPassOffer,
  slugFromOffer,
  type Challenge,
} from "@/lib/challenges/catalog";
import { videoFor } from "@/lib/challenges/videos/index";
import { correoListo, enviarCorreo, getMailSettings } from "@/lib/correo/envio";
import { edicion } from "@/lib/newsletter/contenido";
import { pintarNewsletter } from "@/lib/newsletter/plantilla";
import { ordenEditorial, principalDeHoy, relacionados, type Historial, type Persona } from "@/lib/newsletter/seleccion";
import { ENTITY } from "@/app/legal/entity";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  La newsletter diaria de los 45 MIN CHALLENGES
//
//  pg_cron llama a /api/cron/newsletter cada 10 minutos (0052). En cada vuelta:
//   1. Si el interruptor («newsletter» en sales_flow_settings) está apagado,
//      o no es hora (de 9:00 a 21:00 en Madrid), no hace nada.
//   2. Da de alta en newsletter_challenges los challenges nuevos del
//      catálogo, con la fecha en que aparecen: así entran solos en la cola.
//   3. A cada alumno que todavía no la ha recibido hoy le elige su challenge
//      y sus tres relacionados (seleccion.ts), la monta con los precios de
//      ahora (contenido.ts) y la manda.
//   4. La anota en sales_emails (flujo «newsletter», ref = el día), con qué
//      challenge salió y cuáles abajo. El clic y la compra se atribuyen igual
//      que en las ventas automáticas.
//
//  Nunca al equipo ni a quien se ha dado de baja. Si ese día ya le ha llegado
//  un correo de las ventas automáticas en las últimas 20 horas, se le salta:
//  ese otro era más oportuno y con uno al día basta.
// ══════════════════════════════════════════════════════════

export const FLUJO = "newsletter";
const H = 3_600_000;
const DIA = 24 * H;
const POR_VUELTA = 80;
/** Por debajo del límite diario de Google Workspace (~2.000), dejando sitio a las ventas. */
const MAX_DIA = 1_400;
const HORA_DESDE = 9;
const HORA_HASTA = 21;
const PAGADO = new Set(["pagado", "suscrito", "en_plazos", "completado"]);

const low = (e: string | null | undefined) => (e ?? "").trim().toLowerCase();
const primero = (n: string | null | undefined) => (n ?? "").trim().split(/\s+/)[0] ?? "";

/** Fecha y hora en Madrid. */
export function madrid(ahora = Date.now()): { dia: string; hora: number } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(ahora))
      .map((x) => [x.type, x.value]),
  );
  return { dia: `${p.year}-${p.month}-${p.day}`, hora: Number(p.hour) };
}

/** Los challenges que pueden salir: disponibles y con vídeo de verdad. */
export function anunciables(): Challenge[] {
  return CHALLENGES.filter((c) => isAvailable(c) && videoFor(c.slug));
}

type Envio = { email: string; status: string; sent_at: string; flow: string; meta: { slug?: string; rel?: string[] } | null };

/** Supabase devuelve 1.000 filas como mucho por consulta: esto las trae todas. */
async function todas<T>(q: (desde: number, hasta: number) => PromiseLike<{ data: T[] | null }>): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; ; i += 1000) {
    const { data } = await q(i, i + 999);
    out.push(...(data ?? []));
    if (!data || data.length < 1000) return out;
  }
}

async function cargar() {
  const admin = createAdminClient();
  const hace = (d: number) => new Date(Date.now() - d * DIA).toISOString();
  const [ajustes, bajas, perfiles, pedidos, accesos, vistas, matriculas, envios, altas] = await Promise.all([
    admin.from("sales_flow_settings").select("flow, enabled"),
    todas<{ email: string }>((a, b) => admin.from("marketing_optouts").select("email").range(a, b)),
    todas<{ id: string; email: string; full_name: string | null; role: string }>((a, b) => admin.from("profiles").select("id, email, full_name, role").range(a, b)),
    todas<{ email: string | null; user_id: string | null; offer: string; status: string; locale: string | null; created_at: string }>((a, b) =>
      admin.from("orders").select("email, user_id, offer, status, locale, created_at").range(a, b),
    ),
    todas<{ user_id: string; challenge: string; order_id: string | null; created_at: string }>((a, b) => admin.from("challenge_access").select("user_id, challenge, order_id, created_at").range(a, b)),
    todas<{ user_id: string; challenge: string; completed_at: string | null; last_seen_at: string; via: string }>((a, b) =>
      admin.from("challenge_views").select("user_id, challenge, completed_at, last_seen_at, via").range(a, b),
    ),
    todas<{ user_id: string; course: string; active: boolean }>((a, b) => admin.from("enrollments").select("user_id, course, active").eq("course", PASS_COURSE).range(a, b)),
    todas<Envio>((a, b) => admin.from("sales_emails").select("email, status, sent_at, flow, meta").gte("sent_at", hace(200)).order("sent_at").range(a, b)),
    admin.from("newsletter_challenges").select("slug, first_seen_at"),
  ]);
  return {
    encendida: (ajustes.data ?? []).some((a) => a.flow === FLUJO && a.enabled),
    bajas: new Set(bajas.map((b) => low(b.email))),
    perfiles,
    pedidos,
    accesos,
    vistas: vistas.filter((v) => v.via !== "equipo"),
    matriculas,
    envios,
    altas: new Map((altas.data ?? []).map((a) => [a.slug as string, new Date(a.first_seen_at as string).getTime()])),
  };
}

type Datos = Awaited<ReturnType<typeof cargar>>;

/** Da de alta los challenges que aún no estaban en la cola (la primera vez, todos como antiguos). */
async function registrarAltas(d: Datos) {
  const lista = anunciables();
  const nuevos = lista.filter((c) => !d.altas.has(c.slug));
  if (!nuevos.length) return 0;
  const primeraVez = d.altas.size === 0;
  const fecha = primeraVez ? "2000-01-01T00:00:00Z" : new Date().toISOString();
  await createAdminClient()
    .from("newsletter_challenges")
    .upsert(nuevos.map((c) => ({ slug: c.slug, first_seen_at: fecha })), { onConflict: "slug", ignoreDuplicates: true });
  for (const c of nuevos) d.altas.set(c.slug, new Date(fecha).getTime());
  return primeraVez ? 0 : nuevos.length;
}

/** Ventas y vistas de los últimos 90 días: lo que más se mueve sube en el orden. */
function popularidad(d: Datos): Map<string, number> {
  const desde = new Date(Date.now() - 90 * DIA).toISOString();
  const pop = new Map<string, number>();
  const suma = (s: string | null, k: number) => s && pop.set(s, (pop.get(s) ?? 0) + k);
  for (const o of d.pedidos) if (PAGADO.has(o.status) && o.created_at >= desde) suma(slugFromOffer(o.offer), 5);
  for (const v of d.vistas) if (v.last_seen_at >= desde) suma(v.challenge, v.completed_at ? 2 : 1);
  return pop;
}

export function ordenActual(d?: Pick<Datos, "pedidos" | "vistas">): Challenge[] {
  const conGanchos = new Set(Object.keys(GANCHOS).filter((k) => GANCHOS[k]?.length));
  return ordenEditorial(anunciables(), d ? popularidad(d as Datos) : new Map(), conGanchos);
}

export type Plan = { email: string; userId: string; nombre: string; locale: "es" | "en"; conPase: boolean; principal: Challenge; relacionados: Challenge[] };

/** A quién le toca hoy y con qué. No manda nada. */
export function planDeHoy(d: Datos, ahora = Date.now()): { plan: Plan[]; yaHoy: number; saltados: number } {
  const { dia } = madrid(ahora);
  const orden = ordenActual(d);
  const equipo = new Set(d.perfiles.filter((p) => p.role !== "alumno").map((p) => low(p.email)));
  const idioma = new Map<string, "es" | "en">();
  for (const o of [...d.pedidos].sort((a, b) => a.created_at.localeCompare(b.created_at))) if (o.email) idioma.set(low(o.email), o.locale === "en" ? "en" : "es");

  const porEmail = new Map<string, Envio[]>();
  for (const e of d.envios) if (e.status === "enviado") porEmail.set(low(e.email), [...(porEmail.get(low(e.email)) ?? []), e]);

  const plan: Plan[] = [];
  let yaHoy = 0;
  let saltados = 0;
  for (const p of d.perfiles) {
    const email = low(p.email);
    // Las cuentas de alumno del propio equipo (@activexremote.com) tampoco: para verla está «Mándamela».
    if (p.role !== "alumno" || !email || equipo.has(email) || email.endsWith(`@${ENTITY.domain}`) || d.bajas.has(email)) continue;
    const suyos = porEmail.get(email) ?? [];
    const news = suyos.filter((e) => e.flow === FLUJO);
    if (news.some((e) => madrid(new Date(e.sent_at).getTime()).dia === dia)) {
      yaHoy++;
      continue;
    }
    // Un correo de las ventas automáticas en las últimas 20 h: hoy no.
    if (suyos.some((e) => e.flow !== FLUJO && ahora - new Date(e.sent_at).getTime() < 20 * H)) {
      saltados++;
      continue;
    }

    const pagados = d.pedidos.filter((o) => PAGADO.has(o.status) && (low(o.email) === email || o.user_id === p.id));
    const conPase =
      pagados.some((o) => isPassOffer(o.offer) && o.status === "suscrito") || d.matriculas.some((m) => m.user_id === p.id && m.active);
    const tiene = new Set<string>([
      ...d.accesos.filter((a) => a.user_id === p.id).map((a) => a.challenge),
      ...pagados.map((o) => slugFromOffer(o.offer)).filter((s): s is string => Boolean(s)),
    ]);
    const vistas = d.vistas.filter((v) => v.user_id === p.id);
    // El gratis lo «tiene» todo el mundo con cuenta, pero sólo cuenta como suyo si ya lo empezó.
    if (vistas.some((v) => v.challenge === FREE_CHALLENGE)) tiene.add(FREE_CHALLENGE);
    const persona: Persona = { tiene, terminados: new Set(vistas.filter((v) => v.completed_at).map((v) => v.challenge)), conPase };

    const historial: Historial = { principales: new Map(), sugeridos: new Map() };
    for (const e of news) {
      if (e.meta?.slug) historial.principales.set(e.meta.slug, new Date(e.sent_at).getTime());
      for (const r of e.meta?.rel ?? []) historial.sugeridos.set(r, (historial.sugeridos.get(r) ?? 0) + 1);
    }

    const principal = principalDeHoy(orden, persona, historial, d.altas, ahora);
    if (!principal) continue;
    plan.push({
      email,
      userId: p.id,
      nombre: primero(p.full_name),
      locale: idioma.get(email) ?? "es",
      conPase,
      principal,
      relacionados: relacionados(principal, orden, persona, historial),
    });
  }
  // Primero quien lleva más tiempo sin recibirla (por si el tope del día deja a alguien fuera).
  const ultima = (email: string) => Math.max(0, ...(porEmail.get(email) ?? []).filter((e) => e.flow === FLUJO).map((e) => new Date(e.sent_at).getTime()));
  plan.sort((a, b) => ultima(a.email) - ultima(b.email));
  return { plan, yaHoy, saltados };
}

export type ResultadoNewsletter = { enviados: number; errores: number; pendientes: number; yaHoy: number; saltados: number; nuevos: number; apagada?: boolean; fueraDeHora?: boolean; sinCorreo?: boolean; tope?: boolean };

/** Una vuelta. `forzar` se salta el horario (para probar desde el panel; nunca el interruptor). */
export async function vueltaNewsletter(opts: { soloSimular?: boolean } = {}): Promise<ResultadoNewsletter & { muestra?: { email: string; slug: string; rel: string[] }[] }> {
  const d = await cargar();
  const base = { enviados: 0, errores: 0, pendientes: 0, yaHoy: 0, saltados: 0, nuevos: 0 };
  if (!opts.soloSimular) base.nuevos = await registrarAltas(d);
  const { plan, yaHoy, saltados } = planDeHoy(d);
  const r = { ...base, pendientes: plan.length, yaHoy, saltados };
  if (opts.soloSimular) return { ...r, muestra: plan.map((p) => ({ email: p.email, slug: p.principal.slug, rel: p.relacionados.map((x) => x.slug) })) };
  if (!d.encendida) return { ...r, apagada: true };
  const { dia, hora } = madrid();
  if (hora < HORA_DESDE || hora >= HORA_HASTA) return { ...r, fueraDeHora: true };
  const ajustes = await getMailSettings();
  if (!correoListo(ajustes)) return { ...r, sinCorreo: true };

  const hoy = d.envios.filter((e) => e.flow === FLUJO && e.status === "enviado" && madrid(new Date(e.sent_at).getTime()).dia === dia).length;
  const cupo = Math.min(POR_VUELTA, MAX_DIA - hoy);
  if (cupo <= 0) return { ...r, tope: true };

  const admin = createAdminClient();
  for (const p of plan.slice(0, cupo)) {
    const e = edicion({ challenge: p.principal, relacionados: p.relacionados, locale: p.locale, nombre: p.nombre, conPase: p.conPase });
    // l y p: el idioma y si tenía el pase, para poder volver a pintarla igual en /admin/newsletter.
    const meta = { slug: p.principal.slug, rel: p.relacionados.map((x) => x.slug), l: p.locale, p: p.conPase };
    // Si falló antes hoy, se reintenta sobre la misma fila.
    const { data: previa } = await admin.from("sales_emails").select("id, status").eq("email", p.email).eq("flow", FLUJO).eq("ref", dia).eq("step", 0).maybeSingle();
    if (previa?.status === "enviado") continue;
    let id = previa?.id as string | undefined;
    if (!id) {
      const { data, error } = await admin
        .from("sales_emails")
        .insert({ email: p.email, user_id: p.userId, flow: FLUJO, step: 0, ref: dia, subject: e.asunto, status: "error", error: "enviando", meta })
        .select("id")
        .single();
      if (error || !data) continue;
      id = data.id as string;
    }
    const html = pintarNewsletter(e, id!, p.email, p.locale);
    const res = await enviarCorreo({ to: p.email, toName: p.nombre || null, subject: html.subject, html: html.html, text: html.text, unsubscribeUrl: html.unsubscribeUrl }, ajustes);
    await admin
      .from("sales_emails")
      .update(res.ok ? { status: "enviado", error: null, sent_at: new Date().toISOString(), subject: e.asunto, meta } : { status: "error", error: res.error.slice(0, 300) })
      .eq("id", id!);
    if (res.ok) r.enviados++;
    else r.errores++;
  }
  return r;
}

/** Un ejemplo con datos de muestra, para el panel. */
export function ejemploNewsletter(slug: string | null, locale: "es" | "en", conPase = false) {
  const orden = ordenActual();
  const principal = (slug && challengeBySlug(slug)) || orden[0];
  const persona: Persona = { tiene: new Set(), terminados: new Set(), conPase };
  const rel = relacionados(principal, orden, persona, { principales: new Map(), sugeridos: new Map() });
  const e = edicion({ challenge: principal, relacionados: rel, locale, nombre: "Alex", conPase });
  return pintarNewsletter(e, "00000000-0000-0000-0000-000000000000", "alex@ejemplo.com", locale);
}
