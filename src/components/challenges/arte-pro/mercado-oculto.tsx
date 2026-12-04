import type { CSSProperties, ReactNode } from "react";

// Challenge 27 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): tres portales de empleo (los ATS)
// bajo el tablón de siempre; la lupa X-ray los recorre uno a uno y en cada
// uno aparece la oferta que encaja, en el color de la categoría.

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
    {/* El tablón de siempre, apagado */}
    <P x={60} y={18} w={200} h={44} r={12} />
    <L x={74} y={30} w={90} o={0.25} />
    <L x={74} y={42} w={130} o={0.15} />
    <rect x={222} y={28} width={26} height={24} rx={7} fill={S} opacity={0.5} />
    <path d="M160 62v18" stroke={S} strokeWidth={1.5} strokeDasharray="3 4" />
    {/* Los tres portales (Greenhouse, Lever, Ashby…) */}
    {[0, 1, 2].map((i) => {
      const x = 22 + i * 96;
      return (
        <g key={i}>
          <P x={x} y={84} w={84} h={120} r={12} />
          <circle cx={x + 14} cy={98} r={5} fill={S} />
          <L x={x + 24} y={95} w={44} o={0.5} />
          <L x={x + 12} y={116} w={58} />
          <L x={x + 12} y={128} w={42} />
          <rect className="a-twinkle" style={d(0.4 + i * 1.9)} x={x + 10} y={144} width={64} height={22} rx={7} fill={c} opacity={0.95} />
          <L x={x + 12} y={178} w={50} o={0.2} />
          <L x={x + 12} y={190} w={34} o={0.2} />
        </g>
      );
    })}
    {/* La lupa X-ray que recorre los portales */}
    <g className="a-travel">
      <circle cx={64} cy={155} r={30} fill="rgba(255,255,255,0.10)" stroke={W} strokeWidth={3} />
      <circle className="a-radar" cx={64} cy={155} r={30} fill="none" stroke={c} strokeWidth={2} />
      <path d="M86 177l16 16" stroke={W} strokeWidth={6} strokeLinecap="round" />
      <path className="a-dash" d="M44 147h40M44 163h28" stroke={W} strokeWidth={2} strokeDasharray="4 4" opacity={0.7} />
    </g>
    <text className="a-blink" x={160} y={228} textAnchor="middle" fontSize="11" fontWeight="800" fill={W} letterSpacing="2">
      SITE:  ·  AFTER:  ·  -&quot;US ONLY&quot;
    </text>
  </>
);
