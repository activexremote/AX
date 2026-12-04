import type { CSSProperties, ReactNode } from "react";

// Challenge 54 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): llega una reseña con sus
// estrellas, la IA lee el sentimiento (la aguja), escribe la respuesta (las
// líneas se teclean) y la casilla de «aprobar» la deja salir.
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
const star = (x: number, y: number, r: number) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    p.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return p.join(" ");
};

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={104} cy={112} r={74} fill={c} opacity={0.16} />
    {/* La reseña: avatar, estrellas y texto */}
    <g className="a-rise" style={d(0)}>
      <rect x={26} y={40} width={156} height={112} rx={14} fill={F} stroke={S} strokeWidth={1.5} />
      <circle cx={46} cy={60} r={9} fill={S} />
      <rect x={62} y={55} width={44} height={5} rx={2.5} fill={W} />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} className="a-pop" style={d(0.2 + i * 0.12)} points={star(44 + i * 15, 84, 6)} fill={i < 2 ? c : "none"} stroke={i < 2 ? c : S} strokeWidth={1.2} />
      ))}
      {[102, 114, 126].map((y, i) => (
        <rect key={y} x={38} y={y} width={[128, 112, 84][i]} height={4} rx={2} fill={W} opacity={0.75} />
      ))}
    </g>
    {/* El medidor de sentimiento */}
    <g>
      <path d="M40 206 A44 44 0 0 1 128 206" fill="none" stroke={S} strokeWidth={6} strokeLinecap="round" />
      <path className="a-draw" d="M40 206 A44 44 0 0 1 84 162" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" pathLength={1} />
      <g className="a-needle" style={{ transformBox: "view-box", transformOrigin: "84px 206px" }}>
        <path d="M84 206 L84 170" stroke={W} strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <circle cx={84} cy={206} r={4} fill={W} />
    </g>
    {/* El flujo hasta la respuesta */}
    <path className="a-dash" d="M182 96 C204 96 200 74 218 74" fill="none" stroke={S} strokeWidth={2} strokeDasharray="4 4" />
    <g className="a-twinkle" style={d(0.8)}>
      <path d="M204 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={c} />
    </g>
    {/* La respuesta que escribe la IA */}
    <g className="a-bob" style={d(0.6)}>
      <rect x={210} y={58} width={90} height={116} rx={10} fill={F} stroke={W} strokeWidth={1.5} />
      <rect x={220} y={70} width={40} height={5} rx={2.5} fill={c} />
      {[86, 98, 110, 122, 134].map((y, i) => (
        <rect key={y} className="a-type" style={d(0.4 + i * 0.25)} x={220} y={y} width={[68, 58, 70, 44, 62][i]} height={4} rx={2} fill={i === 3 ? S : W} opacity={0.85} />
      ))}
      <rect x={220} y={152} width={14} height={14} rx={3} fill="none" stroke={W} strokeWidth={1.5} />
      <rect x={240} y={157} width={34} height={4} rx={2} fill={S} />
    </g>
    {/* La casilla de aprobar */}
    <g className="a-tick" style={d(1.6)}>
      <circle cx={288} cy={182} r={17} fill={c} />
      <path d="M280 182l6 6 10-11" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
