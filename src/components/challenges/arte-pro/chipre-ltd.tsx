import type { CSSProperties, ReactNode } from "react";

// Challenge 68 · Chipre: Ltd, non-dom y regla de los 60 días. Lienzo 320×240,
// mismo lenguaje que components/challenges/illustrations.tsx: la isla con el
// pin en Limasol, el anillo de los 60 días que se dibuja y el certificado de
// la Ltd con su sello.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const ISLAND = "M28 150c14-16 40-22 64-18 20 3 34-2 48-12 10-7 22-6 26 2-6 12-18 18-30 22-12 4-16 14-28 18-24 8-60 6-80-12z";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La isla y Limasol */}
    <rect x={14} y={96} width={176} height={110} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path className="a-draw" pathLength={1} d={ISLAND} fill="none" stroke={W} strokeWidth={2} strokeLinejoin="round" />
    <path d={ISLAND} fill={c} opacity={0.18} />
    <g className="a-pin" style={d(0.6)}>
      <circle cx={92} cy={158} r={7} fill={c} />
      <circle cx={92} cy={158} r={2.8} fill="#fff" />
    </g>
    <circle className="a-radar" cx={92} cy={158} r={16} fill="none" stroke={c} strokeWidth={2} />
    <rect x={30} y={180} width={70} height={6} rx={3} fill={S} />

    {/* El contador de los 60 días */}
    <rect x={204} y={22} width={102} height={104} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M204 42h102" stroke={S} strokeWidth={1.5} />
    <circle cx={226} cy={32} r={3} fill={S} />
    <circle cx={284} cy={32} r={3} fill={S} />
    <circle cx={255} cy={84} r={28} fill="none" stroke={S} strokeWidth={6} />
    <circle className="a-draw" pathLength={1} cx={255} cy={84} r={28} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" transform="rotate(-90 255 84)" style={d(0.3)} />
    <text x={255} y={91} textAnchor="middle" fontSize="19" fontWeight="800" fill={W}>
      60
    </text>

    {/* El certificado de la Ltd */}
    <g className="a-rise" style={d(0.2)}>
      <rect x={40} y={20} width={140} height={64} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
      <text x={56} y={44} fontSize="13" fontWeight="800" fill={W}>
        LTD
      </text>
      <rect x={56} y={52} width={92} height={5} rx={2.5} fill={S} />
      <rect x={56} y={63} width={64} height={5} rx={2.5} fill={S} />
    </g>
    <g className="a-snap" style={d(0.9)}>
      <circle cx={160} cy={66} r={14} fill="none" stroke={c} strokeWidth={2.5} />
      <path d="M153 66l5 5 9-10" fill="none" stroke={c} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* El 15 % de la reforma */}
    <path className="a-dash" d="M190 150 C 220 150, 230 140, 250 140" fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 6" />
    <rect x={226} y={150} width={80} height={56} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <text x={266} y={185} textAnchor="middle" fontSize="20" fontWeight="800" fill={c}>
      15 %
    </text>
  </>
);
