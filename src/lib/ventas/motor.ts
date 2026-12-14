import "server-only";

import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  CHALLENGES,
  FREE_CHALLENGE,
  PASSES,
  PASS_COURSE,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  challengeBySlug,
  challengeOutcome,
  challengeTitle,
  isAvailable,
  isChallengeOffer,
  isPassOffer,
  slugFromOffer,
  nDisponibles,
} from "@/lib/challenges/catalog";
import { siguienteDe } from "@/lib/challenges/recursos";
import { videoFor, videoMeta } from "@/lib/challenges/videos";
import { correoListo, enviarCorreo, getMailSettings } from "@/lib/correo/envio";
import { withLocale } from "@/lib/i18n/routing";
import { formatAmount } from "@/lib/stripe/catalog";
import { createAdminClient } from "@/lib/supabase/admin";
import { FLUJOS, FLUJOS_LISTA, type Ctx, type FlujoId } from "@/lib/ventas/flujos";
import { pintar } from "@/lib/ventas/plantilla";

// ══════════════════════════════════════════════════════════
//  El motor de las ventas automáticas
//
//  Cada hora (pg_cron → /api/cron/ventas):
//   1. Mira en qué situación está cada persona y qué paso de qué flujo le
//      toca ya (ver flujos.ts).
//   2. Vuelve a comprobar que la situación sigue (si ya compró, no se manda).
//   3. Manda como mucho UN correo por persona cada 20 horas, el de más
//      prioridad, y nunca a quien se ha dado de baja ni al equipo.
//   4. Anota cada envío (sales_emails); un paso sale una sola vez.
//   5. Atribuye las compras: un pedido pagado hasta 14 días después de un
//      correo cuenta para el último correo que recibió esa persona.
//
//  Un paso que debió salir hace más de 3 días ya no sale: así, al encender
//  un flujo, no se le escribe a todo el mundo por cosas viejas.
// ══════════════════════════════════════════════════════════

const H = 3_600_000;
const DIA = 24 * H;
const VENTANA = 3 * DIA;
const HUECO = 20 * H;
const MAX_POR_VUELTA = 150;
const PAGADO = new Set(["pagado", "suscrito", "en_plazos", "completado"]);
const ABANDONO = new Set(["iniciado", "expirado"]);
const PROGRAMAS = new Set(["core", "remote-professional", "remote-founder"]);

type Pedido = {
  id: string;
  email: string | null;
  first_name: string | null;
  locale: string | null;
  offer: string;
  status: string;
  courses: string[] | null;
  created_at: string;
  updated_at: string;
  user_id: string | null;
  amount_total: number | null;
  instalments_paid: number;
};
type Perfil = { id: string; email: string; full_name: string | null; role: string; created_at: string };
type Vista = { user_id: string; challenge: string; max_position_ms: number; checkpoints_done: string[]; completed_at: string | null; last_seen_at: string; via: string };

export type Candidato = { flujo: FlujoId; paso: number; ref: string; email: string; userId: string | null; enviarA: number; ctx: Ctx };

const low = (e: string | null | undefined) => (e ?? "").trim().toLowerCase();
const primero = (n: string | null | undefined) => (n ?? "").trim().split(/\s+/)[0] ?? "";
const mes = (iso: string) => iso.slice(0, 7);

/** Todo lo que hace falta, de una vez. */
async function cargar() {
  const admin = createAdminClient();
  const desde = new Date(Date.now() - 120 * DIA).toISOString();
  const [ajustes, bajas, guestsBaja, enviados, pedidos, perfiles, matriculas, accesos, vistas] = await Promise.all([
    admin.from("sales_flow_settings").select("flow, enabled"),
    admin.from("marketing_optouts").select("email"),
    admin.from("dry_run_guests").select("email").not("unsubscribed_at", "is", null),
    admin.from("sales_emails").select("id, email, flow, step, ref, status, sent_at, converted_order_id").gte("sent_at", new Date(Date.now() - 60 * DIA).toISOString()),
    admin
      .from("orders")
      .select("id, email, first_name, locale, offer, status, courses, created_at, updated_at, user_id, amount_total, instalments_paid")
      .or(`created_at.gte.${desde},status.in.(suscrito,cancelado)`),
    admin.from("profiles").select("id, email, full_name, role, created_at"),
    admin.from("enrollments").select("user_id, course, active, created_at"),
    admin.from("challenge_access").select("user_id, challenge, order_id, created_at"),
    admin.from("challenge_views").select("user_id, challenge, max_position_ms, checkpoints_done, completed_at, last_seen_at, via"),
  ]);
  return {
    ajustes: new Map((ajustes.data ?? []).map((a) => [a.flow as string, a.enabled as boolean])),
    bajas: new Set([...(bajas.data ?? []).map((b) => low(b.email)), ...(guestsBaja.data ?? []).map((g) => low(g.email))]),
    enviados: (enviados.data ?? []) as { id: string; email: string; flow: string; step: number; ref: string; status: string; sent_at: string; converted_order_id: string | null }[],
    pedidos: (pedidos.data ?? []) as Pedido[],
    perfiles: (perfiles.data ?? []) as Perfil[],
    matriculas: (matriculas.data ?? []) as { user_id: string; course: string; active: boolean; created_at: string }[],
    accesos: (accesos.data ?? []) as { user_id: string; challenge: string; order_id: string | null; created_at: string }[],
    vistas: ((vistas.data ?? []) as Vista[]).filter((v) => v.via !== "equipo"),
  };
}

type Datos = Awaited<ReturnType<typeof cargar>>;

/** Las situaciones de todo el mundo, con el paso que les toca a cada uno. */
export function candidatos(d: Datos, ahora = Date.now()): Candidato[] {
  const out: Candidato[] = [];
  const perfilPorEmail = new Map(d.perfiles.map((p) => [low(p.email), p]));
  const perfilPorId = new Map(d.perfiles.map((p) => [p.id, p]));
  const equipo = new Set(d.perfiles.filter((p) => p.role !== "alumno").map((p) => low(p.email)));
  const idioma = new Map<string, "es" | "en">();
  for (const o of [...d.pedidos].sort((a, b) => a.created_at.localeCompare(b.created_at))) if (o.email) idioma.set(low(o.email), o.locale === "en" ? "en" : "es");
  const lc = (email: string) => idioma.get(low(email)) ?? "es";

  const pagados = d.pedidos.filter((o) => PAGADO.has(o.status));
  const paseActivo = (email: string, userId: string | null) =>
    pagados.some((o) => isPassOffer(o.offer) && o.status === "suscrito" && (low(o.email) === low(email) || (userId && o.user_id === userId))) ||
    Boolean(userId && d.matriculas.some((m) => m.user_id === userId && m.course === PASS_COURSE && m.active));
  const tieneChallenge = (email: string, userId: string | null, slug: string) =>
    paseActivo(email, userId) || slug === FREE_CHALLENGE || Boolean(userId && d.accesos.some((a) => a.user_id === userId && a.challenge === slug)) || pagados.some((o) => o.offer === `challenge-${slug}` && low(o.email) === low(email));
  const tienePrograma = (email: string, userId: string | null) =>
    Boolean(userId && d.matriculas.some((m) => m.user_id === userId && m.active && PROGRAMAS.has(m.course))) || pagados.some((o) => !isChallengeOffer(o.offer) && low(o.email) === low(email) && o.created_at >= new Date(ahora - 400 * DIA).toISOString());

  const precio = (l: "es" | "en") => formatAmount(CHALLENGE_PRICE_CENTS, l);
  const pase = (l: "es" | "en") => formatAmount(PASS_PRICE_CENTS, l);
  const pasePlus = (l: "es" | "en") => formatAmount(PASS_PLUS_PRICE_CENTS, l);
  const disponibles = CHALLENGES.filter((c) => isAvailable(c) && videoFor(c.slug));
  const ver = (l: "es" | "en", slug: string) => withLocale(l, `/challenges/${slug}/ver`);
  const base = (email: string, nombre: string | null | undefined): Pick<Ctx, "nombre" | "locale" | "precio" | "pase" | "pasePlus" | "n"> => {
    const l = lc(email);
    return { nombre: primero(nombre ?? perfilPorEmail.get(low(email))?.full_name), locale: l, precio: precio(l), pase: pase(l), pasePlus: pasePlus(l), n: disponibles.length };
  };
  const push = (flujo: FlujoId, ref: string, email: string | null, userId: string | null, desde: number, ctx: Ctx) => {
    if (!email) return;
    FLUJOS[flujo].pasos.forEach((h, paso) => out.push({ flujo, paso, ref, email: low(email), userId, enviarA: desde + h * H, ctx }));
  };

  // ── 1 y 2. Compras a medias ──
  const abandonos = new Map<string, Pedido>();
  for (const o of d.pedidos) {
    if (!o.email || !ABANDONO.has(o.status)) continue;
    if (new Date(o.created_at).getTime() < ahora - 14 * DIA) continue;
    const k = `${low(o.email)}|${o.offer}`;
    const prev = abandonos.get(k);
    if (!prev || prev.created_at < o.created_at) abandonos.set(k, o);
  }
  for (const o of abandonos.values()) {
    const email = o.email!;
    const userId = o.user_id ?? perfilPorEmail.get(low(email))?.id ?? null;
    const desde = new Date(o.created_at).getTime();
    const l = lc(email);
    if (isChallengeOffer(o.offer)) {
      const slug = slugFromOffer(o.offer);
      const ch = slug ? challengeBySlug(slug) : undefined;
      // ¿Ya lo tiene? (lo compró luego, o tiene el pase)
      if (isPassOffer(o.offer) ? paseActivo(email, userId) : slug ? tieneChallenge(email, userId, slug) : true) continue;
      if (pagados.some((p) => p.offer === o.offer && low(p.email) === low(email) && p.created_at > o.created_at)) continue;
      push("carrito_challenge", `${o.offer}:${mes(o.created_at)}`, email, userId, desde, {
        ...base(email, o.first_name),
        producto: isPassOffer(o.offer) ? (PASSES[o.offer]?.plan === "pc_movil" ? (l === "en" ? "the 45 MIN pass · computer + phone" : "el pase 45 MIN · ordenador + móvil") : l === "en" ? "the 45 MIN pass" : "el pase 45 MIN") : ch ? challengeTitle(ch, l) : "45 MIN CHALLENGE",
        ruta: isPassOffer(o.offer) ? (userId ? "/mis-challenges#pase" : withLocale(l, "/challenges#precio")) : slug ? (userId ? ver(l, slug) : withLocale(l, `/challenges/${slug}`)) : "/mis-challenges",
      });
    } else {
      // Programa: se para si se matricula (aunque haya comprado challenges).
      if (tienePrograma(email, userId) && pagados.some((p) => !isChallengeOffer(p.offer) && low(p.email) === low(email) && p.created_at > o.created_at)) continue;
      if (userId && d.matriculas.some((m) => m.user_id === userId && m.active && PROGRAMAS.has(m.course))) continue;
      const curso = (o.courses ?? []).find((c) => c === "remote-founder" || c === "remote-professional");
      push("carrito_programa", `${o.offer}:${mes(o.created_at)}`, email, userId, desde, {
        ...base(email, o.first_name),
        programa: curso === "remote-founder" ? "Remote Founder" : curso === "remote-professional" ? "Remote Professional" : l === "en" ? "the programme" : "el programa",
        ruta: withLocale(l, `/matricula?${curso ? `curso=${curso}&` : ""}oferta=${encodeURIComponent(o.offer)}`),
      });
    }
  }

  // Por persona con cuenta (los alumnos; el equipo no recibe nada).
  const alumnos = d.perfiles.filter((p) => p.role === "alumno" && p.email);
  const free = challengeBySlug(FREE_CHALLENGE);
  for (const p of alumnos) {
    const email = p.email;
    const susVistas = d.vistas.filter((v) => v.user_id === p.id);
    const compras = d.accesos.filter((a) => a.user_id === p.id && a.order_id);
    const conPase = paseActivo(email, p.id);
    const conPrograma = tienePrograma(email, p.id);

    // ── 3. El gratis sin empezar ──
    if (free && !susVistas.length && !compras.length && !conPase && !conPrograma) {
      const l = lc(email);
      push("gratis_sin_empezar", FREE_CHALLENGE, email, p.id, new Date(p.created_at).getTime(), { ...base(email, p.full_name), producto: challengeTitle(free, l), ruta: ver(l, FREE_CHALLENGE) });
    }

    for (const v of susVistas) {
      const ch = challengeBySlug(v.challenge);
      if (!ch) continue;
      const l = lc(email);
      // ── 4. Challenge a medias ──
      if (!v.completed_at && v.max_position_ms > 10_000) {
        const dur = videoMeta(ch.slug)?.durationMs ?? 0;
        const paso = videoFor(ch.slug)?.checkpoints.find((c) => !(v.checkpoints_done ?? []).includes(c.id))?.title;
        push("challenge_a_medias", `${ch.slug}:${v.last_seen_at.slice(0, 10)}`, email, p.id, new Date(v.last_seen_at).getTime(), {
          ...base(email, p.full_name),
          producto: challengeTitle(ch, l),
          ruta: ver(l, ch.slug),
          paso,
          pct: dur ? Math.min(99, Math.round((v.max_position_ms / dur) * 100)) : 0,
        });
      }
      // ── 5. El siguiente al terminar ──
      if (v.completed_at) {
        // El siguiente que no haya empezado.
        let sig = siguienteDe(ch.slug);
        for (let i = 0; sig && i < disponibles.length && susVistas.some((x) => x.challenge === sig!.slug); i++) sig = siguienteDe(sig.slug);
        if (sig && !susVistas.some((x) => x.challenge === sig!.slug)) {
          push("siguiente_challenge", ch.slug, email, p.id, new Date(v.completed_at).getTime(), {
            ...base(email, p.full_name),
            producto: challengeTitle(ch, l),
            reco: { titulo: challengeTitle(sig, l), resultado: challengeOutcome(sig, l), ruta: ver(l, sig.slug), suyo: tieneChallenge(email, p.id, sig.slug) },
          });
        }
      }
    }

    // ── 6. De sueltos al pase ──
    if (compras.length >= 2 && !conPase) {
      const segunda = [...compras].sort((a, b) => a.created_at.localeCompare(b.created_at))[1];
      const l = lc(email);
      push("al_pase", "pase", email, p.id, new Date(segunda.created_at).getTime(), {
        ...base(email, p.full_name),
        n: compras.length,
        total20: formatAmount(CHALLENGE_PRICE_CENTS * disponibles.length, l),
      });
    }

    // ── 8. De los challenges al programa ──
    if (!conPrograma) {
      const hitos = [...compras.map((a) => a.created_at), ...susVistas.filter((v) => v.completed_at).map((v) => v.completed_at!)].sort();
      if (hitos[0]) push("challenges_a_programa", "programa", email, p.id, new Date(hitos[0]).getTime(), base(email, p.full_name));
    }

    // ── 9. Del programa a los challenges ──
    if (conPrograma && !conPase) {
      const m = d.matriculas.filter((x) => x.user_id === p.id && x.active && PROGRAMAS.has(x.course)).sort((a, b) => a.created_at.localeCompare(b.created_at))[0];
      if (m) push("programa_a_challenges", "challenges", email, p.id, new Date(m.created_at).getTime(), base(email, p.full_name));
    }
  }

  // ── 7. Pase de ordenador a ordenador + móvil · 10. Recuperar el pase ──
  for (const o of d.pedidos) {
    if (!o.email || !isPassOffer(o.offer)) continue;
    const userId = o.user_id ?? perfilPorEmail.get(low(o.email))?.id ?? null;
    if (o.status === "suscrito" && PASSES[o.offer]?.plan === "pc") push("pase_movil", o.id, o.email, userId, new Date(o.created_at).getTime(), base(o.email, o.first_name));
    if (o.status === "cancelado" && o.instalments_paid > 0 && !paseActivo(o.email, userId)) push("recuperar_pase", o.id, o.email, userId, new Date(o.updated_at).getTime(), base(o.email, o.first_name));
  }

  // Nadie del equipo; y el perfil por id, por si el pedido no traía nombre.
  return out
    .filter((c) => !equipo.has(c.email))
    .map((c) => (c.ctx.nombre || !c.userId ? c : { ...c, ctx: { ...c.ctx, nombre: primero(perfilPorId.get(c.userId)?.full_name) } }));
}

/** Atribuye cada compra pagada al último correo que recibió esa persona en los 14 días anteriores. */
async function atribuir(d: Datos) {
  const admin = createAdminClient();
  const porEmail = new Map<string, typeof d.enviados>();
  for (const e of d.enviados) if (e.status === "enviado") porEmail.set(low(e.email), [...(porEmail.get(low(e.email)) ?? []), e]);
  const usados = new Set(d.enviados.map((e) => e.converted_order_id).filter(Boolean));
  let n = 0;
  for (const o of d.pedidos) {
    if (!o.email || !PAGADO.has(o.status) || usados.has(o.id)) continue;
    const t = new Date(o.created_at).getTime();
    const previo = (porEmail.get(low(o.email)) ?? [])
      .filter((e) => !e.converted_order_id && new Date(e.sent_at).getTime() < t && t - new Date(e.sent_at).getTime() < 14 * DIA)
      .sort((a, b) => b.sent_at.localeCompare(a.sent_at))[0];
    if (!previo) continue;
    const cents = isPassOffer(o.offer) ? PASSES[o.offer]?.priceCents ?? 0 : o.amount_total ?? 0;
    await admin.from("sales_emails").update({ converted_order_id: o.id, converted_at: o.created_at, converted_cents: cents }).eq("id", previo.id);
    previo.converted_order_id = o.id;
    n++;
  }
  return n;
}

export type ResultadoVuelta = { enviados: number; errores: number; omitidos: number; atribuidas: number; apagado?: boolean; sinCorreo?: boolean };

/** Una vuelta del motor. `soloSimular` no manda ni anota: dice qué saldría. */
export async function vueltaVentas(opts: { soloSimular?: boolean } = {}): Promise<ResultadoVuelta & { plan?: { flujo: string; paso: number; email: string }[] }> {
  const d = await cargar();
  const atribuidas = opts.soloSimular ? 0 : await atribuir(d);
  if (!d.ajustes.get("todo") && !opts.soloSimular) return { enviados: 0, errores: 0, omitidos: 0, atribuidas, apagado: true };
  const ajustesCorreo = await getMailSettings();
  if (!correoListo(ajustesCorreo) && !opts.soloSimular) return { enviados: 0, errores: 0, omitidos: 0, atribuidas, sinCorreo: true };

  const ahora = Date.now();
  const hechos = new Set(d.enviados.filter((e) => e.status === "enviado").map((e) => `${low(e.email)}|${e.flow}|${e.ref}|${e.step}`));
  const errores = new Map(d.enviados.filter((e) => e.status === "error").map((e) => [`${low(e.email)}|${e.flow}|${e.ref}|${e.step}`, e.id]));
  const ultimo = new Map<string, number>();
  // La newsletter diaria no cuenta para el hueco de 20 h: una compra a medias no espera a mañana.
  for (const e of d.enviados) if (e.status === "enviado" && e.flow !== "newsletter") ultimo.set(low(e.email), Math.max(ultimo.get(low(e.email)) ?? 0, new Date(e.sent_at).getTime()));

  const tocan = candidatos(d, ahora)
    .filter((c) => d.ajustes.get(c.flujo) !== false)
    .filter((c) => !d.bajas.has(c.email))
    .filter((c) => c.enviarA <= ahora && ahora - c.enviarA < VENTANA)
    .filter((c) => !hechos.has(`${c.email}|${c.flujo}|${c.ref}|${c.paso}`))
    // El paso 2 sólo si salió el 1.
    .filter((c) => c.paso === 0 || hechos.has(`${c.email}|${c.flujo}|${c.ref}|${c.paso - 1}`))
    .sort((a, b) => FLUJOS[a.flujo].prioridad - FLUJOS[b.flujo].prioridad || a.enviarA - b.enviarA);

  const plan: { flujo: string; paso: number; email: string }[] = [];
  let enviados = 0;
  let fallos = 0;
  let omitidos = 0;
  const admin = createAdminClient();
  for (const c of tocan) {
    if (enviados + plan.length >= MAX_POR_VUELTA) break;
    // Un correo por persona cada 20 h.
    if (ahora - (ultimo.get(c.email) ?? 0) < HUECO) {
      omitidos++;
      continue;
    }
    ultimo.set(c.email, ahora);
    if (opts.soloSimular) {
      plan.push({ flujo: c.flujo, paso: c.paso, email: c.email });
      continue;
    }
    const correo = FLUJOS[c.flujo].correo(c.paso, c.ctx);
    const clave = `${c.email}|${c.flujo}|${c.ref}|${c.paso}`;
    let id = errores.get(clave);
    if (!id) {
      const { data, error } = await admin
        .from("sales_emails")
        .insert({ email: c.email, user_id: c.userId, flow: c.flujo, step: c.paso, ref: c.ref, subject: correo.asunto, status: "enviado" })
        .select("id")
        .single();
      if (error || !data) {
        omitidos++;
        continue;
      }
      id = data.id as string;
    }
    const p = pintar(correo, id, c.email, c.ctx.locale);
    const r = await enviarCorreo({ to: c.email, toName: c.ctx.nombre || null, subject: p.subject, html: p.html, text: p.text, unsubscribeUrl: p.unsubscribeUrl }, ajustesCorreo);
    await admin
      .from("sales_emails")
      .update(r.ok ? { status: "enviado", error: null, sent_at: new Date().toISOString(), subject: correo.asunto } : { status: "error", error: r.error.slice(0, 300) })
      .eq("id", id);
    if (r.ok) enviados++;
    else fallos++;
  }
  return { enviados, errores: fallos, omitidos, atribuidas, plan: opts.soloSimular ? plan : undefined };
}

/** Un correo de ejemplo de cada paso de cada flujo, con datos de muestra. */
export function ejemplo(flujo: FlujoId, paso: number, locale: "es" | "en") {
  const ch = challengeBySlug("landing-page") ?? CHALLENGES[1];
  const sig = siguienteDe(ch.slug) ?? ch;
  const ctx: Ctx = {
    nombre: locale === "en" ? "Alex" : "Alex",
    locale,
    producto: challengeTitle(ch, locale),
    ruta: withLocale(locale, `/challenges/${ch.slug}/ver`),
    paso: videoFor(ch.slug)?.checkpoints[2]?.title,
    pct: 42,
    reco: { titulo: challengeTitle(sig, locale), resultado: challengeOutcome(sig, locale), ruta: withLocale(locale, `/challenges/${sig.slug}/ver`), suyo: false },
    precio: formatAmount(CHALLENGE_PRICE_CENTS, locale),
    pase: formatAmount(PASS_PRICE_CENTS, locale),
    pasePlus: formatAmount(PASS_PLUS_PRICE_CENTS, locale),
    total20: formatAmount(CHALLENGE_PRICE_CENTS * nDisponibles(), locale),
    n: CHALLENGES.filter(isAvailable).length,
    programa: "Remote Founder",
  };
  if (flujo === "gratis_sin_empezar") ctx.producto = challengeTitle(challengeBySlug(FREE_CHALLENGE)!, locale);
  if (flujo === "al_pase") ctx.n = 3;
  return pintar(FLUJOS[flujo].correo(paso, ctx), "00000000-0000-0000-0000-000000000000", "alex@ejemplo.com", locale);
}

export { FLUJOS_LISTA, CATEGORIES };
