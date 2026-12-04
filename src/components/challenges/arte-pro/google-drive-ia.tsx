import type { CSSProperties, ReactNode } from "react";

// Challenge 61 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un PDF cae en la bandeja, la IA
// lo lee (la línea de lectura lo recorre y los campos extraídos crecen en el
// color de la categoría), sale con su nombre nuevo hacia una de las tres
// carpetas y el calendario avisa del preaviso.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La bandeja de entrada y el PDF que cae */}
    <path d="M18 150h64l-8 30H26z" fill={F} stroke={S} strokeWidth={1.5} strokeLinejoin="round" />
    <path d="M18 150h20l5 8h14l5-8h20" fill="none" stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
    <g className="a-drop" style={d(0.2)}>
      <rect x={36} y={98} width={28} height={36} rx={4} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={41} y={106} width={18} height={3} rx={1.5} fill={S} />
      <rect x={41} y={113} width={14} height={3} rx={1.5} fill={S} />
      <rect x={38} y={122} width={18} height={8} rx={2} fill="#ea4335" opacity={0.85} />
    </g>

    {/* El documento que la IA lee: línea de lectura y campos extraídos */}
    <circle className="a-glow" cx={156} cy={110} r={62} fill={c} opacity={0.18} />
    <g className="a-bob">
      <rect x={110} y={40} width={92} height={124} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={122} y={54} width={46} height={7} rx={3.5} fill={W} />
      {[72, 90, 108, 126].map((y, i) => (
        <g key={y}>
          <rect x={122} y={y} width={22} height={4} rx={2} fill={W} opacity={0.65} />
          <rect x={148} y={y} width={42} height={4} rx={2} fill={S} />
          <rect className="a-growx" style={d(0.4 + i * 0.35)} x={148} y={y} width={[36, 28, 40, 22][i]} height={4} rx={2} fill={c} />
        </g>
      ))}
      <rect x={122} y={142} width={68} height={10} rx={5} fill={c} opacity={0.35} />
      <rect className="a-shine" x={110} y={40} width={10} height={124} fill="#fff" opacity={0.3} />
    </g>
    <g className="a-twinkle" style={d(0.8)}>
      <path d="M210 44l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={W} />
    </g>

    {/* Las carpetas: el archivo renombrado entra en la suya */}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M232 ${62 + i * 44}h20l5 6h37a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4h-62a4 4 0 0 1-4-4v-28a4 4 0 0 1 4-4z`} fill={i === 1 ? c : F} opacity={i === 1 ? 0.85 : 1} stroke={i === 1 ? "none" : S} strokeWidth={1.5} />
        <rect x={240} y={80 + i * 44} width={[30, 40, 24][i]} height={4} rx={2} fill={W} opacity={i === 1 ? 1 : 0.5} />
      </g>
    ))}
    <g className="a-slide" style={d(1.2)}>
      <rect x={206} y={104} width={20} height={26} rx={3} fill={W} />
      <rect x={210} y={110} width={12} height={2.5} rx={1.2} fill={c} />
      <rect x={210} y={116} width={9} height={2.5} rx={1.2} fill={c} opacity={0.6} />
    </g>

    {/* El aviso de preaviso */}
    <g className="a-beat" style={d(0.5)}>
      <rect x={244} y={188} width={50} height={40} rx={8} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={244} y={188} width={50} height={11} rx={4} fill={c} />
      <text x={269} y={220} textAnchor="middle" fontSize="13" fontWeight="800" fill={W}>
        30d
      </text>
    </g>
    <g className="a-tick" style={d(1.8)}>
      <circle cx={156} cy={196} r={15} fill={c} />
      <path d="M149 196l5 5 9-10" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
