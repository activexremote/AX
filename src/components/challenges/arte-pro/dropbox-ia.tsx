import type { CSSProperties, ReactNode } from "react";

// Challenge 62 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): una caja de entrada de la que cae
// un documento, la IA que lo lee con su ficha JSON y tres carpetas que se
// llenan; arriba, el contrato vigilado con su aviso de preaviso.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={160} cy={128} r={96} fill={c} opacity={0.18} />
    {/* La bandeja 00_Entrada */}
    <rect x={22} y={34} width={92} height={70} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M22 76h26l8 10h24l8-10h26" fill="none" stroke={S} strokeWidth={1.5} />
    <text x={68} y={58} textAnchor="middle" fontSize="10" fontWeight="800" fill={W}>
      00_ENTRADA
    </text>
    {/* El documento que cae hacia la IA */}
    <g className="a-drop" style={d(0.2)}>
      <path d="M58 96h22l8 8v28H58z" fill={W} />
      <path d="M80 96v8h8" fill="none" stroke={c} strokeWidth={1.5} />
      <rect x={62} y={110} width={20} height={3} rx={1.5} fill={c} />
      <rect x={62} y={117} width={16} height={3} rx={1.5} fill={S} />
    </g>
    {/* La IA que lee: ficha JSON */}
    <rect x={112} y={110} width={100} height={92} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
    <text x={124} y={128} fontSize="9" fontWeight="800" fill={c}>
      {"{ ficha }"}
    </text>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={124} y={138 + i * 14} width={28} height={5} rx={2.5} fill={S} />
        <rect className="a-growx" style={d(0.4 + i * 0.3)} x={156} y={138 + i * 14} width={[44, 30, 38, 24][i]} height={5} rx={2.5} fill={i === 2 ? c : W} />
      </g>
    ))}
    <path className="a-dash" d="M88 132c10 0 14 4 24 4" fill="none" stroke={W} strokeWidth={1.5} strokeDasharray="4 4" />
    {/* Tres carpetas que se llenan */}
    {[0, 1, 2].map((i) => (
      <g key={i} className="a-rise" style={d(1.2 + i * 0.35)}>
        <path d={`M${232 + i * 0} ${116 + i * 36}h18l5 6h37v24h-60z`} fill={i === 0 ? c : F} stroke={i === 0 ? c : S} strokeWidth={1.5} opacity={i === 0 ? 0.9 : 1} />
        <rect x={240} y={130 + i * 36} width={[34, 28, 22][i]} height={4} rx={2} fill={W} opacity={0.8} />
      </g>
    ))}
    <path className="a-draw" pathLength={1} d="M212 156c8 0 10-24 20-28" fill="none" stroke={W} strokeWidth={1.5} />
    {/* El contrato vigilado y su aviso */}
    <rect x={148} y={22} width={74} height={70} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
    <rect x={158} y={34} width={42} height={5} rx={2.5} fill={W} />
    <rect x={158} y={45} width={52} height={4} rx={2} fill={S} />
    <rect x={158} y={54} width={36} height={4} rx={2} fill={S} />
    <path d="M158 74c5-6 8 3 13-3s6 4 11-1" fill="none" stroke={W} strokeWidth={1.5} strokeLinecap="round" />
    <g className="a-pin" style={d(0.6)}>
      <circle cx={232} cy={30} r={17} fill="#e4462f" />
      <text x={232} y={35} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
        7d
      </text>
    </g>
    <circle className="a-radar" cx={232} cy={30} r={17} fill="none" stroke="#e4462f" strokeWidth={2} />
    {/* La huella content_hash */}
    <rect x={22} y={176} width={76} height={24} rx={12} fill={c} />
    <text x={60} y={192} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
      HASH ✓
    </text>
  </>
);
