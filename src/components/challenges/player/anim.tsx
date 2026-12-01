"use client";

import type { CSSProperties, ReactNode } from "react";

// ══════════════════════════════════════════════════════════
//  El kit de animación de los vídeos de challenge
//
//  Todo es una función del tiempo: cada escena recibe `t` (milisegundos desde
//  que empezó) y pinta lo que toca en ese instante. Nada de timers ni de
//  animaciones CSS sueltas: así el vídeo se puede pausar, rebobinar, saltar a
//  un capítulo o ir a 2× y cada fotograma es exactamente el mismo.
//
//  El escenario mide siempre 1280 × 720 y el reproductor lo escala al hueco
//  que tenga: las escenas se dibujan en píxeles fijos.
// ══════════════════════════════════════════════════════════

export const W = 1280;
export const H = 720;

/** Progreso 0..1 de `t` entre `a` y `b`. */
export function prog(t: number, a: number, b: number): number {
  if (b <= a) return t >= b ? 1 : 0;
  return Math.min(1, Math.max(0, (t - a) / (b - a)));
}

export const ease = {
  inOut: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  out: (x: number) => 1 - (1 - x) ** 3,
  back: (x: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2;
  },
};

/** Entrada suave: 0 → 1 en `dur` ms a partir de `at`. */
export function inn(t: number, at: number, dur = 500): number {
  return ease.out(prog(t, at, at + dur));
}

/** Aparece en `at` y desaparece en `until`. */
export function window_(t: number, at: number, until: number, fade = 400): number {
  return Math.min(inn(t, at, fade), 1 - ease.out(prog(t, until - fade, until)));
}

/** El texto que se ha «tecleado» a `cps` caracteres por segundo desde `at`. */
export function typed(text: string, t: number, at: number, cps = 32): string {
  if (t <= at) return "";
  return text.slice(0, Math.floor(((t - at) / 1000) * cps));
}

/** ¿Ha terminado de teclearse? Para saber cuándo enseñar el cursor de texto. */
export function typingDone(text: string, t: number, at: number, cps = 32): boolean {
  return t >= at + (text.length / cps) * 1000;
}

type Key<T> = readonly [number, T];

/** Interpola números entre fotogramas clave, con suavizado. */
export function track(t: number, keys: readonly Key<number>[]): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (t <= t1) return v0 + (v1 - v0) * ease.inOut(prog(t, t0, t1));
  }
  return keys[keys.length - 1][1];
}

/** Lo mismo para un punto (x, y). */
export function trackXY(t: number, keys: readonly Key<readonly [number, number]>[]): [number, number] {
  return [
    track(t, keys.map(([k, v]) => [k, v[0]] as const)),
    track(t, keys.map(([k, v]) => [k, v[1]] as const)),
  ];
}

export type Cam = readonly [x: number, y: number, scale: number];

/**
 * La cámara: encuadra un punto del escenario y hace zoom sobre él.
 * [640, 360, 1] es el plano general.
 */
export function Camera({ t, keys, children }: { t: number; keys: readonly Key<Cam>[]; children: ReactNode }) {
  const x = track(t, keys.map(([k, v]) => [k, v[0]] as const));
  const y = track(t, keys.map(([k, v]) => [k, v[1]] as const));
  const s = track(t, keys.map(([k, v]) => [k, v[2]] as const));
  // Se limita para que el zoom no enseñe el borde del escenario.
  const cx = Math.min(W - W / (2 * s), Math.max(W / (2 * s), x));
  const cy = Math.min(H - H / (2 * s), Math.max(H / (2 * s), y));
  return (
    <div
      className="axr-vid__cam"
      style={{ transform: `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)` }}
    >
      {children}
    </div>
  );
}

/**
 * El puntero del ratón. `clicks` son los instantes en que pulsa: se encoge
 * un momento y deja una onda.
 */
export function Cursor({
  t,
  path,
  clicks = [],
  hidden,
}: {
  t: number;
  path: readonly Key<readonly [number, number]>[];
  clicks?: number[];
  hidden?: boolean;
}) {
  const [x, y] = trackXY(t, path);
  const click = clicks.find((c) => t >= c && t < c + 600);
  const pressing = click !== undefined && t < click + 160;
  const r = click !== undefined ? prog(t, click, click + 600) : 0;
  const show = path.length > 0 && t >= path[0][0] && !hidden;
  if (!show) return null;
  return (
    <div className="axr-vid__cursor" style={{ transform: `translate(${x}px, ${y}px)` }} aria-hidden>
      {click !== undefined && (
        <span className="axr-vid__ripple" style={{ transform: `translate(-50%, -50%) scale(${0.3 + r * 1.4})`, opacity: 1 - r }} />
      )}
      <svg width="26" height="26" viewBox="0 0 26 26" style={{ transform: `scale(${pressing ? 0.86 : 1})` }}>
        <path d="M3 2l17 9.5-7.4 1.6L9 20.5z" fill="#ffffff" stroke="#161326" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** El cursor de texto, parpadeando al ritmo del vídeo (no del reloj real). */
export function Caret({ t, color = "currentColor" }: { t: number; color?: string }) {
  return <i className="axr-vid__caret" style={{ opacity: Math.floor(t / 520) % 2 ? 0 : 1, background: color }} />;
}

/** Atajo de estilo para entradas: opacidad + desplazamiento. */
export function rise(p: number, dy = 18): CSSProperties {
  return { opacity: p, transform: `translateY(${(1 - p) * dy}px)` };
}

export function pop(p: number): CSSProperties {
  const s = 0.6 + ease.back(p) * 0.4;
  return { opacity: Math.min(1, p * 1.6), transform: `scale(${s})` };
}

/** Resaltado de un elemento: el anillo que dice «mira aquí». */
export function Spot({ t, at, until, x, y, w, h, r = 12 }: { t: number; at: number; until: number; x: number; y: number; w: number; h: number; r?: number }) {
  const o = window_(t, at, until, 350);
  if (o <= 0) return null;
  const pulse = 1 + Math.sin((t - at) / 220) * 0.012;
  return (
    <div
      className="axr-vid__spot"
      style={{ left: x - 6, top: y - 6, width: w + 12, height: h + 12, borderRadius: r, opacity: o, transform: `scale(${pulse})` }}
      aria-hidden
    />
  );
}
