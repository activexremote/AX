import type { CSSProperties, ReactNode } from "react";

// Challenge 82 · Salir de España bien. Lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx: el calendario se vacía de días en
// España, el certificado de residencia recibe su sello y la flecha cruza la
// puerta hacia fuera, con el color de la categoría.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Calendario con el contador de días */}
    <rect x={24} y={26} width={128} height={118} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M24 48h128" stroke={S} strokeWidth={1.5} />
    <circle cx={50} cy={37} r={3} fill={S} />
    <circle cx={126} cy={37} r={3} fill={S} />
    {Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 6 }, (_, col) => {
        const i = r * 6 + col;
        return <rect key={i} className={i < 4 ? undefined : "a-fill"} style={i < 4 ? undefined : d(0.1 * (i - 4))} x={34 + col * 19} y={58 + r * 20} width={13} height={13} rx={3} fill={i < 4 ? W : c} opacity={i < 4 ? 0.85 : undefined} />;
      }),
    )}

    {/* Certificado de residencia con sello */}
    <rect x={176} y={22} width={118} height={140} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={192} y={42} width={70} height={6} rx={3} fill={W} opacity={0.8} />
    <rect x={192} y={58} width={86} height={5} rx={2.5} fill={S} />
    <rect x={192} y={70} width={60} height={5} rx={2.5} fill={S} />
    <rect x={192} y={82} width={78} height={5} rx={2.5} fill={S} />
    <g className="a-snap" style={d(0.5)}>
      <circle cx={256} cy={128} r={20} fill="none" stroke={c} strokeWidth={2.5} />
      <path d="M246 128l7 7 13-14" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* La puerta y la flecha hacia fuera */}
    <rect x={60} y={166} width={52} height={58} rx={6} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={102} cy={196} r={2.5} fill={W} />
    <path className="a-dash" d="M120 196 H268" stroke={S} strokeWidth={2} strokeDasharray="5 6" fill="none" />
    <g className="a-travel">
      <path d="M106 186 l18 10 -18 10" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <circle className="a-radar" cx={276} cy={196} r={14} fill="none" stroke={c} strokeWidth={2} />
    <circle cx={276} cy={196} r={6} fill={c} />
  </>
);
