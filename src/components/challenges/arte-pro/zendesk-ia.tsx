import type { CSSProperties, ReactNode } from "react";

// Challenge 56 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la bandeja de tickets, el ticket
// nuevo que viaja al agente, el libro del Help Center del que sale el
// artículo, la etiqueta de categoría que se pega sola y la nota interna
// (amarilla en Zendesk, aquí del color de la categoría) que espera el check
// de la persona que la aprueba.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={120} r={76} fill={c} opacity={0.16} />
    {/* La bandeja de tickets */}
    <g className="a-bob">
      <rect x={24} y={40} width={128} height={160} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M24 64h128" stroke={S} strokeWidth={1.5} />
      <rect x={36} y={50} width={46} height={6} rx={3} fill={W} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={36} y={74 + i * 30} width={104} height={22} rx={6} fill={i === 0 ? c : F} opacity={i === 0 ? 0.55 : 1} stroke={i === 0 ? "none" : S} />
          <circle cx={46} cy={85 + i * 30} r={4} fill={i === 0 ? W : S} />
          <rect x={56} y={82 + i * 30} width={i === 0 ? 60 : 50 - i * 6} height={5} rx={2.5} fill={i === 0 ? W : S} />
        </g>
      ))}
    </g>
    {/* El ticket viaja al agente */}
    <path d="M152 86 C 182 86, 182 60, 206 60" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M152 86 C 182 86, 182 60, 206 60')" }} />
    {/* El agente: el nodo que clasifica */}
    <g className="a-pop" style={d(0.3)}>
      <rect x={206} y={36} width={52} height={48} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M220 52h24L220 70h24" fill="none" stroke={W} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </g>
    {/* La etiqueta de categoría que se pega sola */}
    <g className="a-in" style={d(1)}>
      <path d="M266 44h26l10 10-10 10h-26z" fill={c} opacity={0.75} />
      <circle cx={273} cy={54} r={2.6} fill="#fff" />
    </g>
    {/* El Help Center: el libro abierto del que sale el artículo */}
    <g className="a-rise" style={d(0.6)}>
      <path d="M172 134c10-6 20-6 30 2v34c-10-8-20-8-30-2z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M232 134c-10-6-20-6-30 2v34c10-8 20-8 30-2z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M180 146h14M180 154h14M210 146h14M210 154h10" stroke={S} strokeWidth={1.5} strokeLinecap="round" />
    </g>
    <path d="M232 84 V 120" stroke={S} strokeWidth={1.5} strokeDasharray="3 4" className="a-dash" />
    {/* La nota interna con la propuesta */}
    <g className="a-in" style={d(1.6)}>
      <rect x={244} y={112} width={64} height={78} rx={8} fill={c} opacity={0.22} stroke={c} strokeWidth={1.5} />
      <rect x={252} y={122} width={40} height={5} rx={2.5} fill={W} />
      <rect x={252} y={133} width={48} height={4} rx={2} fill={S} />
      <rect x={252} y={142} width={44} height={4} rx={2} fill={S} />
      <rect x={252} y={151} width={36} height={4} rx={2} fill={S} />
    </g>
    {/* La persona aprueba */}
    <g className="a-tick" style={d(2.4)}>
      <circle cx={302} cy={186} r={11} fill={c} />
      <path d="M297 186l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M168 210h120" stroke={S} strokeWidth={1.5} strokeDasharray="3 5" className="a-dash" />
    <circle cx={168} cy={210} r={4} fill={c} className="a-beat" />
  </>
);
