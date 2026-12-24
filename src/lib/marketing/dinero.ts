import { isPassOffer, PASSES, slugFromOffer } from "@/lib/challenges/catalog";
import { inLastDays, pct1, per, round2, shiftDay } from "@/lib/kpis/util";
import { canalDeVenta, lineaDeCampana, ORDEN_CANALES } from "@/lib/marketing/canales";
import type { Canal, Cobro, CobroFila, CobrosRaw, DineroData, HojaFila, LineaDinero, PedidoCobro, ProductoDinero, SesionPago } from "@/lib/marketing/types";

// ══════════════════════════════════════════════════════════
//  La pestaña Dinero: todos los cobros de Stripe de la ventana, qué se vendió,
//  lo que se queda Stripe, lo devuelto y lo que queda frente a la inversión.
//  Sin red: entran los cobros (lib/marketing/stripe.ts), los anuncios de la
//  hoja y las sesiones de pago, y sale lo que se pinta.
// ══════════════════════════════════════════════════════════

const DIAS = 30;
const sum = <T>(xs: T[], f: (x: T) => number) => xs.reduce((s, x) => s + f(x), 0);

/** Qué se vendió en un cobro y de qué línea es. */
export function productoDe(c: Cobro, pedido: PedidoCobro | undefined): { clave: string; linea: LineaDinero } {
  const offer = pedido?.offer ?? "";
  if (isPassOffer(offer)) return { clave: c.renovacion ? "pase-renovacion" : `pase:${PASSES[offer]?.plan ?? "pc"}`, linea: "challenges" };
  const slug = offer ? slugFromOffer(offer) : null;
  if (slug) return { clave: `challenge:${slug}`, linea: "challenges" };
  if (/^(professional|founder|curso|relampago)-/.test(offer)) return { clave: c.renovacion ? "programa-plazo" : `programa:${offer}`, linea: "programas" };
  // Sin pedido (cobros hechos a mano en Stripe, o de antes de la web): por la descripción.
  if (/45 MIN|challenge/i.test(c.descripcion)) return { clave: "challenges-otros", linea: "challenges" };
  if (/matr[ií]cula|professional|founder|plazos|curso/i.test(c.descripcion)) return { clave: "programa-otros", linea: "programas" };
  return { clave: "otros", linea: "otros" };
}

export function dinero(e: { today: string; cobros: CobrosRaw; ads: HojaFila[] | null; sesiones: SesionPago[] | null; mrr: number | null; pasesActivos: number | null }): DineroData {
  const { today, cobros: raw } = e;
  const enVentana = (day: string) => inLastDays(day, today, DIAS);
  const enAnterior = (day: string) => !enVentana(day) && inLastDays(day, shiftDay(today, -DIAS), DIAS);
  const pedidos = new Map(raw.pedidos.map((p) => [p.id, p]));
  const sesionDe = new Map((e.sesiones ?? []).filter((s) => s.orderId).map((s) => [s.orderId as string, s]));

  const todos = raw.cobros.filter((c) => enVentana(c.day));
  const ok = todos.filter((c) => c.estado === "cobrado");
  const fallidos = todos.filter((c) => c.estado === "fallido");
  const reembolsos = raw.reembolsos.filter((r) => enVentana(r.day));
  const cobrado = round2(sum(ok, (c) => c.importe));
  const comisiones = round2(sum(ok, (c) => c.comision));
  const reembolsado = round2(sum(reembolsos, (r) => r.importe));
  const neto = round2(cobrado - comisiones - reembolsado);

  const ads = e.ads ? e.ads.filter((r) => (r.fuente === "meta" || r.fuente === "google") && enVentana(r.fecha)) : null;
  const inversionDe = (linea?: "programas" | "challenges", canal?: "meta" | "google") =>
    ads ? round2(sum(ads.filter((r) => (!linea || lineaDeCampana(r.campana) === linea) && (!canal || r.fuente === canal)), (r) => r.inversionEur)) : null;
  const inversion = inversionDe();

  const info = (c: Cobro) => {
    const pedido = c.orderId ? pedidos.get(c.orderId) : undefined;
    const p = productoDe(c, pedido);
    const s = c.orderId ? sesionDe.get(c.orderId) : undefined;
    // Las renovaciones no vienen de ninguna visita; los programas se venden por llamada.
    const canal: Canal | null = c.renovacion || p.linea !== "challenges" ? null : s ? canalDeVenta(s) : "sin";
    return { ...p, canal };
  };

  // ── Por línea ──
  const lineas: LineaDinero[] = ["programas", "challenges", "otros"];
  const porLinea = lineas
    .map((linea) => {
      const xs = ok.filter((c) => info(c).linea === linea);
      const cob = round2(sum(xs, (c) => c.importe));
      const com = round2(sum(xs, (c) => c.comision));
      const reem = round2(sum(xs, (c) => c.reembolsado));
      const net = round2(cob - com - reem);
      const inv = linea === "otros" ? null : inversionDe(linea);
      return { linea, cobros: xs.length, cobrado: cob, comisiones: com, reembolsado: reem, neto: net, inversion: inv, resultado: inv != null ? round2(net - inv) : null, roas: inv ? round2(cob / inv) : null };
    })
    .filter((l) => l.cobros || l.inversion);

  // ── Por producto ──
  const prod = new Map<string, ProductoDinero>();
  for (const c of ok) {
    const { clave, linea } = info(c);
    const p = prod.get(clave) ?? { clave, linea, cobros: 0, cobrado: 0, reembolsado: 0, neto: 0 };
    p.cobros++;
    p.cobrado += c.importe;
    p.reembolsado += c.reembolsado;
    p.neto += c.importe - c.comision - c.reembolsado;
    prod.set(clave, p);
  }
  const porProducto = [...prod.values()].map((p) => ({ ...p, cobrado: round2(p.cobrado), reembolsado: round2(p.reembolsado), neto: round2(p.neto) })).sort((a, b) => b.cobrado - a.cobrado);

  // ── Por canal (challenges y primeras cuotas del pase) ──
  const canales = new Map<Canal, { canal: Canal; cobros: number; cobrado: number }>();
  for (const c of ok) {
    const { canal } = info(c);
    if (!canal) continue;
    const x = canales.get(canal) ?? { canal, cobros: 0, cobrado: 0 };
    x.cobros++;
    x.cobrado += c.importe;
    canales.set(canal, x);
  }
  for (const canal of ["meta", "google"] as const) {
    const inv = inversionDe("challenges", canal);
    if (inv && !canales.has(canal)) canales.set(canal, { canal, cobros: 0, cobrado: 0 });
  }
  const porCanal = ORDEN_CANALES.filter((k) => canales.has(k)).map((k) => {
    const x = canales.get(k)!;
    const inv = k === "meta" || k === "google" ? inversionDe("challenges", k) : null;
    return { canal: k, cobros: x.cobros, cobrado: round2(x.cobrado), inversion: inv, costeVenta: inv != null && x.cobros ? per(inv, x.cobros) : null, roas: inv ? round2(x.cobrado / inv) : null };
  });

  // ── Por día ──
  const days = Array.from({ length: DIAS }, (_, k) => shiftDay(today, k - (DIAS - 1)));
  const diario = days.map((day) => {
    const xs = ok.filter((c) => c.day === day);
    return {
      day,
      programas: round2(sum(xs.filter((c) => info(c).linea === "programas"), (c) => c.importe)),
      challenges: round2(sum(xs.filter((c) => info(c).linea !== "programas"), (c) => c.importe)),
      reembolsos: round2(sum(reembolsos.filter((r) => r.day === day), (r) => r.importe)),
      inversion: ads ? round2(sum(ads.filter((r) => r.fecha === day), (r) => r.inversionEur)) : 0,
    };
  });

  // ── Últimos cobros ──
  const ultimos: CobroFila[] = [...todos]
    .sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : 0))
    .slice(0, 40)
    .map((c) => {
      const i = info(c);
      const estado: CobroFila["estado"] = c.estado === "fallido" ? "fallido" : c.reembolsado >= c.importe && c.importe > 0 ? "reembolsado" : c.reembolsado > 0 ? "parcial" : "cobrado";
      return {
        day: c.day,
        clave: i.clave,
        linea: i.linea,
        descripcion: c.descripcion,
        importe: c.importe,
        comision: c.comision,
        neto: c.estado === "fallido" ? 0 : round2(c.importe - c.comision - c.reembolsado),
        reembolsado: c.reembolsado,
        canal: i.canal,
        estado,
        renovacion: c.renovacion,
        pendiente: c.pendiente,
        pais: c.pais,
        motivo: c.motivo,
      };
    });

  // ── Pagos rechazados ──
  const fallos = new Map<string, { motivo: string; n: number; importe: number }>();
  for (const c of fallidos) {
    const k = c.motivo ?? "desconocido";
    const x = fallos.get(k) ?? { motivo: k, n: 0, importe: 0 };
    x.n++;
    x.importe += c.importe;
    fallos.set(k, x);
  }

  const renov = ok.filter((c) => c.renovacion);
  const pendientes = ok.filter((c) => c.pendiente);
  const proximo = pendientes.map((c) => c.disponibleDia).filter((d): d is string => Boolean(d)).sort()[0] ?? null;

  return {
    kpi: {
      cobrado,
      cobradoPrev: round2(sum(raw.cobros.filter((c) => c.estado === "cobrado" && enAnterior(c.day)), (c) => c.importe)),
      cobros: ok.length,
      ticketMedio: ok.length ? round2(cobrado / ok.length) : null,
      comisiones,
      comisionPct: pct1(comisiones, cobrado),
      comisionCambio: round2(sum(ok, (c) => c.comisionCambio)),
      comisionIva: round2(sum(ok, (c) => c.comisionIva)),
      reembolsado,
      reembolsos: reembolsos.length,
      neto,
      inversion,
      resultado: inversion != null ? round2(neto - inversion) : null,
      roas: inversion ? round2(cobrado / inversion) : null,
      mrr: e.mrr,
      pasesActivos: e.pasesActivos,
      renovaciones: renov.length,
      renovado: round2(sum(renov, (c) => c.importe)),
      fallidos: fallidos.length,
      fallidoImporte: round2(sum(fallidos, (c) => c.importe)),
      pendiente: round2(sum(pendientes, (c) => c.importe - c.comision)),
      proximoDisponible: proximo,
    },
    saldo: raw.saldo,
    porLinea,
    porProducto,
    porCanal,
    diario,
    ultimos,
    fallos: [...fallos.values()].map((x) => ({ ...x, importe: round2(x.importe) })).sort((a, b) => b.n - a.n),
    otrasMonedas: raw.otrasMonedas,
    recortado: raw.recortado,
  };
}
