import type { CSSProperties, ReactNode } from "react";

// Challenge 58 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el móvil con el SMS que entra, el
// medidor de segmentos (160 caracteres GSM-7) que se llena, la agenda con la
// cita que se marca y la respuesta que vuelve con su «SI» y la baja (BAJA)
// como interruptor siempre visible.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={86} cy={122} r={72} fill={c} opacity={0.16} />
    {/* El móvil */}
    <g className="a-bob">
      <rect x={38} y={32} width={96} height={178} rx={16} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={70} y={40} width={32} height={4} rx={2} fill={S} />
      {/* SMS del paciente */}
      <g className="a-in" style={d(0)}>
        <rect x={70} y={58} width={56} height={22} rx={10} fill={c} opacity={0.85} />
        <rect x={77} y={66} width={40} height={4} rx={2} fill={W} />
      </g>
      {/* Respuesta: huecos 1, 2, 3 */}
      <g className="a-in" style={d(1)}>
        <rect x={46} y={88} width={66} height={44} rx={10} fill={F} stroke={S} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={55} cy={98 + i * 12} r={3.4} fill={i === 1 ? c : S} />
            <rect x={62} y={96 + i * 12} width={38} height={4} rx={2} fill={i === 1 ? W : S} />
          </g>
        ))}
      </g>
      {/* SI */}
      <g className="a-in" style={d(1.8)}>
        <rect x={96} y={140} width={30} height={18} rx={9} fill={c} />
        <text x={111} y={153} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">
          SI
        </text>
      </g>
      <rect x={46} y={188} width={80} height={12} rx={6} fill={F} stroke={S} />
    </g>
    {/* Medidor de segmentos: 160 caracteres GSM-7 */}
    <g>
      <rect x={160} y={40} width={124} height={44} rx={10} fill={F} stroke={S} />
      <text x={170} y={56} fontSize={9} fontWeight={700} fill={S} letterSpacing={1}>
        GSM-7
      </text>
      <text x={272} y={56} textAnchor="end" fontSize={9} fontWeight={800} fill={W}>
        160
      </text>
      <rect x={170} y={64} width={104} height={10} rx={5} fill={S} opacity={0.4} />
      <rect className="a-growx" x={170} y={64} width={98} height={10} rx={5} fill={c} style={{ transformOrigin: "170px 69px", ...d(0.4) }} />
    </g>
    {/* La agenda con la cita marcada */}
    <g>
      <rect x={160} y={98} width={124} height={88} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={160} y={98} width={124} height={18} rx={10} fill={c} opacity={0.75} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((col) => {
          const on = r === 1 && col === 2;
          return <rect key={`${r}${col}`} x={170 + col * 27} y={124 + r * 20} width={20} height={13} rx={3} fill={on ? c : F} stroke={on ? c : S} />;
        }),
      )}
      <g className="a-tick" style={d(2.2)}>
        <circle cx={284} cy={98} r={11} fill={c} />
        <path d="M279 98l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    {/* El SMS viaja del móvil a la agenda */}
    <path d="M134 70 C 148 70, 150 120, 160 140" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M134 70 C 148 70, 150 120, 160 140')" }} />
    {/* BAJA: el interruptor que siempre manda */}
    <g>
      <rect x={160} y={198} width={124} height={22} rx={11} fill={F} stroke={S} />
      <text x={174} y={213} fontSize={9.5} fontWeight={800} fill={W} letterSpacing={0.5}>
        BAJA
      </text>
      <rect x={248} y={203} width={26} height={12} rx={6} fill={S} />
      <circle className="a-blink" cx={268} cy={209} r={4.5} fill={W} />
    </g>
  </>
);
