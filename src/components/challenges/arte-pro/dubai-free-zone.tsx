import type { CSSProperties, ReactNode } from "react";

// Challenge 63 · Dubái: tu empresa en una free zone. Lienzo 320×240, mismo
// lenguaje que components/challenges/illustrations.tsx: el skyline crece, la
// licencia recibe su sello, el Emirates ID aparece y la barra del 9 % se
// dibuja sobre el umbral de 375.000.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Skyline */}
    <g className="a-growy">
      <rect x={30} y={120} width={22} height={86} rx={3} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={58} y={96} width={18} height={110} rx={3} fill={F} stroke={S} strokeWidth={1.5} />
    </g>
    <g className="a-growy" style={d(0.3)}>
      <path d="M92 206 L98 60 L104 206 Z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M98 60 V40" stroke={W} strokeWidth={1.5} strokeLinecap="round" />
    </g>
    <g className="a-growy" style={d(0.5)}>
      <rect x={112} y={110} width={20} height={96} rx={3} fill={F} stroke={S} strokeWidth={1.5} />
    </g>
    <path d="M20 206h280" stroke={S} strokeWidth={1.5} />

    {/* Licencia con sello */}
    <rect x={150} y={26} width={140} height={92} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={164} y={42} width={70} height={6} rx={3} fill={W} />
    <rect x={164} y={56} width={100} height={5} rx={2.5} fill={S} />
    <rect x={164} y={67} width={84} height={5} rx={2.5} fill={S} />
    <rect x={164} y={78} width={60} height={5} rx={2.5} fill={S} />
    <g className="a-snap" style={d(0.6)}>
      <circle cx={262} cy={92} r={15} fill="none" stroke={c} strokeWidth={2.5} />
      <path d="M255 92l5 5 9-10" fill="none" stroke={c} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Emirates ID */}
    <g className="a-pin" style={d(1)}>
      <rect x={150} y={132} width={84} height={54} rx={8} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={170} cy={156} r={9} fill="none" stroke={W} strokeWidth={1.5} />
      <rect x={186} y={148} width={38} height={5} rx={2.5} fill={S} />
      <rect x={186} y={160} width={28} height={5} rx={2.5} fill={S} />
    </g>

    {/* 0 % hasta el umbral, 9 % por encima */}
    <rect x={246} y={132} width={50} height={70} rx={8} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M256 190 V168" stroke={S} strokeWidth={10} strokeLinecap="round" />
    <path className="a-draw" pathLength={1} d="M282 190 V148" stroke={c} strokeWidth={10} strokeLinecap="round" />
    <path d="M250 168 h42" stroke={W} strokeWidth={1.2} strokeDasharray="3 3" />
    <text x={271} y={128} textAnchor="middle" fontSize="12" fontWeight="800" fill={W}>
      9 %
    </text>
  </>
);
