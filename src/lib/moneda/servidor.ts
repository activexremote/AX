import "server-only";

import { cookies, headers } from "next/headers";

import { isBot } from "@/lib/i18n/negotiate";
import { formatoEuros, formatoMoneda, type Moneda } from "@/lib/moneda/formato";
import { COOKIE_MONEDA, MONEDA_BASE, esCodigoMoneda, monedaDePais } from "@/lib/moneda/paises";

// ══════════════════════════════════════════════════════════
//  El cambio del día y la moneda de quien visita
//
//  · El país sale de la cabecera que pone Vercel con la IP
//    (x-vercel-ip-country). Si la persona eligió moneda en el selector,
//    manda la cookie.
//  · El cambio, de ExchangeRate-API (base euro, se actualiza a diario) y, si
//    falla, de la currency-api de jsDelivr. Se pide como mucho una vez por
//    hora. Si no hay cambio, la web sigue en euros: nunca un precio inventado.
//  · A los buscadores, siempre euros: es el precio de los datos
//    estructurados y lo que tiene que salir en Google.
// ══════════════════════════════════════════════════════════

export type Tasas = { tasas: Record<string, number>; fecha: string; fuente: "er-api" | "currency-api" };

const UNA_HORA = 60 * 60;

async function deErApi(): Promise<Tasas | null> {
  const r = await fetch("https://open.er-api.com/v6/latest/EUR", { next: { revalidate: UNA_HORA } });
  if (!r.ok) return null;
  const d = (await r.json()) as { result?: string; rates?: Record<string, number>; time_last_update_unix?: number };
  if (d.result !== "success" || !d.rates?.USD) return null;
  return { tasas: d.rates, fecha: new Date((d.time_last_update_unix ?? Date.now() / 1000) * 1000).toISOString(), fuente: "er-api" };
}

async function deCurrencyApi(): Promise<Tasas | null> {
  const r = await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json", {
    next: { revalidate: UNA_HORA },
  });
  if (!r.ok) return null;
  const d = (await r.json()) as { date?: string; eur?: Record<string, number> };
  if (!d.eur?.usd) return null;
  const tasas = Object.fromEntries(Object.entries(d.eur).map(([k, v]) => [k.toUpperCase(), v]));
  return { tasas, fecha: new Date(`${d.date ?? ""}T00:00:00Z`).toISOString(), fuente: "currency-api" };
}

let ultimas: Tasas | null = null;

/** El cambio del día con base euro, o null si ninguna fuente responde. */
export async function tasasDelDia(): Promise<Tasas | null> {
  for (const fuente of [deErApi, deCurrencyApi]) {
    try {
      const t = await fuente();
      if (t) {
        ultimas = t;
        return t;
      }
    } catch {
      // A la siguiente fuente.
    }
  }
  return ultimas;
}

export type PreciosVisita = {
  moneda: Moneda;
  /** true si los precios salen convertidos (no en euros). */
  convertido: boolean;
  /** Moneda que tocaría por el país, aunque la persona haya elegido otra. */
  monedaPais: string;
  /** Si la moneda la eligió la persona en el selector. */
  elegida: boolean;
  fecha: string | null;
  fuente: Tasas["fuente"] | null;
  /** El precio en la moneda de la visita (o en euros). */
  fmt: (cents: number) => string;
  /** El precio en euros, siempre. */
  eur: (cents: number) => string;
};

export async function preciosVisita(idioma: string): Promise<PreciosVisita> {
  const h = await headers();
  const pais = (h.get("x-vercel-ip-country") ?? "").toUpperCase() || null;
  const monedaPais = monedaDePais(pais);
  const eur = (cents: number) => formatoEuros(cents, idioma);
  const enEuros = (elegida = false): PreciosVisita => ({
    moneda: { codigo: MONEDA_BASE, tasa: null, pais },
    convertido: false,
    monedaPais,
    elegida,
    fecha: null,
    fuente: null,
    fmt: eur,
    eur,
  });

  if (isBot(h.get("user-agent"))) return enEuros();
  const cookie = (await cookies()).get(COOKIE_MONEDA)?.value;
  const elegida = esCodigoMoneda(cookie);
  const codigo = elegida ? cookie : monedaPais;
  if (codigo === MONEDA_BASE) return enEuros(elegida);

  const t = await tasasDelDia();
  const tasa = t?.tasas[codigo];
  if (!t || !tasa || !Number.isFinite(tasa) || tasa <= 0) return enEuros(elegida);

  const moneda: Moneda = { codigo, tasa, pais };
  return {
    moneda,
    convertido: true,
    monedaPais,
    elegida,
    fecha: t.fecha,
    fuente: t.fuente,
    fmt: (cents) => formatoMoneda(cents, idioma, moneda),
    eur,
  };
}
