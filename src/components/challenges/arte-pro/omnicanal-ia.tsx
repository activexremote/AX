import type { CSSProperties, ReactNode } from "react";

// Challenge 60 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): tres canales (móvil, sobre y
// burbuja de chat) mandan su mensaje por tres caminos que se juntan en un
// solo agente; debajo, una sola memoria (cilindro) que se llena con las tres
// marcas de canal, y a la derecha la cola humana única con su aviso.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const PATHS = ["M70 52 C 118 52, 118 104, 150 112", "M70 120 C 104 120, 118 118, 150 120", "M70 188 C 118 188, 118 136, 150 128"];

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={182} cy={120} r={70} fill={c} opacity={0.16} />
    {/* Los tres canales */}
    <g className="a-bob">
      {/* Móvil (WhatsApp) */}
      <rect x={30} y={28} width={36} height={50} rx={8} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={36} y={38} width={20} height={9} rx={4} fill={c} opacity={0.8} />
      <rect x={40} y={52} width={20} height={9} rx={4} fill={S} />
      {/* Sobre (email) */}
      <rect x={26} y={104} width={44} height={32} rx={5} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M27 106l21 15 21-15" fill="none" stroke={W} strokeWidth={1.5} strokeLinejoin="round" />
      {/* Burbuja (chat web) */}
      <path d="M28 168h40a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H46l-9 7v-7h-9a5 5 0 0 1-5-5v-18a5 5 0 0 1 5-5z" fill={F} stroke={W} strokeWidth={1.5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="a-blink" style={d(i * 0.25)} cx={38 + i * 10} cy={182} r={2.4} fill={W} />
      ))}
    </g>
    {/* Tres caminos que se juntan */}
    {PATHS.map((p, i) => (
      <g key={i}>
        <path d={p} fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
        <circle className="a-packet" style={{ offsetPath: `path('${p}')`, ...d(i * 0.45) }} r={4} fill={i === 1 ? W : c} />
      </g>
    ))}
    {/* Un solo agente */}
    <rect x={150} y={92} width={66} height={56} rx={14} fill={F} stroke={c} strokeWidth={2} />
    <circle cx={172} cy={116} r={4} fill={W} />
    <circle cx={194} cy={116} r={4} fill={W} />
    <path d="M170 130 q13 9 26 0" fill="none" stroke={W} strokeWidth={1.8} strokeLinecap="round" />
    <circle className="a-radar" cx={183} cy={120} r={34} fill="none" stroke={c} strokeWidth={1.5} />
    {/* Una sola memoria */}
    <path d="M183 148 V 168" stroke={S} strokeWidth={1.5} />
    <ellipse cx={183} cy={172} rx={30} ry={8} fill={F} stroke={W} strokeWidth={1.5} />
    <path d="M153 172v38c0 5 13 8 30 8s30-3 30-8v-38" fill={F} stroke={W} strokeWidth={1.5} />
    {[0, 1, 2].map((i) => (
      <rect key={i} className="a-growx" style={d(0.4 + i * 0.35)} x={163} y={200 - i * 10} width={40} height={5} rx={2.5} fill={i === 2 ? c : S} />
    ))}
    {/* Cola humana única */}
    <path d="M216 112 C 240 112, 238 80, 256 80" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <rect x={244} y={46} width={58} height={72} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
    <circle cx={273} cy={66} r={8} fill={W} opacity={0.85} />
    <path d="M259 92c3-9 25-9 28 0" fill="none" stroke={W} strokeWidth={1.5} />
    {[0, 1].map((i) => (
      <rect key={i} x={254} y={100 + i * 8} width={i ? 26 : 38} height={4} rx={2} fill={S} />
    ))}
    <g className="a-pop" style={d(1.2)}>
      <circle cx={300} cy={48} r={9} fill={c} />
      <text x={300} y={52} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff">
        1
      </text>
    </g>
    {/* La respuesta vuelve con el formato de cada canal */}
    <path d="M216 132 C 250 140, 258 168, 276 176" fill="none" stroke={c} strokeWidth={1.5} opacity={0.6} strokeDasharray="4 4" className="a-dash" />
    <g className="a-tick" style={d(1.8)}>
      <circle cx={282} cy={182} r={11} fill={c} />
      <path d="M277 182l3.5 3.5 6-7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
