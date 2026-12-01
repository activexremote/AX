// ══════════════════════════════════════════════════════════
//  Una ilustración por challenge, dibujada a mano en SVG.
//
//  Mismo lenguaje en las veinte: paneles de cristal (blanco translúcido),
//  trazo blanco fino y el color de la categoría para lo que importa. Así la
//  rejilla se lee como una colección y no como veinte dibujos sueltos.
//  Todas en un lienzo de 320×240; las piezas con clase `fl` flotan y las
//  `pu` laten (ver challenges.scss), y se paran con prefers-reduced-motion.
// ══════════════════════════════════════════════════════════

import type { ReactNode } from "react";

const W = "rgba(255,255,255,0.9)";
const S = "rgba(255,255,255,0.32)";
const F = "rgba(255,255,255,0.07)";

/** Panel de cristal. */
function P({ x, y, w, h, r = 12 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={F} stroke={S} strokeWidth={1.5} />;
}
/** Línea de texto simulada. */
function L({ x, y, w, o = 0.35 }: { x: number; y: number; w: number; o?: number }) {
  return <rect x={x} y={y} width={w} height={6} rx={3} fill={`rgba(255,255,255,${o})`} />;
}

type Draw = (c: string) => ReactNode;

const ART: Record<string, Draw> = {
  // 01 · validar una idea: bombilla + respuestas de una encuesta
  "valida-tu-idea": (c) => (
    <>
      <g className="fl">
        <path d="M110 70a42 42 0 0 1 84 0c0 18-12 28-18 40h-48c-6-12-18-22-18-40z" fill={c} opacity={0.9} />
        <rect x="128" y="116" width="48" height="10" rx="4" fill={W} />
        <rect x="134" y="130" width="36" height="8" rx="4" fill={S} />
        <path d="M134 68l12 12 24-24" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <P x={208} y={60} w={92} h={110} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <L x={220} y={78 + i * 30} w={40} />
          <rect x={220} y={90 + i * 30} width={[66, 40, 54][i]} height={8} rx={4} fill={i === 0 ? c : S} />
        </g>
      ))}
      <P x={20} y={90} w={74} h={60} />
      <text x={57} y={128} textAnchor="middle" fontSize="26" fontWeight="800" fill={W}>?</text>
      <path d="M94 120h18" stroke={S} strokeWidth={2} strokeDasharray="4 4" />
    </>
  ),
  // 02 · landing page: navegador con hero, botón, formulario y cursor
  "landing-page": (c) => (
    <>
      <P x={30} y={30} w={260} h={180} r={14} />
      <path d="M30 56h260" stroke={S} strokeWidth={1.5} />
      {[46, 60, 74].map((x) => <circle key={x} cx={x} cy={43} r={4} fill={S} />)}
      <rect x={92} y={37} width={150} height={12} rx={6} fill={F} stroke={S} />
      <L x={52} y={74} w={120} o={0.85} />
      <L x={52} y={88} w={90} o={0.85} />
      <L x={52} y={106} w={130} />
      <L x={52} y={118} w={110} />
      <rect className="pu" x={52} y={138} width={78} height={24} rx={12} fill={c} />
      <P x={196} y={72} w={76} h={98} r={10} />
      <L x={206} y={86} w={40} o={0.6} />
      <rect x={206} y={98} width={56} height={14} rx={5} fill={F} stroke={S} />
      <rect x={206} y={118} width={56} height={14} rx={5} fill={F} stroke={S} />
      <rect x={206} y={140} width={56} height={16} rx={6} fill={c} opacity={0.8} />
      <g className="fl">
        <path d="M120 150l26 10-11 4-4 11z" fill="#fff" stroke="#161326" strokeWidth={1.5} strokeLinejoin="round" />
      </g>
      <path d="M52 186h60M128 186h40" stroke={S} strokeWidth={4} strokeLinecap="round" />
    </>
  ),
  // 03 · precios: tres niveles, el del medio destacado
  "precios-servicios": (c) => (
    <>
      {[0, 1, 2].map((i) => {
        const mid = i === 1;
        const x = 34 + i * 88;
        const y = mid ? 34 : 58;
        const h = mid ? 172 : 140;
        return (
          <g key={i} className={mid ? "fl" : undefined}>
            <rect x={x} y={y} width={76} height={h} rx={12} fill={mid ? c : F} stroke={mid ? "none" : S} strokeWidth={1.5} />
            <text x={x + 38} y={y + 40} textAnchor="middle" fontSize={mid ? 26 : 20} fontWeight="800" fill="#fff">
              {["€", "€€", "€€€"][i]}
            </text>
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <circle cx={x + 16} cy={y + 64 + k * 20} r={4} fill={mid ? "#fff" : S} />
                <L x={x + 26} y={y + 61 + k * 20} w={36} o={mid ? 0.8 : 0.35} />
              </g>
            ))}
            <rect x={x + 12} y={y + h - 30} width={52} height={16} rx={8} fill={mid ? "#fff" : S} opacity={mid ? 1 : 0.6} />
          </g>
        );
      })}
    </>
  ),
  // 04 · producto digital: caja que se abre y suelta un archivo
  "producto-digital": (c) => (
    <>
      <path d="M80 120l80-36 80 36-80 36z" fill={c} opacity={0.35} />
      <path d="M80 120v62l80 36v-62zM240 120v62l-80 36v-62z" fill={F} stroke={S} strokeWidth={1.5} />
      <path d="M80 120l80 36 80-36" fill="none" stroke={W} strokeWidth={1.5} />
      <g className="fl">
        <rect x={132} y={30} width={56} height={70} rx={8} fill="#fff" />
        <path d="M172 30v16h16" fill="none" stroke="#161326" strokeWidth={2} opacity={0.3} />
        <rect x={142} y={56} width={36} height={5} rx={2.5} fill={c} />
        <rect x={142} y={66} width={28} height={5} rx={2.5} fill="#161326" opacity={0.2} />
        <rect x={142} y={76} width={32} height={5} rx={2.5} fill="#161326" opacity={0.2} />
      </g>
      <path d="M160 104v22m-8-8l8 8 8-8" fill="none" stroke={W} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <P x={252} y={60} w={50} h={34} r={8} />
      <text x={277} y={82} textAnchor="middle" fontSize="13" fontWeight="800" fill={W}>PDF</text>
      <P x={20} y={70} w={50} h={34} r={8} />
      <text x={45} y={92} textAnchor="middle" fontSize="13" fontWeight="800" fill={W}>€</text>
    </>
  ),
  // 05 · business plan con IA: documento, gráfica que sube y chispa
  "business-plan-ia": (c) => (
    <>
      <P x={56} y={26} w={150} h={190} />
      <L x={74} y={44} w={80} o={0.8} />
      <L x={74} y={58} w={110} />
      <L x={74} y={70} w={96} />
      <path d="M74 180V96M74 180h112" stroke={S} strokeWidth={1.5} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={86 + i * 24} y={170 - [22, 38, 52, 72][i]} width={14} height={[22, 38, 52, 72][i]} rx={3} fill={i === 3 ? c : S} />
      ))}
      <path d="M86 150l24-14 24-12 28-26" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
      <g className="pu">
        <path d="M244 64l8 20 20 8-20 8-8 20-8-20-20-8 20-8z" fill={c} />
        <path d="M272 128l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff" opacity={0.8} />
      </g>
      <P x={214} y={150} w={88} h={40} r={10} />
      <text x={258} y={176} textAnchor="middle" fontSize="15" fontWeight="800" fill={W}>+38 %</text>
    </>
  ),
  // 06 · 100 leads: puntos que caen en un embudo
  "primeros-100-leads": (c) => (
    <>
      {[...Array(14)].map((_, i) => (
        <circle key={i} className={i % 3 ? undefined : "pu"} cx={60 + ((i * 37) % 200)} cy={28 + ((i * 23) % 40)} r={5} fill={i % 4 === 0 ? c : W} opacity={i % 4 === 0 ? 1 : 0.6} />
      ))}
      <path d="M50 84h220l-80 70v44l-60 18v-62z" fill={F} stroke={S} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M86 112h148M118 140h84" stroke={S} strokeWidth={1.5} strokeDasharray="4 5" />
      <rect x={130} y={196} width={60} height={30} rx={10} fill={c} />
      <text x={160} y={217} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">100</text>
    </>
  ),
  // 07 · ventas automatizadas: pipeline en columnas con engranaje
  "sistema-ventas-automatizado": (c) => (
    <>
      {[0, 1, 2].map((col) => (
        <g key={col}>
          <P x={28 + col * 92} y={40} w={80} h={160} r={10} />
          <L x={40 + col * 92} y={52} w={40} o={0.7} />
          {[...Array(3 - col)].map((_, k) => (
            <rect key={k} x={38 + col * 92} y={70 + k * 34} width={60} height={26} rx={7} fill={col === 2 ? c : "rgba(255,255,255,0.14)"} />
          ))}
        </g>
      ))}
      <path d="M110 120h8m84 0h8" stroke={W} strokeWidth={2} strokeLinecap="round" />
      <g className="spin" style={{ transformOrigin: "276px 196px" }}>
        <circle cx={276} cy={196} r={16} fill="none" stroke={c} strokeWidth={8} strokeDasharray="6 5" />
        <circle cx={276} cy={196} r={7} fill={c} />
      </g>
    </>
  ),
  // 08 · Meta Ads: móvil con anuncio y diana
  "meta-ads": (c) => (
    <>
      <circle cx={232} cy={120} r={70} fill="none" stroke={S} strokeWidth={1.5} />
      <circle cx={232} cy={120} r={46} fill="none" stroke={S} strokeWidth={1.5} />
      <circle className="pu" cx={232} cy={120} r={20} fill={c} />
      <g className="fl">
        <rect x={60} y={24} width={110} height={196} rx={20} fill="#161326" stroke={W} strokeWidth={2} />
        <circle cx={80} cy={52} r={8} fill={S} />
        <L x={94} y={49} w={50} o={0.6} />
        <rect x={72} y={68} width={86} height={70} rx={8} fill={c} opacity={0.85} />
        <path d="M84 126l18-22 14 14 10-10 20 18z" fill="#fff" opacity={0.7} />
        <L x={72} y={148} w={80} />
        <L x={72} y={160} w={60} />
        <rect x={72} y={176} width={86} height={20} rx={8} fill="#fff" />
      </g>
      <path d="M170 120h40" stroke={W} strokeWidth={2} strokeDasharray="4 4" />
    </>
  ),
  // 09 · LinkedIn B2B: red de contactos con una tarjeta de perfil
  "linkedin-b2b": (c) => {
    const n: [number, number][] = [[60, 60], [120, 40], [190, 70], [260, 50], [80, 150], [160, 130], [240, 160], [130, 200], [210, 210]];
    const e: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [5, 6], [4, 7], [5, 7], [6, 8], [3, 6]];
    return (
      <>
        {e.map(([a, b]) => <line key={`${a}-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={S} strokeWidth={1.5} />)}
        {n.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 5 ? 14 : 8} fill={i === 5 ? c : F} stroke={i === 5 ? "none" : W} strokeWidth={1.5} className={i === 5 ? "pu" : undefined} />)}
        <g className="fl">
          <rect x={176} y={96} width={118} height={52} rx={12} fill="#fff" />
          <circle cx={198} cy={122} r={12} fill={c} />
          <rect x={216} y={112} width={60} height={6} rx={3} fill="#161326" opacity={0.7} />
          <rect x={216} y={124} width={44} height={6} rx={3} fill="#161326" opacity={0.25} />
        </g>
      </>
    );
  },
  // 10 · newsletter: sobre con carta y avión de papel
  "newsletter": (c) => (
    <>
      <rect x={50} y={92} width={170} height={116} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
      <g className="fl">
        <rect x={70} y={40} width={130} height={110} rx={8} fill="#fff" />
        <rect x={84} y={56} width={70} height={8} rx={4} fill={c} />
        {[74, 86, 98, 110].map((y) => <rect key={y} x={84} y={y} width={y === 110 ? 60 : 100} height={5} rx={2.5} fill="#161326" opacity={0.2} />)}
      </g>
      <path d="M50 104l85 58 85-58v104H50z" fill="#1d1838" stroke={S} strokeWidth={1.5} strokeLinejoin="round" />
      <g className="pu">
        <path d="M236 70l64-22-24 64-12-26z" fill={c} />
        <path d="M264 86l12-38" stroke="#fff" strokeWidth={1.5} opacity={0.6} />
      </g>
      <path d="M232 104c-14 10-20 26-14 40" fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="4 5" />
    </>
  ),
  // 11 · agente de IA: robot y conversación
  "agente-ia": (c) => (
    <>
      <g className="fl">
        <rect x={52} y={70} width={96} height={86} rx={22} fill={c} />
        <path d="M100 70V50" stroke={W} strokeWidth={3} />
        <circle className="pu" cx={100} cy={46} r={7} fill="#fff" />
        <rect x={66} y={92} width={68} height={36} rx={14} fill="#161326" />
        <circle cx={86} cy={110} r={6} fill="#7ee2b8" />
        <circle cx={114} cy={110} r={6} fill="#7ee2b8" />
        <rect x={84} y={138} width={32} height={6} rx={3} fill="#fff" opacity={0.6} />
      </g>
      <P x={168} y={46} w={130} h={40} r={14} />
      <L x={182} y={58} w={96} o={0.6} />
      <L x={182} y={70} w={70} />
      <rect x={186} y={100} width={112} height={40} rx={14} fill={c} opacity={0.85} />
      <rect x={198} y={112} width={86} height={6} rx={3} fill="#fff" opacity={0.85} />
      <rect x={198} y={124} width={60} height={6} rx={3} fill="#fff" opacity={0.6} />
      <P x={168} y={154} w={110} h={38} r={14} />
      {[190, 206, 222].map((x, i) => <circle key={x} className="pu" style={{ animationDelay: `${i * 0.2}s` }} cx={x} cy={173} r={4} fill={W} />)}
    </>
  ),
  // 12 · Make + ChatGPT: escenario de módulos enlazados
  "make-chatgpt": (c) => {
    const m: [number, number][] = [[50, 120], [130, 70], [130, 170], [210, 120], [280, 120]];
    return (
      <>
        <path d="M50 120C90 120 90 70 130 70M50 120c40 0 40 50 80 50M130 70c40 0 40 50 80 50M130 170c40 0 40-50 80-50M210 120h70" fill="none" stroke={S} strokeWidth={2.5} strokeDasharray="2 7" strokeLinecap="round" />
        {m.map(([x, y], i) => (
          <g key={i} className={i === 3 ? "pu" : undefined}>
            <circle cx={x} cy={y} r={i === 3 ? 28 : 22} fill={i === 3 ? c : "#1d1838"} stroke={i === 3 ? "none" : W} strokeWidth={2} />
          </g>
        ))}
        <path d="M42 112h16v16H42z" fill="none" stroke={W} strokeWidth={2} />
        <path d="M120 64l10 10 10-10M120 74h20" fill="none" stroke={W} strokeWidth={2} strokeLinecap="round" />
        <path d="M120 166h20v10h-20z" fill="none" stroke={W} strokeWidth={2} />
        <path d="M200 120a10 10 0 1 0 20 0 10 10 0 1 0-20 0M210 108v-6M210 138v-6M198 120h-6M228 120h-6" fill="none" stroke="#fff" strokeWidth={2.5} />
        <path d="M272 120l6 6 10-12" fill="none" stroke="#7ee2b8" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  },
  // 13 · web con IA sin programar: bloques que se arrastran y varita
  "web-con-ia": (c) => (
    <>
      <P x={30} y={36} w={180} h={170} r={14} />
      <rect x={46} y={52} width={148} height={42} rx={8} fill={c} opacity={0.8} />
      <rect x={46} y={102} width={70} height={46} rx={8} fill="rgba(255,255,255,0.14)" />
      <rect x={124} y={102} width={70} height={46} rx={8} fill="rgba(255,255,255,0.14)" />
      <rect x={46} y={156} width={148} height={34} rx={8} fill="none" stroke={W} strokeWidth={1.5} strokeDasharray="5 5" />
      <g className="fl">
        <rect x={96} y={150} width={92} height={30} rx={8} fill="#fff" transform="rotate(-6 142 165)" />
      </g>
      <g className="pu">
        <path d="M232 170l54-54" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <path d="M286 92l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill={c} />
        <circle cx={256} cy={86} r={4} fill="#fff" />
        <circle cx={300} cy={140} r={3} fill="#fff" />
      </g>
    </>
  ),
  // 14 · marketing con IA: calendario de contenidos y megáfono
  "marketing-con-ia": (c) => (
    <>
      <P x={30} y={40} w={170} h={160} r={14} />
      <rect x={30} y={40} width={170} height={28} rx={14} fill={c} opacity={0.85} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={44 + (i % 4) * 38} y={80 + Math.floor(i / 4) * 38} width={28} height={28} rx={6} fill={[1, 6, 8, 11].includes(i) ? c : "rgba(255,255,255,0.1)"} opacity={[1, 6, 8, 11].includes(i) ? 0.9 : 1} />
      ))}
      <g className="fl">
        <path d="M222 96l50-26v100l-50-26z" fill="#fff" />
        <rect x={204} y={96} width={22} height={48} rx={6} fill={c} />
        <path d="M212 144l8 30" stroke={W} strokeWidth={6} strokeLinecap="round" />
      </g>
      <path className="pu" d="M286 96c10 8 10 40 0 48M298 84c18 14 18 58 0 72" fill="none" stroke={W} strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
  // 15 · administración: factura, sobre y carpeta conectados
  "automatiza-administracion": (c) => (
    <>
      <g className="fl">
        <rect x={40} y={40} width={84} height={110} rx={8} fill="#fff" />
        <rect x={52} y={56} width={40} height={7} rx={3.5} fill={c} />
        {[72, 84, 96].map((y) => <rect key={y} x={52} y={y} width={60} height={5} rx={2.5} fill="#161326" opacity={0.2} />)}
        <rect x={52} y={118} width={60} height={18} rx={5} fill="#161326" opacity={0.08} />
        <text x={108} y={132} textAnchor="end" fontSize="12" fontWeight="800" fill="#161326">€</text>
      </g>
      <rect x={196} y={36} width={96} height={64} rx={10} fill={F} stroke={S} strokeWidth={1.5} />
      <path d="M196 44l48 30 48-30" fill="none" stroke={W} strokeWidth={1.5} />
      <path d="M196 156h36l10 12h50v52H196z" fill={c} opacity={0.85} />
      <path d="M124 96c40 0 40-28 72-28M124 120c40 0 50 64 72 64" fill="none" stroke={S} strokeWidth={2} strokeDasharray="4 5" />
      <circle className="pu" cx={160} cy={84} r={6} fill={c} />
      <circle className="pu" cx={168} cy={156} r={6} fill="#7ee2b8" style={{ animationDelay: ".4s" }} />
    </>
  ),
  // 16 · coste de un equipo remoto: calculadora y monedas
  "coste-equipo-remoto": (c) => (
    <>
      <g className="fl">
        <rect x={50} y={30} width={120} height={180} rx={16} fill="#1d1838" stroke={W} strokeWidth={1.5} />
        <rect x={64} y={46} width={92} height={36} rx={8} fill={c} />
        <text x={148} y={71} textAnchor="end" fontSize="16" fontWeight="800" fill="#fff">4.280 €</text>
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={64 + (i % 3) * 32} y={96 + Math.floor(i / 3) * 34} width={26} height={26} rx={6} fill={i === 8 ? c : "rgba(255,255,255,0.12)"} />
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx={240} cy={186 - i * 18} rx={40} ry={12} fill={i === 2 ? c : "#2a2350"} stroke={S} strokeWidth={1.5} />
        </g>
      ))}
      <circle cx={244} cy={82} r={30} fill={F} stroke={S} strokeWidth={1.5} />
      <path d="M214 82h60M244 52c-12 16-12 44 0 60M244 52c12 16 12 44 0 60" fill="none" stroke={S} strokeWidth={1.5} />
    </>
  ),
  // 17 · talento internacional: globo con chinchetas
  "talento-internacional": (c) => (
    <>
      <circle cx={160} cy={124} r={86} fill={F} stroke={S} strokeWidth={1.5} />
      <ellipse cx={160} cy={124} rx={36} ry={86} fill="none" stroke={S} strokeWidth={1.5} />
      <path d="M74 124h172M86 84h148M86 164h148" stroke={S} strokeWidth={1.5} />
      {[[112, 86], [198, 98], [140, 160], [224, 150]].map(([x, y], i) => (
        <g key={i} className="fl" style={{ animationDelay: `${i * 0.3}s` }}>
          <path d={`M${x} ${y}c-10-14-14-20-14-27a14 14 0 0 1 28 0c0 7-4 13-14 27z`} fill={i === 1 ? c : "#fff"} />
          <circle cx={x} cy={y - 28} r={5} fill={i === 1 ? "#fff" : c} />
        </g>
      ))}
      <path d="M112 86c30-30 60-20 86 12" fill="none" stroke={c} strokeWidth={2} strokeDasharray="4 5" />
    </>
  ),
  // 18 · primer equipo remoto: organigrama
  "primer-equipo-remoto": (c) => (
    <>
      <path d="M160 78v26M80 104h160M80 104v20M160 104v20M240 104v20M80 166v14M60 180h40" fill="none" stroke={S} strokeWidth={2} />
      <g className="fl">
        <rect x={120} y={36} width={80} height={42} rx={12} fill={c} />
        <circle cx={142} cy={57} r={9} fill="#fff" />
        <rect x={156} y={52} width={32} height={6} rx={3} fill="#fff" opacity={0.8} />
      </g>
      {[80, 160, 240].map((x) => (
        <g key={x}>
          <rect x={x - 36} y={124} width={72} height={42} rx={12} fill={F} stroke={S} strokeWidth={1.5} />
          <circle cx={x - 16} cy={145} r={8} fill={W} opacity={0.7} />
          <rect x={x - 4} y={141} width={28} height={6} rx={3} fill={S} />
        </g>
      ))}
      <rect x={36} y={180} width={88} height={34} rx={10} fill="none" stroke={W} strokeWidth={1.5} strokeDasharray="5 5" />
      <text x={80} y={202} textAnchor="middle" fontSize="16" fontWeight="800" fill={W}>+</text>
      <P x={196} y={186} w={90} h={30} r={8} />
      <text x={241} y={206} textAnchor="middle" fontSize="12" fontWeight="800" fill={W}>3.200 €/mes</text>
    </>
  ),
  // 19 · empresa internacional: brújula y banderines de país
  "empresa-internacional": (c) => (
    <>
      <circle cx={120} cy={124} r={70} fill={F} stroke={S} strokeWidth={1.5} />
      <circle cx={120} cy={124} r={52} fill="none" stroke={S} strokeWidth={1.5} strokeDasharray="3 6" />
      <g className="spin-slow" style={{ transformOrigin: "120px 124px" }}>
        <path d="M120 72l14 52-14 52-14-52z" fill="#2a2350" />
        <path d="M120 72l14 52h-28z" fill={c} />
      </g>
      <circle cx={120} cy={124} r={6} fill="#fff" />
      {[0, 1, 2].map((i) => (
        <g key={i} className={i === 0 ? "pu" : undefined}>
          <path d={`M224 ${52 + i * 56}v44`} stroke={W} strokeWidth={2} />
          <rect x={226} y={52 + i * 56} width={62} height={26} rx={4} fill={i === 0 ? c : F} stroke={i === 0 ? "none" : S} strokeWidth={1.5} />
          <rect x={236} y={61 + i * 56} width={[34, 26, 30][i]} height={8} rx={4} fill={i === 0 ? "#fff" : S} />
        </g>
      ))}
    </>
  ),
  // 20 · gestión de una empresa remota: panel con tareas y reloj
  "gestion-empresa-remota": (c) => (
    <>
      <P x={30} y={34} w={200} h={176} r={14} />
      <rect x={30} y={34} width={56} height={176} rx={14} fill="rgba(255,255,255,0.05)" />
      {[56, 80, 104].map((y, i) => <rect key={y} x={44} y={y} width={28} height={8} rx={4} fill={i === 0 ? c : S} />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={100} y={56 + i * 36} width={18} height={18} rx={5} fill={i < 2 ? c : "none"} stroke={i < 2 ? "none" : W} strokeWidth={1.5} />
          {i < 2 && <path d={`M104 ${65 + i * 36}l4 4 7-8`} fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" />}
          <L x={128} y={62 + i * 36} w={[80, 64, 86, 56][i]} o={i < 2 ? 0.25 : 0.55} />
        </g>
      ))}
      <g className="fl">
        <circle cx={262} cy={150} r={40} fill="#1d1838" stroke={W} strokeWidth={2} />
        <path d="M262 124v26l18 10" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" />
      </g>
      <P x={236} y={46} w={66} h={46} r={10} />
      <text x={269} y={75} textAnchor="middle" fontSize="15" fontWeight="800" fill={W}>OKR</text>
    </>
  ),
};

export function ChallengeArt({ slug, color, className }: { slug: string; color: string; className?: string }) {
  const draw = ART[slug];
  return (
    <svg viewBox="0 0 320 240" className={className} role="img" aria-hidden fill="none">
      <defs>
        <radialGradient id={`g-${slug}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity={0.45} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="130" rx="150" ry="110" fill={`url(#g-${slug})`} />
      {draw ? draw(color) : null}
    </svg>
  );
}
