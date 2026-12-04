import type { CSSProperties, ReactNode } from "react";

// Challenge 47 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la bandeja de Outlook con tres
// correos; al urgente le crece la categoría en el color de la categoría y le
// sale la bandera, a la derecha se escribe el borrador (sin enviar: el sello
// de «borrador»), la tarea se marca y la tarjeta de aprobación late.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={92} cy={112} r={70} fill={c} opacity={0.16} />

    {/* La bandeja de entrada: tres correos */}
    <g className="a-bob">
      <rect x={24} y={42} width={136} height={150} rx={12} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={24} y={42} width={136} height={18} rx={9} fill={S} />
      <rect x={34} y={48} width={34} height={6} rx={3} fill={W} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={34} y={70 + i * 40} width={116} height={32} rx={6} fill={i === 0 ? "rgba(255,255,255,0.12)" : "none"} stroke={S} strokeWidth={1} />
          <rect x={42} y={77 + i * 40} width={[46, 58, 40][i]} height={5} rx={2.5} fill={W} opacity={0.85} />
          <rect x={42} y={87 + i * 40} width={[70, 52, 64][i]} height={4} rx={2} fill={S} />
          <rect className="a-growx" style={d(0.3 + i * 0.4)} x={42} y={94 + i * 40} width={[30, 24, 20][i]} height={4} rx={2} fill={i === 0 ? c : W} opacity={i === 0 ? 1 : 0.45} />
        </g>
      ))}
      {/* La bandera del urgente */}
      <g className="a-pop" style={d(0.6)}>
        <path d="M136 74v18M136 74h10l-3 4 3 4h-10" fill={c} stroke={c} strokeWidth={1.6} strokeLinejoin="round" />
      </g>
    </g>

    {/* El borrador que se escribe en el hilo */}
    <g className="a-in" style={d(0.4)}>
      <rect x={178} y={42} width={118} height={92} rx={10} fill={F} stroke={W} strokeWidth={1.5} strokeDasharray="5 4" />
      <rect x={188} y={52} width={44} height={8} rx={4} fill={c} opacity={0.9} />
      {[68, 80, 92, 104].map((y, i) => (
        <rect key={y} className="a-type" style={d(0.6 + i * 0.25)} x={188} y={y} width={[96, 84, 90, 54][i]} height={4} rx={2} fill={W} opacity={0.75} />
      ))}
      <rect x={188} y={116} width={40} height={8} rx={4} fill="#ffb547" opacity={0.85} />
    </g>
    <path className="a-dash" d="M160 86h18" stroke={W} strokeWidth={1.5} strokeDasharray="4 4" fill="none" />

    {/* La tarea y la aprobación */}
    <g>
      <rect x={178} y={150} width={56} height={44} rx={9} fill={F} stroke={S} strokeWidth={1.5} />
      <rect x={188} y={162} width={12} height={12} rx={3} fill="none" stroke={W} strokeWidth={1.5} />
      <path className="a-tick" style={d(1.2)} d="M189 168l4 4 7-8" stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={206} y={163} width={20} height={4} rx={2} fill={W} opacity={0.7} />
      <rect x={206} y={172} width={14} height={4} rx={2} fill={S} />
    </g>
    <g className="a-beat" style={d(0.8)}>
      <rect x={244} y={150} width={52} height={44} rx={9} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={252} y={178} width={16} height={8} rx={4} fill={c} />
      <rect x={272} y={178} width={16} height={8} rx={4} fill={S} />
      <rect x={252} y={160} width={36} height={4} rx={2} fill={W} opacity={0.75} />
    </g>
    <g className="a-twinkle" style={d(1)}>
      <path d="M168 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={W} />
    </g>
  </>
);
