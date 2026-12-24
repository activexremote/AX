import "server-only";

import { unstable_cache } from "next/cache";

import { campusMissing, loadChallenges, loadOrders } from "@/lib/kpis/fuentes/campus";
import { loadCalls, loadCrm, zohoMissing } from "@/lib/kpis/fuentes/zoho";
import type { Section } from "@/lib/kpis/types";
import { madridToday, shiftDay } from "@/lib/kpis/util";
import { construir } from "@/lib/marketing/calculos";
import { loadClarity, usabilidad } from "@/lib/marketing/clarity";
import { hojaMissing, loadHoja } from "@/lib/marketing/hoja";
import { loadCobros, loadSesiones, stripeMissing } from "@/lib/marketing/stripe";
import type { Fuente, MarketingData } from "@/lib/marketing/types";
import { metricasNewsletter } from "@/lib/newsletter/metricas";

// ══════════════════════════════════════════════════════════
//  El panel de marketing: pide todas las fuentes a la vez y devuelve lo que
//  se pinta. Cada fuente va por su lado: si le faltan claves o falla, su
//  parte del panel lo dice y el resto sigue. 15 minutos de caché (el botón
//  «Actualizar» la vacía), como el panel de KPIs de ventas.
// ══════════════════════════════════════════════════════════

export const MARKETING_TAG = "panel-marketing";

async function load<T>(label: string, missing: string[], fn: () => Promise<T>): Promise<Section<T>> {
  if (missing.length) return { status: "not_configured", message: `${label}: faltan ${missing.join(", ")}` };
  try {
    return { status: "ok", data: await fn() };
  } catch (e) {
    console.error(`[marketing] ${label}`, e);
    return { status: "error", message: `${label}: ${e instanceof Error ? e.message : String(e)}` };
  }
}

const dataOf = <T>(s: Section<T>): T | null => (s.status === "ok" ? s.data : null);

async function getMarketingData(): Promise<MarketingData> {
  const today = madridToday();
  const since = shiftDay(today, -29);
  const [hoja, crm, calls, orders, challenges, stripe, cobros, newsletter, clarity] = await Promise.all([
    load("Hoja de anuncios", hojaMissing(), loadHoja),
    load("Zoho CRM", zohoMissing(), loadCrm),
    load("Llamadas (Aircall en Zoho)", zohoMissing(), () => loadCalls({ since, until: today })),
    load("Matrículas", campusMissing(), loadOrders),
    load("45 MIN Challenges", campusMissing(), loadChallenges),
    load("Stripe", stripeMissing(), () => loadSesiones(since)),
    // Los cobros, con los 30 días de antes para comparar.
    load("Stripe (cobros)", stripeMissing(), () => loadCobros(shiftDay(today, -59))),
    load("Newsletter", campusMissing(), async () => (await metricasNewsletter({ desde: since, hasta: today }, "es")).embudo),
    load("Clarity", hojaMissing(), loadClarity),
  ]);
  const fuentes: MarketingData["fuentes"] = (
    [
      ["hoja", hoja],
      ["crm", crm],
      ["calls", calls],
      ["ventas", orders],
      ["challenges", challenges],
      // Un chip para Stripe: si falla cualquiera de las dos lecturas, lo dice.
      ["stripe", stripe.status !== "ok" ? stripe : cobros],
      ["newsletter", newsletter],
      ["clarity", clarity],
    ] as [Fuente, Section<unknown>][]
  ).map(([key, s]) => ({ key, status: s.status, ...(s.status === "ok" ? {} : { message: s.message }) }));

  const v = construir({
    today,
    hoja: dataOf(hoja),
    crm: dataOf(crm),
    calls: dataOf(calls),
    orders: dataOf(orders),
    challenges: dataOf(challenges),
    sesiones: dataOf(stripe),
    cobros: dataOf(cobros),
    newsletter: dataOf(newsletter),
  });
  const cl = dataOf(clarity);
  return { generatedAt: new Date().toISOString(), range: { since, until: today }, fuentes, ...v, usabilidad: cl ? usabilidad(cl, today) : null };
}

/** Los datos del panel, de la caché si tienen menos de 15 minutos. */
export const getMarketingDataCached = unstable_cache(getMarketingData, [MARKETING_TAG, "v3"], { revalidate: 900, tags: [MARKETING_TAG] });
