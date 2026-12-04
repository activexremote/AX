import type { CSSProperties, ReactNode } from "react";

// Challenge 24 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el CV de una columna, la línea de
// lectura que lo recorre, las palabras clave que se marcan y el medidor de
// coincidencia que sube hacia la zona buena.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* El medidor de coincidencia (la aguja gira sobre 120,124) */}
    <circle className="a-glow" cx={120} cy={124} r={58} fill={c} opacity={0.18} />
    <path d="M50 124a70 70 0 0 1 140 0" fill="none" stroke={S} strokeWidth={12} strokeLinecap="round" />
    <path className="a-draw" pathLength={1} d="M50 124a70 70 0 0 1 120-49" fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" />
    <g className="a-needle">
      <path d="M120 124L120 68" stroke={W} strokeWidth={4} strokeLinecap="round" />
    </g>
    <circle cx={120} cy={124} r={8} fill={W} />
    <text x={120} y={160} textAnchor="middle" fontSize="22" fontWeight="800" fill={W}>85+</text>
    {/* El CV de una columna */}
    <g className="a-bob" style={d(0.4)}>
      <rect x={200} y={34} width={96} height={130} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={212} y={48} width={50} height={7} rx={3.5} fill={W} />
      <rect x={212} y={60} width={70} height={4} rx={2} fill={S} />
      {[78, 104, 130].map((y, i) => (
        <g key={y}>
          <rect x={212} y={y} width={30} height={4} rx={2} fill={W} opacity={0.7} />
          <rect x={212} y={y + 8} width={72} height={4} rx={2} fill={S} />
          <rect className="a-growx" style={d(0.5 + i * 0.4)} x={212} y={y + 8} width={[34, 46, 28][i]} height={4} rx={2} fill={c} />
          <rect x={212} y={y + 15} width={60} height={4} rx={2} fill={S} />
        </g>
      ))}
      <rect className="a-shine" x={200} y={34} width={10} height={130} fill="#fff" opacity={0.3} />
    </g>
    {/* Lo que el parser descarta: columnas e iconos */}
    <g className="a-fall" style={d(1)}>
      <rect x={228} y={176} width={22} height={22} rx={5} fill={F} stroke={S} />
      <path d="M233 181l12 12M245 181l-12 12" stroke={S} strokeWidth={2} />
    </g>
    <g className="a-tick" style={d(1.6)}>
      <circle cx={52} cy={196} r={16} fill={c} />
      <path d="M44 196l6 6 10-11" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
