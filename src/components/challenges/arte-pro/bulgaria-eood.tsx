import type { CSSProperties, ReactNode } from "react";

// Challenge 74 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el edificio del Registro
// Mercantil, la sociedad que se inscribe (el sello), el beneficio que se
// reparte en dos capas —10 % y 5 %— y el euro que cae en la cuenta.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-halo" cx={100} cy={120} r={78} fill={c} opacity={0.14} />
    {/* El Registro */}
    <path d="M40 92l60-34 60 34z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
    {[56, 82, 108, 134].map((x) => (
      <rect key={x} x={x} y={98} width={10} height={64} rx={2} fill={S} />
    ))}
    <rect x={36} y={164} width={128} height={10} rx={3} fill={W} opacity={0.8} />
    <g className="a-tick" style={d(0.8)}>
      <circle cx={150} cy={78} r={16} fill={c} />
      <path d="M142 78l6 6 10-11" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* El beneficio en dos capas */}
    <g>
      <rect x={206} y={50} width={88} height={140} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
      <rect className="a-growy" style={d(0.2)} x={224} y={96} width={52} height={84} rx={4} fill={W} opacity={0.6} />
      <rect className="a-growy" style={d(0.6)} x={224} y={80} width={52} height={14} rx={3} fill={c} />
      <rect className="a-growy" style={d(1)} x={224} y={70} width={52} height={8} rx={3} fill={W} />
      <text x={250} y={210} textAnchor="middle" fontSize="15" fontWeight="800" fill={W}>
        10 % + 5 %
      </text>
    </g>
    {/* El euro que cae en la cuenta */}
    <g className="a-coin" style={d(1.2)}>
      <circle cx={100} cy={206} r={14} fill={c} />
      <text x={100} y={212} textAnchor="middle" fontSize="16" fontWeight="900" fill="#fff">
        €
      </text>
    </g>
  </>
);
