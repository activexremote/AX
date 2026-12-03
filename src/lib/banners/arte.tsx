import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react";

import { ART } from "@/components/challenges/illustrations";
import { CATEGORIES, challengeBySlug } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  La animación del challenge como fondo del banner
//
//  Cada challenge tiene su ilustración animada (components/challenges/
//  illustrations.tsx): el cursor que pulsa el botón de la landing, los leads
//  que caen en el embudo, la aguja que busca país… En la web se mueve con CSS
//  (art.scss). Aquí se calcula a mano dónde está cada pieza en el segundo `t`
//  —las mismas curvas y los mismos tiempos que el CSS— y sale un SVG quieto:
//
//   · en el editor, un fotograma por cuadro mientras se ve la animación;
//   · en el servidor (arte-servidor.ts), un PNG para la pieza y un fotograma
//     por cuadro para el MP4;
//   · con `t = null`, la «pose»: cada pieza en su momento más completo (la
//     barra llena, el check dibujado, el cursor sobre el botón).
//
//  No es IA ni una foto: es el dibujo de la marca. No lleva etiqueta de IA ni
//  cuesta nada, y sale igual en el PNG, en el vídeo y en el editor.
//
//  En el banner se guarda como image_path = "arte:<slug>" (sin archivo).
// ══════════════════════════════════════════════════════════

export const PREFIJO_ARTE = "arte:";

export const rutaArte = (slug: string) => `${PREFIJO_ARTE}${slug}`;

/** El challenge de una variante con la animación de fondo, o null. */
export function arteDe(path: string | null | undefined): string | null {
  if (!path?.startsWith(PREFIJO_ARTE)) return null;
  const slug = path.slice(PREFIJO_ARTE.length);
  return ART[slug] ? slug : null;
}

export const hayArte = (slug: string) => Boolean(ART[slug]);

// ── Curvas ───────────────────────────────────────────────

type Curva = readonly [number, number, number, number] | "pasos2" | "lineal";

const EASE = [0.25, 0.1, 0.25, 1] as const;
const EASE_IN = [0.42, 0, 1, 1] as const;
const EASE_OUT = [0, 0, 0.58, 1] as const;
const EASE_IN_OUT = [0.42, 0, 0.58, 1] as const;

/** cubic-bezier(x1, y1, x2, y2) en x, como lo calcula el navegador. */
function bezier([x1, y1, x2, y2]: readonly [number, number, number, number], x: number): number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const fx = (s: number) => ((ax * s + bx) * s + cx) * s;
  let s = x;
  for (let i = 0; i < 8; i++) {
    const err = fx(s) - x;
    if (Math.abs(err) < 1e-5) break;
    const d = (3 * ax * s + 2 * bx) * s + cx;
    if (Math.abs(d) < 1e-6) break;
    s -= err / d;
  }
  // Si Newton no converge (pendiente plana), bisección.
  if (Math.abs(fx(s) - x) > 1e-4) {
    let [lo, hi] = [0, 1];
    s = x;
    for (let i = 0; i < 30; i++) {
      if (fx(s) < x) lo = s;
      else hi = s;
      s = (lo + hi) / 2;
    }
  }
  return ((ay * s + by) * s + cy) * s;
}

function curva(c: Curva, x: number): number {
  if (c === "lineal") return x;
  if (c === "pasos2") return x < 0.5 ? 0 : 1; // steps(2, jump-none)
  return bezier(c, x);
}

// ── Las animaciones de art.scss ──────────────────────────

/** Una transformación CSS, ya separada: mover, girar, escalar, inclinar. */
type Tf = { tx?: number; ty?: number; s?: number; sx?: number; sy?: number; r?: number; ky?: number };
type Parada = { en: number[]; o?: number; t?: Tf; d?: number };
type Origen = "centro" | "izquierda" | "abajo" | readonly [number, number];
type Anim = {
  dur: number;
  curva: Curva;
  paradas: Parada[];
  origen?: Origen;
  /** Lo que pone la clase sin animar (opacity: 0 del aro, el trazo sin dibujar…). */
  base?: { o?: number; d?: number };
  /** El momento (0–1) en que la pieza está más completa: la imagen quieta. */
  pose?: number;
};

const CB = (a: number, b: number, c: number, d: number) => [a, b, c, d] as const;

const ANIMS: Record<string, Anim> = {
  "a-halo": { dur: 6, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], o: 0.7 }, { en: [0.5], o: 1 }], pose: 0.5 },
  "a-glow": { dur: 2.8, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], o: 0.15, t: { s: 0.92 } }, { en: [0.5], o: 0.45, t: { s: 1.05 } }], pose: 0.5 },
  "a-draw": { dur: 4.5, curva: EASE_IN_OUT, base: { d: 1 }, paradas: [{ en: [0], d: 1 }, { en: [0.4, 0.85], d: 0, o: 1 }, { en: [1], d: 0, o: 0 }], pose: 0.6 },
  "a-growx": { dur: 4.5, curva: CB(0.2, 0.8, 0.2, 1), origen: "izquierda", paradas: [{ en: [0, 0.08], t: { sx: 0 } }, { en: [0.35, 0.85], t: { sx: 1 } }, { en: [1], t: { sx: 0 } }], pose: 0.6 },
  "a-growy": { dur: 4.5, curva: CB(0.2, 0.8, 0.2, 1), origen: "abajo", paradas: [{ en: [0, 0.05], t: { sy: 0 } }, { en: [0.35, 0.85], t: { sy: 1 } }, { en: [1], t: { sy: 0 } }], pose: 0.6 },
  "a-blink": { dur: 1.6, curva: "pasos2", paradas: [{ en: [0], o: 1 }, { en: [1], o: 0.25 }], pose: 0 },
  "a-dash": { dur: 1.2, curva: "lineal", base: { d: 0 }, paradas: [{ en: [1], d: -16 }], pose: 0 },
  "a-cursor": {
    dur: 4.2,
    curva: CB(0.6, 0, 0.3, 1),
    paradas: [
      { en: [0, 1], t: { tx: 250, ty: 205 } },
      { en: [0.34], t: { tx: 98, ty: 148 } },
      { en: [0.4], t: { tx: 98, ty: 148, s: 0.82 } },
      { en: [0.46, 0.7], t: { tx: 98, ty: 148, s: 1 } },
    ],
    pose: 0.55,
  },
  "a-press": { dur: 4.2, curva: EASE, paradas: [{ en: [0, 0.37], t: { s: 1 } }, { en: [0.41], t: { s: 0.9 } }, { en: [0.48], t: { s: 1.04 } }, { en: [0.55, 1], t: { s: 1 } }], pose: 0.6 },
  "a-ripple": { dur: 4.2, curva: EASE_OUT, base: { o: 0 }, paradas: [{ en: [0, 0.39], o: 0, t: { s: 0.4 } }, { en: [0.44], o: 1, t: { s: 1 } }, { en: [0.65, 1], o: 0, t: { s: 2.4 } }], pose: 0 },
  "a-type": { dur: 4.2, curva: EASE, origen: "izquierda", paradas: [{ en: [0, 0.48], t: { sx: 0 } }, { en: [0.66, 0.92], t: { sx: 1 } }, { en: [1], t: { sx: 0 } }], pose: 0.8 },
  "a-flash": { dur: 4.2, curva: EASE, paradas: [{ en: [0, 0.7], o: 0.5 }, { en: [0.76], o: 1 }, { en: [0.86, 1], o: 0.8 }], pose: 0.76 },
  "a-rise": { dur: 4, curva: CB(0.3, 1.4, 0.5, 1), paradas: [{ en: [0, 0.1], t: { ty: 28 } }, { en: [0.35, 0.85], t: { ty: 0 } }, { en: [1], t: { ty: 28 } }], pose: 0.6 },
  "a-bob": { dur: 3.6, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], t: { ty: 0 } }, { en: [0.5], t: { ty: -7 } }], pose: 0 },
  "a-twinkle": { dur: 2.4, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], o: 0, t: { s: 0.2, r: 0 } }, { en: [0.5], o: 1, t: { s: 1.1, r: 45 } }], pose: 0.5 },
  "a-drop": { dur: 3.4, curva: CB(0.5, 0, 0.6, 1), paradas: [{ en: [0], o: 0, t: { ty: -36 } }, { en: [0.15], o: 1 }, { en: [0.45, 0.6], o: 1, t: { ty: 0 } }, { en: [0.95], o: 1, t: { ty: 70 } }, { en: [1], o: 0, t: { ty: 70 } }], pose: 0.5 },
  "a-spinpulse": { dur: 4, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], t: { r: 0, s: 1 } }, { en: [0.5], t: { r: 90, s: 1.25 } }], pose: 0 },
  "a-pop": { dur: 4.5, curva: CB(0.3, 1.5, 0.5, 1), paradas: [{ en: [0, 0.2], o: 0, t: { s: 0 } }, { en: [0.38, 0.85], o: 1, t: { s: 1 } }, { en: [1], o: 0, t: { s: 0 } }], pose: 0.6 },
  "a-fall": { dur: 3.2, curva: CB(0.5, 0, 0.8, 0.6), paradas: [{ en: [0], o: 0, t: { ty: -10, s: 1 } }, { en: [0.12], o: 1 }, { en: [0.7], o: 1, t: { ty: 118, s: 0.6 } }, { en: [0.8, 1], o: 0, t: { ty: 130, s: 0.2 } }], pose: 0.4 },
  "a-drip": { dur: 1.6, curva: EASE_IN, paradas: [{ en: [0], o: 1, t: { ty: 0 } }, { en: [1], o: 0, t: { ty: 34 } }], pose: 0.2 },
  "a-beat": { dur: 1.4, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], t: { s: 1 } }, { en: [0.5], t: { s: 1.1 } }], pose: 0 },
  "a-travel": {
    dur: 6,
    curva: CB(0.6, 0, 0.3, 1),
    paradas: [{ en: [0, 0.08], t: { tx: 0 } }, { en: [0.3, 0.45], t: { tx: 92 } }, { en: [0.7, 0.88], t: { tx: 184 } }, { en: [1], o: 0, t: { tx: 184 } }],
    pose: 0.4,
  },
  "a-spin": { dur: 4, curva: "lineal", paradas: [{ en: [1], t: { r: 360 } }], pose: 0 },
  "a-spin-slow": { dur: 16, curva: "lineal", paradas: [{ en: [1], t: { r: 360 } }], pose: 0 },
  "a-radar": { dur: 3, curva: EASE_OUT, base: { o: 0 }, paradas: [{ en: [0], o: 0.9, t: { s: 0.3 } }, { en: [1], o: 0, t: { s: 1.35 } }], pose: 0.35 },
  "a-shine": { dur: 3, curva: EASE_IN_OUT, paradas: [{ en: [0], o: 0, t: { tx: -10 } }, { en: [0.3], o: 0.35 }, { en: [0.6, 1], o: 0, t: { tx: 80 } }], pose: 0.3 },
  "a-light": { dur: 3, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], o: 0.45 }, { en: [0.5], o: 1 }], pose: 0.5 },
  "a-slide": { dur: 5, curva: CB(0.2, 0.8, 0.2, 1), paradas: [{ en: [0, 0.3], o: 0, t: { tx: 40 } }, { en: [0.5, 0.9], o: 1, t: { tx: 0 } }, { en: [1], o: 0, t: { tx: 0 } }], pose: 0.7 },
  "a-letter": { dur: 4, curva: CB(0.6, 0, 0.4, 1), paradas: [{ en: [0, 0.1], t: { ty: -14 } }, { en: [0.5, 0.7], t: { ty: 56 } }, { en: [1], t: { ty: -14 } }], pose: 0.6 },
  "a-fly": { dur: 4, curva: EASE_IN_OUT, paradas: [{ en: [0, 0.45], o: 0, t: { tx: -40, ty: 50, s: 0.6 } }, { en: [0.6], o: 1 }, { en: [0.75], o: 1, t: { tx: 0, ty: 0, s: 1 } }, { en: [1], o: 0, t: { tx: 40, ty: -40, s: 0.8 } }], pose: 0.75 },
  "a-eyes": { dur: 4, curva: EASE, paradas: [{ en: [0, 0.88, 1], t: { sy: 1 } }, { en: [0.92], t: { sy: 0.1 } }], pose: 0 },
  "a-in": { dur: 5, curva: EASE, paradas: [{ en: [0, 0.08], o: 0, t: { ty: 10 } }, { en: [0.22, 0.88], o: 1, t: { ty: 0 } }, { en: [1], o: 0 }], pose: 0.5 },
  "a-hop": { dur: 1, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], t: { ty: 0 } }, { en: [0.4], t: { ty: -6 } }], pose: 0 },
  "a-snap": { dur: 4, curva: CB(0.5, 0, 0.3, 1.3), paradas: [{ en: [0, 0.1], o: 0, t: { ty: -70, r: -8 } }, { en: [0.2], o: 1 }, { en: [0.45, 0.8], o: 1, t: { ty: 0, r: 0 } }, { en: [1], o: 0, t: { ty: 0 } }], pose: 0.6 },
  "a-wand": { dur: 2.4, curva: EASE_IN_OUT, origen: [232, 170], paradas: [{ en: [0, 1], t: { r: -10 } }, { en: [0.5], t: { r: 10 } }], pose: 0.25 },
  "a-fill": { dur: 6, curva: EASE, base: { o: 0 }, paradas: [{ en: [0, 0.05], o: 0, t: { s: 0.4 } }, { en: [0.15, 0.75], o: 0.9, t: { s: 1 } }, { en: [0.9, 1], o: 0, t: { s: 1 } }], pose: 0.4 },
  "a-shout": { dur: 1.2, curva: EASE_IN_OUT, origen: "izquierda", paradas: [{ en: [0, 1], t: { s: 1, r: 0 } }, { en: [0.5], t: { s: 1.06, r: -3 } }], pose: 0 },
  "a-wave": { dur: 1.2, curva: EASE_OUT, paradas: [{ en: [0], o: 0, t: { tx: -6 } }, { en: [0.4], o: 1 }, { en: [1], o: 0, t: { tx: 6 } }], pose: 0.4 },
  "a-key": { dur: 2.7, curva: EASE, paradas: [{ en: [0, 0.88, 1], t: { s: 1 } }, { en: [0.92], t: { s: 0.88 } }], pose: 0 },
  "a-coin": { dur: 3.6, curva: CB(0.3, 1.4, 0.5, 1), paradas: [{ en: [0, 0.05], o: 0, t: { ty: -60 } }, { en: [0.25, 0.85], o: 1, t: { ty: 0 } }, { en: [1], o: 0, t: { ty: 0 } }], pose: 0.5 },
  "a-turn": { dur: 6, curva: EASE_IN_OUT, paradas: [{ en: [0, 1], t: { sx: 1 } }, { en: [0.5], t: { sx: 0.15 } }], pose: 0 },
  "a-pin": { dur: 4, curva: CB(0.3, 1.6, 0.5, 1), paradas: [{ en: [0, 0.1], o: 0, t: { ty: -40 } }, { en: [0.3, 0.85], o: 1, t: { ty: 0 } }, { en: [1], o: 0, t: { ty: 0 } }], pose: 0.5 },
  "a-hire": { dur: 4.5, curva: CB(0.3, 1.5, 0.5, 1), paradas: [{ en: [0, 0.4], o: 0, t: { s: 0 } }, { en: [0.58, 0.88], o: 1, t: { s: 1 } }, { en: [1], o: 0, t: { s: 0 } }], pose: 0.7 },
  "a-needle": { dur: 5, curva: CB(0.4, 1.6, 0.4, 1), origen: [120, 124], paradas: [{ en: [0], t: { r: -40 } }, { en: [0.3], t: { r: 35 } }, { en: [0.55], t: { r: -12 } }, { en: [0.75, 1], t: { r: -40 } }], pose: 0.55 },
  "a-flag": { dur: 1.8, curva: EASE_IN_OUT, origen: "izquierda", paradas: [{ en: [0, 1], t: { ky: 0 } }, { en: [0.5], t: { ky: -6 } }], pose: 0 },
  "a-tick": { dur: 4.8, curva: CB(0.3, 1.6, 0.5, 1), paradas: [{ en: [0, 0.05], t: { s: 0 } }, { en: [0.18, 0.85], t: { s: 1 } }, { en: [1], t: { s: 0 } }], pose: 0.5 },
  "a-hand": { dur: 4, curva: "lineal", origen: [262, 150], paradas: [{ en: [1], t: { r: 360 } }], pose: 0.1 },
  "a-hand-slow": { dur: 48, curva: "lineal", origen: [262, 150], paradas: [{ en: [1], t: { r: 360 } }], pose: 0.08 },
};

// ── Valores en un instante ───────────────────────────────

type Tfn = { tx: number; ty: number; sx: number; sy: number; r: number; ky: number };
const IDENTIDAD: Tfn = { tx: 0, ty: 0, sx: 1, sy: 1, r: 0, ky: 0 };
const completa = (t: Tf): Tfn => ({
  tx: t.tx ?? 0,
  ty: t.ty ?? 0,
  sx: t.sx ?? t.s ?? 1,
  sy: t.sy ?? t.s ?? 1,
  r: t.r ?? 0,
  ky: t.ky ?? 0,
});

/** Las paradas de una propiedad, con las implícitas del 0 % y el 100 % si faltan (como en CSS). */
function paradasDe<T>(a: Anim, valor: (p: Parada) => T | undefined, base: T): [number, T][] {
  const out: [number, T][] = [];
  for (const p of a.paradas) {
    const v = valor(p);
    if (v === undefined) continue;
    for (const en of p.en) out.push([en, v]);
  }
  out.sort((x, y) => x[0] - y[0]);
  if (!out.length || out[0][0] > 0) out.unshift([0, base]);
  if (out[out.length - 1][0] < 1) out.push([1, base]);
  return out;
}

function enTramo<T>(paradas: [number, T][], x: number, c: Curva, mezcla: (a: T, b: T, k: number) => T): T {
  for (let i = 0; i < paradas.length - 1; i++) {
    const [a, va] = paradas[i];
    const [b, vb] = paradas[i + 1];
    if (x >= a && x <= b) return b === a ? vb : mezcla(va, vb, curva(c, (x - a) / (b - a)));
  }
  return paradas[paradas.length - 1][1];
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpTf = (a: Tfn, b: Tfn, k: number): Tfn => ({
  tx: lerp(a.tx, b.tx, k),
  ty: lerp(a.ty, b.ty, k),
  sx: lerp(a.sx, b.sx, k),
  sy: lerp(a.sy, b.sy, k),
  r: lerp(a.r, b.r, k),
  ky: lerp(a.ky, b.ky, k),
});

type Estado = { o?: number; tf?: Tfn; d?: number };

function estado(a: Anim, x: number, opacidadPropia: number): Estado {
  const conO = a.paradas.some((p) => p.o !== undefined);
  const conT = a.paradas.some((p) => p.t !== undefined);
  const conD = a.paradas.some((p) => p.d !== undefined);
  const baseO = a.base?.o ?? opacidadPropia;
  return {
    o: conO ? enTramo(paradasDe(a, (p) => p.o, baseO), x, a.curva, lerp) : undefined,
    tf: conT ? enTramo(paradasDe(a, (p) => (p.t ? completa(p.t) : undefined), IDENTIDAD), x, a.curva, lerpTf) : undefined,
    d: conD ? enTramo(paradasDe(a, (p) => p.d, a.base?.d ?? 0), x, a.curva, lerp) : undefined,
  };
}

// ── El dibujo como árbol ─────────────────────────────────

type Nodo = {
  tag: string;
  attrs: Record<string, string | number>;
  kids: Nodo[];
  texto?: string;
  clase?: string;
  retraso?: number;
};

const SIN_GUION = new Set(["viewBox", "preserveAspectRatio", "gradientUnits", "gradientTransform", "pathLength", "keyPoints", "keyTimes", "keySplines", "calcMode", "repeatCount", "textLength"]);
const kebab = (k: string) => (SIN_GUION.has(k) ? k : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`));

/**
 * Las cifras de ejemplo del dibujo («+38 %», «4.280 €», «3.200 €/mes») en la
 * web son decorado; en un anuncio parecerían un resultado prometido. Se
 * quedan el símbolo y la unidad. «100» no: es el título del challenge
 * («Consigue tus primeros 100 leads»).
 */
export function sinCifras(texto: string): string {
  if (texto.trim() === "100") return texto;
  return texto.replace(/[+\-]?\d[\d.,]*\s?/g, "").trim();
}

function aNodos(n: ReactNode): Nodo[] {
  if (n == null || typeof n === "boolean") return [];
  if (Array.isArray(n)) return n.flatMap(aNodos);
  if (typeof n === "string" || typeof n === "number") return [{ tag: "#texto", attrs: {}, kids: [], texto: sinCifras(String(n)) }];
  if (!isValidElement(n)) return [];
  const el = n as ReactElement<Record<string, unknown>>;
  if (el.type === Fragment) return aNodos(el.props.children as ReactNode);
  if (typeof el.type === "function") return aNodos((el.type as (p: unknown) => ReactNode)(el.props));
  if (typeof el.type !== "string") return [];
  const { children, className, style, ...resto } = el.props;
  const attrs: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(resto)) {
    if (v == null || k === "key" || typeof v === "function" || typeof v === "object") continue;
    attrs[kebab(k)] = typeof v === "boolean" ? String(v) : (v as string | number);
  }
  const retraso = parseFloat(String((style as { animationDelay?: string } | undefined)?.animationDelay ?? "0")) || 0;
  const clase = typeof className === "string" ? className.split(/\s+/).find((c) => ANIMS[c]) : undefined;
  return [{ tag: el.type, attrs, kids: aNodos(children as ReactNode), clase, retraso }];
}

// ── Geometría: la caja de cada pieza (transform-box: fill-box) ──

type Caja = [number, number, number, number];
const num = (v: unknown, d = 0) => (v === undefined ? d : Number(v) || 0);

/** Los puntos de un trazado, con las curvas y los arcos troceados. */
export function puntosTrazado(d: string): [number, number][] {
  const tokens = d.match(/[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? [];
  const pts: [number, number][] = [];
  let i = 0;
  let cmd = "";
  let [x, y, sx, sy] = [0, 0, 0, 0];
  let [qx, qy] = [0, 0]; // último punto de control, para S y T
  const n = () => Number(tokens[i++]);
  const cubica = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
    for (let k = 1; k <= 16; k++) {
      const u = k / 16;
      const m = 1 - u;
      pts.push([m * m * m * x + 3 * m * m * u * x1 + 3 * m * u * u * x2 + u * u * u * x3, m * m * m * y + 3 * m * m * u * y1 + 3 * m * u * u * y2 + u * u * u * y3]);
    }
    [qx, qy, x, y] = [x2, y2, x3, y3];
  };
  const arco = (rx: number, ry: number, rot: number, grande: number, barrido: number, x2: number, y2: number) => {
    // De extremos a centro (SVG 1.1, apéndice F.6).
    if (!rx || !ry) {
      pts.push([x2, y2]);
      [x, y] = [x2, y2];
      return;
    }
    const fi = (rot * Math.PI) / 180;
    const [c, s] = [Math.cos(fi), Math.sin(fi)];
    const dx = (x - x2) / 2;
    const dy = (y - y2) / 2;
    const x1p = c * dx + s * dy;
    const y1p = -s * dx + c * dy;
    let [ax, ay] = [Math.abs(rx), Math.abs(ry)];
    const lam = (x1p * x1p) / (ax * ax) + (y1p * y1p) / (ay * ay);
    if (lam > 1) [ax, ay] = [ax * Math.sqrt(lam), ay * Math.sqrt(lam)];
    const num0 = ax * ax * ay * ay - ax * ax * y1p * y1p - ay * ay * x1p * x1p;
    const den = ax * ax * y1p * y1p + ay * ay * x1p * x1p;
    const k = (grande === barrido ? -1 : 1) * Math.sqrt(Math.max(0, num0 / den));
    const cxp = (k * ax * y1p) / ay;
    const cyp = (-k * ay * x1p) / ax;
    const cx = c * cxp - s * cyp + (x + x2) / 2;
    const cy = s * cxp + c * cyp + (y + y2) / 2;
    const ang = (ux: number, uy: number, vx: number, vy: number) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    const t1 = ang(1, 0, (x1p - cxp) / ax, (y1p - cyp) / ay);
    let dt = ang((x1p - cxp) / ax, (y1p - cyp) / ay, (-x1p - cxp) / ax, (-y1p - cyp) / ay);
    if (!barrido && dt > 0) dt -= 2 * Math.PI;
    if (barrido && dt < 0) dt += 2 * Math.PI;
    for (let j = 1; j <= 24; j++) {
      const a = t1 + (dt * j) / 24;
      pts.push([cx + ax * Math.cos(a) * c - ay * Math.sin(a) * s, cy + ax * Math.cos(a) * s + ay * Math.sin(a) * c]);
    }
    [x, y] = [x2, y2];
  };
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    const [ox, oy] = rel ? [x, y] : [0, 0];
    switch (cmd.toUpperCase()) {
      case "M":
        [x, y] = [ox + n(), oy + n()];
        [sx, sy] = [x, y];
        pts.push([x, y]);
        cmd = rel ? "l" : "L"; // los pares siguientes son líneas
        [qx, qy] = [x, y];
        break;
      case "L":
        [x, y] = [ox + n(), oy + n()];
        pts.push([x, y]);
        [qx, qy] = [x, y];
        break;
      case "H":
        x = ox + n();
        pts.push([x, y]);
        [qx, qy] = [x, y];
        break;
      case "V":
        y = oy + n();
        pts.push([x, y]);
        [qx, qy] = [x, y];
        break;
      case "C": {
        const a = [ox + n(), oy + n(), ox + n(), oy + n(), ox + n(), oy + n()] as const;
        cubica(...a);
        break;
      }
      case "S": {
        const [x1, y1] = [2 * x - qx, 2 * y - qy];
        const a = [ox + n(), oy + n(), ox + n(), oy + n()] as const;
        cubica(x1, y1, ...a);
        break;
      }
      case "Q": {
        const [x1, y1, x2, y2] = [ox + n(), oy + n(), ox + n(), oy + n()];
        cubica(x + (2 / 3) * (x1 - x), y + (2 / 3) * (y1 - y), x2 + (2 / 3) * (x1 - x2), y2 + (2 / 3) * (y1 - y2), x2, y2);
        [qx, qy] = [x1, y1];
        break;
      }
      case "T": {
        const [x1, y1] = [2 * x - qx, 2 * y - qy];
        const [x2, y2] = [ox + n(), oy + n()];
        cubica(x + (2 / 3) * (x1 - x), y + (2 / 3) * (y1 - y), x2 + (2 / 3) * (x1 - x2), y2 + (2 / 3) * (y1 - y2), x2, y2);
        [qx, qy] = [x1, y1];
        break;
      }
      case "A": {
        const [rx, ry, rot, g, b] = [n(), n(), n(), n(), n()];
        arco(rx, ry, rot, g, b, ox + n(), oy + n());
        [qx, qy] = [x, y];
        break;
      }
      case "Z":
        [x, y] = [sx, sy];
        pts.push([x, y]);
        [qx, qy] = [x, y];
        break;
      default:
        i++;
    }
  }
  return pts;
}

function longitud(pts: [number, number][]): number {
  let l = 0;
  for (let k = 1; k < pts.length; k++) l += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
  return l;
}

/** El punto al `f` (0–1) del recorrido, por distancia (animateMotion, calcMode paced). */
function puntoEn(pts: [number, number][], f: number): [number, number] {
  const total = longitud(pts);
  let falta = Math.min(1, Math.max(0, f)) * total;
  for (let k = 1; k < pts.length; k++) {
    const seg = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    if (falta <= seg && seg > 0) {
      const u = falta / seg;
      return [lerp(pts[k - 1][0], pts[k][0], u), lerp(pts[k - 1][1], pts[k][1], u)];
    }
    falta -= seg;
  }
  return pts[pts.length - 1] ?? [0, 0];
}

function cajaDe(n: Nodo): Caja | null {
  const a = n.attrs;
  switch (n.tag) {
    case "rect":
      return [num(a.x), num(a.y), num(a.x) + num(a.width), num(a.y) + num(a.height)];
    case "circle":
      return [num(a.cx) - num(a.r), num(a.cy) - num(a.r), num(a.cx) + num(a.r), num(a.cy) + num(a.r)];
    case "ellipse":
      return [num(a.cx) - num(a.rx), num(a.cy) - num(a.ry), num(a.cx) + num(a.rx), num(a.cy) + num(a.ry)];
    case "line":
      return [Math.min(num(a.x1), num(a.x2)), Math.min(num(a.y1), num(a.y2)), Math.max(num(a.x1), num(a.x2)), Math.max(num(a.y1), num(a.y2))];
    case "path": {
      const pts = puntosTrazado(String(a.d ?? ""));
      if (!pts.length) return null;
      return [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
    }
    case "text": {
      const fs = num(a["font-size"], 16);
      const texto = n.kids.map((k) => k.texto ?? "").join("");
      const ancho = texto.length * fs * 0.62;
      const x0 = a["text-anchor"] === "middle" ? num(a.x) - ancho / 2 : a["text-anchor"] === "end" ? num(a.x) - ancho : num(a.x);
      return [x0, num(a.y) - fs * 0.72, x0 + ancho, num(a.y)];
    }
    case "g": {
      const cajas = n.kids.map(cajaDe).filter((c): c is Caja => Boolean(c));
      if (!cajas.length) return null;
      return [Math.min(...cajas.map((c) => c[0])), Math.min(...cajas.map((c) => c[1])), Math.max(...cajas.map((c) => c[2])), Math.max(...cajas.map((c) => c[3]))];
    }
    default:
      return null;
  }
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;

function origenDe(a: Anim, n: Nodo): [number, number] {
  if (Array.isArray(a.origen)) return [a.origen[0], a.origen[1]];
  const c = cajaDe(n) ?? [0, 0, 0, 0];
  if (a.origen === "izquierda") return [c[0], (c[1] + c[3]) / 2];
  if (a.origen === "abajo") return [(c[0] + c[2]) / 2, c[3]];
  return [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2];
}

function transformDe(tf: Tfn, [ox, oy]: [number, number]): string {
  const partes = [`translate(${r3(ox + tf.tx)} ${r3(oy + tf.ty)})`];
  if (tf.r) partes.push(`rotate(${r3(tf.r)})`);
  if (tf.sx !== 1 || tf.sy !== 1) partes.push(`scale(${r3(Math.max(tf.sx, 0.0001))} ${r3(Math.max(tf.sy, 0.0001))})`);
  if (tf.ky) partes.push(`skewY(${r3(tf.ky)})`);
  partes.push(`translate(${r3(-ox)} ${r3(-oy)})`);
  return partes.join(" ");
}

const fase = (t: number, dur: number) => (((t % dur) + dur) % dur) / dur;

/** El nodo en el segundo `t` (o en su pose, con null): sin clases, con los valores ya puestos. */
function congelar(n: Nodo, t: number | null): Nodo {
  const attrs = { ...n.attrs };
  let kids = n.kids.map((k) => congelar(k, t));

  // animateMotion: lo que viaja por una línea, a su punto del recorrido.
  const viaje = n.kids.find((k) => k.tag === "animateMotion");
  if (viaje) {
    kids = kids.filter((k) => k.tag !== "animateMotion");
    const dur = parseFloat(String(viaje.attrs.dur ?? "3")) || 3;
    const empieza = parseFloat(String(viaje.attrs.begin ?? "0")) || 0;
    let f = t === null ? 0.5 : fase(t - empieza, dur);
    if (viaje.attrs.calcMode === "spline") {
      const ks = String(viaje.attrs.keySplines ?? "").split(/[\s,]+/).map(Number);
      if (ks.length === 4) f = bezier(ks as unknown as [number, number, number, number], f);
    }
    const [px, py] = puntoEn(puntosTrazado(String(viaje.attrs.path ?? "")), f);
    attrs.transform = `translate(${r3(px)} ${r3(py)})`;
  }

  const a = n.clase ? ANIMS[n.clase] : undefined;
  if (a) {
    const x = t === null ? (a.pose ?? 0) : fase(t - (n.retraso ?? 0), a.dur);
    const e = estado(a, x, attrs.opacity === undefined ? 1 : Number(attrs.opacity));
    if (e.o !== undefined) attrs.opacity = r3(Math.min(1, Math.max(0, e.o)));
    if (e.tf) attrs.transform = transformDe(e.tf, origenDe(a, n));
    if (n.clase === "a-draw") {
      // pathLength no lo entienden todos los motores: se usa la longitud de verdad.
      const L = longitud(puntosTrazado(String(attrs.d ?? "")));
      delete attrs.pathLength;
      attrs["stroke-dasharray"] = r3(L + 1);
      attrs["stroke-dashoffset"] = r3((e.d ?? 0) * (L + 1));
    } else if (e.d !== undefined) {
      attrs["stroke-dashoffset"] = r3(e.d);
    }
  }
  return { tag: n.tag, attrs, kids, texto: n.texto };
}

// ── A SVG ────────────────────────────────────────────────

const escAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escTexto = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Un texto del dibujo («?», «OKR», «$»…). En el navegador va tal cual; el
 * servidor no tiene fuentes del sistema y lo cambia por su silueta
 * (arte-servidor.ts). Devuelve el SVG que lo sustituye, o null para dejarlo.
 */
export type Texto = (t: { texto: string; x: number; y: number; size: number; weight: number; fill: string; anchor: string }) => string | null;

function aSvg(n: Nodo, texto?: Texto): string {
  if (n.tag === "#texto") return escTexto(n.texto ?? "");
  if (n.tag === "text" && texto) {
    const a = n.attrs;
    const sustituto = texto({
      texto: n.kids.map((k) => k.texto ?? "").join(""),
      x: num(a.x),
      y: num(a.y),
      size: num(a["font-size"], 16),
      weight: num(a["font-weight"], 700),
      fill: String(a.fill ?? "#fff"),
      anchor: String(a["text-anchor"] ?? "start"),
    });
    if (sustituto !== null) {
      const envoltura = Object.entries(a)
        .filter(([k]) => k === "opacity" || k === "transform")
        .map(([k, v]) => ` ${k}="${escAttr(String(v))}"`)
        .join("");
      return `<g${envoltura}>${sustituto}</g>`;
    }
  }
  const attrs = Object.entries(n.attrs)
    .map(([k, v]) => ` ${k}="${escAttr(String(v))}"`)
    .join("");
  const dentro = n.kids.map((k) => aSvg(k, texto)).join("");
  return dentro ? `<${n.tag}${attrs}>${dentro}</${n.tag}>` : `<${n.tag}${attrs}/>`;
}

// ── La escena ────────────────────────────────────────────

/** El lienzo de la escena: el de la foto de la IA (vertical), que la pieza recorta al centro. */
export const ESCENA = { w: 1024, h: 1536 } as const;

const ORO = "#E3C27A";

export function colorDe(slug: string): string {
  const ch = challengeBySlug(slug);
  return ch ? CATEGORIES[ch.category].color : "#7B6CFF";
}

const cacheArbol = new Map<string, Nodo[]>();

function arbol(slug: string): Nodo[] {
  let a = cacheArbol.get(slug);
  if (!a) {
    // El halo de la ilustración va en el fondo, más amplio y sin borde.
    a = aNodos(<>{ART[slug]?.(colorDe(slug))}</>);
    cacheArbol.set(slug, a);
  }
  return a;
}

/** Qué se pinta: todo, sólo el fondo (que no se mueve) o sólo el dibujo (transparente). */
export type Capa = "todo" | "fondo" | "dibujo";

/**
 * Dónde va el dibujo: arriba, en el centro o abajo, según dónde vaya el texto
 * de la composición. Siempre dentro de la zona que se ve en los tres
 * formatos (el 1:1 recorta arriba y abajo; la historia, los lados).
 */
export type Encuadre = "arriba" | "centro" | "abajo";

const SEGURA = { x: 80, y: 256, w: 864, h: 1024 } as const;

export function dibujoEn(encuadre: Encuadre = "centro") {
  const k = (SEGURA.w * 0.92) / 320;
  const w = 320 * k;
  const h = 240 * k;
  const x = (ESCENA.w - w) / 2;
  const y = encuadre === "arriba" ? SEGURA.y + 30 : encuadre === "abajo" ? SEGURA.y + SEGURA.h - h - 20 : (ESCENA.h - h) / 2;
  return { k, x, y, w, h };
}

/** El encuadre de cada composición: el dibujo, donde no va el texto. */
export function encuadreDe(composicion: string | null | undefined): Encuadre {
  if (composicion === "arriba" || composicion === "gigante") return "abajo";
  if (composicion === "centrado" || composicion === "panel" || composicion === "marco") return "centro";
  return "arriba";
}

export const leerEncuadre = (v: unknown): Encuadre => (v === "arriba" || v === "abajo" ? v : "centro");

/** El recorte de `object-fit: cover` del lienzo para una caja de w×h. */
export function recorte(caja?: { w: number; h: number }): [number, number, number, number] {
  const { w: W, h: H } = ESCENA;
  if (!caja) return [0, 0, W, H];
  const ar = caja.w / caja.h;
  if (ar > W / H) {
    const vh = W / ar;
    return [0, (H - vh) / 2, W, vh];
  }
  const vw = H * ar;
  return [(W - vw) / 2, 0, vw, H];
}

/**
 * La escena en SVG: el fondo de la línea (negro, con el color de la
 * categoría y el oro de los challenges) y la ilustración grande en el
 * cuadrado central, que es lo que se ve en todos los formatos.
 *
 *  · `t`: el segundo de la animación, o null para la pose.
 *  · `caja`: el tamaño en píxeles. Sin ella, el lienzo entero (1024×1536);
 *    con ella, el recorte al centro que haría `object-fit: cover`.
 *  · `vista`: otro recorte del lienzo (en sus unidades), para pintar sólo
 *    una parte; el tamaño en píxeles sale de la escala de `caja`.
 *  · `capa`: todo, sólo el fondo o sólo el dibujo (el vídeo pinta el fondo
 *    una vez y el dibujo en cada fotograma).
 *  · `texto`: cómo pintar los textos del dibujo (en el servidor, siluetas).
 *  · `encuadre`: el dibujo arriba, en el centro o abajo (encuadreDe).
 */
export function escenaArte(
  slug: string,
  opts: { t: number | null; caja?: { w: number; h: number }; vista?: [number, number, number, number]; capa?: Capa; texto?: Texto; encuadre?: Encuadre } = { t: null },
): string {
  const c = colorDe(slug);
  const { w: W, h: H } = ESCENA;
  const capa = opts.capa ?? "todo";
  const base = recorte(opts.caja);
  const [vx, vy, vw, vh] = opts.vista ?? base;
  const escala = opts.caja ? opts.caja.w / base[2] : 1;
  const ancho = Math.round(vw * escala);
  const alto = Math.round(vh * escala);

  const fondo = capa !== "dibujo";
  const conDibujo = capa !== "fondo";
  const dibujo = conDibujo
    ? arbol(slug)
        .map((n) => aSvg(congelar(n, opts.t), opts.texto))
        .join("")
    : "";
  const { k, x: dx, y: dy } = dibujoEn(opts.encuadre);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="${r3(vx)} ${r3(vy)} ${r3(vw)} ${r3(vh)}" preserveAspectRatio="xMidYMid slice">
<defs>${
    fondo
      ? `
<linearGradient id="axr-f" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#141126"/><stop offset="1" stop-color="#07060D"/></linearGradient>
<radialGradient id="axr-m1" gradientUnits="userSpaceOnUse" cx="${r3(W * 0.12)}" cy="${r3(H * 0.16)}" r="${r3(W * 0.78)}"><stop offset="0" stop-color="${c}" stop-opacity="0.62"/><stop offset="0.62" stop-color="${c}" stop-opacity="0"/></radialGradient>
<radialGradient id="axr-m2" gradientUnits="userSpaceOnUse" cx="${r3(W * 0.9)}" cy="${r3(H * 0.1)}" r="${r3(W * 0.62)}"><stop offset="0" stop-color="${ORO}" stop-opacity="0.45"/><stop offset="0.6" stop-color="${ORO}" stop-opacity="0"/></radialGradient>
<radialGradient id="axr-m3" gradientUnits="userSpaceOnUse" cx="${r3(W * 0.8)}" cy="${r3(H * 0.9)}" r="${r3(W * 0.82)}"><stop offset="0" stop-color="${c}" stop-opacity="0.5"/><stop offset="0.6" stop-color="${c}" stop-opacity="0"/></radialGradient>
<radialGradient id="axr-halo" gradientUnits="userSpaceOnUse" cx="${r3(dx + 160 * k)}" cy="${r3(dy + 132 * k)}" r="${r3(165 * k)}"><stop offset="0" stop-color="${c}" stop-opacity="0.42"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
<radialGradient id="axr-v" gradientUnits="userSpaceOnUse" cx="${W / 2}" cy="${H / 2}" r="${r3(H * 0.62)}"><stop offset="0.55" stop-color="#07060D" stop-opacity="0"/><stop offset="1" stop-color="#07060D" stop-opacity="0.55"/></radialGradient>`
      : ""
  }
</defs>${
    fondo
      ? `
<rect width="${W}" height="${H}" fill="url(#axr-f)"/>
<rect width="${W}" height="${H}" fill="url(#axr-m1)"/>
<rect width="${W}" height="${H}" fill="url(#axr-m2)"/>
<rect width="${W}" height="${H}" fill="url(#axr-m3)"/>
<rect width="${W}" height="${H}" fill="url(#axr-halo)"/>
<rect width="${W}" height="${H}" fill="url(#axr-v)"/>`
      : ""
  }${conDibujo ? `\n<g transform="translate(${r3(dx)} ${r3(dy)}) scale(${r3(k)})" fill="none">${dibujo}</g>` : ""}
</svg>`;
}

/** La escena como data URL, para el <img> del editor mientras se ve la animación. */
export function uriArte(slug: string, t: number | null = null, encuadre: Encuadre = "centro"): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(escenaArte(slug, { t, encuadre }))}`;
}

/** La escena quieta, servida por el panel (editor y galería). */
export const urlArte = (slug: string, composicion?: string | null) => `/admin/banners/arte/${slug}?e=${encuadreDe(composicion)}`;
