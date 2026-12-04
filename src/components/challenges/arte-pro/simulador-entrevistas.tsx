import type { CSSProperties, ReactNode } from "react";

// Challenge 32 · Simulador de entrevistas con IA.
// Ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la esfera de voz del
// entrevistador que late mientras pregunta, las ondas de tu respuesta y la
// rúbrica a la derecha, con cinco barras que crecen y la nota que aparece.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* El entrevistador: la esfera de voz que respira */}
    <circle className="a-radar" cx={86} cy={96} r={58} fill="none" stroke={c} strokeWidth={2} />
    <circle className="a-radar" style={d(1.5)} cx={86} cy={96} r={58} fill="none" stroke={c} strokeWidth={2} />
    <circle className="a-beat" cx={86} cy={96} r={36} fill={c} opacity={0.9} />
    <circle cx={74} cy={84} r={10} fill="#fff" opacity={0.35} />

    {/* Tu respuesta: las ondas de voz */}
    <rect x={22} y={162} width={128} height={48} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <rect key={i} className="a-growy" style={d(i * 0.12)} x={34 + i * 12} y={170 + Math.abs(4 - i) * 3} width={6} height={32 - Math.abs(4 - i) * 6} rx={3} fill={i % 3 === 1 ? c : W} />
    ))}

    {/* La rúbrica */}
    <rect x={172} y={34} width={128} height={176} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={186} y={48} width={56} height={6} rx={3} fill={W} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={186} y={68 + i * 22} width={30} height={6} rx={3} fill={S} />
        <rect x={222} y={66 + i * 22} width={64} height={10} rx={5} fill={F} stroke={S} strokeWidth={1} />
        <rect className="a-growx" style={d(0.4 + i * 0.25)} x={222} y={66 + i * 22} width={[40, 46, 52, 58, 50][i]} height={10} rx={5} fill={i === 3 ? c : W} opacity={i === 3 ? 1 : 0.75} />
      </g>
    ))}
    <g className="a-pop" style={d(1.6)}>
      <rect x={196} y={178} width={80} height={24} rx={12} fill={c} />
      <text x={236} y={195} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
        82/100
      </text>
    </g>

    {/* La pregunta que llega */}
    <g className="a-in" style={d(0.2)}>
      <rect x={130} y={58} width={34} height={22} rx={8} fill="#fff" />
      <text x={147} y={74} textAnchor="middle" fontSize="14" fontWeight="800" fill="#161326">
        ?
      </text>
    </g>
  </>
);
