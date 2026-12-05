import type { CSSProperties, ReactNode } from "react";

// Challenge 65 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el skyline del puerto de Victoria
// en un panel de cristal, la línea punteada que sale hacia el globo (el
// beneficio de fuera: el offshore claim), la lupa de la IRD que revisa el
// expediente y las dos barras del impuesto a dos tramos.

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

const ROUTE = "M150 98 C 186 70, 214 64, 246 76";

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={86} cy={110} r={76} fill={c} opacity={0.18} />
    {/* El skyline: torres de alturas distintas sobre el agua */}
    <P x={18} y={28} w={136} h={150} r={14} />
    {[
      { x: 30, h: 56 },
      { x: 48, h: 88 },
      { x: 68, h: 112, hl: true },
      { x: 90, h: 72 },
      { x: 110, h: 94 },
      { x: 130, h: 50 },
    ].map((b, i) => (
      <rect key={b.x} className="a-growy" style={d(0.1 + i * 0.15)} x={b.x} y={160 - b.h} width={14} height={b.h} rx={2} fill={b.hl ? c : F} stroke={W} strokeWidth={1.2} />
    ))}
    <path d="M75 48v-12" stroke={W} strokeWidth={1.4} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${28 + i * 40} 168 q 10 -4 20 0 t 20 0`} fill="none" stroke={S} strokeWidth={1.4} />
    ))}
    {/* La línea del beneficio de fuera y el globo */}
    <path d={ROUTE} fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: `path('${ROUTE}')` }} />
    <g>
      <circle cx={270} cy={80} r={28} fill={F} stroke={W} strokeWidth={1.5} />
      <ellipse cx={270} cy={80} rx={12} ry={28} fill="none" stroke={S} strokeWidth={1.2} />
      <path d="M242 80h56M246 66h48M246 94h48" stroke={S} strokeWidth={1.2} />
      <circle className="a-radar" cx={270} cy={80} r={34} fill="none" stroke={c} strokeWidth={1.5} />
    </g>
    {/* El expediente con la lupa de la IRD */}
    <g className="a-bob">
      <P x={176} y={124} w={74} h={92} />
      <L x={186} y={138} w={44} o={0.8} />
      <L x={186} y={152} w={54} />
      <L x={186} y={164} w={40} />
      <L x={186} y={176} w={50} />
      <g className="a-spinpulse" style={d(0.4)}>
        <circle cx={232} cy={188} r={12} fill={F} stroke={c} strokeWidth={2.4} />
        <path d="M240.5 196.5l8 8" stroke={c} strokeWidth={3} strokeLinecap="round" />
      </g>
    </g>
    {/* Dos tramos: 8,25 % y 16,5 % */}
    <g>
      <rect x={268} y={176} width={14} height={40} rx={3} fill={F} stroke={S} />
      <rect className="a-growy" style={d(0.9)} x={268} y={196} width={14} height={20} rx={3} fill={c} />
      <rect x={288} y={156} width={14} height={60} rx={3} fill={F} stroke={S} />
      <rect className="a-growy" style={d(1.3)} x={288} y={176} width={14} height={40} rx={3} fill={W} opacity={0.75} />
    </g>
  </>
);
