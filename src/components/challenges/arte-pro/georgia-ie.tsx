import type { CSSProperties, ReactNode } from "react";

// Challenge 73 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): el 1 % sobre la facturación, la
// barra que crece hasta el umbral anual sin cruzarlo, la declaración de cada
// mes marcada el día 15 y la cuenta en lari que recibe.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={92} r={76} fill={c} opacity={0.22} />
    {/* El 1 % */}
    <g className="a-bob">
      <circle cx={92} cy={92} r={52} fill={F} stroke={W} strokeWidth={2} />
      <text x={92} y={108} textAnchor="middle" fontSize="44" fontWeight="800" fill={W} letterSpacing="-2">1%</text>
    </g>
    {/* Facturación anual frente al umbral */}
    <rect x={168} y={34} width={128} height={116} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path className="a-dash" d="M178 62h108" stroke={c} strokeWidth={2} strokeDasharray="5 5" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} className="a-growy" style={d(0.15 + i * 0.18)} x={182 + i * 21} y={140 - [22, 34, 46, 58, 70][i]} width={13} height={[22, 34, 46, 58, 70][i]} rx={3} fill={i === 4 ? c : "rgba(255,255,255,0.45)"} />
    ))}
    {/* Calendario mensual: el día 15 */}
    <rect x={24} y={164} width={168} height={62} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {Array.from({ length: 14 }, (_, i) => {
      const on = i === 9;
      return <rect key={i} className={on ? "a-blink" : undefined} x={36 + (i % 7) * 21.5} y={176 + Math.floor(i / 7) * 22} width={14} height={14} rx={3} fill={on ? c : S} />;
    })}
    {/* Cuenta en lari */}
    <g className="a-slide" style={d(0.6)}>
      <rect x={206} y={164} width={90} height={62} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <text x={226} y={202} textAnchor="middle" fontSize="22" fontWeight="800" fill={W}>₾</text>
      <rect className="a-growx" style={d(0.9)} x={244} y={186} width={40} height={6} rx={3} fill={c} />
      <rect x={244} y={198} width={26} height={6} rx={3} fill={S} />
    </g>
  </>
);
