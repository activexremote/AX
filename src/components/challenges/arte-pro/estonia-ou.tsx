import type { CSSProperties, ReactNode } from "react";

// Challenge 66 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la tarjeta de e-Residency con su
// chip que entra en el lector, la firma que se dibuja, la sociedad que se
// registra (el sello) y el beneficio retenido que crece sin impuesto hasta
// que se reparte.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={110} cy={110} r={70} fill={c} opacity={0.16} />
    {/* La tarjeta de e-Residency */}
    <g className="a-bob">
      <rect x={34} y={60} width={150} height={96} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={50} y={92} width={26} height={20} rx={4} fill={c} />
      <path d="M50 102h26M63 92v20" stroke="rgba(0,0,0,0.25)" strokeWidth={1} />
      <rect x={50} y={74} width={60} height={6} rx={3} fill={W} />
      <rect x={50} y={126} width={80} height={5} rx={2.5} fill={S} />
      <rect x={50} y={136} width={56} height={5} rx={2.5} fill={S} />
      <circle cx={156} cy={98} r={14} fill={S} />
      <rect className="a-shine" x={34} y={60} width={10} height={96} fill="#fff" opacity={0.3} />
    </g>
    {/* La firma digital */}
    <path className="a-draw" pathLength={1} d="M44 186c14-18 24 10 36-4s18-16 26 0 14 6 24-6" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
    <path d="M40 196h108" stroke={S} strokeWidth={1.5} />
    {/* El beneficio retenido que crece */}
    <g>
      <rect x={214} y={40} width={84} height={150} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="a-growy" style={d(0.3 + i * 0.35)} x={226 + i * 17} y={170 - (i + 1) * 26} width={12} height={(i + 1) * 26} rx={3} fill={i === 3 ? c : W} opacity={i === 3 ? 1 : 0.55} />
      ))}
      <text x={256} y={62} textAnchor="middle" fontSize="18" fontWeight="800" fill={W}>
        0 %
      </text>
    </g>
    {/* El sello del registro */}
    <g className="a-tick" style={d(1.4)}>
      <circle cx={186} cy={186} r={18} fill={c} />
      <path d="M177 186l6 6 11-12" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
