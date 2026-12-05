import type { CSSProperties, ReactNode } from "react";

// Challenge 69 · Malta: Ltd y el sistema de devoluciones. Lienzo 320×240,
// mismo lenguaje que components/challenges/illustrations.tsx: la operativa
// paga el 35 %, el dividendo sube a la holding y la devolución de 6/7 vuelve
// por la ruta punteada hasta dejar el 5 %.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const REFUND = "M228 150 C 250 120, 250 90, 214 64";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Holding arriba, operativa abajo */}
    <rect x={40} y={26} width={150} height={60} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <text x={56} y={50} fontSize="12" fontWeight="800" fill={W}>
      HOLDING
    </text>
    <rect x={56} y={60} width={90} height={5} rx={2.5} fill={S} />
    <rect x={40} y={150} width={150} height={64} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <text x={56} y={174} fontSize="12" fontWeight="800" fill={W}>
      LTD
    </text>
    <rect x={56} y={184} width={70} height={5} rx={2.5} fill={S} />

    {/* Dividendo que sube */}
    <path d="M115 150 V 90" stroke={S} strokeWidth={2} />
    <g className="a-rise" style={d(0.3)}>
      <circle cx={115} cy={118} r={9} fill={c} />
      <path d="M111 120l4-5 4 5" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* El 35 % y la devolución */}
    <rect x={208} y={150} width={92} height={64} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <text x={254} y={188} textAnchor="middle" fontSize="20" fontWeight="800" fill={W}>
      35 %
    </text>
    <path className="a-dash" d={REFUND} fill="none" stroke={c} strokeWidth={2.5} strokeDasharray="5 6" />
    <g>
      <circle r={5} fill={c} />
      <animateMotion dur="3.2s" repeatCount="indefinite" path={REFUND} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </g>
    <text x={262} y={110} textAnchor="middle" fontSize="13" fontWeight="800" fill={c}>
      6/7
    </text>

    {/* El resultado: 5 % */}
    <g className="a-pop" style={d(1)}>
      <circle cx={262} cy={56} r={26} fill="none" stroke={c} strokeWidth={3} />
      <text x={262} y={63} textAnchor="middle" fontSize="18" fontWeight="800" fill={W}>
        5 %
      </text>
    </g>
    <circle className="a-radar" cx={262} cy={56} r={30} fill="none" stroke={c} strokeWidth={1.5} />
  </>
);
