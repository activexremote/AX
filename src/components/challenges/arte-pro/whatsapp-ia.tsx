import type { CSSProperties, ReactNode } from "react";

// Challenge 43 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el móvil con la conversación que
// entra, el mensaje que viaja por el webhook hasta el agente (los tres nodos:
// firma, memoria e IA) y la respuesta que vuelve con su doble check.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={120} r={74} fill={c} opacity={0.16} />
    {/* El móvil */}
    <g className="a-bob">
      <rect x={42} y={30} width={100} height={182} rx={16} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={42} y={30} width={100} height={26} rx={16} fill={c} opacity={0.85} />
      <circle cx={58} cy={43} r={6} fill={W} />
      <rect x={68} y={40} width={44} height={5} rx={2.5} fill={W} />
      {/* Pregunta de la clienta */}
      <g className="a-in" style={d(0)}>
        <rect x={80} y={66} width={54} height={20} rx={7} fill={c} opacity={0.55} />
        <rect x={86} y={73} width={38} height={4} rx={2} fill={W} />
      </g>
      {/* «escribiendo…» */}
      <g className="a-blink" style={d(0.6)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={58 + i * 7} cy={100} r={2.4} fill={W} />
        ))}
      </g>
      {/* Respuesta del agente con enlace */}
      <g className="a-in" style={d(1.4)}>
        <rect x={50} y={114} width={72} height={40} rx={7} fill={F} stroke={S} />
        <rect x={56} y={121} width={58} height={4} rx={2} fill={W} />
        <rect x={56} y={130} width={46} height={4} rx={2} fill={S} />
        <rect x={56} y={139} width={52} height={4} rx={2} fill={c} />
        <path d="M104 148l3 3 5-6M109 148l3 3 5-6" stroke={c} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      </g>
      <rect x={50} y={190} width={84} height={14} rx={7} fill={F} stroke={S} />
    </g>
    {/* El webhook: del móvil al agente */}
    <path d="M142 92 C 176 92, 176 64, 206 64" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M142 92 C 176 92, 176 64, 206 64')" }} />
    {/* Los nodos del agente */}
    {[
      { y: 46, l: "firma" },
      { y: 104, l: "memoria" },
      { y: 162, l: "IA" },
    ].map((n, i) => (
      <g key={n.l}>
        <rect x={206} y={n.y} width={78} height={36} rx={9} fill={F} stroke={i === 2 ? c : W} strokeWidth={1.5} />
        <rect x={216} y={n.y + 10} width={16} height={16} rx={4} fill={i === 2 ? c : S} />
        <text x={240} y={n.y + 23} fontSize={11} fontWeight={700} fill={W}>
          {n.l}
        </text>
        {i < 2 && <path d={`M245 ${n.y + 36} V ${n.y + 58}`} stroke={S} strokeWidth={1.5} />}
      </g>
    ))}
    <g className="a-tick" style={d(1.8)}>
      <circle cx={284} cy={46} r={11} fill={c} />
      <path d="M279 46l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* La respuesta vuelve al móvil */}
    <path d="M206 180 C 176 180, 170 134, 142 134" fill="none" stroke={c} strokeWidth={1.5} opacity={0.6} className="a-dash" strokeDasharray="4 4" />
  </>
);
