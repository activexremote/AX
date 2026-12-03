import { FREE_CHALLENGE, PASS_COURSE, isChallengeOffer } from "@/lib/challenges/catalog";
import type { ChallengeOrderRow, ChallengesRaw, OrderRow } from "@/lib/kpis/types";
import { madridDay } from "@/lib/kpis/util";
import { createAdminClient } from "@/lib/supabase/admin";

// ══════════════════════════════════════════════════════════
//  Las matrículas del campus (pedidos de Stripe en Supabase)
//
//  Es la venta de verdad: lo que se cobra pasa por aquí, no por Zoho. Con la
//  clave de servicio porque el panel se cachea fuera de la petición (sin
//  cookies); la página ya ha comprobado antes que quien mira es admin. No se
//  lee ningún dato personal: sólo estado, plan, oferta e importes.
// ══════════════════════════════════════════════════════════

export const campusMissing = (): string[] => ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"].filter((n) => !process.env[n]);

export async function loadOrders(): Promise<OrderRow[]> {
  const { data, error } = await createAdminClient()
    .from("orders")
    .select("created_at, status, plan, offer, amount_total, instalments_paid")
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error) throw new Error(error.message);
  return (data ?? []).map((o) => ({
    day: madridDay(o.created_at),
    status: o.status as OrderRow["status"],
    plan: o.plan,
    offer: o.offer,
    amount: o.amount_total ?? 0,
    instalmentsPaid: o.instalments_paid ?? 0,
  }));
}

/** Cursos del programa que cuentan para la venta cruzada. */
const PROGRAMA = ["core", "remote-professional", "remote-founder"];

/**
 * Los 45 MIN CHALLENGES: sus pedidos (sueltos y pases), quién ha visto el
 * challenge gratuito y quién tiene programa o challenges. Sólo se leen
 * identificadores de cuenta, para cruzar; nunca nombres ni correos.
 */
export async function loadChallenges(): Promise<ChallengesRaw> {
  const db = createAdminClient();
  const [orders, views, enrollments, access] = await Promise.all([
    db
      .from("orders")
      .select("created_at, updated_at, status, plan, offer, amount_total, instalments_paid, user_id")
      .like("offer", "challenge%")
      .order("created_at", { ascending: false })
      .limit(5000),
    db.from("challenge_views").select("user_id, started_at, via").eq("challenge", FREE_CHALLENGE).neq("via", "equipo").limit(20000),
    db.from("enrollments").select("user_id, course, active").limit(20000),
    db.from("challenge_access").select("user_id").limit(20000),
  ]);
  for (const r of [orders, views, enrollments, access]) if (r.error) throw new Error(r.error.message);

  const rows: ChallengeOrderRow[] = (orders.data ?? [])
    .filter((o) => isChallengeOffer(o.offer))
    .map((o) => ({
      day: madridDay(o.created_at),
      createdAt: o.created_at,
      updatedDay: madridDay(o.updated_at ?? o.created_at),
      status: o.status as OrderRow["status"],
      plan: o.plan,
      offer: o.offer,
      amount: o.amount_total ?? 0,
      instalmentsPaid: o.instalments_paid ?? 0,
      userId: o.user_id ?? null,
    }));

  const ens = (enrollments.data ?? []) as { user_id: string; course: string; active: boolean }[];
  const programUsers = new Set(ens.filter((e) => e.active && PROGRAMA.includes(e.course)).map((e) => e.user_id));
  const challengeUsers = new Set([
    ...ens.filter((e) => e.course === PASS_COURSE).map((e) => e.user_id),
    ...(access.data ?? []).map((a) => a.user_id as string),
  ]);

  return {
    orders: rows,
    freeViews: ((views.data ?? []) as { user_id: string; started_at: string }[]).map((v) => ({ userId: v.user_id, startedAt: v.started_at })),
    programUsers: [...programUsers],
    challengeUsers: [...challengeUsers],
  };
}
