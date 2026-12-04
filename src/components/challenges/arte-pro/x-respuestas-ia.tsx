import type { CSSProperties, ReactNode } from "react";

// Challenge 44 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): tres menciones de X entran en el
// filtro (una, la del troll, se queda fuera tachada), la IA las clasifica y
// prepara un borrador, una persona lo aprueba con un clic y la respuesta
// sale publicada en el hilo.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={200} cy={120} r={80} fill={c} opacity={0.16} />
    {/* Tres menciones entrantes */}
    {[
      { y: 40, troll: false },
      { y: 98, troll: true },
      { y: 156, troll: false },
    ].map((m, i) => (
      <g key={i} className="a-in" style={d(i * 0.35)} opacity={m.troll ? 0.55 : 1}>
        <rect x={18} y={m.y} width={96} height={44} rx={10} fill={F} stroke={m.troll ? S : W} strokeWidth={1.5} />
        <circle cx={34} cy={m.y + 15} r={7} fill={m.troll ? S : W} opacity={0.8} />
        <rect x={46} y={m.y + 10} width={18} height={4} rx={2} fill={c} />
        <rect x={67} y={m.y + 10} width={30} height={4} rx={2} fill={S} />
        <rect x={28} y={m.y + 27} width={70} height={4} rx={2} fill={m.troll ? S : W} />
        {m.troll && <path d={`M22 ${m.y + 4}L110 ${m.y + 40}`} stroke={c} strokeWidth={2} strokeLinecap="round" />}
      </g>
    ))}
    {/* Hacia el filtro */}
    <path d="M114 62 C 132 62, 136 112, 150 118" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <path d="M114 178 C 132 178, 136 128, 150 122" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={3.5} fill={c} style={{ offsetPath: "path('M114 62 C 132 62, 136 112, 150 118')" }} />
    {/* El filtro: reglas + IA */}
    <g className="a-bob">
      <path d="M150 96h44l-14 22v22l-16 8v-30z" fill={F} stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      <circle className="a-blink" cx={172} cy={106} r={3} fill={c} style={d(0.4)} />
    </g>
    {/* Borrador con la voz de marca */}
    <path d="M190 120 C 204 120, 206 82, 220 80" fill="none" stroke={c} strokeWidth={1.5} opacity={0.7} className="a-dash" strokeDasharray="4 4" />
    <g className="a-pop" style={d(0.9)}>
      <rect x={218} y={44} width={86} height={64} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={228} y={56} width={60} height={4} rx={2} fill={W} />
      <rect x={228} y={66} width={48} height={4} rx={2} fill={S} />
      <rect x={228} y={76} width={54} height={4} rx={2} fill={S} />
      <rect x={228} y={90} width={34} height={10} rx={5} fill={c} />
    </g>
    {/* Una persona aprueba */}
    <g className="a-pop" style={d(1.3)}>
      <circle cx={261} cy={142} r={14} fill={F} stroke={W} strokeWidth={1.5} />
      <circle cx={261} cy={138} r={4.5} fill={W} />
      <path d="M252.5 150a8.5 6 0 0 1 17 0" fill={W} />
    </g>
    <path d="M261 108v18" stroke={S} strokeWidth={1.5} strokeDasharray="2 4" />
    {/* La respuesta publicada en el hilo */}
    <g className="a-in" style={d(1.7)}>
      <path d="M240 170v20" stroke={S} strokeWidth={1.5} />
      <rect x={196} y={176} width={110} height={40} rx={10} fill={F} stroke={c} strokeWidth={1.5} />
      <rect x={206} y={186} width={12} height={12} rx={4} fill={c} />
      <rect x={224} y={188} width={68} height={4} rx={2} fill={W} />
      <rect x={224} y={198} width={50} height={4} rx={2} fill={S} />
    </g>
    <g className="a-tick" style={d(2.1)}>
      <circle cx={300} cy={176} r={10} fill={c} />
      <path d="M295.5 176l3 3 5.5-6.5" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
