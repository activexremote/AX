import type { CSSProperties, ReactNode } from "react";

// Challenge 70 · Andorra: SL, residencia activa y el 10 %. Lienzo 320×240,
// mismo lenguaje que components/challenges/illustrations.tsx: las montañas
// se dibujan, la sociedad sube detrás de ellas, el sello cae sobre la tarjeta
// de residencia y el «10 %» late en el color de la categoría.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Montañas */}
    <path className="a-draw" pathLength={1} d="M14 176 L74 92 L104 128 L150 62 L206 150 L236 116 L306 176" fill="none" stroke={S} strokeWidth={2} strokeLinejoin="round" />
    <path d="M138 80 L150 62 L162 80 L154 76 L150 82 L144 76z" fill={W} opacity={0.75} />

    {/* La sociedad */}
    <g className="a-rise" style={d(0.3)}>
      <rect x={30} y={120} width={96} height={86} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
      <path d="M48 120v-14h60v14" fill="none" stroke={S} strokeWidth={1.5} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((col) => <rect key={`${r}-${col}`} x={44 + col * 24} y={134 + r * 20} width={14} height={10} rx={2} fill={r === 2 && col === 1 ? c : S} />),
      )}
      <text x={78} y={102} textAnchor="middle" fontSize="11" fontWeight="800" fill={W}>
        SL
      </text>
    </g>

    {/* Tarjeta de residencia con el sello */}
    <rect x={150} y={128} width={140} height={84} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={178} cy={160} r={14} fill="none" stroke={S} strokeWidth={1.5} />
    <rect x={202} y={150} width={70} height={6} rx={3} fill={S} />
    <rect x={202} y={162} width={50} height={6} rx={3} fill={S} />
    <rect x={166} y={190} width={110} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.6)}>
      <rect x={228} y={176} width={54} height={26} rx={6} fill="none" stroke={c} strokeWidth={2.5} transform="rotate(-10 255 189)" />
      <text x={255} y={194} textAnchor="middle" fontSize="10" fontWeight="800" fill={c} transform="rotate(-10 255 189)">
        183 d
      </text>
    </g>

    {/* El 10 % */}
    <g className="a-beat" style={{ transformOrigin: "262px 54px" }}>
      <circle cx={262} cy={54} r={28} fill={c} />
      <text x={262} y={60} textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">
        10 %
      </text>
    </g>
    <circle className="a-radar" cx={262} cy={54} r={34} fill="none" stroke={c} strokeWidth={2} />
  </>
);
