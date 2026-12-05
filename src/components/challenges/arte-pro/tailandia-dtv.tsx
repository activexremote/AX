import type { CSSProperties, ReactNode } from "react";

// Challenge 77 · Tailandia: DTV. Lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx: el sello DTV cae en el pasaporte,
// el reloj de 180 días se dibuja y las monedas (remesas) caen en la hucha
// cuando cruzan la frontera.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Pasaporte con el sello DTV */}
    <rect x={24} y={30} width={116} height={140} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={38} y={46} width={40} height={48} rx={6} fill="none" stroke={S} strokeWidth={1.5} />
    <rect x={86} y={50} width={42} height={6} rx={3} fill={S} />
    <rect x={86} y={62} width={30} height={6} rx={3} fill={S} />
    <rect x={38} y={106} width={90} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.3)}>
      <rect x={52} y={118} width={70} height={36} rx={7} fill="none" stroke={c} strokeWidth={2.6} transform="rotate(-8 87 136)" />
      <text x={87} y={142} textAnchor="middle" fontSize="15" fontWeight="800" fill={c} transform="rotate(-8 87 136)">
        DTV · 5Y
      </text>
    </g>

    {/* Reloj de 180 días */}
    <rect x={166} y={24} width={130} height={112} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={231} cy={80} r={34} fill="none" stroke={S} strokeWidth={7} />
    <circle className="a-draw" pathLength={1} cx={231} cy={80} r={34} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" transform="rotate(-90 231 80)" />
    <text x={231} y={86} textAnchor="middle" fontSize="18" fontWeight="800" fill={W}>
      180
    </text>

    {/* Frontera y remesas */}
    <path d="M166 214 H 300" stroke={S} strokeWidth={1.5} />
    <path className="a-dash" d="M232 150 V 214" stroke={S} strokeWidth={2} strokeDasharray="4 5" />
    <rect x={252} y={176} width={44} height={34} rx={8} fill={F} stroke={W} strokeWidth={1.5} />
    <rect x={266} y={172} width={16} height={5} rx={2} fill={W} />
    <g className="a-coin">
      <circle cx={274} cy={160} r={9} fill={c} />
      <text x={274} y={164} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
        ฿
      </text>
    </g>
    <g className="a-coin" style={d(1.2)}>
      <circle cx={190} cy={190} r={9} fill="none" stroke={W} strokeWidth={2} />
      <text x={190} y={194} textAnchor="middle" fontSize="11" fontWeight="800" fill={W}>
        €
      </text>
    </g>
    <circle className="a-radar" cx={87} cy={136} r={26} fill="none" stroke={c} strokeWidth={2} />
    <rect x={24} y={186} width={116} height={26} rx={8} fill={F} stroke={S} strokeWidth={1.2} />
    <rect className="a-growx" x={32} y={196} width={98} height={6} rx={3} fill={c} />
  </>
);
