import { TRACK_OF, type Challenge, type ChallengeTrack } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Qué challenge sale cada día y qué tres lo acompañan
//
//  Todo aquí es puro (sin base de datos), para poder probarlo y simularlo.
//
//  EL ORDEN EDITORIAL (el mismo para todo el mundo)
//   1. Los 8 del lanzamiento, en su orden: son los que elegimos como los más
//      fuertes, y por eso abren la newsletter de cada persona nueva.
//   2. El resto, alternando las cuatro líneas (Founder, Professional, AI
//      Automation, Global) para que nadie reciba diez seguidos del mismo
//      tema. Dentro de cada línea van primero los que más se venden y se
//      ven (popularidad de los últimos 90 días), luego los que tienen
//      ganchos verificados, luego los más fáciles y, al final, por número.
//
//  EL DE HOY, PARA CADA PERSONA
//   · Primero, una novedad: un challenge que entró en el catálogo hace menos
//     de 21 días y que esa persona no ha recibido. Así los nuevos entran solos
//     en el flujo de todo el mundo en cuanto se publican.
//   · Si no, el primero del orden editorial que todavía no le ha llegado.
//   · Nunca uno que ya tiene (comprado o con el pase), salvo que tenga el
//     pase: entonces se le anima a hacer los que no ha terminado.
//   · Cuando ya los ha recibido todos, empieza otra vuelta por el que recibió
//     hace más tiempo. Ninguno se queda sin salir.
//
//  LOS TRES RELACIONADOS
//   · Misma categoría, misma línea y herramientas en común, en ese orden.
//   · Entre los igual de relacionados, el que menos veces le hemos sugerido:
//     así rotan y todos acaban saliendo también abajo.
//   · Como mucho dos de la misma categoría, y nunca el de hoy ni uno suyo.
// ══════════════════════════════════════════════════════════

export const DIAS_NOVEDAD = 21;
const LINEAS: ChallengeTrack[] = ["founder", "professional", "agents", "global"];

export type Popularidad = Map<string, number>;

/** El orden editorial de todos los challenges que se pueden anunciar. */
export function ordenEditorial(lista: readonly Challenge[], pop: Popularidad = new Map(), conGanchos: Set<string> = new Set()): Challenge[] {
  const lanzamiento = lista.filter((c) => c.launch).sort((a, b) => a.launch! - b.launch!);
  const resto = lista.filter((c) => !c.launch);
  const porLinea = new Map<ChallengeTrack, Challenge[]>(LINEAS.map((l) => [l, []]));
  for (const c of resto) porLinea.get(TRACK_OF[c.category])!.push(c);
  for (const cola of porLinea.values()) {
    cola.sort(
      (a, b) =>
        (pop.get(b.slug) ?? 0) - (pop.get(a.slug) ?? 0) ||
        Number(conGanchos.has(b.slug)) - Number(conGanchos.has(a.slug)) ||
        a.level - b.level ||
        a.n - b.n,
    );
  }
  const alternos: Challenge[] = [];
  for (let i = 0; alternos.length < resto.length; i++) for (const l of LINEAS) {
    const c = porLinea.get(l)![i];
    if (c) alternos.push(c);
  }
  return [...lanzamiento, ...alternos];
}

export type Historial = {
  /** slug → última vez (ms) que fue el challenge principal de esta persona. */
  principales: Map<string, number>;
  /** slug → cuántas veces se le ha sugerido abajo. */
  sugeridos: Map<string, number>;
};

export type Persona = {
  /** Los que ya tiene (comprados, o todos si tiene pase). */
  tiene: Set<string>;
  /** Los que ha terminado. */
  terminados: Set<string>;
  conPase: boolean;
};

/** El challenge principal de hoy para una persona, o null si no queda ninguno que proponerle. */
export function principalDeHoy(orden: readonly Challenge[], p: Persona, h: Historial, altas: Map<string, number>, ahora = Date.now()): Challenge | null {
  // Con el pase lo tiene todo: se le proponen los que no ha terminado.
  const proponibles = orden.filter((c) => (p.conPase ? !p.terminados.has(c.slug) : !p.tiene.has(c.slug)));
  if (!proponibles.length) return null;
  const nuevo = proponibles
    .filter((c) => !h.principales.has(c.slug) && ahora - (altas.get(c.slug) ?? 0) < DIAS_NOVEDAD * 86_400_000)
    .sort((a, b) => (altas.get(b.slug) ?? 0) - (altas.get(a.slug) ?? 0))[0];
  if (nuevo) return nuevo;
  const pendiente = proponibles.find((c) => !h.principales.has(c.slug));
  if (pendiente) return pendiente;
  // Otra vuelta: el que salió hace más tiempo (y, a igualdad, el primero del orden).
  return [...proponibles].sort((a, b) => (h.principales.get(a.slug) ?? 0) - (h.principales.get(b.slug) ?? 0))[0];
}

/** Los tres challenges que acompañan al de hoy. */
export function relacionados(principal: Challenge, orden: readonly Challenge[], p: Persona, h: Historial, n = 3): Challenge[] {
  const linea = TRACK_OF[principal.category];
  const herramientas = new Set(principal.tools);
  const puesto = new Map(orden.map((c, i) => [c.slug, i]));
  const afinidad = (c: Challenge) =>
    (c.category === principal.category ? 4 : 0) + (TRACK_OF[c.category] === linea ? 2 : 0) + Math.min(2, c.tools.filter((t) => herramientas.has(t)).length);
  const candidatos = orden
    .filter((c) => c.slug !== principal.slug && (p.conPase ? !p.terminados.has(c.slug) : !p.tiene.has(c.slug)))
    .sort(
      (a, b) =>
        afinidad(b) - afinidad(a) ||
        (h.sugeridos.get(a.slug) ?? 0) - (h.sugeridos.get(b.slug) ?? 0) ||
        (puesto.get(a.slug) ?? 0) - (puesto.get(b.slug) ?? 0),
    );
  const out: Challenge[] = [];
  const porCategoria = new Map<string, number>();
  for (const c of candidatos) {
    if (out.length >= n) break;
    const k = porCategoria.get(c.category) ?? 0;
    if (k >= 2) continue;
    porCategoria.set(c.category, k + 1);
    out.push(c);
  }
  // Si la diversidad deja huecos (pocos candidatos), se rellenan sin ella.
  for (const c of candidatos) if (out.length < n && !out.includes(c)) out.push(c);
  return out;
}
