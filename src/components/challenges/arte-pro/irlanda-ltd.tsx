import type { CSSProperties, ReactNode } from "react";

// Challenge 67 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el certificado de la LTD con su
// sello, la casilla del director del EEE que se marca, el 12,5 % que sube y
// el calendario con los plazos del RBO y del B1.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={110} cy={100} r={84} fill={c} opacity={0.2} />
    {/* Certificado de incorporación */}
    <g className="a-bob">
      <rect x={34} y={30} width={150} height={124} rx={12} fill={F} stroke={W} strokeWidth={1.6} />
      <rect x={50} y={46} width={76} height={7} rx={3.5} fill={W} />
      <rect x={50} y={62} width={110} height={5} rx={2.5} fill={S} />
      <rect x={50} y={74} width={96} height={5} rx={2.5} fill={S} />
      {/* casilla s.137 */}
      <rect x={50} y={92} width={16} height={16} rx={4} fill="none" stroke={W} strokeWidth={1.6} />
      <path className="a-draw" d="M53 100l4 4 7-8" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={74} y={97} width={62} height={6} rx={3} fill={S} />
      <rect x={50} y={120} width={70} height={5} rx={2.5} fill={S} />
      <circle className="a-pop" cx={156} cy={128} r={16} fill={c} />
      <path d="M149 128l5 5 9-10" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* 12,5 % */}
    <rect x={204} y={30} width={88} height={124} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect className="a-growy" style={d(0.4)} x={222} y={74} width={18} height={62} rx={5} fill={S} />
    <rect className="a-growy" style={d(0.7)} x={256} y={108} width={18} height={28} rx={5} fill={c} />
    <text x={248} y={56} textAnchor="middle" fontSize="17" fontWeight="800" fill={W}>
      12,5 %
    </text>
    {/* Calendario: RBO y B1 */}
    <rect x={34} y={172} width={258} height={52} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
      const on = i === 5 || i === 7;
      return <rect key={i} className={on ? "a-blink" : undefined} style={on ? d(i * 0.15) : undefined} x={48 + i * 22} y={190} width={14} height={16} rx={3} fill={on ? c : S} />;
    })}
  </>
);
