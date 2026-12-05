import type { CSSProperties, ReactNode } from "react";

// Challenge 80 · Croacia: residencia de nómada digital. Lienzo 320×240, mismo
// lenguaje que components/challenges/illustrations.tsx: el damero del escudo,
// el portátil junto al mar, los 18 meses que se llenan y el 0 % del sueldo.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* El damero */}
    <g className="a-bob">
      <path d="M26 30h60v40c0 18-14 30-30 34-16-4-30-16-30-34z" fill={F} stroke={W} strokeWidth={1.5} />
      {Array.from({ length: 20 }, (_, i) => {
        const x = 32 + (i % 5) * 10;
        const y = 36 + Math.floor(i / 5) * 10;
        return (i + Math.floor(i / 5)) % 2 ? null : <rect key={i} x={x} y={y} width={10} height={10} fill={c} opacity={0.85} />;
      })}
    </g>

    {/* Portátil junto al mar */}
    <path className="a-dash" d="M20 204 q 16 -8 32 0 t 32 0 t 32 0 t 32 0" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 6" />
    <rect x={40} y={136} width={92} height={56} rx={6} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M30 192h112l-8 8H38z" fill={S} />
    <rect className="a-type" x={52} y={150} width={56} height={5} rx={2.5} fill={W} />
    <rect className="a-type" style={d(0.5)} x={52} y={162} width={40} height={5} rx={2.5} fill={S} />
    <circle className="a-blink" cx={112} cy={176} r={3} fill={c} />

    {/* 18 meses */}
    <rect x={160} y={30} width={138} height={112} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {Array.from({ length: 18 }, (_, i) => (
      <rect key={i} className="a-pop" style={d(i * 0.1)} x={172 + (i % 6) * 20} y={44 + Math.floor(i / 6) * 22} width={14} height={16} rx={3} fill={c} opacity={0.85} />
    ))}
    <text x={229} y={130} textAnchor="middle" fontSize="11" fontWeight="700" fill={S}>
      hasta 18 meses
    </text>

    {/* 0 % */}
    <g className="a-snap" style={d(1.4)}>
      <rect x={180} y={160} width={98} height={46} rx={12} fill={c} />
      <text x={229} y={190} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">
        0 % HR
      </text>
    </g>
    <circle className="a-radar" cx={229} cy={183} r={30} fill="none" stroke={c} strokeWidth={1.5} />
  </>
);
