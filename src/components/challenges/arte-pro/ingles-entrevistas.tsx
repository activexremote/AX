import type { CSSProperties, ReactNode } from "react";

// Challenge 35 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la videollamada de la entrevista,
// tu voz que sube en barras, la burbuja en inglés que aparece, las tres
// correcciones que se marcan y la racha de 14 días que se va llenando.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La ventana de la videollamada */}
    <rect x={22} y={34} width={190} height={132} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M22 56h190" stroke={S} strokeWidth={1.5} />
    {[36, 48, 60].map((x) => (
      <circle key={x} cx={x} cy={45} r={3.5} fill={S} />
    ))}
    <circle className="a-glow" cx={78} cy={104} r={26} fill={c} opacity={0.3} />
    <circle cx={78} cy={98} r={13} fill={W} />
    <path d="M56 140c3-14 12-20 22-20s19 6 22 20z" fill={W} />
    {/* Tus barras de voz */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} className="a-growy" style={d(i * 0.18)} x={124 + i * 12} y={130 - [20, 44, 60, 36, 52, 24][i]} width={7} height={[20, 44, 60, 36, 52, 24][i]} rx={3.5} fill={i % 2 ? c : W} opacity={i % 2 ? 1 : 0.85} />
    ))}
    <path d="M124 150h72" stroke={S} strokeWidth={4} strokeLinecap="round" />
    {/* La burbuja en inglés */}
    <g className="a-pop">
      <rect x={168} y={14} width={128} height={40} rx={12} fill={c} />
      <path d="M186 54l-6 12 16-12z" fill={c} />
      <text x={232} y={40} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">
        Let me think…
      </text>
    </g>
    {/* Las tres correcciones */}
    <rect x={226} y={80} width={76} height={86} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle className="a-tick" style={d(0.4 + i * 0.5)} cx={242} cy={102 + i * 24} r={7} fill={c} />
        <rect x={256} y={99 + i * 24} width={34} height={6} rx={3} fill={S} />
      </g>
    ))}
    {/* La racha de 14 días */}
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} className={i < 10 ? "a-pop" : undefined} style={i < 10 ? d(i * 0.12) : undefined} x={24 + i * 20} y={192} width={14} height={14} rx={4} fill={i === 6 || i === 13 ? "#ffb547" : i < 10 ? c : F} stroke={i < 10 ? "none" : S} strokeWidth={1.2} />
    ))}
    <text x={24} y={226} fontSize="11" fontWeight="700" fill={S}>
      15 MIN · 14 DÍAS
    </text>
  </>
);
