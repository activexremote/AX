import type { CSSProperties, ReactNode } from "react";

// Challenge 21 · Mapa del mercado remoto. Ilustración de la ficha (lienzo
// 320×240, mismo lenguaje que components/challenges/illustrations.tsx): un
// mapa en un panel de cristal donde caen los pines de las empresas que te
// contratan desde tu país, el radar que sale de tu ubicación y, al lado, la
// lista priorizada cuyas barras crecen. La primera fila, en el color de la
// categoría, es la empresa A.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Mapa */}
    <rect x={18} y={34} width={176} height={172} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M40 92c10-14 30-20 46-14 8 3 10 12 20 12 12 0 16-10 30-8 14 2 22 14 30 22" fill="none" stroke={S} strokeWidth={1.5} />
    <path d="M34 140c16-6 26 2 40-2s20-16 36-14 22 14 38 12 18-8 28-6" fill="none" stroke={S} strokeWidth={1.5} />
    <path d="M60 56v130M106 50v140M152 56v130" stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
    {/* Tu ubicación y el radar */}
    <circle className="a-radar" cx={96} cy={118} r={44} fill="none" stroke={c} strokeWidth={2} />
    <circle className="a-radar" style={d(1)} cx={96} cy={118} r={44} fill="none" stroke={c} strokeWidth={2} />
    <circle cx={96} cy={118} r={7} fill={c} />
    <circle cx={96} cy={118} r={3} fill="#fff" />
    {/* Pines que caen */}
    {[
      [58, 78, 0],
      [146, 84, 0.5],
      [132, 150, 1],
      [52, 160, 1.5],
    ].map(([x, y, s], i) => (
      <g key={i} className="a-pin" style={d(s)}>
        <path d={`M${x} ${y}c-6 0-10 4-10 9 0 7 10 15 10 15s10-8 10-15c0-5-4-9-10-9z`} fill={i === 0 ? c : W} opacity={i === 0 ? 1 : 0.85} />
        <circle cx={x} cy={y + 9} r={3} fill={i === 0 ? "#fff" : "#161326"} opacity={0.6} />
      </g>
    ))}
    {/* Lista priorizada */}
    <rect x={206} y={34} width={98} height={172} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={216} y={50 + i * 30} width={14} height={14} rx={4} fill={i === 0 ? c : S} />
        <rect className="a-growx" style={d(0.3 + i * 0.25)} x={236} y={53 + i * 30} width={[56, 48, 42, 34, 26][i]} height={8} rx={4} fill={i === 0 ? c : "rgba(255,255,255,0.45)"} />
      </g>
    ))}
    <path className="a-draw" pathLength={1} d="M214 186l6 6 10-12" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={238} y={183} width={48} height={8} rx={4} fill={S} />
    <path className="a-twinkle" d="M184 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
  </>
);
