import { callsData, challengesData, crmData, ventasData } from "@/lib/kpis/calculos";
import type { CallsRaw, ChallengesRaw, CrmRaw, OrderRow } from "@/lib/kpis/types";
import { inLastDays, pct1, per, round2, shiftDay } from "@/lib/kpis/util";
import { dinero as construirDinero } from "@/lib/marketing/dinero";
import { ORDEN_CANALES, ORDEN_TIPOS, TIPO_DE_CANAL, canalDe, canalDeLead, canalDeVenta, esLandingChallenges, grupoDeEstado, lineaDeCampana } from "@/lib/marketing/canales";
import type {
  CampanaFila,
  Canal,
  CanalFila,
  CanalesData,
  ChallengesPanel,
  CobrosRaw,
  HojaFila,
  Linea,
  Paso,
  ProgramasData,
  SesionPago,
  WebData,
} from "@/lib/marketing/types";
import type { Embudo } from "@/lib/newsletter/metricas";

// ══════════════════════════════════════════════════════════
//  Las cuentas del panel de marketing. Sin red: entra lo que han devuelto
//  las fuentes (null si no están conectadas) y sale lo que se pinta.
//  Ventana: los últimos 30 días en hora de Madrid, hoy incluido.
// ══════════════════════════════════════════════════════════

export type Entrada = {
  today: string;
  hoja: HojaFila[] | null;
  crm: CrmRaw | null;
  calls: CallsRaw | null;
  orders: OrderRow[] | null;
  challenges: ChallengesRaw | null;
  sesiones: SesionPago[] | null;
  /** Todos los cobros de Stripe de la ventana y los 30 días de antes. */
  cobros: CobrosRaw | null;
  newsletter: Embudo | null;
};

const DIAS = 30;

export function dias30(today: string): string[] {
  return Array.from({ length: DIAS }, (_, k) => shiftDay(today, k - (DIAS - 1)));
}

/** Los pasos de un embudo con el % frente al paso anterior que tiene dato. */
function pasos(items: { key: string; value: number | null; fuente: string }[]): Paso[] {
  let prev: number | null = null;
  return items.map((x) => {
    const rate = x.value != null && prev != null && prev > 0 ? pct1(x.value, prev) : null;
    if (x.value != null) prev = x.value;
    return { ...x, rate };
  });
}

const sum = <T>(xs: T[], f: (x: T) => number) => xs.reduce((s, x) => s + f(x), 0);

/** Campañas de Meta y Google de una línea, de mayor a menor inversión. */
function campanas(ads: HojaFila[], linea: Linea): CampanaFila[] {
  const by = new Map<string, CampanaFila>();
  for (const r of ads) {
    if (lineaDeCampana(r.campana) !== linea) continue;
    const canal = r.fuente === "meta" ? "meta" : "google";
    const k = `${canal}|${r.campana}`;
    const c = by.get(k) ?? { campaign: r.campana || "—", canal, linea, inversion: 0, impresiones: 0, clics: 0, ctr: null, resultados: 0, coste: null };
    c.inversion += r.inversionEur;
    c.impresiones += r.impresiones;
    c.clics += r.clics;
    c.resultados += linea === "challenges" ? r.compras : r.leads;
    by.set(k, c);
  }
  return [...by.values()]
    .map((c) => ({ ...c, inversion: round2(c.inversion), ctr: pct1(c.clics, c.impresiones), coste: per(c.inversion, c.resultados) }))
    .sort((a, b) => b.inversion - a.inversion);
}

export function construir(e: Entrada) {
  const { today } = e;
  const days = dias30(today);
  const enVentana = (day: string) => inLastDays(day, today, DIAS);

  const hoja = e.hoja;
  const ads = hoja ? hoja.filter((r) => (r.fuente === "meta" || r.fuente === "google") && enVentana(r.fecha)) : null;
  const web = hoja ? hoja.filter((r) => r.fuente === "web" && enVentana(r.fecha)) : null;
  const ga4 = hoja ? hoja.filter((r) => r.fuente === "ga4" && enVentana(r.fecha)) : null;
  const sesiones = e.sesiones ? e.sesiones.filter((s) => enVentana(s.day)) : null;

  const inversionDe = (linea: Linea, canal?: "meta" | "google") =>
    ads ? round2(sum(ads.filter((r) => lineaDeCampana(r.campana) === linea && (!canal || r.fuente === canal)), (r) => r.inversionEur)) : null;

  // ───────────── Programas ─────────────
  const crm = e.crm ? crmData(e.crm, today) : null;
  const calls = e.calls && e.crm ? callsData(e.calls.calls, e.calls.duplicates, e.crm.leads, today) : null;
  const ventas = e.orders ? ventasData(e.orders, today) : null;
  const invProg = inversionDe("programas");
  const adsProg = ads ? ads.filter((r) => lineaDeCampana(r.campana) === "programas") : null;
  const leads30 = crm ? crm.leads30 : null;
  const recientes = e.crm ? e.crm.leads.filter((l) => enVentana(l.day)) : null;
  const seguimiento = recientes ? recientes.filter((l) => grupoDeEstado(l.status) === "seguimiento").length : null;
  const cobrado = ventas ? round2(ventas.cobrado30 / 100) : null;

  const porCanalLeads = recientes
    ? (["meta", "google", "otros", "sin"] as const).map((canal) => {
        const xs = recientes.filter((l) => canalDeLead(l.source) === canal);
        const g = (k: ReturnType<typeof grupoDeEstado>) => xs.filter((l) => grupoDeEstado(l.status) === k).length;
        return { canal, seguimiento: g("seguimiento"), pendiente: g("pendiente"), descartado: g("descartado"), sinGestionar: g("sinGestionar"), total: xs.length };
      }).filter((r) => r.total > 0)
    : null;

  const programas: ProgramasData = {
    kpi: {
      inversion: invProg,
      meta: inversionDe("programas", "meta"),
      google: inversionDe("programas", "google"),
      leads: leads30,
      leads7: crm ? crm.leadsLast7 : null,
      leadsPrev7: crm ? crm.leadsPrev7 : null,
      cpl: invProg != null && leads30 ? per(invProg, leads30) : null,
      llamadosPct: calls ? calls.leadsCalled.pct : null,
      sinLlamar: calls ? calls.leadsCalled.total - calls.leadsCalled.called : null,
      primeraLlamadaH: calls ? calls.avgHoursToFirstCall : null,
      matriculas: ventas ? ventas.matriculas30 : null,
      cobrado,
      cac: invProg != null && ventas?.matriculas30 ? per(invProg, ventas.matriculas30) : null,
      roas: invProg && cobrado != null ? round2(cobrado / invProg) : null,
    },
    embudo: pasos([
      { key: "impresiones", value: adsProg ? sum(adsProg, (r) => r.impresiones) : null, fuente: "Meta + Google" },
      { key: "clics", value: adsProg ? sum(adsProg, (r) => r.clics) : null, fuente: "Meta + Google" },
      { key: "leads", value: leads30, fuente: "Zoho" },
      { key: "llamados", value: calls ? calls.leadsCalled.called : null, fuente: "Aircall" },
      { key: "seguimiento", value: seguimiento, fuente: "Zoho" },
      { key: "matriculas", value: ventas ? ventas.matriculas30 : null, fuente: "Stripe" },
    ]),
    porCanal: porCanalLeads,
    diario: days.map((day) => ({
      day,
      leads: recientes ? recientes.filter((l) => l.day === day).length : 0,
      meta: adsProg ? round2(sum(adsProg.filter((r) => r.fecha === day && r.fuente === "meta"), (r) => r.inversionEur)) : 0,
      google: adsProg ? round2(sum(adsProg.filter((r) => r.fecha === day && r.fuente === "google"), (r) => r.inversionEur)) : 0,
    })),
    campanas: ads ? campanas(ads, "programas") : [],
  };

  // ───────────── Canales (todas las líneas) ─────────────
  const filas = new Map<Canal, CanalFila>(ORDEN_CANALES.map((c) => [c, { canal: c, tipo: TIPO_DE_CANAL[c], visitas: 0, leads: 0, pagosAbiertos: 0, ventas: 0, ingresos: 0, inversion: null }]));
  if (web) {
    for (const r of web) {
      const f = filas.get(canalDe(r.origen, r.medio))!;
      f.visitas += r.sesiones;
      f.leads += r.leads;
    }
  }
  if (sesiones) {
    for (const s of sesiones) {
      const f = filas.get(canalDeVenta(s))!;
      f.pagosAbiertos++;
      if (s.paid) {
        f.ventas++;
        f.ingresos += s.amountEur;
      }
    }
  }
  if (ads) {
    filas.get("meta")!.inversion = round2(sum(ads.filter((r) => r.fuente === "meta"), (r) => r.inversionEur));
    filas.get("google")!.inversion = round2(sum(ads.filter((r) => r.fuente === "google"), (r) => r.inversionEur));
  }
  const canalesFilas = [...filas.values()]
    .map((f) => ({ ...f, ingresos: round2(f.ingresos) }))
    .filter((f) => f.visitas || f.leads || f.pagosAbiertos || f.inversion);
  const canales: CanalesData = {
    filas: canalesFilas,
    porTipo: ORDEN_TIPOS.map((tipo) => {
      const xs = canalesFilas.filter((f) => f.tipo === tipo);
      return {
        tipo,
        visitas: sum(xs, (f) => f.visitas),
        leads: sum(xs, (f) => f.leads),
        pagosAbiertos: sum(xs, (f) => f.pagosAbiertos),
        ventas: sum(xs, (f) => f.ventas),
        ingresos: round2(sum(xs, (f) => f.ingresos)),
        inversion: round2(sum(xs, (f) => f.inversion ?? 0)),
      };
    }).filter((t) => t.visitas || t.leads || t.pagosAbiertos || t.inversion),
    newsletter: e.newsletter
      ? {
          enviados: e.newsletter.enviados,
          medibles: e.newsletter.medibles,
          abiertos: e.newsletter.abiertos,
          clics: e.newsletter.clics,
          empezaron: e.newsletter.empezaron,
          compras: e.newsletter.compras,
          ingresos: round2(e.newsletter.ingresos / 100),
          bajas: e.newsletter.bajas,
        }
      : null,
  };

  // ───────────── Challenges ─────────────
  const ch = e.challenges ? challengesData(e.challenges, today) : null;
  const invCh = inversionDe("challenges");
  const webCh = web ? web.filter((r) => esLandingChallenges(r.landing)) : null;
  const visitas = webCh ? sum(webCh, (r) => r.sesiones) : null;
  const clicsComprar = webCh ? sum(webCh, (r) => r.clicsComprar) : null;
  const pagados = sesiones ? sesiones.filter((s) => s.paid) : null;
  const ingresosStripe = pagados ? round2(sum(pagados, (s) => s.amountEur)) : null;
  // Ingresos: lo cobrado según los pedidos (sueltos + cuotas de pase, también
  // renovaciones); sin pedidos, lo de las sesiones de Stripe.
  const ingresosCh = ch ? round2(ch.ingresos30 / 100) : ingresosStripe;
  const adsCh = ads ? ads.filter((r) => lineaDeCampana(r.campana) === "challenges") : null;

  const porLanding = new Map<string, { landing: string; visitas: number; clicsComprar: number; pagosAbiertos: number; compras: number }>();
  for (const r of webCh ?? []) {
    const l = porLanding.get(r.landing) ?? { landing: r.landing, visitas: 0, clicsComprar: 0, pagosAbiertos: 0, compras: 0 };
    l.visitas += r.sesiones;
    l.clicsComprar += r.clicsComprar;
    l.pagosAbiertos += r.pagosAbiertos;
    l.compras += r.compras;
    porLanding.set(r.landing, l);
  }

  // Ventas de challenges por canal: las mismas filas de Canales, pero las
  // visitas sólo de las landings de challenges.
  const chCanal = new Map<Canal, CanalFila>(ORDEN_CANALES.map((c) => [c, { canal: c, tipo: TIPO_DE_CANAL[c], visitas: 0, leads: 0, pagosAbiertos: 0, ventas: 0, ingresos: 0, inversion: null }]));
  for (const r of webCh ?? []) chCanal.get(canalDe(r.origen, r.medio))!.visitas += r.sesiones;
  for (const s of sesiones ?? []) {
    const f = chCanal.get(canalDeVenta(s))!;
    f.pagosAbiertos++;
    if (s.paid) {
      f.ventas++;
      f.ingresos += s.amountEur;
    }
  }
  if (adsCh) {
    chCanal.get("meta")!.inversion = round2(sum(adsCh.filter((r) => r.fuente === "meta"), (r) => r.inversionEur));
    chCanal.get("google")!.inversion = round2(sum(adsCh.filter((r) => r.fuente === "google"), (r) => r.inversionEur));
  }

  const challenges: ChallengesPanel = {
    kpi: {
      inversion: invCh,
      visitas,
      clicsComprar,
      pagosAbiertos: sesiones ? sesiones.length : null,
      sinTerminar: sesiones ? sesiones.filter((s) => s.status === "expired").length : null,
      ventas: pagados ? pagados.length : null,
      ingresos: ingresosCh,
      costeVenta: invCh != null && pagados?.length ? per(invCh, pagados.length) : null,
      roas: invCh && ingresosCh != null ? round2(ingresosCh / invCh) : null,
      pasesActivos: ch ? ch.pases.activos : null,
      mrr: ch ? round2(ch.pases.mrr / 100) : null,
    },
    embudo: pasos([
      { key: "visitas", value: visitas, fuente: "GA4" },
      { key: "clicsComprar", value: clicsComprar, fuente: "GA4" },
      { key: "pagosAbiertos", value: sesiones ? sesiones.length : null, fuente: "Stripe" },
      { key: "pagoPulsado", value: webCh ? sum(webCh, (r) => r.pagoPulsado) : null, fuente: "GA4" },
      { key: "ventas", value: pagados ? pagados.length : null, fuente: "Stripe" },
    ]),
    diario: days.map((day) => {
      const delDia = (sesiones ?? []).filter((s) => s.day === day);
      const v = delDia.filter((s) => s.paid).length;
      return { day, ventas: v, sinPagar: delDia.length - v, inversion: adsCh ? round2(sum(adsCh.filter((r) => r.fecha === day), (r) => r.inversionEur)) : 0 };
    }),
    porCanal: [...chCanal.values()].map((f) => ({ ...f, ingresos: round2(f.ingresos) })).filter((f) => f.visitas || f.pagosAbiertos || f.inversion),
    landings: [...porLanding.values()].sort((a, b) => b.visitas - a.visitas).slice(0, 15),
    top: ch ? ch.top : [],
    campanas: ads ? campanas(ads, "challenges") : [],
  };

  // ───────────── Web ─────────────
  let webData: WebData | null = null;
  if (web && ga4) {
    const sesionesWeb = sum(ga4, (r) => r.sesiones);
    const landings = new Map<string, { landing: string; sesiones: number; leads: number; pagosAbiertos: number }>();
    const origenes = new Map<string, { origen: string; medio: string; canal: Canal; sesiones: number; leads: number }>();
    for (const r of web) {
      const l = landings.get(r.landing || "—") ?? { landing: r.landing || "—", sesiones: 0, leads: 0, pagosAbiertos: 0 };
      l.sesiones += r.sesiones;
      l.leads += r.leads;
      l.pagosAbiertos += r.pagosAbiertos;
      landings.set(l.landing, l);
      const k = `${r.origen}|${r.medio}`;
      const o = origenes.get(k) ?? { origen: r.origen, medio: r.medio, canal: canalDe(r.origen, r.medio), sesiones: 0, leads: 0 };
      o.sesiones += r.sesiones;
      o.leads += r.leads;
      origenes.set(k, o);
    }
    webData = {
      sesiones: sesionesWeb,
      interaccionPct: pct1(sum(ga4, (r) => r.sesionesInteraccion), sesionesWeb),
      leads: sum(web, (r) => r.leads),
      diario: days.map((day) => ({ day, sesiones: sum(ga4.filter((r) => r.fecha === day), (r) => r.sesiones) })),
      landings: [...landings.values()].sort((a, b) => b.sesiones - a.sesiones).slice(0, 20),
      origenes: [...origenes.values()].sort((a, b) => b.sesiones - a.sesiones).slice(0, 20),
    };
  }

  return {
    programas,
    challenges,
    canales,
    web: webData,
    dinero: e.cobros
      ? construirDinero({ today, cobros: e.cobros, ads: e.hoja, sesiones: e.sesiones, mrr: challenges.kpi.mrr, pasesActivos: challenges.kpi.pasesActivos })
      : null,
    inversionDiaria: days.map((day) => ({
      day,
      programas: ads ? round2(sum(ads.filter((r) => r.fecha === day && lineaDeCampana(r.campana) === "programas"), (r) => r.inversionEur)) : 0,
      challenges: ads ? round2(sum(ads.filter((r) => r.fecha === day && lineaDeCampana(r.campana) === "challenges"), (r) => r.inversionEur)) : 0,
    })),
    hojaActualizada: hoja ? hoja.reduce((m, r) => (r.actualizado > m ? r.actualizado : m), "") || null : null,
  };
}
