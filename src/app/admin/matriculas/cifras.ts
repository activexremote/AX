import { INSTALMENTS, orderOffer } from "@/lib/stripe/catalog";
import { PASSES, isChallengeOffer, isPassOffer } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Las cuentas de los pedidos, compartidas por Matrículas y el Resumen
//
//  · Programa: en un pago a plazos, `amount_total` es lo que se cobra en
//    cada plazo, así que lo cobrado es importe × plazos pagados.
//  · Pase de 45 MIN CHALLENGES: suscripción mensual. Lo cobrado son las
//    cuotas pagadas × el precio del pase. Un pase cancelado (o con la última
//    cuota fallida) que llegó a cobrar algo sí se cobró: cuenta.
//  · Para recuperar: abandonos de gente que no ha acabado pagando por otro
//    pedido de la MISMA línea (programa o challenges), y una sola vez por
//    persona y línea. Quien compró un challenge de 29,99 € y dejó a medias la
//    matrícula del programa sigue siendo alguien a quien llamar.
// ══════════════════════════════════════════════════════════

export type PedidoMin = {
  status: string;
  email: string | null;
  offer: string;
  plan: string;
  amount_total: number | null;
  instalments_paid: number;
};

export const PLAZOS = INSTALMENTS;
/** Cuotas de ese pedido: las de su oferta (las antiguas eran 3; las de ahora, 5). */
export const cuotasDe = (offer: string) => orderOffer(offer)?.charges ?? PLAZOS;
const COBRADO_PROGRAMA = new Set(["pagado", "en_plazos", "completado"]);
/** Estados de un pase que ya ha cobrado alguna cuota. */
const PASE_COBRADO = new Set(["suscrito", "cancelado", "fallido"]);
const ABANDONO = new Set(["iniciado", "expirado"]);

/** ¿Este pedido ha cobrado algo? */
export function esCobrado(o: PedidoMin): boolean {
  if (isPassOffer(o.offer)) return PASE_COBRADO.has(o.status) && o.instalments_paid > 0;
  return COBRADO_PROGRAMA.has(o.status);
}

/** Céntimos cobrados de este pedido. */
export function cobrado(o: PedidoMin): number {
  if (!esCobrado(o)) return 0;
  if (isPassOffer(o.offer)) return o.instalments_paid * (PASSES[o.offer]?.priceCents ?? 0);
  if (!o.amount_total) return 0;
  return o.plan === "plazos" ? o.amount_total * Math.max(1, o.instalments_paid) : o.amount_total;
}

/** Céntimos que faltan de un pago a plazos en curso. */
export function porCobrar(o: PedidoMin): number {
  if (!o.amount_total || o.plan !== "plazos" || o.status !== "en_plazos") return 0;
  return o.amount_total * Math.max(0, cuotasDe(o.offer) - o.instalments_paid);
}

const linea = (o: PedidoMin) => (isChallengeOffer(o.offer) ? "challenges" : "programa");

/**
 * Los abandonos que merece la pena recuperar, en el orden recibido (el más
 * reciente primero si vienen ordenados por fecha descendente).
 */
export function paraRecuperar<T extends PedidoMin>(orders: T[]): T[] {
  const pagaron = new Set(orders.filter((o) => esCobrado(o) && o.email).map((o) => `${o.email!.toLowerCase()}|${linea(o)}`));
  const vistos = new Set<string>();
  return orders.filter((o) => {
    if (!ABANDONO.has(o.status)) return false;
    if (!o.email) return true;
    const clave = `${o.email.toLowerCase()}|${linea(o)}`;
    if (pagaron.has(clave) || vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}
