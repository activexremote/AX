import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";
import {
  CHALLENGES,
  PASSES,
  isAnnualPass,
  isPassOffer,
  passMonthlyCents,
  challengeBySlug,
  isAvailable,
  isFreeChallenge,
  slugFromOffer,
} from "@/lib/challenges/catalog";
import { videoFor, videoMeta } from "@/lib/challenges/videos";
import { FORMAT } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Panel de 45 MIN CHALLENGES: ventas y consumo
//
//  Todo sale de cuatro tablas: los pedidos (orders, filtrados por oferta), las
//  compras sueltas, los visionados y los eventos del embudo. Se calcula aquí,
//  de una vez, y la página sólo pinta.
//
//  ⚠︎ Lo que NO se puede saber con lo que guardamos: en qué día cayó cada
//  renovación del pase (el pedido cuenta los meses cobrados, no sus fechas).
//  Por eso los ingresos por día son ventas sueltas + altas de pase, y el
//  ingreso del pase entra entero en el acumulado y en el MRR.
// ══════════════════════════════════════════════════════════

type OrderRow = {
  id: string;
  created_at: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  status: string;
  offer: string;
  amount_total: number | null;
  instalments_paid: number;
  user_id: string | null;
};

type ViewRow = {
  user_id: string;
  challenge: string;
  via: string;
  started_at: string;
  last_seen_at: string;
  sessions: number;
  watched_ms: number;
  max_position_ms: number;
  duration_ms: number;
  checkpoints_done: string[];
  completed_at: string | null;
};

type EventRow = { challenge: string | null; kind: string; created_at: string };

export type ChallengesDashboard = Awaited<ReturnType<typeof getChallengesDashboard>>;

const DAY = 86_400_000;
const PAID_SINGLE = new Set(["pagado"]);
const PASS_EVER = new Set(["suscrito", "fallido", "cancelado"]);

function isoDay(d: Date) {
  return d.toISOString().slice(0, 10);
}

export async function getChallengesDashboard(days = 30) {
  const admin = createAdminClient();
  const until = new Date();
  const since = new Date(until.getTime() - (days - 1) * DAY);
  since.setUTCHours(0, 0, 0, 0);

  const [o, v, e, dv] = await Promise.all([
    admin
      .from("orders")
      .select("id, created_at, email, phone, first_name, last_name, status, offer, amount_total, instalments_paid, user_id")
      .like("offer", "challenge%")
      .order("created_at", { ascending: false })
      .limit(5000),
    admin.from("challenge_views").select("*").limit(20000),
    admin
      .from("challenge_events")
      .select("challenge, kind, created_at, user_id")
      .gte("created_at", since.toISOString())
      .limit(50000),
    admin.from("challenge_devices").select("user_id, kind, user_agent, last_ip, first_ip, last_seen_at, released_at, released_by").limit(20000),
  ]);

  // Si la migración 0045 no está aplicada, las tablas nuevas no existen: el
  // panel lo dice en vez de enseñar ceros que parecen datos.
  const missing = [v.error, e.error].some((x) => x && /does not exist|schema cache|relation/i.test(x.message));
  const orders = (o.data ?? []) as OrderRow[];
  const allViews = (v.data ?? []) as ViewRow[];
  // El equipo prueba los vídeos con sus cuentas: eso no es consumo. Fuera de
  // todas las cifras de alumnos, minutos, finalización y alcance.
  const views = allViews.filter((x) => x.via !== "equipo");
  const events = (e.data ?? []) as (EventRow & { user_id?: string | null })[];
  const devices = (dv.data ?? []) as {
    user_id: string;
    kind: string;
    user_agent: string | null;
    last_ip: string | null;
    first_ip: string | null;
    last_seen_at: string;
    released_at: string | null;
    released_by: string | null;
  }[];

  const inWindow = (iso: string) => new Date(iso).getTime() >= since.getTime();
  const singles = orders.filter((x) => slugFromOffer(x.offer));
  const passes = orders.filter((x) => isPassOffer(x.offer));
  const price = (offer: string) => PASSES[offer]?.priceCents ?? 0;
  const paidSingles = singles.filter((x) => PAID_SINGLE.has(x.status));
  const paidPasses = passes.filter((x) => PASS_EVER.has(x.status) && x.instalments_paid > 0);
  const active = passes.filter((x) => x.status === "suscrito");

  const singlesRevenue = paidSingles.reduce((a, x) => a + (x.amount_total ?? 0), 0);
  const passRevenue = paidPasses.reduce((a, x) => a + x.instalments_paid * price(x.offer), 0);

  // ── Series diarias ──
  const dayKeys: string[] = [];
  for (let t = since.getTime(); t <= until.getTime(); t += DAY) dayKeys.push(isoDay(new Date(t)));
  const idx = new Map(dayKeys.map((d, i) => [d, i]));
  const zero = () => dayKeys.map(() => 0);
  const dSingles = zero();
  const dPass = zero();
  const dStarts = zero();
  for (const x of paidSingles) {
    const i = idx.get(x.created_at.slice(0, 10));
    if (i !== undefined) dSingles[i] += (x.amount_total ?? 0) / 100;
  }
  for (const x of paidPasses) {
    const i = idx.get(x.created_at.slice(0, 10));
    if (i !== undefined) dPass[i] += price(x.offer) / 100;
  }
  for (const x of views) {
    const i = idx.get(x.started_at.slice(0, 10));
    if (i !== undefined) dStarts[i] += 1;
  }

  // ── Embudo de los últimos N días ──
  const winOrders = orders.filter((x) => inWindow(x.created_at));
  const started = winOrders.length;
  const paid30 = winOrders.filter((x) => PAID_SINGLE.has(x.status) || (isPassOffer(x.offer) && PASS_EVER.has(x.status) && x.instalments_paid > 0)).length;
  const abandoned30 = winOrders.filter((x) => x.status === "expirado" || x.status === "iniciado").length;
  const count = (k: string) => events.filter((x) => x.kind === k).length;
  // Las etiquetas las pone la página (admin-challenges.ts), por la clave.
  const funnel = [
    { key: "preview_play", value: count("preview_play") },
    { key: "preview_end", value: count("preview_end") },
    { key: "checkout", value: started },
    { key: "paid", value: paid30 },
  ] as const;

  // ── Consumo ──
  const learners = new Set(views.map((x) => x.user_id)).size;
  const watchedMin = views.reduce((a, x) => a + x.watched_ms, 0) / 60_000;
  const completed = views.filter((x) => x.completed_at).length;
  const avgReach = views.length ? views.reduce((a, x) => a + (x.duration_ms ? x.max_position_ms / x.duration_ms : 0), 0) / views.length : 0;
  const active7 = views.filter((x) => Date.now() - new Date(x.last_seen_at).getTime() < 7 * DAY).length;
  // Cuentas que entraron por el challenge gratuito: la puerta de registro.
  const freeAccounts = new Set(views.filter((x) => isFreeChallenge(x.challenge)).map((x) => x.user_id)).size;

  // ── Por challenge ──
  const rows = CHALLENGES.filter((c) => isAvailable(c) || singles.some((x) => slugFromOffer(x.offer) === c.slug) || allViews.some((x) => x.challenge === c.slug)).map((c) => {
    const vs = views.filter((x) => x.challenge === c.slug);
    const sold = paidSingles.filter((x) => slugFromOffer(x.offer) === c.slug);
    const meta = videoMeta(c.slug);
    const script = videoFor(c.slug);
    // Hasta qué capítulo llega cada uno: la curva de abandono.
    const chapters = (meta?.chapters ?? []).map((ch) => ({
      key: ch.key,
      label: FORMAT.find((f) => f.key === ch.key)?.title ?? ch.key,
      label_en: FORMAT.find((f) => f.key === ch.key)?.title_en ?? ch.key,
      reached: vs.filter((x) => x.max_position_ms >= ch.start).length,
    }));
    const checkpoints = (script?.checkpoints ?? []).map((cp) => ({
      id: cp.id,
      title: cp.title,
      done: vs.filter((x) => x.checkpoints_done?.includes(cp.id)).length,
    }));
    return {
      slug: c.slug,
      n: c.n,
      title: c.title,
      title_en: c.title_en,
      available: isAvailable(c),
      free: isFreeChallenge(c.slug),
      sales: sold.length,
      revenue: sold.reduce((a, x) => a + (x.amount_total ?? 0), 0),
      learners: vs.length,
      viaPass: vs.filter((x) => x.via === "pase").length,
      completed: vs.filter((x) => x.completed_at).length,
      avgMin: vs.length ? vs.reduce((a, x) => a + x.watched_ms, 0) / vs.length / 60_000 : 0,
      previews: events.filter((x) => x.challenge === c.slug && x.kind === "preview_play").length,
      chapters,
      checkpoints,
    };
  });

  // ── Dispositivos: quién intenta entrar desde equipos de más ──
  const blocked = events.filter((x) => x.kind === "device_blocked" && x.user_id);
  const watchIds = [...new Set(blocked.map((x) => x.user_id as string))];
  const { data: perfiles } = watchIds.length
    ? await admin.from("profiles").select("id, email, full_name").in("id", watchIds)
    : { data: [] as { id: string; email: string; full_name: string | null }[] };
  const deviceWatch = watchIds
    .map((id) => {
      const p = (perfiles ?? []).find((x) => x.id === id);
      const mine = devices.filter((d) => d.user_id === id);
      const ips = new Set(mine.flatMap((d) => [d.first_ip, d.last_ip]).filter(Boolean));
      return {
        id,
        email: p?.email ?? id,
        name: p?.full_name ?? null,
        blocked: blocked.filter((x) => x.user_id === id).length,
        active: mine.filter((d) => !d.released_at).map((d) => ({ kind: d.kind === "movil" ? ("movil" as const) : ("pc" as const), ip: d.last_ip })),
        changes: mine.filter((d) => d.released_by === "alumno").length,
        ips: ips.size,
      };
    })
    .sort((a, b) => b.blocked - a.blocked)
    .slice(0, 20);

  const recent = orders.slice(0, 15).map((x) => ({
    id: x.id,
    created_at: x.created_at,
    who: [x.first_name, x.last_name].filter(Boolean).join(" ") || x.email || "—",
    email: x.email,
    phone: (x as { phone?: string | null }).phone ?? null,
    userId: x.user_id,
    offer: x.offer,
    /** Plan del pase, o null si es un suelto. La página pone el nombre. */
    passPlan: isPassOffer(x.offer) ? PASSES[x.offer].plan : null,
    challenge: challengeBySlug(slugFromOffer(x.offer) ?? "") ?? null,
    isPass: isPassOffer(x.offer),
    yearly: isAnnualPass(x.offer),
    status: x.status,
    amount: isPassOffer(x.offer) ? price(x.offer) : (x.amount_total ?? 0),
    months: x.instalments_paid,
  }));

  return {
    missing,
    error: o.error?.message ?? null,
    range: { since: isoDay(since), until: isoDay(until), days },
    kpis: {
      singles30: paidSingles.filter((x) => inWindow(x.created_at)).length,
      singles30Revenue: paidSingles.filter((x) => inWindow(x.created_at)).reduce((a, x) => a + (x.amount_total ?? 0), 0),
      activePasses: active.length,
      mrr: active.reduce((a, x) => a + passMonthlyCents(x.offer), 0),
      activePlus: active.filter((x) => PASSES[x.offer]?.plan === "pc_movil").length,
      cancelled: passes.filter((x) => x.status === "cancelado").length,
      totalRevenue: singlesRevenue + passRevenue,
      singlesRevenue,
      passRevenue,
      conversion: started ? Math.round((paid30 / started) * 100) : null,
      started,
      abandoned30,
      learners,
      watchedMin,
      completion: views.length ? Math.round((completed / views.length) * 100) : null,
      avgReach: Math.round(avgReach * 100),
      active7,
      freeAccounts,
    },
    days: dayKeys,
    series: { singles: dSingles, pass: dPass, starts: dStarts },
    funnel,
    devices: {
      active: devices.filter((d) => !d.released_at).length,
      blocked30: blocked.length,
      watch: deviceWatch,
    },
    rows,
    recent,
  };
}
