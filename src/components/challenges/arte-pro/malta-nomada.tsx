import type { CSSProperties, ReactNode } from "react";

// Challenge 79 · Malta: Nomad Residence Permit. Lienzo 320×240, mismo
// lenguaje que components/challenges/illustrations.tsx: la isla con su faro,
// la tarjeta de residencia que entra, los 12 meses exentos que se llenan y
// el 10 % que aparece después.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Mar y la isla */}
    <path className="a-dash" d="M18 206 q 18 -8 36 0 t 36 0 t 36 0 t 36 0" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 6" />
    <path d="M30 196 C 50 160, 92 150, 124 166 C 140 174, 150 186, 152 196 Z" fill={F} stroke={S} strokeWidth={1.5} />
    <g className="a-bob">
      <rect x={66} y={128} width={10} height={36} rx={2} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M62 128h18l-9 -10z" fill={c} />
    </g>
    <circle className="a-radar" cx={71} cy={122} r={14} fill="none" stroke={c} strokeWidth={1.5} />

    {/* La tarjeta de residencia */}
    <g className="a-slide">
      <rect x={24} y={30} width={130} height={80} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={36} y={44} width={28} height={34} rx={5} fill="none" stroke={S} strokeWidth={1.5} />
      <circle cx={50} cy={56} r={6} fill={S} />
      <rect x={74} y={46} width={66} height={6} rx={3} fill={W} />
      <rect x={74} y={60} width={46} height={6} rx={3} fill={S} />
      <rect x={36} y={90} width={60} height={6} rx={3} fill={c} />
      <text x={140} y={100} textAnchor="end" fontSize="9" fontWeight="800" fill={W}>
        NOMAD
      </text>
    </g>

    {/* Los 12 meses exentos y el 10 % */}
    <rect x={176} y={30} width={122} height={130} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} className="a-pop" style={d(i * 0.12)} x={188 + (i % 4) * 26} y={44 + Math.floor(i / 4) * 22} width={20} height={16} rx={4} fill={c} opacity={0.85} />
    ))}
    <text x={237} y={124} textAnchor="middle" fontSize="11" fontWeight="700" fill={S}>
      12 meses · 0 %
    </text>
    <g className="a-snap" style={d(1.6)}>
      <rect x={196} y={172} width={82} height={40} rx={10} fill={c} />
      <text x={237} y={199} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">
        10 %
      </text>
    </g>
    <path className="a-draw" pathLength={1} d="M237 136 V 168" stroke={W} strokeWidth={2} fill="none" strokeLinecap="round" />
  </>
);
