import type { DateRange, Ga4Raw } from "@/lib/kpis/types";
import { fetchJson, num } from "@/lib/kpis/util";
import { googleAccessMissing, googleToken } from "@/lib/kpis/fuentes/google-auth";
import { leerPestana } from "@/lib/marketing/hoja";

// ══════════════════════════════════════════════════════════
//  Google Analytics 4: Data API con una cuenta de servicio
//
//  Propiedad ActiveXRemote (555158490). En GA4 las conversiones se llaman
//  ahora «eventos clave» (keyEvents).
//
//  Si la cuenta de servicio de la web no tiene acceso a la propiedad, se lee
//  el mismo resumen de la pestaña «ga4_kpis» de la hoja de anuncios, que deja
//  hecho cada hora el script de la hoja (con el acceso de la cuenta de Google).
// ══════════════════════════════════════════════════════════


type ReportRow = { dimensionValues?: { value: string }[]; metricValues?: { value: string }[] };

async function runReport(range: DateRange, metrics: string[], dimensions: string[] = []): Promise<ReportRow[]> {
  const token = await googleToken("https://www.googleapis.com/auth/analytics.readonly");
  const j = await fetchJson<{ rows?: ReportRow[] }>(
    `https://analyticsdata.googleapis.com/v1beta/properties/${process.env.GA4_PROPERTY_ID || "555158490"}:runReport`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        dateRanges: [{ startDate: range.since, endDate: range.until }],
        metrics: metrics.map((name) => ({ name })),
        dimensions: dimensions.map((name) => ({ name })),
        limit: 1000,
      }),
    },
    "GA4 Data API",
  );
  return j.rows ?? [];
}

export const ga4Missing = (): string[] => googleAccessMissing();

export async function loadGa4(range: DateRange): Promise<Ga4Raw> {
  try {
    return await desdeApi(range);
  } catch (e) {
    try {
      return await desdeHoja();
    } catch {
      throw e;
    }
  }
}

/** El resumen de 30 días que deja el script en la pestaña «ga4_kpis». */
async function desdeHoja(): Promise<Ga4Raw> {
  const [head, ...body] = await leerPestana("ga4_kpis!A1:K");
  if (!head || !body.length) throw new Error("GA4: la pestaña «ga4_kpis» está vacía");
  const col = (n: string) => head.findIndex((h) => String(h).trim() === n);
  const i = { tipo: col("tipo"), canal: col("canal"), s: col("sesiones"), u: col("usuarios"), nu: col("nuevos"), t: col("tasa_interaccion"), si: col("sesiones_interaccion"), k: col("eventos_clave") };
  const total = body.find((r) => String(r[i.tipo]) === "total");
  return {
    totals: total && num(total[i.s]) > 0 ? { sessions: num(total[i.s]), totalUsers: num(total[i.u]), newUsers: num(total[i.nu]), engagementRate: num(total[i.t]), keyEvents: num(total[i.k]) } : null,
    channels: body
      .filter((r) => String(r[i.tipo]) === "canal")
      .map((r) => ({ channel: String(r[i.canal] || "(sin canal)"), sessions: num(r[i.s]), engagedSessions: num(r[i.si]), keyEvents: num(r[i.k]) })),
  };
}

async function desdeApi(range: DateRange): Promise<Ga4Raw> {
  const [totalRows, channelRows] = await Promise.all([
    runReport(range, ["sessions", "totalUsers", "newUsers", "engagementRate", "keyEvents"]),
    runReport(range, ["sessions", "engagedSessions", "keyEvents"], ["sessionDefaultChannelGroup"]),
  ]);
  const m = totalRows[0]?.metricValues?.map((v) => num(v.value));
  return {
    // Sin sesiones, la API no devuelve filas (o las devuelve a 0).
    totals: m && m[0] > 0 ? { sessions: m[0], totalUsers: m[1], newUsers: m[2], engagementRate: m[3], keyEvents: m[4] } : null,
    channels: channelRows.map((r) => ({
      channel: r.dimensionValues?.[0]?.value || "(sin canal)",
      sessions: num(r.metricValues?.[0]?.value),
      engagedSessions: num(r.metricValues?.[1]?.value),
      keyEvents: num(r.metricValues?.[2]?.value),
    })),
  };
}
