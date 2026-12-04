import type { CSSProperties, ReactNode } from "react";

// Challenge 38 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el dólar que cruza al euro
// perdiendo lo mínimo, la barra del coste que apenas crece y el calendario
// fiscal con sus plazos marcados.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={160} cy={92} r={80} fill={c} opacity={0.2} />
    {/* USD → EUR */}
    <g className="a-bob">
      <circle cx={70} cy={86} r={34} fill={F} stroke={W} strokeWidth={2} />
      <text x={70} y={98} textAnchor="middle" fontSize="34" fontWeight="800" fill={W}>$</text>
    </g>
    <path className="a-dash" d="M112 86h90" stroke={S} strokeWidth={3} strokeDasharray="6 6" />
    <path d="M196 76l12 10-12 10" fill="none" stroke={W} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    <circle className="a-coin" cx={130} cy={86} r={7} fill={c} />
    <g className="a-bob" style={d(0.6)}>
      <circle cx={250} cy={86} r={34} fill={c} />
      <text x={250} y={98} textAnchor="middle" fontSize="34" fontWeight="800" fill="#fff">€</text>
    </g>
    {/* El coste del cambio: barras de rutas, la elegida en color */}
    <rect x={30} y={140} width={150} height={84} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={44} y={154 + i * 22} width={44} height={6} rx={3} fill={S} />
        <rect className="a-growx" style={d(0.3 + i * 0.3)} x={96} y={152 + i * 22} width={[22, 46, 70][i]} height={10} rx={5} fill={i === 0 ? c : "rgba(255,255,255,0.45)"} />
      </g>
    ))}
    {/* Calendario fiscal */}
    <rect x={196} y={140} width={96} height={84} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M196 160h96" stroke={S} strokeWidth={1.5} />
    <rect x={214} y={132} width={6} height={16} rx={3} fill={W} />
    <rect x={268} y={132} width={6} height={16} rx={3} fill={W} />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((k) => {
        const on = (r === 1 && k === 2) || (r === 3 && k === 0);
        return <rect key={`${r}${k}`} className={on ? "a-blink" : undefined} x={208 + k * 20} y={168 + r * 13} width={12} height={8} rx={2} fill={on ? c : S} />;
      }),
    )}
  </>
);
