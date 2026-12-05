import type { CSSProperties, ReactNode } from "react";

// Challenge 64 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el perfil de Marina Bay en un
// panel de cristal, el certificado de constitución que se sella con el check,
// la ficha del director residente que llega y la barra del impuesto que baja
// del 17 % al tipo efectivo con la exención de startup.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function P({ x, y, w, h, r = 12 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={F} stroke={S} strokeWidth={1.5} />;
}
function L({ x, y, w, o = 0.35 }: { x: number; y: number; w: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={6} rx={3} fill={`rgba(255,255,255,${o})`} />;
}

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={104} r={74} fill={c} opacity={0.18} />
    {/* El horizonte: tres torres con la «barca» encima y el agua */}
    <P x={18} y={30} w={150} h={140} r={14} />
    <g>
      {[44, 78, 112].map((x, i) => (
        <rect key={x} className="a-growy" style={d(0.2 + i * 0.25)} x={x} y={74} width={16} height={74} rx={2} fill={i === 1 ? c : F} stroke={W} strokeWidth={1.3} />
      ))}
      <path className="a-draw" pathLength={1} d="M36 70 Q 92 58 146 70" fill="none" stroke={W} strokeWidth={2.2} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${30 + i * 32} ${156 + (i % 2) * 2} q 8 -4 16 0 t 16 0`} fill="none" stroke={S} strokeWidth={1.4} />
      ))}
    </g>
    {/* El certificado de ACRA */}
    <g className="a-bob">
      <P x={186} y={26} w={114} h={84} />
      <L x={198} y={40} w={60} o={0.8} />
      <L x={198} y={54} w={86} />
      <L x={198} y={66} w={72} />
      <L x={198} y={78} w={50} />
      <g className="a-tick" style={d(0.6)}>
        <circle cx={280} cy={88} r={12} fill={c} />
        <path d="M274.5 88l3.5 3.5 6.5-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    {/* Director residente: la ficha que llega */}
    <g className="a-slide" style={d(0.8)}>
      <rect x={186} y={122} width={114} height={42} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={206} cy={143} r={10} fill={F} stroke={W} strokeWidth={1.4} />
      <circle cx={206} cy={140} r={3.4} fill={W} />
      <path d="M199.5 149a6.5 5 0 0 1 13 0" fill={W} />
      <L x={222} y={134} w={58} o={0.8} />
      <rect x={222} y={146} width={42} height={8} rx={4} fill={c} />
    </g>
    {/* El impuesto: 17 % que baja al efectivo */}
    <P x={18} y={184} w={282} h={38} r={10} />
    <rect x={30} y={197} width={258} height={12} rx={6} fill={F} stroke={S} />
    <rect className="a-growx" style={d(1.2)} x={30} y={197} width={76} height={12} rx={6} fill={c} />
    <text x={292} y={178} textAnchor="end" fontSize="11" fontWeight="700" fill={S}>
      17 %
    </text>
    <circle className="a-radar" cx={106} cy={203} r={10} fill="none" stroke={c} strokeWidth={1.5} />
  </>
);
