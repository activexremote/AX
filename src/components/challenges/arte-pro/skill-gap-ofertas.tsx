import type { CSSProperties, ReactNode } from "react";

// Challenge 23 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): las ofertas caen en la lupa, las
// barras de frecuencia crecen, la del gap se ilumina y la credencial se marca.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La pila de ofertas */}
    {[0, 1, 2].map((i) => (
      <g key={i} className="a-bob" style={d(i * 0.5)}>
        <rect x={22 + i * 8} y={44 + i * 10} width={76} height={92} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
        <rect x={32 + i * 8} y={56 + i * 10} width={40} height={6} rx={3} fill={W} opacity={0.8} />
        <rect x={32 + i * 8} y={70 + i * 10} width={52} height={5} rx={2.5} fill={S} />
        <rect x={32 + i * 8} y={80 + i * 10} width={44} height={5} rx={2.5} fill={S} />
      </g>
    ))}
    <g>
      <rect x={46} y={68} width={76} height={92} rx={10} fill="#1d1838" stroke={W} strokeWidth={1.5} />
      <text x={84} y={94} textAnchor="middle" fontSize="20" fontWeight="800" fill={W}>30</text>
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={56 + k * 12} y={106 + r * 11} width={9} height={7} rx={2} fill={(r + k) % 3 === 0 ? c : (r * k) % 2 ? S : F} stroke={S} strokeWidth={0.6} />
          ))}
        </g>
      ))}
    </g>
    {/* La lupa que lee */}
    <g className="a-bob" style={d(0.3)}>
      <circle cx={136} cy={120} r={20} fill={F} stroke={W} strokeWidth={2.5} />
      <path d="M150 134l12 12" stroke={W} strokeWidth={4} strokeLinecap="round" />
      <circle className="a-glow" cx={136} cy={120} r={14} fill={c} opacity={0.35} />
    </g>
    <path className="a-dash" d="M166 120h18" stroke={S} strokeWidth={2} strokeDasharray="4 4" />
    {/* Las frecuencias, con el gap resaltado */}
    <rect x={190} y={40} width={110} height={150} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[78, 64, 52, 40, 28].map((w, i) => (
      <g key={i}>
        <rect x={202} y={58 + i * 24} width={w} height={12} rx={4} fill={S} />
        <rect className="a-growx" style={d(0.3 + i * 0.25)} x={202} y={58 + i * 24} width={w * (i === 0 ? 0.35 : i === 3 ? 0.4 : 0.85)} height={12} rx={4} fill={i === 0 || i === 3 ? c : W} opacity={i === 0 || i === 3 ? 1 : 0.55} />
      </g>
    ))}
    {/* La credencial */}
    <g className="a-tick" style={d(1.2)}>
      <circle cx={276} cy={196} r={20} fill={c} />
      <path d="M266 196l7 7 13-14" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M266 212l-6 16 10-5 6 9 4-16M286 212l6 16-10-5" fill={c} opacity={0.7} />
    </g>
  </>
);
