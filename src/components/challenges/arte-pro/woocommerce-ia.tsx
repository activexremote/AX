import type { CSSProperties, ReactNode } from "react";

// Challenge 52 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la ficha de una zapatilla con sus
// tallas (una agotada), el chat del asistente que pregunta y responde, el
// paquete que viaja a la tienda por una clave con candado (solo lectura) y la
// etiqueta de devolución que sale con su check.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={112} cy={112} r={78} fill={c} opacity={0.16} />
    {/* La ficha del producto */}
    <g className="a-bob">
      <rect x={28} y={34} width={156} height={128} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={40} y={46} width={58} height={44} rx={8} fill={c} opacity={0.25} />
      <path d="M45 80c0-8 4-15 10-18l10-5c4 4 9 6 15 6 8 0 14 2 18 6v11z" fill={c} />
      <rect x={108} y={50} width={62} height={6} rx={3} fill={W} />
      <rect x={108} y={62} width={40} height={5} rx={2.5} fill={S} />
      <rect x={108} y={74} width={30} height={7} rx={3.5} fill={c} />
      {/* Tallas: una seleccionada, una agotada */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={40 + i * 26} y={102} width={20} height={16} rx={4} fill={i === 2 ? c : F} stroke={i === 2 ? c : S} />
          {i === 4 && <path d={`M${42 + i * 26} 116l16-12`} stroke={S} strokeWidth={1.4} />}
        </g>
      ))}
      <rect x={40} y={130} width={74} height={18} rx={6} fill={W} opacity={0.85} />
    </g>
    {/* El chat */}
    <g>
      <rect x={176} y={28} width={118} height={150} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={176} y={28} width={118} height={22} rx={11} fill={c} opacity={0.8} />
      <g className="a-in" style={d(0)}>
        <rect x={228} y={60} width={56} height={16} rx={6} fill={c} opacity={0.6} />
      </g>
      <g className="a-blink" style={d(0.5)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={192 + i * 7} cy={90} r={2.2} fill={W} />
        ))}
      </g>
      <g className="a-in" style={d(1.2)}>
        <rect x={186} y={100} width={84} height={30} rx={7} fill={F} stroke={S} />
        <rect x={192} y={107} width={64} height={4} rx={2} fill={W} />
        <rect x={192} y={116} width={40} height={4} rx={2} fill={c} />
      </g>
      {/* La etiqueta de devolución */}
      <g className="a-pop" style={d(1.8)}>
        <rect x={190} y={140} width={64} height={26} rx={6} fill={W} opacity={0.9} />
        <rect x={196} y={147} width={36} height={4} rx={2} fill={c} />
        <rect x={196} y={155} width={24} height={4} rx={2} fill={S} />
        <circle cx={262} cy={153} r={9} fill={c} />
        <path d="M258 153l3 3 5-6" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    {/* La tienda, detrás de una clave de solo lectura */}
    <path d="M106 162 C 106 196, 150 200, 172 200" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M106 162 C 106 196, 150 200, 172 200')" }} />
    <g>
      <rect x={172} y={186} width={60} height={30} rx={8} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={182} y={198} width={16} height={12} rx={2} fill={c} />
      <path d="M185 198v-4a5 5 0 0 1 10 0v4" fill="none" stroke={c} strokeWidth={1.8} />
      <text x={204} y={206} fontSize={9} fontWeight={700} fill={W}>
        R/O
      </text>
    </g>
    <g className="a-twinkle" style={d(0.9)}>
      <path d="M290 196l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={c} />
    </g>
  </>
);
