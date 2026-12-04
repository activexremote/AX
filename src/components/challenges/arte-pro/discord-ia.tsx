import type { CSSProperties, ReactNode } from "react";

// Challenge 49 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un servidor de Discord con su
// columna de canales; en el centro, la bienvenida (con el botón de normas que
// se pulsa) y la respuesta con su fuente y el hilo; a la derecha, el yunque
// del bot que señala con un escudo los mensajes dudosos hacia el canal
// privado del equipo, donde decide una persona (la marca de visto).
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={118} cy={120} r={84} fill={c} opacity={0.16} />
    {/* La ventana del servidor */}
    <g className="a-bob">
      <rect x={20} y={30} width={176} height={182} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      {/* Columna de servidores y de canales */}
      <path d="M34 30h-0a14 14 0 0 0-14 14v154a14 14 0 0 0 14 14h0z" fill={S} />
      <circle cx={27} cy={48} r={4} fill={c} />
      <circle cx={27} cy={62} r={4} fill={W} opacity={0.6} />
      <rect x={40} y={30} width={1} height={182} fill={S} />
      {[50, 62, 74, 86, 98].map((y, i) => (
        <g key={y}>
          <path d={`M46 ${y - 3}l-2 7M50 ${y - 3}l-2 7M43 ${y - 0.5}h8M42 ${y + 2.5}h8`} stroke={i === 1 ? W : S} strokeWidth={0.9} />
        </g>
      ))}
      {/* Bienvenida: mención, tarjeta y botón que se pulsa */}
      <g className="a-in" style={d(0)}>
        <rect x={58} y={42} width={12} height={12} rx={6} fill={c} />
        <rect x={76} y={44} width={44} height={4} rx={2} fill={W} />
        <rect x={76} y={52} width={108} height={30} rx={4} fill={F} stroke={S} />
        <path d="M76 52v30" stroke={c} strokeWidth={2.4} />
        <rect x={82} y={58} width={70} height={4} rx={2} fill={W} opacity={0.8} />
        <rect x={82} y={67} width={88} height={3.5} rx={1.75} fill={S} />
        <rect x={82} y={74} width={56} height={3.5} rx={1.75} fill={S} />
        <g className="a-press" style={{ transformOrigin: "100px 92px", ...d(0.6) }}>
          <rect x={76} y={87} width={52} height={11} rx={3} fill={c} />
          <rect x={83} y={91} width={38} height={3} rx={1.5} fill={W} />
        </g>
        <circle className="a-ripple" cx={102} cy={92} r={9} fill="none" stroke={W} strokeWidth={1.2} style={d(0.6)} />
      </g>
      {/* Respuesta con fuente y el hilo */}
      <g className="a-in" style={d(1.3)}>
        <rect x={58} y={112} width={12} height={12} rx={4} fill={W} opacity={0.75} />
        <rect x={76} y={114} width={36} height={4} rx={2} fill={W} />
        <rect x={76} y={122} width={108} height={36} rx={4} fill={F} stroke={S} />
        <path d="M76 122v36" stroke={c} strokeWidth={2.4} />
        <rect x={82} y={128} width={92} height={3.5} rx={1.75} fill={W} opacity={0.85} />
        <rect x={82} y={135} width={80} height={3.5} rx={1.75} fill={S} />
        <rect x={82} y={146} width={46} height={5} rx={2.5} fill={c} />
        <path d="M80 166v10q0 4 4 4h12" fill="none" stroke={S} strokeWidth={1.4} />
        <rect x={100} y={176} width={70} height={8} rx={4} fill={F} stroke={c} />
        <rect x={105} y={179} width={40} height={2.4} rx={1.2} fill={W} opacity={0.7} />
      </g>
      <rect x={52} y={194} width={134} height={12} rx={6} fill={F} stroke={S} />
      <rect x={58} y={198.5} width={30} height={3} rx={1.5} fill={W} opacity={0.6} className="a-type" />
    </g>
    {/* Del canal al yunque */}
    <path d="M196 96 C 214 96, 214 112, 228 112" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={3.5} fill={c} style={{ offsetPath: "path('M196 96 C 214 96, 214 112, 228 112')" }} />
    {/* El bot: un yunque */}
    <g className="a-hop">
      <circle cx={256} cy={112} r={26} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M238 104h26c0 4 3.4 6.4 6.6 6.4v2.6c-5 0-9 1.8-11 4.4l2 5.6h-16l2-6c-3.4-3-7.4-5.6-9.6-9z" fill={W} />
      <rect x={243} y={123} width={22} height={4} rx={1.6} fill={c} />
      <circle className="a-twinkle" cx={276} cy={92} r={3} fill={c} />
    </g>
    {/* El escudo de moderación y el canal del equipo */}
    <path d="M256 140 V 158" stroke={S} strokeWidth={1.5} strokeDasharray="3 4" className="a-dash" />
    <g className="a-in" style={d(2)}>
      <rect x={214} y={160} width={86} height={50} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M228 170l8 3v6c0 5-3.6 8-8 9.6-4.4-1.6-8-4.6-8-9.6v-6z" fill="none" stroke={c} strokeWidth={1.6} />
      <rect x={242} y={170} width={46} height={4} rx={2} fill={W} />
      <rect x={242} y={178} width={34} height={3.5} rx={1.75} fill={S} />
      <rect x={222} y={194} width={18} height={8} rx={2.5} fill={F} stroke={S} />
      <rect x={244} y={194} width={18} height={8} rx={2.5} fill={F} stroke={S} />
      <rect x={266} y={194} width={18} height={8} rx={2.5} fill={c} />
      <path className="a-tick" d="M270.5 198l2.4 2.4 4.4-4.4" stroke={W} strokeWidth={1.4} fill="none" strokeLinecap="round" style={{ transformOrigin: "275px 198px", ...d(2.4) }} />
    </g>
  </>
);
