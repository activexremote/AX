import "server-only";

import type { AdsRaw, DateRange } from "@/lib/kpis/types";
import { round2 } from "@/lib/kpis/util";
import { loadHoja } from "@/lib/marketing/hoja";

// ══════════════════════════════════════════════════════════
//  Meta Ads y Google Ads desde la hoja de anuncios
//
//  La misma hoja que lee el panel de marketing (pestaña «datos», ya en
//  euros), que llenan cada hora los scripts propios. Es el camino por defecto
//  cuando no hay credenciales de la API en Vercel: así no hace falta guardar
//  tokens en la web. Conversiones = los leads de cada plataforma (píxel en
//  Meta, conversiones en Google Ads).
// ══════════════════════════════════════════════════════════

export async function adsDesdeHoja(fuente: "meta" | "google", range: DateRange): Promise<AdsRaw> {
  const filas = (await loadHoja()).filter((f) => f.fuente === fuente && f.fecha >= range.since && f.fecha <= range.until);

  const dias = new Map<string, { spendEur: number; impressions: number; clicks: number; conversions: number }>();
  const campanas = new Map<string, { spendEur: number; impressions: number; clicks: number; conversions: number }>();
  const suma = (m: typeof dias, k: string, f: (typeof filas)[number]) => {
    const x = m.get(k) ?? { spendEur: 0, impressions: 0, clicks: 0, conversions: 0 };
    x.spendEur += f.inversionEur;
    x.impressions += f.impresiones;
    x.clicks += f.clics;
    x.conversions += f.leads;
    m.set(k, x);
  };
  for (const f of filas) {
    suma(dias, f.fecha, f);
    suma(campanas, f.campana || "(sin nombre)", f);
  }

  const total = filas.reduce((s, f) => s + f.inversionEur, 0);
  const actualizado = filas.map((f) => f.actualizado).filter(Boolean).sort().at(-1);
  return {
    totals: filas.length
      ? {
          currency: "EUR",
          spend: round2(total),
          spendEur: round2(total),
          impressions: filas.reduce((s, f) => s + f.impresiones, 0),
          clicks: filas.reduce((s, f) => s + f.clics, 0),
          conversions: filas.reduce((s, f) => s + f.leads, 0),
        }
      : null,
    daily: [...dias].sort(([a], [b]) => a.localeCompare(b)).map(([day, x]) => ({ day, ...x, spendEur: round2(x.spendEur) })),
    campaigns: [...campanas].map(([campaign, x]) => ({ campaign, ...x, spendEur: round2(x.spendEur) })).sort((a, b) => b.spendEur - a.spendEur),
    via: "sheet",
    updatedAt: actualizado,
  };
}
