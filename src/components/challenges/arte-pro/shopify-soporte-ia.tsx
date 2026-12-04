import type { CSSProperties, ReactNode } from "react";

// Challenge 51 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la tienda con la burbuja de chat,
// la pregunta que viaja al agente, el candado de la verificación (número +
// email) que se cierra con el check, y la caja del pedido que sale con su
// seguimiento.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={98} cy={118} r={78} fill={c} opacity={0.16} />
    {/* La tienda */}
    <g className="a-bob">
      <rect x={30} y={36} width={136} height={168} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M30 64h136" stroke={S} strokeWidth={1.5} />
      <path d="M44 50l6-6h96l6 6" fill="none" stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={42 + i * 40} y={74} width={32} height={30} rx={6} fill={i === 1 ? c : S} opacity={i === 1 ? 0.7 : 1} />
          <rect x={42 + i * 40} y={108} width={26} height={4} rx={2} fill={S} />
        </g>
      ))}
      {/* El chat abierto */}
      <g className="a-in" style={d(0)}>
        <rect x={74} y={124} width={80} height={18} rx={7} fill={c} opacity={0.6} />
        <rect x={80} y={131} width={56} height={4} rx={2} fill={W} />
      </g>
      <g className="a-in" style={d(1.2)}>
        <rect x={42} y={148} width={92} height={26} rx={7} fill={F} stroke={S} />
        <rect x={48} y={155} width={70} height={4} rx={2} fill={W} />
        <rect x={48} y={163} width={50} height={4} rx={2} fill={c} />
      </g>
      <circle cx={150} cy={186} r={11} fill={c} />
      <path d="M144 182h12v7h-6l-3 3v-3h-3z" fill="#fff" />
    </g>
    {/* La pregunta viaja al agente */}
    <path d="M166 120 C 196 120, 196 76, 222 76" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M166 120 C 196 120, 196 76, 222 76')" }} />
    {/* Verificación: número + email → candado */}
    <rect x={222} y={44} width={74} height={64} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
    <rect x={232} y={54} width={26} height={6} rx={3} fill={W} />
    <rect x={232} y={66} width={52} height={6} rx={3} fill={S} />
    <g className="a-pop" style={d(0.8)}>
      <rect x={250} y={84} width={18} height={14} rx={3} fill={c} />
      <path d="M253 84v-4a6 6 0 0 1 12 0v4" fill="none" stroke={c} strokeWidth={2} />
    </g>
    <g className="a-tick" style={d(1.6)}>
      <circle cx={294} cy={46} r={11} fill={c} />
      <path d="M289 46l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* El pedido sale con su seguimiento */}
    <path d="M259 108 V 132" stroke={S} strokeWidth={1.5} />
    <g className="a-rise" style={d(0.4)}>
      <path d="M232 140l27-10 27 10v30l-27 10-27-10z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M232 140l27 10 27-10M259 150v30" fill="none" stroke={W} strokeWidth={1.5} />
      <rect x={264} y={156} width={14} height={8} rx={2} fill={c} />
    </g>
    <path d="M196 208h96" stroke={S} strokeWidth={1.5} strokeDasharray="3 5" className="a-dash" />
    <circle cx={292} cy={208} r={4} fill={c} className="a-beat" />
  </>
);
