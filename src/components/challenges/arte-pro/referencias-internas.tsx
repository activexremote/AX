import type { CSSProperties, ReactNode } from "react";

// Challenge 30 · referencia interna: tu mensaje viaja hasta la persona del
// equipo (la del color), que lo pasa al ATS, donde la candidatura aparece
// marcada «Referral». Lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Person({ x, y, r = 16, fill, stroke = W }: { x: number; y: number; r?: number; fill?: string; stroke?: string }) {
  return (
    <>
      <circle cx={x} cy={y - r * 0.35} r={r * 0.42} fill={fill ?? "none"} stroke={stroke} strokeWidth={2} />
      <path d={`M${x - r * 0.75} ${y + r * 0.75}c${r * 0.2}-${r * 0.7} ${r * 0.6}-${r} ${r * 0.75}-${r}s${r * 0.55} ${r * 0.3} ${r * 0.75} ${r}`} fill={fill ?? "none"} stroke={stroke} strokeWidth={2} strokeLinecap="round" />
    </>
  );
}

export const ARTE = (c: string): ReactNode => {
  const toPeer = "M72 132C100 96 124 92 150 104";
  const toAts = "M178 112C206 130 222 140 244 150";
  return (
    <>
      {/* Tú */}
      <rect x={18} y={112} width={68} height={74} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
      <Person x={52} y={140} r={18} />
      <rect x={32} y={170} width={40} height={6} rx={3} fill={S} />

      {/* La empresa: un equipo, y dentro el par que te refiere */}
      <rect x={110} y={34} width={108} height={112} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={122} y={46} width={46} height={6} rx={3} fill="rgba(255,255,255,0.55)" />
      <circle className="a-glow" cx={164} cy={106} r={30} fill={c} opacity={0.35} />
      <Person x={164} y={108} r={22} fill={c} stroke={c} />
      <Person x={130} y={78} r={11} stroke={S} />
      <Person x={198} y={78} r={11} stroke={S} />
      <path d="M140 84l12 12M188 84l-12 12" stroke={S} strokeWidth={1.5} strokeDasharray="3 4" />

      {/* ATS: la candidatura entra como Referral */}
      <rect x={232} y={120} width={76} height={88} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={242} y={132} width={40} height={6} rx={3} fill="rgba(255,255,255,0.55)" />
      <rect x={242} y={146} width={56} height={5} rx={2.5} fill={S} />
      <rect x={242} y={156} width={46} height={5} rx={2.5} fill={S} />
      <g className="a-hire" style={d(0.6)}>
        <rect x={242} y={172} width={58} height={22} rx={11} fill={c} />
        <path d="M250 183l4 4 8-8" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={266} y={180} width={26} height={6} rx={3} fill="#fff" />
      </g>

      {/* Los caminos y el mensaje que viaja */}
      <path d={toPeer} fill="none" stroke={S} strokeWidth={2.5} strokeDasharray="2 7" strokeLinecap="round" />
      <path d={toAts} fill="none" stroke={S} strokeWidth={2.5} strokeDasharray="2 7" strokeLinecap="round" />
      <g>
        <rect x={-9} y={-6} width={18} height={12} rx={2.5} fill="#fff" />
        <path d="M-8 -5l8 6 8-6" fill="none" stroke="#161326" strokeWidth={1.4} />
        <animateMotion dur="4.5s" repeatCount="indefinite" path={toPeer} keyPoints="0;1;1" keyTimes="0;0.45;1" calcMode="spline" keySplines=".5 0 .5 1;0 0 1 1" />
      </g>
      <circle r={6} fill={c} stroke="#fff" strokeWidth={2}>
        <animateMotion dur="4.5s" repeatCount="indefinite" path={toAts} keyPoints="0;0;1;1" keyTimes="0;0.45;0.75;1" calcMode="spline" keySplines="0 0 1 1;.5 0 .5 1;0 0 1 1" />
      </circle>

      {/* El ID de la vacante */}
      <rect className="a-bob" x={22} y={44} width={70} height={30} rx={8} fill={F} stroke={S} strokeWidth={1.5} />
      <text x={57} y={64} textAnchor="middle" fontSize="12" fontWeight="800" fill={W} letterSpacing="1">ID 4821</text>
    </>
  );
};
