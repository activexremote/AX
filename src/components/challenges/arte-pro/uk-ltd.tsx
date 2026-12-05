import type { CSSProperties, ReactNode } from "react";

// Challenge 72 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la verificación de identidad que
// se completa, el reloj de 24 horas de Companies House, la libra que entra en
// la cuenta y la tarjeta del calendario con el confirmation statement.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={92} r={80} fill={c} opacity={0.2} />
    {/* Verificación de identidad */}
    <g className="a-bob">
      <rect x={30} y={34} width={124} height={112} rx={12} fill={F} stroke={W} strokeWidth={1.6} />
      <circle cx={70} cy={76} r={18} fill="none" stroke={W} strokeWidth={1.8} />
      <path d="M48 128c4-14 14-20 22-20s18 6 22 20" fill="none" stroke={W} strokeWidth={1.8} strokeLinecap="round" />
      <rect x={102} y={64} width={40} height={6} rx={3} fill={S} />
      <rect x={102} y={78} width={30} height={6} rx={3} fill={S} />
      <circle className="a-pop" cx={128} cy={116} r={15} fill={c} />
      <path d="M121 116l5 5 9-10" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* Reloj de 24 h */}
    <circle cx={236} cy={82} r={48} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={236} cy={82} r={48} fill="none" stroke={c} strokeWidth={4} strokeDasharray="230 302" strokeLinecap="round" transform="rotate(-90 236 82)" />
    <g className="a-spin-slow" style={{ transformOrigin: "236px 82px" }}>
      <path d="M236 82V50" stroke={W} strokeWidth={2.6} strokeLinecap="round" />
    </g>
    <path d="M236 82h18" stroke={W} strokeWidth={2.6} strokeLinecap="round" />
    <text x={236} y={118} textAnchor="middle" fontSize="12" fontWeight="800" fill={W}>
      24 h
    </text>
    {/* Libra que entra en la cuenta */}
    <rect x={30} y={164} width={124} height={58} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <circle className="a-coin" cx={58} cy={193} r={14} fill={c} />
    <text x={58} y={199} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">
      £
    </text>
    <rect className="a-growx" style={d(0.5)} x={82} y={188} width={56} height={10} rx={5} fill={W} />
    {/* Calendario */}
    <rect x={176} y={150} width={116} height={72} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M176 168h116" stroke={S} strokeWidth={1.5} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3, 4].map((k) => {
        const on = r === 1 && k === 3;
        return <rect key={`${r}${k}`} className={on ? "a-blink" : undefined} x={188 + k * 20} y={176 + r * 14} width={12} height={9} rx={2} fill={on ? c : S} />;
      }),
    )}
  </>
);
