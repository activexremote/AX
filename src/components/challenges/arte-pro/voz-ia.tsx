import type { CSSProperties, ReactNode } from "react";

// Challenge 59 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el teléfono que suena con sus
// ondas, la voz de la asistente (barras que laten), el paquete que viaja a la
// agenda, el hueco que se marca con su check y el auricular de recepción al
// que se pasa la llamada.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={86} cy={118} r={76} fill={c} opacity={0.16} />
    {/* El teléfono que suena */}
    <g className="a-bob">
      <rect x={44} y={40} width={84} height={156} rx={16} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={70} y={48} width={32} height={4} rx={2} fill={S} />
      <circle cx={86} cy={84} r={16} fill={c} opacity={0.85} />
      <path d="M79 82c4-4 10-4 14 0l-2 3-3-1v-2c-1-1-3-1-4 0v2l-3 1z" fill="#fff" />
      <rect x={62} y={108} width={48} height={5} rx={2.5} fill={W} />
      <rect x={68} y={118} width={36} height={4} rx={2} fill={S} />
      {/* La voz de la asistente */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} className="a-beat" x={60 + i * 8} y={140 - [6, 12, 18, 10, 16, 8, 5][i] / 2} width={4} height={[6, 12, 18, 10, 16, 8, 5][i]} rx={2} fill={i % 2 ? W : c} style={{ ...d(i * 0.12), transformOrigin: `${62 + i * 8}px 140px` }} />
      ))}
      <circle cx={86} cy={176} r={9} fill="#e5484d" />
    </g>
    {/* Ondas de la llamada */}
    {[0, 1, 2].map((i) => (
      <path key={i} className="a-wave" d={`M${136 + i * 9} ${70 - i * 6} q ${10 + i * 3} ${14 + i * 6} 0 ${28 + i * 12}`} fill="none" stroke={i === 0 ? c : S} strokeWidth={1.8} strokeLinecap="round" style={d(i * 0.3)} />
    ))}
    {/* La llamada viaja a la agenda */}
    <path d="M128 118 C 160 118, 168 82, 196 82" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M128 118 C 160 118, 168 82, 196 82')" }} />
    {/* La agenda con el hueco reservado */}
    <rect x={196} y={36} width={96} height={96} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M196 56h96" stroke={S} strokeWidth={1.5} />
    <rect x={214} y={30} width={4} height={12} rx={2} fill={W} />
    <rect x={270} y={30} width={4} height={12} rx={2} fill={W} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((k) => (
        <rect key={`${r}${k}`} x={206 + k * 20} y={64 + r * 20} width={14} height={13} rx={3} fill={r === 1 && k === 2 ? c : F} stroke={r === 1 && k === 2 ? c : S} />
      )),
    )}
    <g className="a-tick" style={d(1.2)}>
      <circle cx={292} cy={40} r={11} fill={c} />
      <path d="M287 40l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* Transferencia a recepción */}
    <path d="M128 160 C 168 160, 176 186, 206 186" fill="none" stroke={c} strokeWidth={1.5} opacity={0.6} strokeDasharray="4 4" className="a-dash" />
    <g className="a-rise" style={d(0.8)}>
      <rect x={206} y={162} width={88} height={48} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={228} cy={186} r={11} fill={S} />
      <path d="M222 185c3-3 9-3 12 0l-1.5 2-2.5-.5v-1.5c-1-.5-3-.5-4 0v1.5l-2.5.5z" fill={W} />
      <rect x={246} y={178} width={36} height={5} rx={2.5} fill={W} />
      <rect x={246} y={189} width={26} height={4} rx={2} fill={S} />
    </g>
  </>
);
