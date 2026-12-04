import type { CSSProperties, ReactNode } from "react";

// Challenge 25 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la lupa del reclutador barre los
// resultados, el perfil con el cargo correcto se ilumina, sus aptitudes
// coinciden una a una y las apariciones en búsquedas suben.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La lista de resultados de la búsqueda */}
    <rect x={24} y={30} width={176} height={180} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={38} y={44} width={120} height={12} rx={6} fill={F} stroke={S} />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={i === 1 ? 1 : 0.55}>
        <circle cx={50} cy={84 + i * 44} r={11} fill={i === 1 ? c : S} />
        <rect x={68} y={77 + i * 44} width={i === 1 ? 96 : 80} height={6} rx={3} fill={i === 1 ? W : S} />
        <rect x={68} y={89 + i * 44} width={i === 1 ? 70 : 56} height={5} rx={2.5} fill={S} />
      </g>
    ))}
    <rect className="a-flash" x={32} y={110} width={160} height={36} rx={10} fill="none" stroke={c} strokeWidth={2} />
    {/* Aptitudes que coinciden con el filtro */}
    {[0, 1, 2].map((i) => (
      <rect key={i} className="a-pop" style={d(0.4 + i * 0.35)} x={68 + i * 34} y={152} width={28} height={10} rx={5} fill={c} opacity={0.9} />
    ))}
    {/* La lupa de Recruiter */}
    <g className="a-bob">
      <circle cx={170} cy={112} r={30} fill="rgba(255,255,255,0.1)" stroke={W} strokeWidth={4} />
      <circle className="a-radar" cx={170} cy={112} r={30} fill="none" stroke={c} strokeWidth={2} />
      <path d="M192 134l20 20" stroke={W} strokeWidth={7} strokeLinecap="round" />
    </g>
    {/* Apariciones en búsquedas, semana a semana */}
    <rect x={226} y={60} width={74} height={150} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[22, 40, 58, 80].map((h, i) => (
      <rect key={i} className="a-growy" style={d(i * 0.25)} x={236 + i * 15} y={196 - h} width={10} height={h} rx={3} fill={i === 3 ? c : S} />
    ))}
    <path className="a-draw" pathLength={1} d="M240 150l15-12 15-10 16-14" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    <rect x={238} y={72} width={50} height={6} rx={3} fill={W} opacity={0.7} />
  </>
);
