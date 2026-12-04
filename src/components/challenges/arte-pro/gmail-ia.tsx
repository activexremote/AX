import type { CSSProperties, ReactNode } from "react";

// Challenge 46 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un correo entra en la bandeja,
// recibe sus etiquetas, la IA prepara el borrador (las líneas se escriben) y
// el sello de «aprobado» lo deja salir.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={110} cy={118} r={70} fill={c} opacity={0.16} />
    {/* La bandeja: tres filas, la primera con sus etiquetas */}
    <rect x={30} y={44} width={150} height={150} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={44} y={58} width={50} height={6} rx={3} fill={W} />
    {[86, 122, 158].map((y, i) => (
      <g key={y}>
        <rect x={44} y={y} width={122} height={26} rx={7} fill={F} stroke={S} />
        <rect x={52} y={y + 7} width={30} height={4} rx={2} fill={W} opacity={0.8} />
        <rect x={52} y={y + 15} width={58} height={4} rx={2} fill={S} />
        <rect className="a-growx" style={d(0.3 + i * 0.5)} x={118} y={y + 9} width={i === 1 ? 22 : 38} height={8} rx={4} fill={i === 1 ? W : c} opacity={i === 1 ? 0.5 : 1} />
      </g>
    ))}
    {/* El correo que llega */}
    <g className="a-drop" style={d(0)}>
      <rect x={96} y={14} width={36} height={26} rx={4} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M98 17l16 12 16-12" fill="none" stroke={W} strokeWidth={1.5} />
    </g>
    {/* El flujo hasta el borrador */}
    <path className="a-dash" d="M180 118 C200 118 196 92 214 92" fill="none" stroke={S} strokeWidth={2} strokeDasharray="4 4" />
    <g className="a-twinkle" style={d(0.8)}>
      <path d="M200 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={c} />
    </g>
    {/* El borrador que escribe la IA */}
    <g className="a-bob" style={d(0.6)}>
      <rect x={214} y={62} width={84} height={112} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={224} y={74} width={34} height={5} rx={2.5} fill={c} />
      {[90, 102, 114, 126, 138].map((y, i) => (
        <rect key={y} className="a-type" style={d(0.4 + i * 0.25)} x={224} y={y} width={[62, 54, 64, 40, 58][i]} height={4} rx={2} fill={i === 3 ? S : W} opacity={0.85} />
      ))}
      <rect x={224} y={154} width={30} height={10} rx={5} fill={S} />
    </g>
    {/* El sello de aprobado */}
    <g className="a-tick" style={d(1.6)}>
      <circle cx={284} cy={176} r={17} fill={c} />
      <path d="M276 176l6 6 10-11" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
