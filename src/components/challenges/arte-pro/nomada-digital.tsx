import type { CSSProperties, ReactNode } from "react";

// Challenge 39 · Nómada digital legal. Lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx: el avión cruza de un país a otro
// por la ruta, el sello cae en el pasaporte y el anillo de los 183 días se
// dibuja en el calendario.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const ROUTE = "M52 196 C 110 120, 210 120, 266 178";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Pasaporte con el sello */}
    <rect x={26} y={28} width={112} height={110} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={60} cy={66} r={18} fill="none" stroke={S} strokeWidth={1.5} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <circle key={i} cx={Math.round((60 + Math.cos(a) * 12) * 100) / 100} cy={Math.round((66 + Math.sin(a) * 12) * 100) / 100} r={1.8} fill={W} />;
    })}
    <rect x={88} y={56} width={36} height={6} rx={3} fill={S} />
    <rect x={88} y={68} width={26} height={6} rx={3} fill={S} />
    <rect x={40} y={98} width={84} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.4)}>
      <rect x={78} y={102} width={50} height={28} rx={6} fill="none" stroke={c} strokeWidth={2.5} transform="rotate(-10 103 116)" />
      <text x={103} y={121} textAnchor="middle" fontSize="11" fontWeight="800" fill={c} transform="rotate(-10 103 116)">
        OK
      </text>
    </g>

    {/* Calendario con el anillo de los 183 días */}
    <rect x={170} y={22} width={126} height={118} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M170 44h126" stroke={S} strokeWidth={1.5} />
    <circle cx={196} cy={33} r={3} fill={S} />
    <circle cx={270} cy={33} r={3} fill={S} />
    <circle cx={233} cy={90} r={34} fill="none" stroke={S} strokeWidth={7} />
    <circle className="a-draw" pathLength={1} cx={233} cy={90} r={34} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" transform="rotate(-90 233 90)" />
    <text x={233} y={96} textAnchor="middle" fontSize="19" fontWeight="800" fill={W}>
      183
    </text>

    {/* La ruta y el avión */}
    <path className="a-dash" d={ROUTE} fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 6" />
    <g className="a-pin">
      <circle cx={52} cy={196} r={7} fill={W} />
    </g>
    <g className="a-pin" style={d(0.8)}>
      <circle cx={266} cy={178} r={9} fill={c} />
      <circle cx={266} cy={178} r={3.5} fill="#fff" />
    </g>
    <circle className="a-radar" cx={266} cy={178} r={18} fill="none" stroke={c} strokeWidth={2} />
    <g>
      <path d="M-9 0 L9 0 M0 -7 L4 0 L0 7 M-8 -3 L-6 0 L-8 3" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <animateMotion dur="4s" repeatCount="indefinite" path={ROUTE} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </g>
  </>
);
