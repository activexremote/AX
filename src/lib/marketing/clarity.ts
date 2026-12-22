import "server-only";

import { num, shiftDay } from "@/lib/kpis/util";
import { leerPestana } from "@/lib/marketing/hoja";
import type { ClarityFila, Frustracion, UsabilidadData, UsabilidadGrupo } from "@/lib/marketing/types";

// ══════════════════════════════════════════════════════════
//  Usabilidad: Microsoft Clarity
//
//  La API de Clarity sólo da las últimas 24 h (y 10 llamadas al día), así que
//  el script de la hoja de anuncios la pide una vez al día y la guarda en la
//  pestaña «clarity», en formato largo: fecha · corte (total, URL, Device) ·
//  valor del corte · métrica · campo · valor. Aquí se juntan los 30 días.
//
//  Métricas de frustración (DeadClickCount, RageClickCount, QuickbackClick,
//  ExcessiveScroll, ScriptErrorCount, ErrorClickCount): % de sesiones que la
//  tienen (sessionsWithMetricPercentage) y cuántas veces pasa (subTotal).
//  Traffic: sesiones, bots, usuarios y páginas por sesión. ScrollDepth y
//  EngagementTime: profundidad de scroll y tiempo activo medios.
// ══════════════════════════════════════════════════════════

export async function loadClarity(): Promise<ClarityFila[]> {
  const values = await leerPestana("clarity!A1:G");
  if (values.length < 1) throw new Error("Clarity: la pestaña «clarity» no existe todavía. ¿Está CLARITY_TOKEN en el script de la hoja?");
  const [head, ...body] = values;
  const col = (name: string) => head.findIndex((h) => String(h).trim() === name);
  const i = { fecha: col("fecha"), corte: col("corte"), valor: col("valor_corte"), metrica: col("metrica"), campo: col("campo"), n: col("valor") };
  if (i.fecha < 0 || i.metrica < 0) throw new Error("Clarity: a la pestaña «clarity» le faltan columnas.");
  const txt = (r: (typeof body)[number], k: number) => (k >= 0 && r[k] != null ? String(r[k]).trim() : "");
  return body
    .filter((r) => txt(r, i.fecha))
    .map((r) => ({
      fecha: txt(r, i.fecha).slice(0, 10),
      corte: txt(r, i.corte) || "total",
      valorCorte: txt(r, i.valor),
      metrica: txt(r, i.metrica),
      campo: txt(r, i.campo),
      valor: num(r[i.n]),
    }));
}

const FRUSTRACION: Record<string, Frustracion> = {
  rageclickcount: "rage",
  deadclickcount: "dead",
  quickbackclick: "quickback",
  excessivescroll: "scrollExcesivo",
  scripterrorcount: "erroresJs",
  errorclickcount: "errorClicks",
};
const CLAVES = Object.values(FRUSTRACION);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Un grupo (todo, una página o un dispositivo) a lo largo de los días. */
function resumir(filas: ClarityFila[]): Omit<UsabilidadGrupo, "clave" | "url"> {
  // Cada día y valor del corte por separado: una misma ruta puede llegar con
  // varias URL (con y sin parámetros) y hay que sumarlas, no quedarse con una.
  const porDia = new Map<string, ClarityFila[]>();
  for (const f of filas) {
    const k = `${f.fecha}|${f.valorCorte}`;
    porDia.set(k, [...(porDia.get(k) ?? []), f]);
  }

  let sesiones = 0;
  let usuarios = 0;
  let bots = 0;
  const pond = { pps: [0, 0], scroll: [0, 0], tiempo: [0, 0] };
  const pct = Object.fromEntries(CLAVES.map((k) => [k, [0, 0]])) as Record<Frustracion, number[]>;
  const veces = Object.fromEntries(CLAVES.map((k) => [k, 0])) as Record<Frustracion, number>;

  for (const dia of porDia.values()) {
    const v = (metrica: string, campos: string[]): number | null => {
      for (const c of campos) {
        const x = dia.find((f) => norm(f.metrica) === metrica && norm(f.campo) === norm(c));
        if (x) return x.valor;
      }
      return null;
    };
    const primero = (metrica: string): number | null => dia.find((f) => norm(f.metrica) === metrica)?.valor ?? null;

    // Las sesiones del día: las de Traffic; si no vienen, las que cuenta cualquier métrica.
    const s =
      v("traffic", ["totalSessionCount"]) ??
      Math.max(0, ...dia.filter((f) => norm(f.campo) === "sessionscount").map((f) => f.valor));
    sesiones += s;
    usuarios += v("traffic", ["distinctUserCount", "distantUserCount"]) ?? 0;
    bots += v("traffic", ["totalBotSessionCount"]) ?? 0;

    const suma = (k: keyof typeof pond, x: number | null) => {
      if (x == null || !s) return;
      pond[k][0] += x * s;
      pond[k][1] += s;
    };
    suma("pps", v("traffic", ["PagesPerSessionPercentage", "pagesPerSession"]));
    suma("scroll", v("scrolldepth", ["averageScrollDepth"]) ?? primero("scrolldepth"));
    suma("tiempo", v("engagementtime", ["activeTime"]) ?? v("engagementtime", ["totalTime"]));

    for (const [m, k] of Object.entries(FRUSTRACION)) {
      const p = v(m, ["sessionsWithMetricPercentage"]);
      if (p != null && s) {
        pct[k][0] += p * s;
        pct[k][1] += s;
      }
      veces[k] += v(m, ["subTotal"]) ?? 0;
    }
  }

  const media = (x: number[]) => (x[1] ? r1(x[0] / x[1]) : null);
  return {
    sesiones,
    usuarios,
    bots,
    paginasSesion: pond.pps[1] ? Math.round((pond.pps[0] / pond.pps[1]) * 100) / 100 : null,
    scroll: media(pond.scroll),
    tiempoActivo: pond.tiempo[1] ? Math.round(pond.tiempo[0] / pond.tiempo[1]) : null,
    pct: Object.fromEntries(CLAVES.map((k) => [k, media(pct[k])])) as Record<Frustracion, number | null>,
    veces,
  };
}

/** De una URL de Clarity, la ruta sin dominio, parámetros ni barra final. */
function ruta(url: string): string {
  try {
    const u = new URL(url);
    return u.pathname.replace(/\/+$/, "") || "/";
  } catch {
    return url.split(/[?#]/)[0].replace(/^https?:\/\/[^/]+/, "").replace(/\/+$/, "") || "/";
  }
}

export function usabilidad(filas: ClarityFila[], today: string): UsabilidadData {
  const since = shiftDay(today, -29);
  const en30 = filas.filter((f) => f.fecha >= since && f.fecha <= today);
  // Sin corte: sólo las filas generales (las de páginas populares o navegador traen su nombre).
  const total = en30.filter((f) => f.corte === "total" && !f.valorCorte);
  const fechas = [...new Set(total.map((f) => f.fecha))].sort();

  const grupos = (corte: string, clave: (f: ClarityFila) => string) => {
    const m = new Map<string, ClarityFila[]>();
    for (const f of en30.filter((x) => x.corte === corte && x.valorCorte)) {
      const k = clave(f);
      m.set(k, [...(m.get(k) ?? []), f]);
    }
    return [...m].map(([k, xs]) => ({ clave: k, url: corte === "URL" ? xs[0].valorCorte.split(/[?#]/)[0] : undefined, ...resumir(xs) }));
  };

  const dias = Array.from({ length: 30 }, (_, k) => shiftDay(since, k));
  const porDia = new Map(fechas.map((d) => [d, resumir(total.filter((f) => f.fecha === d))]));

  return {
    dias: fechas.length,
    desde: fechas[0] ?? null,
    kpi: resumir(total),
    diario: dias.map((day) => {
      const x = porDia.get(day);
      return { day, sesiones: x?.sesiones ?? 0, rage: x?.pct.rage ?? 0, dead: x?.pct.dead ?? 0, quickback: x?.pct.quickback ?? 0 };
    }),
    paginas: grupos("URL", (f) => ruta(f.valorCorte))
      .filter((g) => g.sesiones > 0)
      .sort((a, b) => b.sesiones - a.sesiones)
      .slice(0, 30),
    dispositivos: grupos("Device", (f) => f.valorCorte)
      .filter((g) => g.sesiones > 0)
      .sort((a, b) => b.sesiones - a.sesiones),
  };
}
