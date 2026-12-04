import type { CSSProperties, ReactNode } from "react";

// Challenge 48 · ilustración de la ficha (lienzo 320×240, mismo lenguaje que
// components/challenges/illustrations.tsx): un canal de Slack con la
// pregunta del equipo, la brújula del asistente que busca en tres páginas de
// documentación (una con candado: permisos) y la respuesta que vuelve al
// hilo con su fuente enlazada y la reacción de «útil».
const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export const ARTE = (c: string): ReactNode => (
  <>
    <circle className="a-glow" cx={98} cy={122} r={78} fill={c} opacity={0.16} />
    {/* La ventana de Slack: barra lateral y el hilo */}
    <g className="a-bob">
      <rect x={24} y={34} width={150} height={176} rx={14} fill={F} stroke={W} strokeWidth={1.5} />
      <path d="M38 34h-0a14 14 0 0 0-14 14v148a14 14 0 0 0 14 14h0z" fill={S} />
      {[56, 70, 84].map((y, i) => (
        <rect key={y} x={30} y={y} width={i === 1 ? 4 : 6} height={4} rx={2} fill={W} opacity={i === 0 ? 1 : 0.6} />
      ))}
      {/* Pregunta */}
      <g className="a-in" style={d(0)}>
        <rect x={48} y={48} width={14} height={14} rx={4} fill={W} opacity={0.7} />
        <rect x={68} y={50} width={80} height={5} rx={2.5} fill={W} />
        <rect x={68} y={59} width={58} height={4} rx={2} fill={S} />
      </g>
      {/* «pensando» */}
      <g className="a-blink" style={d(0.5)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={72 + i * 7} cy={80} r={2.4} fill={W} />
        ))}
      </g>
      {/* Respuesta en el hilo, con fuente y reacción */}
      <g className="a-in" style={d(1.4)}>
        <path d="M56 92v62" stroke={c} strokeWidth={2} strokeLinecap="round" />
        <rect x={64} y={94} width={14} height={14} rx={4} fill={c} />
        <rect x={84} y={96} width={74} height={5} rx={2.5} fill={W} />
        <rect x={84} y={106} width={60} height={4} rx={2} fill={S} />
        <rect x={84} y={116} width={66} height={4} rx={2} fill={S} />
        <rect x={84} y={128} width={50} height={5} rx={2.5} fill={c} />
        <rect x={84} y={140} width={22} height={11} rx={5.5} fill={F} stroke={c} />
        <path d="M89 145.5l2.5 2.5 4.5-5" stroke={c} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      </g>
      <rect x={48} y={186} width={112} height={14} rx={7} fill={F} stroke={S} />
    </g>
    {/* De la pregunta a la brújula */}
    <path d="M174 72 C 196 72, 196 120, 214 120" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 4" className="a-dash" />
    <circle className="a-packet" r={4} fill={c} style={{ offsetPath: "path('M174 72 C 196 72, 196 120, 214 120')" }} />
    {/* La brújula del asistente */}
    <g>
      <circle cx={236} cy={120} r={22} fill={F} stroke={W} strokeWidth={1.5} />
      <g className="a-spinpulse">
        <path d="M236 102l5 18h-10z" fill={c} />
        <path d="M236 138l-5-18h10z" fill={W} opacity={0.8} />
      </g>
      <circle className="a-radar" cx={236} cy={120} r={30} fill="none" stroke={c} strokeWidth={1.5} />
    </g>
    {/* Tres páginas de documentación: la tercera, restringida */}
    {[
      { x: 214, y: 34, lock: false },
      { x: 258, y: 34, lock: false },
      { x: 258, y: 168, lock: true },
    ].map((p, i) => (
      <g key={i} className={p.lock ? undefined : "a-pop"} style={d(0.3 + i * 0.4)}>
        <rect x={p.x} y={p.y} width={36} height={44} rx={6} fill={F} stroke={p.lock ? S : W} strokeWidth={1.5} />
        <rect x={p.x + 7} y={p.y + 10} width={22} height={4} rx={2} fill={p.lock ? S : W} />
        <rect x={p.x + 7} y={p.y + 19} width={16} height={3} rx={1.5} fill={S} />
        <rect x={p.x + 7} y={p.y + 27} width={19} height={3} rx={1.5} fill={S} />
        {p.lock && (
          <g>
            <rect x={p.x + 12} y={p.y + 30} width={12} height={9} rx={2} fill={W} opacity={0.85} />
            <path d={`M${p.x + 14.5} ${p.y + 30}v-3a3.5 3.5 0 0 1 7 0v3`} stroke={W} strokeWidth={1.5} fill="none" opacity={0.85} />
          </g>
        )}
      </g>
    ))}
    <path d="M236 98 L232 78" stroke={S} strokeWidth={1.5} />
    <path d="M244 100 L270 78" stroke={S} strokeWidth={1.5} />
    <path d="M250 136 L268 168" stroke={S} strokeWidth={1.5} strokeDasharray="2 4" />
    {/* La respuesta vuelve al hilo */}
    <path d="M214 128 C 196 128, 190 132, 160 132" fill="none" stroke={c} strokeWidth={1.5} opacity={0.6} className="a-dash" strokeDasharray="4 4" />
    <g className="a-tick" style={d(1.8)}>
      <circle cx={286} cy={120} r={10} fill={c} />
      <path d="M281.5 120l3 3 5.5-6.5" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
);
