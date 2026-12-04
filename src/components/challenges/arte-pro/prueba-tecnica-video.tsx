import type { CSSProperties, ReactNode } from "react";

// Challenge 34 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la grabación en vídeo con su
// punto de REC que parpadea y la barra que avanza, la entrega del take-home
// que se va tachando, el reloj de las 4 horas con la aguja girando y las tres
// partes de la respuesta (titular, prueba, puente) creciendo por turnos.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* la cámara: entrevista en vídeo */}
    <rect x={22} y={30} width={176} height={122} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <circle className="a-glow" cx={110} cy={92} r={40} fill={c} opacity={0.25} />
    <circle cx={110} cy={84} r={18} fill={W} />
    <path d="M78 140c4-22 16-32 32-32s28 10 32 32z" fill={W} opacity={0.75} />
    <circle className="a-blink" cx={40} cy={46} r={5} fill={c} />
    <rect x={50} y={42} width={30} height={8} rx={4} fill={S} />
    <rect x={36} y={136} width={148} height={6} rx={3} fill={S} />
    <rect className="a-growx" x={36} y={136} width={148} height={6} rx={3} fill={c} />
    {/* la entrega: README con sus casillas */}
    <rect x={22} y={164} width={176} height={56} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={36} y={176 + i * 22} width={14} height={14} rx={4} fill="none" stroke={W} strokeWidth={1.5} />
        <path className="a-draw" style={d(0.5 + i * 0.6)} pathLength={1} d={`M39 ${183 + i * 22}l3 3 6-7`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={58} y={180 + i * 22} width={[110, 84][i]} height={6} rx={3} fill={S} />
      </g>
    ))}
    {/* las tres partes de la respuesta */}
    <rect x={214} y={30} width={92} height={64} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect className="a-growx" x={224} y={44} width={14} height={10} rx={3} fill={c} />
    <rect className="a-growx" style={d(0.5)} x={240} y={44} width={44} height={10} rx={3} fill={W} />
    <rect className="a-growx" style={d(1)} x={286} y={44} width={12} height={10} rx={3} fill={S} />
    <rect x={224} y={66} width={50} height={6} rx={3} fill={S} />
    <rect x={224} y={78} width={34} height={6} rx={3} fill={S} />
    {/* el reloj del time-box */}
    <circle cx={262} cy={150} r={42} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M262 108a42 42 0 1 1 -41.4 49.3" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" opacity={0.9} />
    {[0, 90, 180, 270].map((a) => (
      <rect key={a} x={260.5} y={112} width={3} height={8} rx={1.5} fill={W} transform={`rotate(${a} 262 150)`} />
    ))}
    <rect className="a-hand" x={260.5} y={120} width={3} height={32} rx={1.5} fill="#fff" />
    <circle cx={262} cy={150} r={5} fill={c} />
    <path className="a-twinkle" d="M208 214l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
  </>
);
