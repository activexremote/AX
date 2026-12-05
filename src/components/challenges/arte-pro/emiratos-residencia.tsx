import type { CSSProperties, ReactNode } from "react";

// Challenge 78 · Emiratos: residencia y certificado fiscal. Lienzo 320×240,
// mismo lenguaje que components/challenges/illustrations.tsx: el avión llega
// de España a Dubái, el anillo de los 90 días se dibuja en el calendario y el
// certificado recibe su sello.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const ROUTE = "M40 70 C 100 20, 170 30, 226 120";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Ruta y avión */}
    <path className="a-dash" d={ROUTE} fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 6" />
    <g className="a-pin">
      <circle cx={40} cy={70} r={6} fill={W} />
    </g>
    <g className="a-pin" style={d(0.8)}>
      <circle cx={226} cy={120} r={8} fill={c} />
      <circle cx={226} cy={120} r={3} fill="#fff" />
    </g>
    <circle className="a-radar" cx={226} cy={120} r={16} fill="none" stroke={c} strokeWidth={2} />
    <g>
      <path d="M-9 0 L9 0 M0 -7 L4 0 L0 7 M-8 -3 L-6 0 L-8 3" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <animateMotion dur="4s" repeatCount="indefinite" path={ROUTE} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </g>

    {/* Calendario con el anillo de los 90 días */}
    <rect x={24} y={112} width={120} height={108} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M24 132h120" stroke={S} strokeWidth={1.5} />
    <circle cx={46} cy={122} r={3} fill={S} />
    <circle cx={122} cy={122} r={3} fill={S} />
    <circle cx={84} cy={176} r={30} fill="none" stroke={S} strokeWidth={6} />
    <circle className="a-draw" pathLength={1} cx={84} cy={176} r={30} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" transform="rotate(-90 84 176)" />
    <text x={84} y={182} textAnchor="middle" fontSize="17" fontWeight="800" fill={W}>
      90
    </text>

    {/* Certificado con sello */}
    <rect x={176} y={150} width={120} height={72} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
    <rect x={190} y={164} width={60} height={6} rx={3} fill={W} />
    <rect x={190} y={177} width={84} height={5} rx={2.5} fill={S} />
    <rect x={190} y={188} width={70} height={5} rx={2.5} fill={S} />
    <g className="a-snap" style={d(0.6)}>
      <circle cx={276} cy={204} r={12} fill="none" stroke={c} strokeWidth={2.5} />
      <path d="M270 204l4 4 8-8" fill="none" stroke={c} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Skyline pequeño en destino */}
    <g className="a-growy" style={d(0.4)}>
      <path d="M252 104 L256 34 L260 104 Z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <rect x={266} y={64} width={14} height={40} rx={2} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={284} y={78} width={12} height={26} rx={2} fill={F} stroke={S} strokeWidth={1.5} />
    </g>
  </>
);
