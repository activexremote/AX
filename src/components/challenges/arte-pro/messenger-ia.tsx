import type { CSSProperties, ReactNode } from "react";

// Challenge 42 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el chat de Messenger donde
// entran la pregunta y la respuesta de la IA, el dato que viaja a la hoja de
// leads (que se rellena) y la persona del equipo que recibe lo que el bot no
// debe resolver.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={90} cy={120} r={70} fill={c} opacity={0.16} />
    {/* El chat */}
    <rect x={30} y={26} width={124} height={188} rx={18} fill={F} stroke={W} strokeWidth={1.5} />
    <circle cx={50} cy={46} r={8} fill={c} />
    <rect x={64} y={42} width={50} height={6} rx={3} fill={W} opacity={0.8} />
    <path d="M30 62h124" stroke={S} />
    {/* Pregunta del cliente (derecha) y respuesta de la IA (izquierda) */}
    <g className="a-in" style={d(0)}>
      <rect x={78} y={74} width={64} height={22} rx={11} fill={c} />
      <rect x={88} y={83} width={42} height={4} rx={2} fill="#fff" opacity={0.85} />
    </g>
    <g className="a-in" style={d(0.6)}>
      <rect x={40} y={104} width={84} height={34} rx={12} fill={F} stroke={S} />
      <rect x={49} y={113} width={64} height={4} rx={2} fill={W} />
      <rect x={49} y={122} width={46} height={4} rx={2} fill={S} />
    </g>
    <g className="a-in" style={d(1.1)}>
      <rect x={40} y={146} width={52} height={16} rx={8} fill="none" stroke={c} strokeWidth={1.6} />
      <rect x={96} y={146} width={46} height={16} rx={8} fill="none" stroke={W} strokeWidth={1.2} opacity={0.7} />
    </g>
    <g>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="a-blink" style={d(i * 0.25)} cx={52 + i * 9} cy={186} r={3} fill={W} />
      ))}
    </g>
    {/* El lead viaja a la hoja */}
    <path id="mia-route" d="M154 110 C 190 110, 190 70, 214 70" fill="none" stroke={S} strokeWidth={1.4} strokeDasharray="4 5" className="a-dash" />
    <circle className="a-packet" r={5} fill={c} style={{ offsetPath: "path('M154 110 C 190 110, 190 70, 214 70')" }} />
    <g className="a-bob" style={d(0.3)}>
      <rect x={214} y={34} width={82} height={80} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M214 52h82M240 34v80" stroke={S} />
      {[60, 74, 88, 102].map((y, i) => (
        <g key={y}>
          <rect x={220} y={y} width={14} height={5} rx={2.5} fill={S} />
          <rect className="a-growx" style={d(0.4 + i * 0.35)} x={246} y={y} width={[40, 30, 44, 26][i]} height={5} rx={2.5} fill={i === 2 ? c : W} opacity={i === 2 ? 1 : 0.7} />
        </g>
      ))}
    </g>
    {/* La persona del equipo recibe el escalado */}
    <path d="M154 170 C 190 170, 196 176, 222 176" fill="none" stroke={S} strokeWidth={1.4} strokeDasharray="4 5" className="a-dash" />
    <g className="a-bob" style={d(1.2)}>
      <circle cx={252} cy={170} r={30} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={252} cy={162} r={9} fill={W} />
      <path d="M236 186c3-9 9-13 16-13s13 4 16 13" fill={W} />
    </g>
    <g className="a-tick" style={d(1.8)}>
      <circle cx={278} cy={146} r={11} fill={c} />
      <path d="M273 146l4 4 6-7" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
