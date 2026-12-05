import type { CSSProperties, ReactNode } from "react";

// Challenge 81 · Grecia: visado de nómada y régimen 5C. Lienzo 320×240, mismo
// lenguaje que components/challenges/illustrations.tsx: el visado (Ζ.1) se
// sella, el sol sale sobre las columnas y la barra del impuesto se corta a la
// mitad (50 %) mientras se dibujan los 7 años.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Templo con sol */}
    <circle className="a-glow" cx={86} cy={58} r={26} fill={c} />
    <circle cx={86} cy={58} r={16} fill={c} />
    <path d="M28 96 L86 70 L144 96 Z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
    {[40, 62, 84, 106, 128].map((x) => (
      <rect key={x} x={x - 4} y={100} width={8} height={56} rx={2} fill={F} stroke={S} strokeWidth={1.2} />
    ))}
    <rect x={26} y={158} width={120} height={8} rx={3} fill={S} />

    {/* Pasaporte con el sello Ζ.1 */}
    <rect x={172} y={22} width={124} height={92} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={186} y={36} width={30} height={36} rx={5} fill="none" stroke={S} strokeWidth={1.4} />
    <rect x={224} y={40} width={58} height={6} rx={3} fill={S} />
    <rect x={224} y={52} width={40} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.4)}>
      <rect x={222} y={68} width={62} height={32} rx={7} fill="none" stroke={c} strokeWidth={2.6} transform="rotate(-8 253 84)" />
      <text x={253} y={90} textAnchor="middle" fontSize="15" fontWeight="800" fill={c} transform="rotate(-8 253 84)">
        Ζ.1
      </text>
    </g>

    {/* Impuesto: la barra se queda en la mitad, 7 años */}
    <rect x={172} y={132} width={124} height={86} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={186} y={148} width={96} height={12} rx={4} fill={S} />
    <rect className="a-growx" x={186} y={148} width={48} height={12} rx={4} fill={c} />
    <text x={282} y={177} textAnchor="end" fontSize="13" fontWeight="800" fill={W}>
      −50 %
    </text>
    {Array.from({ length: 7 }, (_, i) => (
      <circle key={i} className="a-tick" style={d(i * 0.25)} cx={192 + i * 14} cy={200} r={4.5} fill={c} />
    ))}
    <circle className="a-radar" cx={253} cy={84} r={24} fill="none" stroke={c} strokeWidth={2} />
  </>
);
