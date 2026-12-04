import type { CSSProperties, ReactNode } from "react";

// Challenge 40 · Tus primeros 90 días en remoto. Lienzo 320×240, mismo
// lenguaje que components/challenges/illustrations.tsx: las tres columnas
// 30-60-90 crecen y se marcan, el update semanal se escribe en su burbuja y
// el botón de la demo late.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Plan 30-60-90 */}
    <rect x={22} y={34} width={150} height={176} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M38 186h118" stroke={S} strokeWidth={1.5} />
    {[0, 1, 2].map((i) => {
      const h = [46, 82, 118][i];
      const x = 44 + i * 38;
      return (
        <g key={i}>
          <rect className="a-growy" style={d(i * 0.45)} x={x} y={186 - h} width={26} height={h} rx={6} fill={i === 2 ? c : S} />
          <text x={x + 13} y={202} textAnchor="middle" fontSize="10" fontWeight="800" fill={W}>
            {[30, 60, 90][i]}
          </text>
          <g className="a-tick" style={d(0.8 + i * 0.45)}>
            <circle cx={x + 13} cy={186 - h - 12} r={8} fill="#fff" />
            <path d={`M${x + 9} ${186 - h - 12}l3 3 5-6`} stroke={c} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      );
    })}

    {/* Update semanal */}
    <rect x={190} y={34} width={110} height={98} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M206 132l-6 12 18-12" fill={F} stroke={S} strokeWidth={1.5} />
    {["Hecho", "Sig.", "Bloq.", "Pido"].map((k, i) => (
      <g key={k}>
        <circle cx={204} cy={52 + i * 20} r={3.4} fill={i === 3 ? c : W} />
        <rect className="a-type" style={d(i * 0.35)} x={212} y={49 + i * 20} width={[70, 56, 40, 62][i]} height={6} rx={3} fill={i === 3 ? c : "rgba(255,255,255,0.55)"} />
      </g>
    ))}

    {/* Demo en vídeo */}
    <rect x={190} y={156} width={110} height={56} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <g className="a-beat">
      <circle cx={222} cy={184} r={14} fill={c} />
      <path d="M218 177v14l11-7z" fill="#fff" />
    </g>
    <rect x={244} y={176} width={42} height={5} rx={2.5} fill={S} />
    <rect className="a-growx" x={244} y={188} width={42} height={5} rx={2.5} fill={W} />
  </>
);
