import type { CSSProperties, ReactNode } from "react";

// Challenge 36 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): dos ofertas lado a lado, la barra
// del valor total que crece en la buena, el ancla que se dice en voz alta,
// las monedas de las palancas que caen y el visto bueno, por escrito.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Oferta A: la que se negocia */}
    <rect x={24} y={44} width={124} height={170} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={40} y={60} width={56} height={7} rx={3.5} fill={W} />
    <rect x={40} y={74} width={80} height={6} rx={3} fill={S} />
    <rect className="a-growy" x={44} y={104} width={26} height={92} rx={6} fill={S} />
    <rect className="a-growy" style={d(0.5)} x={82} y={92} width={26} height={104} rx={6} fill={c} />
    <circle className="a-glow" cx={95} cy={92} r={18} fill={c} opacity={0.35} />
    {/* Oferta B: la cifra alta que vale menos */}
    <rect x={172} y={76} width={124} height={138} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={188} y={92} width={56} height={7} rx={3.5} fill={W} />
    <rect x={188} y={106} width={70} height={6} rx={3} fill={S} />
    <rect x={192} y={134} width={26} height={62} rx={6} fill={S} />
    <rect className="a-blink" x={230} y={160} width={26} height={36} rx={6} fill="#ff8a6a" opacity={0.85} />
    <path d="M243 132v20m-7-7l7 7 7-7" stroke="#ff8a6a" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* El ancla, dicha en voz alta */}
    <g className="a-pop">
      <rect x={150} y={10} width={124} height={40} rx={12} fill={c} />
      <path d="M170 50l-8 12 18-12z" fill={c} />
      <text x={212} y={37} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">
        84.500 €
      </text>
    </g>
    {/* Las palancas: monedas que caen en la oferta buena */}
    {[0, 1, 2].map((i) => (
      <g key={i} className="a-coin" style={d(0.6 + i * 0.45)}>
        <circle cx={30 + i * 16} cy={30} r={8} fill="#ffb547" />
        <text x={30 + i * 16} y={34} textAnchor="middle" fontSize="10" fontWeight="800" fill="#161326">
          €
        </text>
      </g>
    ))}
    {/* Por escrito */}
    <g className="a-tick" style={d(1.2)}>
      <circle cx={132} cy={200} r={12} fill={c} />
      <path d="M126 200l4 4 8-8" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
