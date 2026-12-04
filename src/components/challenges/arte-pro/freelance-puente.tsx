import type { CSSProperties, ReactNode } from "react";

// Challenge 31 · Freelance puente: tu primer cliente internacional.
// Ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): a la izquierda, tu servicio con
// tres precios cerrados que crecen; en el centro, la propuesta que vuela por
// el puente hacia el cliente de fuera (el globo); y la moneda en dólares que
// vuelve y el check de la primera reseña.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* El servicio: tres niveles con precio cerrado */}
    <rect x={18} y={54} width={112} height={142} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={30} y={66} width={60} height={6} rx={3} fill={W} />
    <rect x={30} y={78} width={44} height={6} rx={3} fill={S} />
    {[0, 1, 2].map((i) => (
      <rect key={i} className="a-growy" style={d(0.3 + i * 0.35)} x={32 + i * 30} y={176 - (i + 1) * 26} width={22} height={(i + 1) * 26} rx={5} fill={i === 1 ? c : S} />
    ))}
    <path d="M28 180h92" stroke={S} strokeWidth={1.5} />

    {/* El puente */}
    <path d="M130 150 Q190 70 250 150" fill="none" stroke={S} strokeWidth={2} />
    <path className="a-dash" d="M134 150 Q190 76 246 150" fill="none" stroke={W} strokeWidth={1.5} strokeDasharray="4 6" />
    {[150, 170, 190, 210, 230].map((x) => (
      <path key={x} d={`M${x} 150V${150 - (40 - Math.abs(190 - x) * 0.8)}`} stroke={S} strokeWidth={1.2} />
    ))}
    <path d="M124 150h132" stroke={W} strokeWidth={2} />

    {/* La propuesta que cruza */}
    <g className="a-fly">
      <rect x={176} y={86} width={30} height={36} rx={4} fill="#fff" />
      <rect x={181} y={93} width={20} height={4} rx={2} fill={c} />
      <rect x={181} y={101} width={16} height={3} rx={1.5} fill="rgba(22,19,38,.35)" />
      <rect x={181} y={108} width={18} height={3} rx={1.5} fill="rgba(22,19,38,.35)" />
    </g>

    {/* El cliente de fuera */}
    <circle className="a-glow" cx={272} cy={110} r={40} fill={c} opacity={0.22} />
    <circle cx={272} cy={110} r={26} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M248 104c14 6 34 6 48 0M250 118c12 5 32 5 44 0M272 84c-10 14-10 38 0 52M272 84c10 14 10 38 0 52" fill="none" stroke={S} strokeWidth={1.3} />

    {/* El cobro en USD y la primera reseña */}
    <g className="a-coin" style={d(0.8)}>
      <circle cx={272} cy={176} r={16} fill={c} />
      <text x={272} y={182} textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">
        $
      </text>
    </g>
    <g className="a-tick" style={d(1.2)}>
      <circle cx={300} cy={74} r={11} fill="#fff" />
      <path d="M295 74l4 4 7-8" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M150 196h40M200 196h24" stroke={S} strokeWidth={4} strokeLinecap="round" />
  </>
);
