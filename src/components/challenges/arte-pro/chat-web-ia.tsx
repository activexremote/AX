import type { CSSProperties, ReactNode } from "react";

// Challenge 55 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): una web en el navegador con la
// burbuja del chat abierta; las respuestas de la IA (con su chispa) y los
// botones de las preguntas; el lead que sale volando hacia la hoja y su
// barra de puntuación que se llena hasta la prioridad A.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={150} cy={120} r={92} fill={c} opacity={0.16} />
    {/* El navegador con la web */}
    <rect x={18} y={26} width={196} height={170} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M18 46h196" stroke={S} />
    <circle cx={30} cy={36} r={3} fill={S} />
    <circle cx={40} cy={36} r={3} fill={S} />
    <circle cx={50} cy={36} r={3} fill={S} />
    <rect x={64} y={32} width={110} height={8} rx={4} fill={F} stroke={S} />
    {/* Contenido de la web: casa, titular y precio */}
    <path d="M32 74l12-10 12 10v12H32z" fill="none" stroke={W} strokeWidth={1.4} strokeLinejoin="round" />
    <rect x={30} y={96} width={70} height={6} rx={3} fill={W} />
    <rect x={30} y={107} width={56} height={4} rx={2} fill={S} />
    <rect x={30} y={116} width={62} height={4} rx={2} fill={S} />
    <rect x={30} y={130} width={44} height={12} rx={6} fill={c} />
    <rect x={30} y={154} width={30} height={22} rx={5} fill={F} stroke={S} />
    <rect x={66} y={154} width={30} height={22} rx={5} fill={F} stroke={S} />
    {/* El widget del chat */}
    <g className="a-rise" style={d(0.1)}>
      <rect x={112} y={56} width={94} height={130} rx={12} fill="rgba(255,255,255,0.1)" stroke={W} strokeWidth={1.4} />
      <rect x={112} y={56} width={94} height={20} rx={10} fill={c} />
      <circle cx={124} cy={66} r={5} fill="#fff" />
      <rect x={133} y={63} width={40} height={5} rx={2.5} fill="#fff" />
    </g>
    <g className="a-pop" style={d(0.5)}>
      <rect x={118} y={84} width={70} height={22} rx={8} fill={F} stroke={S} />
      <rect x={124} y={90} width={54} height={3.5} rx={1.75} fill={W} />
      <rect x={124} y={97} width={40} height={3.5} rx={1.75} fill={S} />
    </g>
    <g className="a-pop" style={d(1)}>
      <rect x={120} y={110} width={30} height={10} rx={5} fill="none" stroke={c} strokeWidth={1.3} />
      <rect x={154} y={110} width={30} height={10} rx={5} fill="none" stroke={c} strokeWidth={1.3} />
    </g>
    <g className="a-pop" style={d(1.5)}>
      <rect x={156} y={126} width={44} height={13} rx={6.5} fill={c} />
      <rect x={162} y={131} width={30} height={3.5} rx={1.75} fill="#fff" />
    </g>
    <g className="a-blink">
      <rect x={118} y={146} width={30} height={12} rx={6} fill={F} stroke={S} />
      <circle cx={126} cy={152} r={1.8} fill={W} />
      <circle cx={133} cy={152} r={1.8} fill={W} />
      <circle cx={140} cy={152} r={1.8} fill={W} />
    </g>
    <rect x={118} y={166} width={82} height={12} rx={6} fill="none" stroke={S} />
    {/* La chispa de la IA */}
    <path className="a-twinkle" style={{ ...d(0.4), transformOrigin: "214px 64px" }} d="M214 52c1.5 7 5 10.5 12 12-7 1.5-10.5 5-12 12-1.5-7-5-10.5-12-12 7-1.5 10.5-5 12-12z" fill={W} />
    <path className="a-twinkle" style={{ ...d(1.3), transformOrigin: "106px 40px" }} d="M106 34c.8 3.4 2.6 5.2 6 6-3.4.8-5.2 2.6-6 6-.8-3.4-2.6-5.2-6-6 3.4-.8 5.2-2.6 6-6z" fill={c} />
    {/* El lead viaja a la hoja */}
    <path className="a-dash" d="M206 150c22 0 34-6 46-20" fill="none" stroke={c} strokeWidth={1.6} strokeDasharray="4 4" />
    <g className="a-rise" style={d(0.8)}>
      <rect x={234} y={72} width={74} height={120} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M234 92h74M234 110h74M234 128h74M234 146h74M258 92v72" stroke={S} />
      <rect x={240} y={79} width={30} height={5} rx={2.5} fill={W} />
      <rect className="a-growx" style={d(1.2)} x={240} y={98} width={14} height={5} rx={2.5} fill={W} />
      <rect className="a-growx" style={d(1.5)} x={264} y={98} width={36} height={5} rx={2.5} fill={c} />
      <rect x={240} y={116} width={14} height={5} rx={2.5} fill={S} />
      <rect x={264} y={116} width={26} height={5} rx={2.5} fill={S} />
      <rect x={240} y={134} width={14} height={5} rx={2.5} fill={S} />
      <rect x={264} y={134} width={20} height={5} rx={2.5} fill={S} />
      <rect x={240} y={170} width={60} height={8} rx={4} fill={S} />
      <rect className="a-growx" style={d(1.8)} x={240} y={170} width={45} height={8} rx={4} fill={c} />
    </g>
    <g className="a-tick" style={d(2.4)}>
      <circle cx={300} cy={70} r={13} fill={c} />
      <text x={300} y={74.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
        A
      </text>
    </g>
  </>
);
