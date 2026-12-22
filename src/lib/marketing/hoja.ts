import "server-only";

import { googleAccessMissing, googleToken } from "@/lib/kpis/fuentes/google-auth";
import { fetchJson, num } from "@/lib/kpis/util";
import type { HojaFila } from "@/lib/marketing/types";

// ══════════════════════════════════════════════════════════
//  La hoja de anuncios: Meta Ads, Google Ads y GA4 en una pestaña
//
//  Tres scripts propios la llenan cada hora (ver docs/panel-marketing.md):
//  el de la hoja trae Meta Ads (API de Marketing) y GA4, el de Google Ads
//  deja lo suyo, y todo acaba en la pestaña «datos», ya en euros:
//    · fuente meta / google — inversión, impresiones, clics y resultados por campaña y día;
//    · fuente ga4 — sesiones de la web por día;
//    · fuente web — el embudo de GA4 por día, página de entrada, origen,
//      medio y campaña (sesiones, vistas de producto, clics en comprar,
//      pagos abiertos, «Pagar» pulsado, compras y leads).
//
//  Se lee con la cuenta de servicio de la web (google-auth.ts: sin clave,
//  por federación con Vercel); la hoja tiene que estar compartida (lector)
//  con su correo.
// ══════════════════════════════════════════════════════════

const HOJA_POR_DEFECTO = "1yf5wMGKgT34uAcGwIPAT57fNALkby8wY7IMxtUUlXno";

export const hojaMissing = (): string[] => googleAccessMissing();

export type Cell = string | number | boolean | null;

/** Un rango de la hoja de anuncios (p. ej. «clarity!A1:G»), sin formato. */
export async function leerPestana(rango: string): Promise<Cell[][]> {
  const v = process.env.MARKETING_SHEET_ID || HOJA_POR_DEFECTO;
  // Vale el ID o la URL entera de la hoja.
  const id = v.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1] ?? v;
  const token = await googleToken("https://www.googleapis.com/auth/spreadsheets.readonly");
  const qs = new URLSearchParams({ valueRenderOption: "UNFORMATTED_VALUE" });
  const j = await fetchJson<{ values?: Cell[][] }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(rango)}?${qs}`,
    { headers: { Authorization: `Bearer ${token}` } },
    "Hoja de anuncios",
  );
  return j.values ?? [];
}

export async function loadHoja(): Promise<HojaFila[]> {
  const values = await leerPestana("datos!A1:Z");
  if (values.length < 1) throw new Error("Hoja de anuncios: la pestaña «datos» está vacía. ¿Se han ejecutado los scripts?");
  const [head, ...body] = values;
  const col = (name: string) => head.findIndex((h) => String(h).trim() === name);
  const idx = {
    fuente: col("fuente"),
    fecha: col("fecha"),
    campana: col("campana"),
    inversionEur: col("inversion_eur"),
    impresiones: col("impresiones"),
    clics: col("clics"),
    leads: col("leads"),
    compras: col("compras"),
    valorComprasEur: col("valor_compras_eur"),
    sesiones: col("sesiones"),
    sesionesInteraccion: col("sesiones_interaccion"),
    conversionesWeb: col("conversiones_web"),
    actualizado: col("actualizado"),
    landing: col("landing"),
    origen: col("origen"),
    medio: col("medio"),
    vistasProducto: col("vistas_producto"),
    clicsComprar: col("clics_comprar"),
    pagosAbiertos: col("pagos_abiertos"),
    pagoPulsado: col("pago_pulsado"),
  };
  if (idx.fuente < 0 || idx.fecha < 0) throw new Error("Hoja de anuncios: a la pestaña «datos» le faltan las columnas fuente y fecha.");
  const txt = (r: Cell[], i: number) => (i >= 0 && r[i] != null ? String(r[i]).trim() : "");
  const n = (r: Cell[], i: number) => (i >= 0 ? num(r[i]) : 0);
  return body
    .filter((r) => txt(r, idx.fuente))
    .map(
      (r): HojaFila => ({
        fuente: txt(r, idx.fuente),
        fecha: txt(r, idx.fecha).slice(0, 10),
        campana: txt(r, idx.campana),
        inversionEur: n(r, idx.inversionEur),
        impresiones: n(r, idx.impresiones),
        clics: n(r, idx.clics),
        leads: n(r, idx.leads),
        compras: n(r, idx.compras),
        valorComprasEur: n(r, idx.valorComprasEur),
        sesiones: n(r, idx.sesiones),
        sesionesInteraccion: n(r, idx.sesionesInteraccion),
        conversionesWeb: n(r, idx.conversionesWeb),
        actualizado: txt(r, idx.actualizado),
        landing: txt(r, idx.landing),
        origen: txt(r, idx.origen),
        medio: txt(r, idx.medio),
        vistasProducto: n(r, idx.vistasProducto),
        clicsComprar: n(r, idx.clicsComprar),
        pagosAbiertos: n(r, idx.pagosAbiertos),
        pagoPulsado: n(r, idx.pagoPulsado),
      }),
    );
}
