import type { CSSProperties, ReactNode } from "react";

// Challenge 22 · Tu sueldo objetivo y lo que te queda neto. Ilustración de la
// ficha (lienzo 320×240, mismo lenguaje que components/challenges/
// illustrations.tsx): dos columnas, empleado vía EOR y contractor, que crecen
// por capas (cotización, impuestos y, arriba, el neto en el color de la
// categoría); las monedas caen en la segunda y una balanza, arriba, oscila
// entre los dos caminos.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Column({ x, h, c, delay }: { x: number; h: [number, number, number]; c: string; delay: number }) {
  const base = 206;
  const [a, b, n] = h;
  return (
    <g>
      <rect className="a-growy" style={d(delay)} x={x} y={base - a} width={64} height={a} rx={4} fill="rgba(255,255,255,0.18)" />
      <rect className="a-growy" style={d(delay + 0.25)} x={x} y={base - a - b} width={64} height={b} rx={4} fill="rgba(255,255,255,0.34)" />
      <rect className="a-growy" style={d(delay + 0.5)} x={x} y={base - a - b - n} width={64} height={n} rx={6} fill={c} />
    </g>
  );
}

export const ARTE = (c: string): ReactNode => (
  <>
    <rect x={22} y={70} width={276} height={148} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M40 206h240" stroke={S} strokeWidth={1.5} />
    <Column x={70} h={[22, 30, 58]} c={c} delay={0} />
    <Column x={186} h={[18, 36, 72]} c={c} delay={0.6} />
    <rect x={70} y={212} width={64} height={5} rx={2.5} fill={S} />
    <rect x={186} y={212} width={64} height={5} rx={2.5} fill={S} />
    {/* Monedas que caen en la columna del contractor */}
    {[0, 0.8, 1.6].map((s, i) => (
      <g key={i} className="a-coin" style={d(s)}>
        <circle cx={218 + (i - 1) * 14} cy={58} r={9} fill={W} />
        <path d={`M${215 + (i - 1) * 14} 58h6`} stroke="#161326" strokeWidth={2} opacity={0.45} />
      </g>
    ))}
    {/* La balanza: empleado o contractor */}
    <g className="a-bob">
      <path d="M160 22v30" stroke={W} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M100 34h120" stroke={W} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M100 34l-12 22h24zM220 34l-12 22h24z" fill="none" stroke={S} strokeWidth={1.5} />
      <path d="M88 56h24" stroke={W} strokeWidth={3} strokeLinecap="round" />
      <path d="M208 56h24" stroke={c} strokeWidth={3} strokeLinecap="round" />
      <circle cx={160} cy={20} r={5} fill={c} />
    </g>
    <path className="a-twinkle" d="M286 80l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
  </>
);
