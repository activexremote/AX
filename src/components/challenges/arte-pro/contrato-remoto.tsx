import type { CSSProperties, ReactNode } from "react";

// Challenge 37 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un contrato con sus cláusulas
// subrayándose, la lupa que lo recorre y el semáforo de la revisión.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={128} cy={118} r={92} fill={c} opacity={0.2} />
    {/* El contrato */}
    <rect x={46} y={26} width={156} height={192} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={70} y={42} width={108} height={8} rx={4} fill={W} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={64} y={66 + i * 22} width={10} height={10} rx={3} fill={i === 1 || i === 4 ? c : S} />
        <rect x={82} y={68 + i * 22} width={[96, 80, 90, 70, 98, 76][i]} height={6} rx={3} fill="rgba(255,255,255,0.35)" />
        {(i === 1 || i === 4) && (
          <rect className="a-growx" style={d(0.3 + i * 0.25)} x={82} y={66 + i * 22} width={[96, 80, 90, 70, 98, 76][i]} height={10} rx={3} fill={c} opacity={0.45} />
        )}
      </g>
    ))}
    <rect x={64} y={200} width={60} height={6} rx={3} fill={S} />
    <path d="M140 202c6-8 10 4 16-4s8 6 14-2" fill="none" stroke={W} strokeWidth={2} strokeLinecap="round" />
    {/* La lupa que lee */}
    <g className="a-bob">
      <circle cx={186} cy={98} r={24} fill="rgba(255,255,255,0.1)" stroke={W} strokeWidth={4} />
      <path d="M203 115l18 18" stroke={W} strokeWidth={6} strokeLinecap="round" />
    </g>
    {/* El semáforo */}
    <rect x={238} y={52} width={52} height={136} rx={16} fill={F} stroke={S} strokeWidth={1.5} />
    <circle className="a-blink" cx={264} cy={84} r={14} fill="#e4462f" />
    <circle cx={264} cy={120} r={14} fill="#f2a516" opacity={0.85} />
    <circle cx={264} cy={156} r={14} fill="#0f9d8a" opacity={0.85} />
    <path className="a-draw" pathLength={1} d="M257 156l5 5 9-10" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    {/* EOR · contractor */}
    <rect x={226} y={200} width={76} height={22} rx={11} fill={c} />
    <text x={264} y={215} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">9 CLÁUSULAS</text>
  </>
);
