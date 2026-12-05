import type { CSSProperties, ReactNode } from "react";

// Challenge 71 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el certificado de la LLC que se
// sella, la carta del EIN con sus nueve cifras, la cuenta en dólares que
// recibe y el 15 de abril del Form 5472 parpadeando en el calendario.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={120} cy={100} r={84} fill={c} opacity={0.2} />
    {/* Certificado de constitución */}
    <g className="a-bob">
      <rect x={34} y={30} width={132} height={150} rx={12} fill={F} stroke={W} strokeWidth={2} />
      <text x={100} y={62} textAnchor="middle" fontSize="20" fontWeight="800" fill={W} letterSpacing="2">LLC</text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="a-type" style={d(0.2 + i * 0.25)} x={52} y={78 + i * 14} width={[96, 80, 88, 60][i]} height={5} rx={2.5} fill={S} />
      ))}
      <g className="a-pop" style={d(0.8)}>
        <circle cx={128} cy={150} r={18} fill={c} />
        <path d="M119 150l6 6 12-13" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
    {/* Carta del EIN */}
    <g className="a-slide" style={d(0.4)}>
      <rect x={186} y={34} width={110} height={56} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
      <text x={198} y={56} fontSize="11" fontWeight="700" fill={S}>EIN</text>
      <text x={198} y={78} fontSize="16" fontWeight="800" fill={W} letterSpacing="1">XX-XXXXXXX</text>
    </g>
    {/* Cuenta en USD */}
    <rect x={186} y={104} width={110} height={70} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <circle className="a-coin" cx={214} cy={140} r={14} fill={c} />
    <text x={214} y={146} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">$</text>
    <rect className="a-growx" style={d(0.5)} x={236} y={130} width={46} height={7} rx={3.5} fill={W} />
    <rect x={236} y={144} width={30} height={6} rx={3} fill={S} />
    {/* Calendario: 15 de abril */}
    <rect x={34} y={192} width={262} height={34} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} className={i === 3 ? "a-blink" : undefined} x={46 + i * 20.5} y={203} width={14} height={12} rx={3} fill={i === 3 ? c : S} />
    ))}
  </>
);
