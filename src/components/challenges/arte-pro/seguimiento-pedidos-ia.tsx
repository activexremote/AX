import type { CSSProperties, ReactNode } from "react";

// Challenge 53 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): una ruta de reparto con sus
// escaneos que se dibuja, el paquete que viaja por ella, la burbuja del chat
// que pregunta «¿dónde está?» y responde con el estado, el calendario con la
// fecha que se mueve y la campana del aviso proactivo que salta antes de que
// nadie pregunte.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
const RUTA = "M40 190 C 80 190, 90 140, 130 140 S 190 170, 220 120 S 260 80, 282 70";

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={210} cy={120} r={80} fill={c} opacity={0.16} />
    {/* La ruta del envío y sus escaneos */}
    <path d={RUTA} fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 5" className="a-dash" />
    {[
      [40, 190],
      [130, 140],
      [220, 120],
    ].map(([x, y], i) => (
      <g key={i} className="a-pop" style={d(0.3 + i * 0.4)}>
        <circle cx={x} cy={y} r={7} fill={F} stroke={W} strokeWidth={1.5} />
        <circle cx={x} cy={y} r={3} fill={i === 2 ? c : W} />
      </g>
    ))}
    {/* Destino: la casa */}
    <g>
      <path d="M270 74l14-12 14 12v16h-28z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <rect x={280} y={80} width={8} height={10} rx={1.5} fill={c} />
    </g>
    {/* El paquete que viaja */}
    <g style={{ offsetPath: `path('${RUTA}')` }} className="a-packet">
      <rect x={-9} y={-9} width={18} height={16} rx={3} fill={c} />
      <path d="M-9 -3h18M0 -9v16" stroke="#fff" strokeWidth={1.2} opacity={0.7} />
    </g>
    {/* El chat: pregunta y respuesta con el estado */}
    <g className="a-bob">
      <rect x={22} y={28} width={150} height={86} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <g className="a-in" style={d(0)}>
        <rect x={92} y={40} width={70} height={16} rx={7} fill={c} opacity={0.65} />
        <text x={127} y={51.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#fff">
          ¿Dónde está?
        </text>
      </g>
      <g className="a-blink" style={d(0.6)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={38 + i * 7} cy={70} r={2.2} fill={W} />
        ))}
      </g>
      <g className="a-in" style={d(1.3)}>
        <rect x={32} y={64} width={104} height={38} rx={8} fill={F} stroke={S} />
        <rect x={40} y={72} width={44} height={8} rx={4} fill={c} />
        <rect x={40} y={86} width={84} height={4} rx={2} fill={W} />
        <rect x={40} y={94} width={56} height={4} rx={2} fill={S} />
      </g>
    </g>
    {/* El calendario: la fecha que se mueve */}
    <g>
      <rect x={196} y={152} width={74} height={62} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={196} y={152} width={74} height={14} rx={7} fill={c} opacity={0.75} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={204 + i * 16} y={174} width={11} height={11} rx={2.5} fill={i === 1 ? "rgba(255,255,255,0.2)" : F} stroke={S} />
      ))}
      <path d="M215 196 l18 0" stroke={S} strokeWidth={1.5} strokeDasharray="3 3" />
      <g className="a-slide" style={d(0.8)}>
        <rect x={236} y={190} width={14} height={12} rx={3} fill={c} />
      </g>
    </g>
    {/* La campana del aviso proactivo */}
    <g className="a-shout" style={{ transformOrigin: "290px 170px" }}>
      <path d="M280 182c0-12 4-20 10-20s10 8 10 20z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={290} cy={186} r={2.6} fill={W} />
      <circle className="a-blink" cx={300} cy={160} r={4} fill={c} />
    </g>
    <g className="a-twinkle" style={d(1.1)}>
      <path d="M180 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={c} />
    </g>
  </>
);
