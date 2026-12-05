import type { CSSProperties, ReactNode } from "react";

// Challenge 76 · Portugal: visado D8 e IFICI. Lienzo 320×240, mismo lenguaje
// que components/challenges/illustrations.tsx: el avión cruza de Valencia a
// Lisboa, el sello D8 cae en el pasaporte, los azulejos se encienden y el
// reloj de los 4 meses de la AIMA se dibuja.

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const ROUTE = "M268 200 C 210 140, 120 150, 60 196";

export const ARTE = (c: string): ReactNode => (
  <>
    {/* Pasaporte con el sello D8 */}
    <rect x={24} y={26} width={112} height={118} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
    <circle cx={58} cy={62} r={16} fill="none" stroke={S} strokeWidth={1.5} />
    <rect x={84} y={54} width={38} height={6} rx={3} fill={S} />
    <rect x={84} y={66} width={28} height={6} rx={3} fill={S} />
    <rect x={38} y={92} width={84} height={6} rx={3} fill={S} />
    <g className="a-snap" style={d(0.4)}>
      <rect x={70} y={104} width={52} height={30} rx={6} fill="none" stroke={c} strokeWidth={2.5} transform="rotate(-8 96 119)" />
      <text x={96} y={124} textAnchor="middle" fontSize="13" fontWeight="800" fill={c} transform="rotate(-8 96 119)">
        D8
      </text>
    </g>

    {/* Azulejos */}
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((k) => (
        <g key={`${r}-${k}`} className="a-twinkle" style={d((r * 3 + k) * 0.18)}>
          <rect x={160 + k * 30} y={26 + r * 30} width={26} height={26} rx={4} fill={(r + k) % 2 ? F : "none"} stroke={(r + k) % 2 ? S : c} strokeWidth={1.5} />
          <circle cx={173 + k * 30} cy={39 + r * 30} r={4} fill="none" stroke={(r + k) % 2 ? S : c} strokeWidth={1.4} />
        </g>
      )),
    )}

    {/* Reloj de los 4 meses */}
    <circle cx={276} cy={66} r={22} fill="none" stroke={S} strokeWidth={5} />
    <circle className="a-draw" pathLength={1} cx={276} cy={66} r={22} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" transform="rotate(-90 276 66)" />
    <text x={276} y={71} textAnchor="middle" fontSize="13" fontWeight="800" fill={W}>
      4m
    </text>

    {/* La ruta y el avión */}
    <path className="a-dash" d={ROUTE} fill="none" stroke={S} strokeWidth={2} strokeDasharray="5 6" />
    <g className="a-pin">
      <circle cx={268} cy={200} r={6} fill={W} />
    </g>
    <g className="a-pin" style={d(0.8)}>
      <circle cx={60} cy={196} r={9} fill={c} />
      <circle cx={60} cy={196} r={3.5} fill="#fff" />
    </g>
    <circle className="a-radar" cx={60} cy={196} r={18} fill="none" stroke={c} strokeWidth={2} />
    <g>
      <path d="M-9 0 L9 0 M0 -7 L4 0 L0 7 M-8 -3 L-6 0 L-8 3" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <animateMotion dur="4s" repeatCount="indefinite" path={ROUTE} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .5 1" />
    </g>
  </>
);
