import type { CSSProperties, ReactNode } from "react";

// Challenge 75 · España: visado de teletrabajo y régimen Beckham. Lienzo
// 320×240, mismo lenguaje que components/challenges/illustrations.tsx: el
// portátil envía el expediente, el sello de residencia cae en la tarjeta y el
// anillo de los 6 meses del modelo 149 se dibuja junto al 24 %.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const ROUTE = "M92 150 C 120 196, 180 200, 214 168";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Portátil con el expediente */}
    <rect x={22} y={36} width={136} height={92} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M12 136h156l-10 12H22z" fill={F} stroke={S} strokeWidth={1.5} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} className="a-in" style={d(0.2 + i * 0.25)}>
        <rect x={36} y={50 + i * 17} width={10} height={10} rx={3} fill={i < 3 ? c : "none"} stroke={i < 3 ? c : S} strokeWidth={1.5} />
        <rect x={54} y={52 + i * 17} width={i % 2 ? 60 : 84} height={6} rx={3} fill={S} />
      </g>
    ))}

    {/* Tarjeta de residencia con sello */}
    <rect x={176} y={28} width={124} height={82} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={188} y={42} width={30} height={38} rx={5} fill="none" stroke={S} strokeWidth={1.5} />
    <rect x={228} y={46} width={58} height={6} rx={3} fill={S} />
    <rect x={228} y={60} width={44} height={6} rx={3} fill={S} />
    <rect x={188} y={90} width={98} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.6)}>
      <rect x={236} y={70} width={52} height={26} rx={6} fill="none" stroke={c} strokeWidth={2.5} transform="rotate(-10 262 83)" />
      <text x={262} y={88} textAnchor="middle" fontSize="11" fontWeight="800" fill={c} transform="rotate(-10 262 83)">
        UGE
      </text>
    </g>

    {/* Ruta del expediente */}
    <path className="a-dash" d={ROUTE} fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 6" />
    <g>
      <rect x={-7} y={-5} width={14} height={10} rx={2} fill="#fff" />
      <path d="M-7 -5l7 6 7-6" stroke={c} strokeWidth={1.6} fill="none" />
      <animateMotion dur="3.6s" repeatCount="indefinite" path={ROUTE} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </g>

    {/* El anillo de los 6 meses y el 24 % */}
    <circle cx={258} cy={182} r={34} fill="none" stroke={S} strokeWidth={7} />
    <circle className="a-draw" pathLength={1} cx={258} cy={182} r={34} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" transform="rotate(-90 258 182)" />
    <text x={258} y={180} textAnchor="middle" fontSize="17" fontWeight="800" fill={W}>
      24 %
    </text>
    <text x={258} y={196} textAnchor="middle" fontSize="9" fontWeight="700" fill={S}>
      149 · 6 MESES
    </text>
    <g className="a-pin" style={d(0.9)}>
      <circle cx={92} cy={150} r={6} fill={W} />
    </g>
  </>
);
