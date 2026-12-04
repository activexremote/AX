import type { CSSProperties, ReactNode } from "react";

// Challenge 57 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el formulario que entra, el
// paquete que viaja al asistente, la ficha del CRM con su anillo de
// puntuación que se llena, la tarea que cae con su check y el reloj del
// vencimiento laborable.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={196} cy={112} r={80} fill={c} opacity={0.16} />
    {/* El formulario */}
    <g className="a-bob">
      <rect x={22} y={52} width={78} height={104} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={32} y={64} width={40} height={5} rx={2.5} fill={W} />
      {[0, 1].map((i) => (
        <rect key={i} x={32} y={78 + i * 14} width={58} height={8} rx={3} fill={F} stroke={S} />
      ))}
      <rect x={32} y={106} width={58} height={24} rx={4} fill={F} stroke={S} />
      <rect className="a-type" x={36} y={112} width={44} height={4} rx={2} fill={c} style={{ transformOrigin: "36px 114px" }} />
      <rect x={32} y={138} width={30} height={10} rx={4} fill={c} />
    </g>
    {/* La consulta viaja al asistente */}
    <path d="M100 104 C 124 104, 124 84, 146 84" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M100 104 C 124 104, 124 84, 146 84')" }} />
    {/* La ficha del contacto con la puntuación */}
    <rect x={146} y={34} width={150} height={118} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
    <circle cx={168} cy={58} r={10} fill={S} />
    <rect x={184} y={52} width={56} height={5} rx={2.5} fill={W} />
    <rect x={184} y={62} width={40} height={4} rx={2} fill={S} />
    <circle cx={258} cy={110} r={22} fill="none" stroke={S} strokeWidth={5} />
    <circle className="a-light" cx={258} cy={110} r={22} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray="85 100" transform="rotate(-90 258 110)" />
    <text x={258} y={115} textAnchor="middle" fontSize={14} fontWeight={800} fill={W}>
      85
    </text>
    {[0, 1, 2].map((i) => (
      <g key={i} className="a-in" style={d(0.4 + i * 0.5)}>
        <rect x={160} y={86 + i * 16} width={14} height={8} rx={3} fill={i === 0 ? c : S} />
        <rect x={180} y={88 + i * 16} width={42 - i * 8} height={4} rx={2} fill={S} />
      </g>
    ))}
    {/* La tarea con su check */}
    <path d="M221 152 V 170" stroke={S} strokeWidth={1.5} />
    <g className="a-rise" style={d(0.6)}>
      <rect x={150} y={170} width={142} height={40} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={186} y={182} width={70} height={5} rx={2.5} fill={W} />
      <rect x={186} y={193} width={46} height={4} rx={2} fill={S} />
    </g>
    <g className="a-tick" style={d(1.4)}>
      <circle cx={168} cy={190} r={10} fill={c} />
      <path d="M163.5 190l3 3 5.5-6" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* El reloj del vencimiento laborable */}
    <g className="a-beat" style={{ transformOrigin: "60px 196px" }}>
      <circle cx={60} cy={196} r={18} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M60 186v10l7 4" fill="none" stroke={c} strokeWidth={2.2} strokeLinecap="round" />
    </g>
    <path d="M80 196h66" stroke={S} strokeWidth={1.5} strokeDasharray="3 5" className="a-dash" />
  </>
);
