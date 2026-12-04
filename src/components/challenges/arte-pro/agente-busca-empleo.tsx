import type { CSSProperties, ReactNode } from "react";

// Challenge 28 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): las ofertas caen de los feeds al
// embudo del agente, la IA les pone nota y solo la que encaja sale, en el
// color de la categoría, hacia el sobre del resumen de la mañana.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function P({ x, y, w, h, r = 12 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={F} stroke={S} strokeWidth={1.5} />;
}
function L({ x, y, w, o = 0.35 }: { x: number; y: number; w: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={6} rx={3} fill={`rgba(255,255,255,${o})`} />;
}

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Los feeds (RSS) arriba */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <P x={30 + i * 62} y={14} w={52} h={30} r={9} />
        <circle cx={42 + i * 62} cy={34} r={3} fill={W} />
        <path d={`M${40 + i * 62} 26a8 8 0 0 1 8 8`} stroke={W} strokeWidth={2} fill="none" />
      </g>
    ))}
    {/* Las ofertas que caen */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} className="a-fall" style={d(i * 0.75)}>
        <rect x={52 + (i % 3) * 52} y={44} width={40} height={24} rx={6} fill={i === 2 ? c : "rgba(255,255,255,0.22)"} opacity={i === 2 ? 0.95 : 1} />
        <rect x={58 + (i % 3) * 52} y={52} width={24} height={4} rx={2} fill="#fff" opacity={0.7} />
      </g>
    ))}
    {/* El embudo del agente */}
    <path d="M36 150h184l-62 46v26h-60v-26z" fill={F} stroke={S} strokeWidth={1.5} />
    <path className="a-dash" d="M60 164h136" stroke={W} strokeWidth={2} strokeDasharray="4 6" opacity={0.6} />
    {/* La nota de la IA */}
    <g className="a-pop" style={d(1.2)}>
      <circle cx={128} cy={186} r={17} fill={c} />
      <text x={128} y={191} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
        92
      </text>
    </g>
    {/* El resumen de la mañana */}
    <path className="a-draw" pathLength={1} d="M160 206C200 206 210 150 248 132" stroke={c} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <g className="a-bob">
      <P x={232} y={96} w={74} h={56} r={10} />
      <path d="M236 102l33 24 33-24" stroke={W} strokeWidth={2} fill="none" />
      <circle className="a-beat" cx={300} cy={98} r={8} fill={c} />
      <text x={300} y={102} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
        3
      </text>
    </g>
    <L x={240} y={164} w={58} o={0.5} />
    <L x={240} y={176} w={40} />
    <text x={270} y={200} textAnchor="middle" fontSize="10" fontWeight="800" fill={W} letterSpacing="1.5" className="a-blink">
      8:00
    </text>
  </>
);
