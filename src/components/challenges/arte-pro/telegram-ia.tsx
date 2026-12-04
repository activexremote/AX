import type { CSSProperties, ReactNode } from "react";

// Challenge 50 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un chat de Telegram donde la
// pregunta sale como avión de papel, el bot «escribe» y responde con sus
// botones, mientras a la derecha la memoria (cilindro de base de datos) se
// llena y los fragmentos de la base de conocimiento se iluminan uno a uno.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* El chat */}
    <rect x={22} y={24} width={168} height={192} rx={16} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={42} cy={44} r={9} fill={c} />
    <rect x={58} y={39} width={70} height={6} rx={3} fill={W} opacity={0.75} />
    <rect x={58} y={49} width={30} height={4} rx={2} fill={S} />
    <path d="M22 64h168" stroke={S} />
    {/* Pregunta de la persona */}
    <g className="a-pop" style={d(0)}>
      <rect x={94} y={74} width={84} height={22} rx={10} fill="rgba(255,255,255,0.16)" stroke={S} />
      <rect x={102} y={83} width={58} height={5} rx={2.5} fill={W} opacity={0.8} />
    </g>
    {/* «Escribiendo…» */}
    {[0, 1, 2].map((i) => (
      <circle key={i} className="a-blink" style={d(i * 0.25)} cx={42 + i * 10} cy={114} r={3.2} fill={W} opacity={0.7} />
    ))}
    {/* Respuesta del bot con sus botones */}
    <g className="a-pop" style={d(0.9)}>
      <rect x={32} y={128} width={120} height={38} rx={10} fill="rgba(255,255,255,0.12)" stroke={S} />
      <rect x={40} y={137} width={96} height={5} rx={2.5} fill={W} opacity={0.85} />
      <rect x={40} y={148} width={72} height={5} rx={2.5} fill={W} opacity={0.55} />
      <rect x={32} y={172} width={58} height={16} rx={7} fill={c} opacity={0.85} />
      <rect x={94} y={172} width={58} height={16} rx={7} fill={S} />
      <rect x={32} y={192} width={120} height={14} rx={7} fill={S} opacity={0.7} />
    </g>
    {/* El avión de papel que lleva la pregunta */}
    <g className="a-fly" style={d(0.2)}>
      <path d="M196 70l34-14-10 34-8-10-10 4 4-9z" fill={W} />
      <path d="M212 80l18-24" stroke={c} strokeWidth={2} />
    </g>
    {/* La memoria: cilindro de base de datos que se llena */}
    <ellipse cx={262} cy={104} rx={30} ry={9} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M232 104v62c0 5 13 9 30 9s30-4 30-9v-62" fill={F} stroke={W} strokeWidth={1.5} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} className="a-growx" style={d(0.3 + i * 0.3)} x={240} y={150 - i * 11} width={44} height={6} rx={3} fill={i === 3 ? c : S} />
    ))}
    {/* Fragmentos de la base de conocimiento */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={214 + i * 30} y={186} width={24} height={30} rx={5} fill={F} stroke={S} />
        <rect className="a-flash" style={d(i * 0.5)} x={214 + i * 30} y={186} width={24} height={30} rx={5} fill="none" stroke={i === 1 ? c : W} strokeWidth={2} />
        <rect x={219 + i * 30} y={194} width={14} height={3} rx={1.5} fill={W} opacity={0.6} />
        <rect x={219 + i * 30} y={201} width={10} height={3} rx={1.5} fill={W} opacity={0.4} />
      </g>
    ))}
    <circle className="a-radar" cx={262} cy={104} r={30} fill="none" stroke={c} strokeWidth={2} />
  </>
);
