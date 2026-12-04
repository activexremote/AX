import type { CSSProperties, ReactNode } from "react";

// Challenge 41 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un móvil con el chat de
// Instagram, el comentario «CAFÉ» que se convierte en mensaje directo, las
// burbujas que responde el asistente (con la chispa de la IA) y la tarjeta
// del lead cuya barra de puntuación se llena hasta la prioridad A.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={118} cy={120} r={84} fill={c} opacity={0.16} />
    {/* El móvil */}
    <rect x={70} y={22} width={100} height={196} rx={18} fill={F} stroke={W} strokeWidth={1.5} />
    <rect x={104} y={30} width={32} height={5} rx={2.5} fill={S} />
    {/* Cabecera del chat: el aro de la historia */}
    <circle cx={88} cy={52} r={8} fill="none" stroke={c} strokeWidth={2} />
    <circle cx={88} cy={52} r={4.5} fill={W} />
    <rect x={101} y={48} width={44} height={4} rx={2} fill={W} />
    <rect x={101} y={56} width={30} height={3} rx={1.5} fill={S} />
    <path d="M76 66h88" stroke={S} />
    {/* Burbujas: la persona (derecha, color) y el asistente (izquierda) */}
    <g className="a-pop" style={d(0.2)}>
      <rect x={118} y={76} width={44} height={16} rx={8} fill={c} />
      <rect x={125} y={82} width={30} height={4} rx={2} fill="#fff" />
    </g>
    <g className="a-pop" style={d(0.9)}>
      <rect x={78} y={98} width={70} height={30} rx={10} fill={F} stroke={S} />
      <rect x={85} y={105} width={52} height={4} rx={2} fill={W} />
      <rect x={85} y={113} width={40} height={4} rx={2} fill={S} />
      <rect x={85} y={120} width={30} height={4} rx={2} fill={S} />
    </g>
    <g className="a-pop" style={d(1.5)}>
      <rect x={78} y={132} width={70} height={14} rx={7} fill="none" stroke={c} strokeWidth={1.5} />
      <rect x={95} y={137} width={36} height={4} rx={2} fill={c} />
    </g>
    <g className="a-pop" style={d(2.1)}>
      <rect x={126} y={152} width={36} height={16} rx={8} fill={c} />
      <rect x={132} y={158} width={24} height={4} rx={2} fill="#fff" />
    </g>
    {/* Escribiendo… */}
    <g className="a-blink">
      <rect x={78} y={176} width={34} height={14} rx={7} fill={F} stroke={S} />
      <circle cx={88} cy={183} r={2} fill={W} />
      <circle cx={95} cy={183} r={2} fill={W} />
      <circle cx={102} cy={183} r={2} fill={W} />
    </g>
    <rect x={78} y={198} width={84} height={12} rx={6} fill="none" stroke={S} />
    {/* El comentario «CAFÉ» que vuela al chat */}
    <g className="a-bob" style={d(0.3)}>
      <rect x={14} y={70} width={48} height={22} rx={11} fill={F} stroke={W} strokeWidth={1.2} />
      <text x={38} y={85} textAnchor="middle" fontSize="10" fontWeight="800" fill={W}>
        CAFÉ
      </text>
      <path d="M22 92l-4 7 9-6" fill={F} stroke={W} strokeWidth={1.2} strokeLinejoin="round" />
    </g>
    <path className="a-dash" d="M62 82c10-6 30-8 54-4" fill="none" stroke={c} strokeWidth={1.6} strokeDasharray="4 4" />
    {/* La chispa de la IA */}
    <path className="a-twinkle" style={{ ...d(0.6), transformOrigin: "60px 128px" }} d="M60 116c1.5 7 5 10.5 12 12-7 1.5-10.5 5-12 12-1.5-7-5-10.5-12-12 7-1.5 10.5-5 12-12z" fill={W} />
    <path className="a-twinkle" style={{ ...d(1.4), transformOrigin: "40px 152px" }} d="M40 146c.8 3.4 2.6 5.2 6 6-3.4.8-5.2 2.6-6 6-.8-3.4-2.6-5.2-6-6 3.4-.8 5.2-2.6 6-6z" fill={c} />
    {/* La tarjeta del lead y su puntuación */}
    <g className="a-rise" style={d(0.8)}>
      <rect x={192} y={64} width={112} height={112} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={212} cy={86} r={9} fill={W} opacity={0.85} />
      <rect x={227} y={80} width={52} height={5} rx={2.5} fill={W} />
      <rect x={227} y={89} width={36} height={4} rx={2} fill={S} />
      {[106, 118, 130].map((y, i) => (
        <g key={y}>
          <rect x={204} y={y} width={30} height={4} rx={2} fill={S} />
          <rect x={240} y={y} width={50} height={4} rx={2} fill={S} />
          <rect className="a-growx" style={d(1 + i * 0.35)} x={240} y={y} width={[44, 32, 40][i]} height={4} rx={2} fill={W} />
        </g>
      ))}
      <rect x={204} y={148} width={88} height={10} rx={5} fill={S} />
      <rect className="a-growx" style={d(1.6)} x={204} y={148} width={75} height={10} rx={5} fill={c} />
      <text x={292} y={170} textAnchor="end" fontSize="11" fontWeight="800" fill={W}>
        85 · A
      </text>
    </g>
    <g className="a-tick" style={d(2.4)}>
      <circle cx={292} cy={62} r={13} fill={c} />
      <path d="M286 62l4.5 4.5 7.5-8.5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
