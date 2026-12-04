import type { CSSProperties, ReactNode } from "react";

// Challenge 29 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un pipeline de tres columnas con
// tarjetas, la candidatura que avanza de etapa (en el color de la categoría),
// el embudo que se dibuja debajo y la campana del recordatorio que late.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function P({ x, y, w, h, r = 12 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={F} stroke={S} strokeWidth={1.5} />;
}
function L({ x, y, w, o = 0.35 }: { x: number; y: number; w: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={6} rx={3} fill={`rgba(255,255,255,${o})`} />;
}

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Tablero: tres etapas */}
    <P x={20} y={24} w={204} h={128} r={14} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <L x={32 + i * 64} y={36} w={34} o={0.7} />
        <rect x={30 + i * 64} y={50} width={56} height={92} rx={8} fill={F} stroke={S} strokeWidth={1} />
      </g>
    ))}
    {/* Tarjetas fijas */}
    {[
      [36, 58],
      [36, 88],
      [100, 88],
      [100, 116],
      [164, 58],
    ].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={44} height={22} rx={5} fill="rgba(255,255,255,0.14)" stroke={S} strokeWidth={1} />
        <L x={x + 6} y={y + 6} w={26} o={0.55} />
        <L x={x + 6} y={y + 13} w={18} o={0.25} />
      </g>
    ))}
    {/* La candidatura que avanza de columna */}
    <g className="a-slide" style={d(0.2)}>
      <rect x={100} y={58} width={44} height={22} rx={5} fill={c} />
      <rect x={106} y={64} width={26} height={5} rx={2.5} fill="#fff" />
      <rect x={106} y={71} width={16} height={4} rx={2} fill="rgba(255,255,255,0.7)" />
    </g>
    <path className="a-dash" d="M84 69h12" stroke={c} strokeWidth={2} strokeDasharray="4 4" />

    {/* Embudo con la tasa por etapa */}
    <P x={20} y={164} w={204} h={56} r={12} />
    {[
      [150, 0],
      [96, 0.35],
      [58, 0.7],
    ].map(([w, delay], i) => (
      <rect key={i} className="a-growx" style={d(delay)} x={34} y={174 + i * 14} width={w} height={9} rx={4.5} fill={i === 1 ? c : S} />
    ))}
    <text x={210} y={203} textAnchor="end" fontSize="13" fontWeight="800" fill={W}>
      25%
    </text>

    {/* Recordatorio: la campana late y el aviso aparece */}
    <P x={238} y={24} w={66} h={84} r={14} />
    <g className="a-beat" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      <path d="M271 42c-9 0-13 7-13 15v9l-5 6h36l-5-6v-9c0-8-4-15-13-15z" fill={c} />
      <circle cx={271} cy={78} r={4} fill={W} />
    </g>
    <g className="a-pop" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={288} cy={42} r={8} fill="#fff" />
      <text x={288} y={46} textAnchor="middle" fontSize="11" fontWeight="800" fill="#161326">
        5
      </text>
    </g>

    {/* Calendario del viernes con el check */}
    <P x={238} y={120} w={66} h={100} r={14} />
    <path d="M238 142h66" stroke={S} strokeWidth={1.5} />
    <L x={250} y={129} w={40} o={0.6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={248 + (i % 3) * 18} y={152 + Math.floor(i / 3) * 18} width={12} height={12} rx={3} fill={i === 4 ? c : F} stroke={S} strokeWidth={1} />
    ))}
    <path className="a-draw" pathLength={1} d="M254 202l7 7 15-15" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
