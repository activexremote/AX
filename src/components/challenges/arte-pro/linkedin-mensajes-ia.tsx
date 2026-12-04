import type { CSSProperties, ReactNode } from "react";

// Challenge 45 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): una conversación pegada (dos
// burbujas), las tres etiquetas de la clasificación que se encienden, el
// borrador que sale con su cursor de texto (y que envía una persona: el
// puntero que pulsa) y la ficha del CRM con su tarea marcada.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={110} r={74} fill={c} opacity={0.16} />
    {/* La conversación */}
    <g className="a-bob">
      <rect x={22} y={30} width={136} height={124} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={38} cy={50} r={7} fill={S} />
      <rect x={50} y={44} width={88} height={14} rx={7} fill={F} stroke={S} />
      <g className="a-in" style={d(0.3)}>
        <circle cx={142} cy={80} r={7} fill={W} opacity={0.8} />
        <rect x={40} y={70} width={92} height={22} rx={8} fill={F} stroke={W} strokeWidth={1.2} />
        <rect x={48} y={77} width={62} height={3.5} rx={1.75} fill={W} />
        <rect x={48} y={84} width={44} height={3} rx={1.5} fill={S} />
      </g>
      {/* Las tres etiquetas de la clasificación */}
      {[0, 1, 2].map((i) => (
        <rect key={i} className="a-pop" style={d(0.9 + i * 0.25)} x={34 + i * 40} y={106} width={34} height={12} rx={6} fill={i === 1 ? c : F} stroke={i === 1 ? c : W} strokeWidth={1.2} />
      ))}
      <rect x={34} y={128} width={112} height={14} rx={7} fill={F} stroke={S} />
    </g>
    {/* De la conversación al borrador */}
    <path d="M158 92 C 178 92, 178 70, 196 70" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M158 92 C 178 92, 178 70, 196 70')" }} />
    {/* El borrador, con su cursor: lo envía una persona */}
    <g>
      <rect x={196} y={34} width={104} height={84} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={206} y={46} width={60} height={4} rx={2} fill={W} />
      <rect x={206} y={56} width={80} height={3.5} rx={1.75} fill={S} />
      <rect x={206} y={65} width={72} height={3.5} rx={1.75} fill={S} />
      <rect className="a-type" x={206} y={74} width={50} height={3.5} rx={1.75} fill={c} />
      <rect className="a-blink" x={258} y={72} width={1.6} height={8} fill={W} />
      <g className="a-press">
        <rect x={252} y={94} width={38} height={14} rx={7} fill={c} />
        <path d="M262 101h14M271 97l5 4-5 4" stroke="#fff" strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle className="a-ripple" cx={276} cy={104} r={9} fill="none" stroke={W} strokeWidth={1.2} />
      <path d="M276 104l9 5-4 1-2 4z" fill="#fff" stroke="#161326" strokeWidth={1} strokeLinejoin="round" />
    </g>
    {/* Al CRM: contacto, negocio y tarea */}
    <path d="M248 118 V 140" stroke={S} strokeWidth={1.5} strokeDasharray="3 4" className="a-dash" />
    <g className="a-rise" style={d(0.6)}>
      <rect x={176} y={140} width={124} height={74} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={194} cy={158} r={8} fill={S} />
      <rect x={208} y={152} width={58} height={4} rx={2} fill={W} />
      <rect x={208} y={160} width={40} height={3} rx={1.5} fill={S} />
      <rect x={186} y={176} width={104} height={12} rx={4} fill={F} stroke={S} />
      <rect x={192} y={180} width={40} height={4} rx={2} fill={c} />
      <rect x={186} y={194} width={104} height={12} rx={4} fill={F} stroke={S} />
      <g className="a-tick" style={d(1.6)}>
        <circle cx={194} cy={200} r={4.5} fill={c} />
        <path d="M191.8 200l1.6 1.6 2.8-3.2" stroke="#fff" strokeWidth={1.2} fill="none" strokeLinecap="round" />
      </g>
      <rect x={204} y={198} width={50} height={3.5} rx={1.75} fill={W} opacity={0.8} />
    </g>
    {/* Ningún robot envía: una mano (persona) en la ficha de la conversación */}
    <g className="a-pop" style={d(2)}>
      <circle cx={92} cy={190} r={16} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={92} cy={185} r={5} fill={W} />
      <path d="M83 199c1.5-5 4.5-7 9-7s7.5 2 9 7" fill={W} />
    </g>
    <path d="M108 190 C 140 190, 150 178, 176 178" fill="none" stroke={c} strokeWidth={1.5} opacity={0.6} className="a-dash" strokeDasharray="4 4" />
  </>
);
