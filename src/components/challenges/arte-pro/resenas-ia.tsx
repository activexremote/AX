import type { ReactNode } from "react";

// Challenge 54 · ilustración de la ficha (lienzo 320×240). ESBOZO.
export const ARTE = (c: string): ReactNode => (
  <>
    <rect x={40} y={40} width={240} height={160} rx={14} fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.32)" strokeWidth={1.5} />
    <circle cx={160} cy={120} r={30} fill={c} opacity={0.8} />
  </>
);
