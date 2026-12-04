import type { CSSProperties, ReactNode } from "react";

// Challenge 26 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): la página del caso se construye
// bloque a bloque, el vídeo de 90 s se reproduce y la métrica del resultado
// cae en su sitio mientras el enlace viaja hacia el CV.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    {/* La página publicada */}
    <rect x={26} y={22} width={190} height={196} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
    <path d="M26 44h190" stroke={S} strokeWidth={1.5} />
    {[40, 52, 64].map((x) => (
      <circle key={x} cx={x} cy={33} r={3.5} fill={S} />
    ))}
    <rect x={80} y={28} width={110} height={10} rx={5} fill={F} stroke={S} />
    {/* Titular con el resultado */}
    <rect className="a-growx" x={40} y={56} width={120} height={9} rx={4.5} fill={W} />
    <rect className="a-growx" style={d(0.2)} x={40} y={70} width={150} height={5} rx={2.5} fill={S} />
    {/* Métricas */}
    {[0, 1, 2].map((i) => (
      <rect key={i} className="a-pop" style={d(0.3 + i * 0.25)} x={40 + i * 52} y={84} width={44} height={22} rx={6} fill={i === 0 ? c : F} stroke={i === 0 ? "none" : S} />
    ))}
    {/* El vídeo de 90 s */}
    <rect x={40} y={114} width={110} height={60} rx={8} fill="rgba(255,255,255,0.12)" stroke={S} />
    <circle className="a-beat" cx={95} cy={144} r={12} fill={c} />
    <path d="M91 138l10 6-10 6z" fill="#fff" />
    <rect className="a-growx" x={40} y={170} width={110} height={4} rx={2} fill={W} />
    {/* Bloques del caso */}
    {[184, 196, 208].map((y, i) => (
      <rect key={y} className="a-type" style={d(0.6 + i * 0.3)} x={40} y={y} width={[140, 120, 100][i]} height={5} rx={2.5} fill={S} />
    ))}
    {/* El enlace viaja al CV */}
    <path d="M216 110 C 240 110, 244 132, 262 126" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 5" className="a-dash" />
    <circle r={4} fill={c}>
      <animateMotion dur="2.6s" repeatCount="indefinite" path="M216 110 C 240 110, 244 132, 262 126" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </circle>
    <g className="a-bob">
      <rect x={236} y={40} width={64} height={84} rx={8} fill="#fff" />
      <circle cx={252} cy={56} r={7} fill={c} />
      <rect x={264} y={52} width={28} height={5} rx={2.5} fill="#161326" opacity={0.6} />
      <rect x={244} y={72} width={48} height={4} rx={2} fill="#161326" opacity={0.25} />
      <rect x={244} y={82} width={40} height={4} rx={2} fill="#161326" opacity={0.25} />
      <rect x={244} y={98} width={46} height={8} rx={4} fill={c} opacity={0.85} />
    </g>
    <path className="a-draw" pathLength={1} d="M246 150l10 10 22-22" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
