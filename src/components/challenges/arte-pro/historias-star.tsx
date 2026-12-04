import type { CSSProperties, ReactNode } from "react";

// Challenge 33 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la ficha de una historia STAR-L
// se escribe parte a parte (la Acción, la más larga, en el color de la
// categoría), la matriz de cobertura se va rellenando y el cronómetro de los
// 2 minutos da vueltas.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const PARTS: { k: string; w: number }[] = [
  { k: "S", w: 44 },
  { k: "T", w: 40 },
  { k: "A", w: 92 },
  { k: "R", w: 56 },
  { k: "L", w: 48 },
];

// Celdas de la matriz: [columna, fila, 2 = principal | 1 = sirve].
const CELLS: [number, number, 1 | 2][] = [
  [0, 0, 2], [3, 0, 1], [1, 1, 2], [4, 1, 1], [2, 2, 2], [0, 2, 1], [3, 3, 2], [1, 3, 1], [4, 3, 2],
];

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La historia, parte a parte */}
    <rect className="a-glow" x={14} y={30} width={172} height={186} rx={18} fill={c} opacity={0.18} />
    <rect x={20} y={36} width={160} height={174} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={34} y={50} width={88} height={7} rx={3.5} fill={W} />
    {PARTS.map((p, i) => {
      const y = 72 + i * 26;
      const main = p.k === "A";
      return (
        <g key={p.k}>
          <rect x={34} y={y} width={20} height={20} rx={6} fill={main ? c : "rgba(255,255,255,0.18)"} />
          <text x={44} y={y + 14.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
            {p.k}
          </text>
          <rect className="a-growx" style={d(i * 0.35)} x={62} y={y + 6} width={p.w} height={8} rx={4} fill={main ? c : S} />
        </g>
      );
    })}

    {/* La matriz de cobertura */}
    <rect x={196} y={20} width={108} height={80} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3, 4].map((col) => <rect key={`${r}${col}`} x={206 + col * 18} y={30 + r * 16} width={14} height={11} rx={3} fill="rgba(255,255,255,0.08)" />),
    )}
    {CELLS.map(([col, r, v], i) => (
      <rect key={i} className="a-pop" style={{ ...d(i * 0.22), transformBox: "fill-box", transformOrigin: "center" }} x={206 + col * 18} y={30 + r * 16} width={14} height={11} rx={3} fill={v === 2 ? c : W} opacity={v === 2 ? 1 : 0.55} />
    ))}

    {/* El cronómetro de los 2 minutos */}
    <circle className="a-glow" cx={262} cy={150} r={46} fill={c} opacity={0.2} />
    <circle cx={262} cy={150} r={36} fill={F} stroke={W} strokeWidth={2} />
    <rect x={256} y={106} width={12} height={8} rx={2} fill={W} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => {
      const a = (k / 12) * Math.PI * 2;
      return <path key={k} d={`M${262 + Math.sin(a) * 30} ${150 - Math.cos(a) * 30}L${262 + Math.sin(a) * 33} ${150 - Math.cos(a) * 33}`} stroke={S} strokeWidth={1.5} />;
    })}
    <path d="M262 150 A26 26 0 1 1 236 150" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
    <path className="a-hand" d="M262 150V124" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    <circle cx={262} cy={150} r={3.5} fill="#fff" />
    <text x={262} y={210} textAnchor="middle" fontSize="13" fontWeight="800" fill={W}>
      ≤ 2:00
    </text>
  </>
);
