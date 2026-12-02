"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ROLES_EXAMPLE } from "@/lib/challenges/videos/coste-equipo-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 16 · Cuánto cuesta realmente contratar un equipo remoto
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/coste-equipo-remoto.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  La calculadora de Deel y Google Sheets se dibujan con trazo propio y
//  genérico: ni logotipos ni capturas. Las cifras son ilustrativas y así
//  se rotulan en pantalla.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const GREEN = "#188038";
const BLUE = "#1a73e8";
const CALC = "#3b4bd8";

/** 48000 → «48.000». */
function n0(n: number): string {
  const s = String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${s}` : s;
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return from + (to - from) * ease.out(prog(t, a, b));
}

// ── Iconos propios (no son logotipos) ─────────────────────
function SheetsGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#23a566" />
      <path d="M25 3v8h8" fill="#8ed1ae" />
      <rect x="12" y="17" width="16" height="13" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M12 22h16M12 26h16M19 17v13" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function CalcGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="9" fill="#eef0ff" stroke={CALC} strokeWidth="2" />
      <circle cx="20" cy="17" r="7.5" fill="none" stroke={CALC} strokeWidth="2" />
      <path d="M12.5 17h15M20 9.5c-3 3-3 12 0 15M20 9.5c3 3 3 12 0 15" stroke={CALC} strokeWidth="1.5" fill="none" />
      <path d="M12 30h16" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Illustrative({ x, y, t, at, dark }: { x: number; y: number; t: number; at: number; dark?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "6px 12px",
        borderRadius: 999,
        background: dark ? "rgba(255,181,71,.16)" : "#fff4dc",
        color: dark ? "#ffcf7a" : "#8a5300",
        border: `1px solid ${dark ? "rgba(255,181,71,.4)" : "#f5d49a"}`,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.02em",
        zIndex: 12,
        ...pop(inn(t, at, 500)),
      }}
    >
      Cifras ilustrativas · las tuyas salen de la calculadora
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const G = { bar: 40, tb: 46, fx: 32, ch: 24, hr: 46, rh: 36, rn: 40 } as const;
const LETTERS = "ABCDEFGHIJKLMN";

type SRow = { cells: ReactNode[]; o?: number; total?: boolean; hl?: boolean };

function cellBox(widths: number[], r: number, c: number) {
  const x = G.rn + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const y = G.ch + (r === 0 ? 0 : G.hr + (r - 1) * G.rh);
  return { x, y, w: widths[c], h: r === 0 ? G.hr : G.rh };
}

/** Centro de una celda en coordenadas del escenario, para una hoja dentro de una AppWindow en (wx, wy). */
function cellCenter(wx: number, wy: number, widths: number[], r: number, c: number): [number, number] {
  const b = cellBox(widths, r, c);
  return [wx + b.x + b.w / 2, wy + G.bar + G.tb + G.fx + b.y + b.h / 2];
}

function Sheet({
  title,
  widths,
  head,
  rows,
  sel,
  fxRef,
  fx,
  marks = [],
  num = [],
  fill,
}: {
  title: ReactNode;
  widths: number[];
  head: ReactNode[];
  rows: SRow[];
  sel?: [number, number];
  fxRef?: string;
  fx?: ReactNode;
  marks?: { r: number; c: number; color: string }[];
  num?: number[];
  /** Arrastre del controlador de relleno: [fila desde, fila hasta (0..1 de avance), columna(s)]. */
  fill?: { r0: number; r1: number; c0: number; c1: number; p: number };
}) {
  const cell = (r: number, c: number, content: ReactNode, extra?: CSSProperties) => (
    <div
      key={`${r}-${c}`}
      style={{
        width: widths[c],
        flex: "none",
        padding: "0 8px",
        display: "flex",
        alignItems: "center",
        justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start",
        borderRight: "1px solid #e2e3e3",
        overflow: "hidden",
        whiteSpace: r === 0 ? "normal" : "nowrap",
        lineHeight: 1.15,
        fontVariantNumeric: "tabular-nums",
        ...extra,
      }}
    >
      {content}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12.5 }}>
      <div style={{ height: G.tb, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={26} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 15, fontWeight: 500 }}>{title}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</span>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 999, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: G.fx, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 52, padding: "3px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b", fontSize: 13 }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 13 }}>{fx}</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", height: G.ch, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 11 }}>
          <div style={{ width: G.rn, flex: "none", borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${G.ch}px`, borderRight: "1px solid #e2e3e3", background: sel?.[1] === c ? "#d3e3fd" : undefined }}>
              {LETTERS[c]}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", height: G.hr, borderBottom: "1px solid #e2e3e3", fontWeight: 700, background: "#fdf6e3" }}>
          <div style={{ width: G.rn, flex: "none", textAlign: "center", lineHeight: `${G.hr}px`, color: "#5f6368", fontSize: 11, fontWeight: 400, background: "#f8f9fa", borderRight: "1px solid #e2e3e3" }}>1</div>
          {widths.map((_, c) => cell(0, c, head[c] ?? ""))}
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              height: G.rh,
              borderBottom: "1px solid #e2e3e3",
              opacity: row.o ?? 1,
              fontWeight: row.total ? 800 : 400,
              background: row.hl ? "#fff4dc" : row.total ? "#f1f8f3" : "#fff",
              transition: "background .3s",
            }}
          >
            <div style={{ width: G.rn, flex: "none", textAlign: "center", lineHeight: `${G.rh}px`, color: "#5f6368", fontSize: 11, background: "#f8f9fa", borderRight: "1px solid #e2e3e3", fontWeight: 400 }}>
              {i + 2}
            </div>
            {widths.map((_, c) => cell(i + 1, c, row.cells[c] ?? ""))}
          </div>
        ))}
        {marks.map((m, i) => {
          const b = cellBox(widths, m.r, m.c);
          return <div key={i} style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, border: `2px dashed ${m.color}`, background: `${m.color}14`, pointerEvents: "none" }} />;
        })}
        {fill && fill.p > 0 && (
          <div
            style={{
              position: "absolute",
              left: cellBox(widths, fill.r0, fill.c0).x,
              top: cellBox(widths, fill.r0, fill.c0).y,
              width: widths.slice(fill.c0, fill.c1 + 1).reduce((a, b) => a + b, 0),
              height: G.rh * (1 + (fill.r1 - fill.r0) * fill.p),
              border: "2px dashed #1a73e8",
              pointerEvents: "none",
            }}
          />
        )}
        {sel && (() => {
          const b = cellBox(widths, sel[0], sel[1]);
          return (
            <div style={{ position: "absolute", left: b.x - 1, top: b.y - 1, width: b.w + 2, height: b.h + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
              <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
            </div>
          );
        })()}
      </div>
    </div>
  );
}

// Datos del caso (ilustrativos).
const HEAD = ["Rol", "País", "Modalidad", "Salario bruto", "Coste empleador", "Contratación", "Operativos", "Cuota proveedor", "Total año 1", "Mensual"];
const W10 = [150, 92, 96, 100, 112, 100, 96, 100, 106, 86];
const NUM10 = [3, 4, 5, 6, 7, 8, 9];
const FINAL: string[][] = [
  ["Backend", "Polonia", "EOR", "48.000", "57.600", "3.000", "2.400", "0", "63.000", "5.250"],
  ["Diseño de producto", "Portugal", "EOR", "34.000", "42.100", "2.500", "2.400", "0", "47.000", "3.917"],
  ["Soporte al cliente", "Colombia", "Contractor", "22.080", "22.080", "1.500", "1.800", "0", "25.380", "2.115"],
];
const TITLE = "Costes equipo · Brisa Labs";

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Cuánto cuesta realmente contratar un equipo remoto".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ce-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ce-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffcf7a" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote
        </span>
        <h1 style={{ fontSize: 56 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Learn", "Build", "Launch"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const rows: SRow[] = FINAL.map((cells, i) => ({ cells, o: inn(t, 700 + i * 350, 400), hl: t > 5000 && t < 10200 && i === 0 }));
  rows.push({ cells: [], o: 0.5 });
  rows.push({ cells: ["Total equipo", "", "", "", "", "", "", "", "135.380", "11.282"], total: true, o: inn(t, 10500, 500) });
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4800, [640, 360, 1]],
          [5800, [560, 300, 1.3]],
          [9800, [560, 300, 1.3]],
          [10800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={40} w={1160} h={470} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 700), 40)}>
          <Sheet title={TITLE} widths={W10} head={HEAD} rows={rows} num={NUM10} fxRef={t > 10500 ? "I6" : "A2"} fx={t > 10500 ? "=SUMA(I2:I4)" : "Backend"} sel={t > 10500 ? [5, 8] : undefined} />
        </AppWindow>
      </Camera>
      <div className="axr-vs__badge" style={{ left: 300, top: 540, width: 300, ...pop(inn(t, 11200, 520)) }}>
        <SheetsGlyph size={30} />
        <span>
          <b>Equipo · año 1</b>
          <small>135.380 € (ejemplo)</small>
        </span>
        <i>✓</i>
      </div>
      <div className="axr-vs__badge" style={{ left: 680, top: 540, width: 300, ...pop(inn(t, 12200, 520)) }}>
        <SheetsGlyph size={30} />
        <span>
          <b>Equipo · al mes</b>
          <small>11.282 € (ejemplo)</small>
        </span>
        <i>✓</i>
      </div>
      <Illustrative x={430} y={10} t={t} at={15500} dark />
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const fly = ease.inOut(prog(t, 10500, 13000));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <div className="axr-vs__tool" style={{ left: 300, width: 240, ...pop(inn(t, 3500, 600)) }}>
        <CalcGlyph size={64} />
        <b>Deel</b>
        <span>Calculadora de costes de empleo por país</span>
        <small>Pública y gratuita</small>
      </div>
      <div className="axr-vs__tool" style={{ left: 740, width: 240, ...pop(inn(t, 9000, 600)) }}>
        <SheetsGlyph size={64} />
        <b>Google Sheets</b>
        <span>Juntarlo todo y hacer las cuentas</span>
        <small>Gratis con tu cuenta de Google</small>
      </div>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path d="M560 360 C 620 320, 680 320, 730 360" stroke="rgba(255,207,122,.6)" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} style={{ opacity: inn(t, 9600, 500) }} />
      </svg>
      {t > 10500 && t < 13600 && (
        <div
          style={{
            position: "absolute",
            left: 520 + fly * 300,
            top: 300 - Math.sin(fly * Math.PI) * 60,
            padding: "6px 12px",
            borderRadius: 10,
            background: "#ffb547",
            color: INK,
            fontWeight: 800,
            fontSize: 15,
            opacity: 1 - prog(t, 13000, 13600),
          }}
        >
          57.600 €
        </div>
      )}
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <SheetsGlyph size={34} />, title: "Cuenta de Google", detail: "Para crear la hoja en sheets.new", at: 3000 },
    { icon: <CalcGlyph size={34} />, title: "Calculadora de costes de Deel", detail: "Pública · puede pedirte un email para ver el desglose", at: 6500 },
    {
      icon: (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <rect x="6" y="4" width="22" height="26" rx="4" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <path d="M11 12h12M11 17h12M11 22h8" stroke={AMBER} strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: "Tu lista de roles",
      detail: "Qué perfiles necesitas y en qué países los buscarías",
      at: 11000,
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten esto a mano</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Cursor
        t={t}
        path={[
          [1200, [900, 620]],
          [2800, [392, 268]],
          [6200, [392, 268]],
          [6700, [392, 356]],
          [10700, [392, 356]],
          [11200, [392, 444]],
          [13500, [620, 560]],
        ]}
        clicks={[3000, 6700, 11200]}
      />
    </div>
  );
}

// ── 05 · Los roles ────────────────────────────────────────
function Roles({ t }: SceneProps) {
  const lines = ROLES_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [600, 5600, 7400, 9200, 12000, 14200];
  // Mapa esquemático: Valencia y los tres países candidatos.
  const home: [number, number] = [335, 96];
  const pins = [
    { name: "Polonia", xy: [411, 49] as [number, number], at: 6000 },
    { name: "Portugal", xy: [292, 104] as [number, number], at: 7800 },
    { name: "Colombia", xy: [76, 228] as [number, number], at: 9600 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ left: 50, top: 110, width: 660, ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Mis roles</span>
          <small>caso inventado · cifras de ejemplo</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 44);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 44);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ gridTemplateColumns: "180px 1fr", fontSize: 16 }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={AMBER} />}
              </span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 740,
          top: 150,
          width: 490,
          height: 320,
          borderRadius: 22,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(41,29,112,.18)",
          overflow: "hidden",
          ...rise(inn(t, 4800, 600), 24),
        }}
      >
        <svg width="490" height="320" viewBox="0 0 490 320" aria-hidden>
          <defs>
            <pattern id="ce-dots" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#d9d6ea" />
            </pattern>
          </defs>
          <rect width="490" height="320" fill="url(#ce-dots)" />
          <ellipse cx="380" cy="80" rx="95" ry="55" fill="#eceaf6" />
          <ellipse cx="110" cy="230" rx="70" ry="75" fill="#eceaf6" />
          {pins.map((p) => {
            const k = ease.inOut(prog(t, p.at, p.at + 1200));
            const mx = (home[0] + p.xy[0]) / 2;
            const my = Math.min(home[1], p.xy[1]) - 50;
            return (
              <g key={p.name}>
                <path d={`M${home[0]} ${home[1]} Q ${mx} ${my} ${p.xy[0]} ${p.xy[1]}`} stroke={AMBER} strokeWidth="2.5" fill="none" strokeDasharray="420" strokeDashoffset={420 * (1 - k)} />
                <circle cx={p.xy[0]} cy={p.xy[1]} r={6 * k} fill={AMBER} />
                <text x={p.xy[0] + 10} y={p.xy[1] + (p.name === "Portugal" ? 18 : -8)} fontSize="13" fontWeight="700" fill={INK} opacity={k}>
                  {p.name}
                </text>
              </g>
            );
          })}
          <circle cx={home[0]} cy={home[1]} r="7" fill={INK} />
          <text x={home[0] + 10} y={home[1] - 8} fontSize="13" fontWeight="800" fill={INK}>
            Valencia
          </text>
        </svg>
      </div>
      <Turn t={t} at={17000} min={4} />
    </div>
  );
}

// ── 06 · La hoja ──────────────────────────────────────────
function Hoja({ t }: SceneProps) {
  const at = [8500, 9400, 10300, 11200, 13000, 13900, 14800, 15700, 18000, 19200];
  const cur = at.reduce((k, a, i) => (t >= a ? i : k), -1);
  const head = HEAD.map((h, i) => {
    if (t < at[i]) return "";
    if (i === cur) {
      return (
        <span>
          {typed(h, t, at[i], 30)}
          {!typingDone(h, t, at[i], 30) && <Caret t={t} color={BLUE} />}
        </span>
      );
    }
    return h;
  });
  const title = t < 1200 ? "Hoja de cálculo sin título" : typed(TITLE, t, 1200, 30) || "Hoja de cálculo sin título";
  const emptyRows: SRow[] = [0, 1, 2, 3, 4, 5, 6].map(() => ({ cells: [] }));
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3800, [640, 360, 1]],
          [5200, [420, 250, 1.5]],
          [12600, [420, 250, 1.5]],
          [14000, [860, 250, 1.5]],
          [20800, [860, 250, 1.5]],
          [21800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={40} w={1160} h={560} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
          <Sheet
            title={title}
            widths={W10}
            head={head}
            rows={emptyRows}
            num={NUM10}
            sel={cur >= 0 ? [0, cur] : [0, 0]}
            fxRef={`${LETTERS[Math.max(cur, 0)]}1`}
            fx={cur >= 0 ? typed(HEAD[cur], t, at[cur], 30) : ""}
          />
        </AppWindow>
      </Camera>
      <Keys t={t} at={4200} label="⌘ ↵" x={640} y={640} />
    </div>
  );
}

// ── 07 · La calculadora de Deel (recreación genérica) ─────
function CalcForm({ t, country, salary, cAt, sAt, press }: { t: number; country: string; salary: string; cAt: number; sAt: number; press: number }) {
  const field = (label: string, value: string, at: number) => (
    <label style={{ display: "grid", gap: 6, fontSize: 13, color: "#55546a" }}>
      {label}
      <span style={{ padding: "12px 14px", border: `1.5px solid ${t > at && !typingDone(value, t, at, 20) ? CALC : "#d6d6e0"}`, borderRadius: 10, fontSize: 17, color: INK, minHeight: 22, background: "#fff" }}>
        {typed(value, t, at, 20)}
        {t > at && !typingDone(value, t, at, 20) && <Caret t={t} color={CALC} />}
      </span>
    </label>
  );
  return (
    <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
      {field("País donde vive la persona", country, cAt)}
      {field("Salario bruto anual", salary, sAt)}
      <span
        style={{
          justifySelf: "start",
          padding: "12px 26px",
          borderRadius: 10,
          background: CALC,
          color: "#fff",
          fontWeight: 700,
          transform: `scale(${t > press && t < press + 180 ? 0.93 : 1})`,
        }}
      >
        Calcular coste
      </span>
    </div>
  );
}

function CalcResult({ t, at, rows, total }: { t: number; at: number; rows: [string, number][]; total: number }) {
  const p = inn(t, at, 500);
  if (p <= 0) return <div style={{ display: "grid", placeItems: "center", color: "#9a98ad", border: "1.5px dashed #d6d6e0", borderRadius: 16, height: 300 }}>El desglose aparecerá aquí</div>;
  return (
    <div style={{ padding: "22px 24px", borderRadius: 16, background: "#f6f7ff", border: "1px solid #dfe2ff", display: "grid", gap: 10, ...rise(p, 16) }}>
      <small style={{ color: CALC, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Coste anual estimado del empleador</small>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #e4e6fb", fontSize: 16, opacity: inn(t, at + 400 + i * 600, 400) }}>
          <span>{k}</span>
          <b style={{ fontVariantNumeric: "tabular-nums" }}>{i === 0 ? "" : "+ "}{n0(count(t, at + 400 + i * 600, at + 1400 + i * 600, 0, v))} €</b>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 6 }}>
        <span style={{ fontWeight: 700 }}>Total coste anual</span>
        <b style={{ fontSize: 34, letterSpacing: "-0.02em", color: INK, fontVariantNumeric: "tabular-nums" }}>{n0(count(t, at + 2200, at + 4200, 0, total))} €</b>
      </div>
    </div>
  );
}

function DeelCalculadora({ t }: SceneProps) {
  const second = t > 20500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={36} w={1120} h={560} url="deel.com · calculadora de costes de empleo" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "26px 40px", display: "grid", gridTemplateRows: "auto 1fr", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CalcGlyph size={34} />
            <div style={{ display: "grid" }}>
              <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>Calculadora de costes de empleo</b>
              <small style={{ color: "#6c6880" }}>Recreación simplificada · los campos reales pueden variar</small>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 40 }}>
            {!second ? (
              <CalcForm t={t} country="Polonia" salary="48.000 €" cAt={3800} sAt={6200} press={8800} />
            ) : (
              <CalcForm t={t} country="Portugal" salary="34.000 €" cAt={20800} sAt={22000} press={23300} />
            )}
            {!second ? (
              <CalcResult t={t} at={9300} rows={[["Salario bruto", 48000], ["Cotizaciones del empleador (ej.)", 8400], ["Otros costes obligatorios (ej.)", 1200]]} total={57600} />
            ) : (
              <CalcResult t={t} at={23600} rows={[["Salario bruto", 34000], ["Cotizaciones del empleador (ej.)", 7200], ["Otros costes obligatorios (ej.)", 900]]} total={42100} />
            )}
          </div>
        </div>
      </AppWindow>
      <Spot t={t} at={15500} until={20200} x={540} y={460} w={600} h={56} r={10} />
      <div className="axr-vs__rule" style={{ left: 60, bottom: 130, ...rise(inn(t, 15800, 500)), opacity: 1 - prog(t, 20000, 20400) }}>
        <b>La clave</b>
        La persona cuesta el total, no el salario.
      </div>
      <Illustrative x={820} y={604} t={t} at={11000} />
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [3500, [360, 236]],
          [5800, [360, 236]],
          [6100, [360, 320]],
          [8400, [360, 320]],
          [8800, [250, 392]],
          [10500, [700, 520]],
          [20400, [700, 520]],
          [20700, [360, 236]],
          [21800, [360, 320]],
          [23200, [250, 392]],
          [25500, [700, 540]],
        ]}
        clicks={[3600, 6200, 8800, 20800, 22000, 23300]}
      />
    </div>
  );
}

// ── 08 · Pasar los datos a la hoja ────────────────────────
const W6 = [150, 92, 96, 104, 130, 150];
function CopiarDatos({ t }: SceneProps) {
  const WX = 420;
  const WY = 40;
  const results = [
    { label: "Backend · Polonia", v: "57.600 €", at: 1400 },
    { label: "Diseño · Portugal", v: "42.100 €", at: 3000 },
    { label: "Soporte · Colombia", v: "Contractor: sin cargas", at: 10500 },
  ];
  const landed = (i: number) => t > results[i].at + 1200;
  const eVal = ["57.600", "42.100", "22.080"];
  const rows: SRow[] = FINAL.map((r, i) => ({
    cells: [r[0], r[1], r[2], r[3], landed(i) ? eVal[i] : "", i < 2 && t > 5000 ? <span style={{ color: "#8a5300", fontSize: 11 }}>Deel · 2 dic. 2026</span> : i === 2 && t > 12000 ? <span style={{ color: "#8a5300", fontSize: 11 }}>factura su tarifa</span> : ""],
    hl: t > results[i].at + 1200 && t < results[i].at + 2400,
  }));
  const head = ["Rol", "País", "Modalidad", "Salario bruto", "Coste empleador", "Fuente y fecha"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 40, top: 120, width: 340, display: "grid", gap: 14 }}>
        <small style={{ color: CALC, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 12, ...rise(inn(t, 0)) }}>Resultados de la calculadora</small>
        {results.map((r, i) => (
          <div key={r.label} style={{ padding: "16px 18px", borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", display: "grid", gap: 4, ...rise(inn(t, i === 2 ? 10000 : 300 + i * 300), 14) }}>
            <small style={{ color: "#6c6880" }}>{r.label}</small>
            <b style={{ fontSize: i === 2 ? 17 : 24, color: i === 2 ? "#8a5300" : INK }}>{r.v}</b>
          </div>
        ))}
      </div>
      <AppWindow x={WX} y={WY} w={820} h={420} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <Sheet title={TITLE} widths={W6} head={head} rows={rows} num={[3, 4]} fxRef={t > 10500 ? "E4" : t > 3000 ? "E3" : "E2"} fx={t > 10500 ? "=D4" : t > 3000 ? "42100" : "57600"} sel={[t > 10500 ? 3 : t > 3000 ? 2 : 1, 4]} />
      </AppWindow>
      {results.map((r, i) => {
        const p = ease.inOut(prog(t, r.at, r.at + 1200));
        if (p <= 0 || p >= 1) return null;
        const [tx, ty] = cellCenter(WX, WY, W6, i + 1, 4);
        const sx = 210;
        const sy = 190 + i * 96;
        return (
          <div key={i} style={{ position: "absolute", left: sx + (tx - sx) * p - 40, top: sy + (ty - sy) * p - Math.sin(p * Math.PI) * 70 - 14, padding: "5px 10px", borderRadius: 8, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 14, zIndex: 20 }}>
            {i === 2 ? "22.080" : r.v.replace(" €", "")}
          </div>
        );
      })}
      <Toast t={t} at={5200} until={9600} x={760} y={490}>
        Nota en la celda: fuente y fecha de la consulta
      </Toast>
      <Turn t={t} at={15500} min={8} />
    </div>
  );
}

// ── 09 · Las fórmulas ─────────────────────────────────────
function Formulas({ t }: SceneProps) {
  const F1 = "=E2+F2+G2+H2";
  const F2 = "=I2/12";
  const F3 = "=SUMA(I2:I4)";
  const i2 = t > 8200;
  const j2 = t > 12300;
  const down = prog(t, 14600, 16400);
  const tot = t > 22200;
  const base = [
    ["Backend", "Polonia", "EOR", "48.000", "57.600", "3.000", "", "0"],
    ["Diseño de producto", "Portugal", "EOR", "34.000", "42.100", "2.500", "", "0"],
    ["Soporte al cliente", "Colombia", "Contractor", "22.080", "22.080", "1.500", "", "0"],
  ];
  const I = ["60.600", "44.600", "23.580"];
  const J = ["5.050", "3.717", "1.965"];
  const rows: SRow[] = base.map((r, i) => ({
    cells: [...r, (i === 0 && i2) || (i > 0 && down >= i / 2) ? I[i] : "", (i === 0 && j2) || (i > 0 && down >= i / 2) ? J[i] : ""],
  }));
  rows.push({ cells: [] });
  rows.push({ cells: ["Total equipo", "", "", "", "", "", "", "", tot ? "128.780" : t > 19500 ? typed(F3, t, 19800, 14) : "", tot ? "10.732" : ""], total: t > 19500 });
  let fxRef = "I2";
  let fx: ReactNode = "";
  let sel: [number, number] = [1, 8];
  let marks: { r: number; c: number; color: string }[] = [];
  if (t < 8200) {
    fx = (
      <>
        {typed(F1, t, 3800, 4)}
        {t > 3800 && <Caret t={t} color={BLUE} />}
      </>
    );
    const shown = typed(F1, t, 3800, 4);
    const cols = [
      ["E2", 4, "#1a73e8"],
      ["F2", 5, "#d93025"],
      ["G2", 6, "#9334e6"],
      ["H2", 7, "#188038"],
    ] as const;
    marks = cols.filter(([ref]) => shown.includes(ref)).map(([, c, color]) => ({ r: 1, c, color }));
  } else if (t < 12300) {
    fxRef = "J2";
    sel = [1, 9];
    fx = t > 10000 ? (
      <>
        {typed(F2, t, 10200, 4)}
        <Caret t={t} color={BLUE} />
      </>
    ) : (
      F1
    );
    marks = t > 10200 ? [{ r: 1, c: 8, color: "#1a73e8" }] : [];
  } else if (t < 19500) {
    fxRef = "I2";
    fx = F1;
  } else {
    fxRef = "I6";
    sel = [5, 8];
    fx = tot ? F3 : typed(F3, t, 19800, 14);
  }
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3000, [640, 360, 1]],
          [4200, [820, 300, 1.35]],
          [18800, [820, 300, 1.35]],
          [19800, [820, 380, 1.35]],
        ]}
      >
        <AppWindow x={60} y={40} w={1160} h={480} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
          <Sheet
            title={TITLE}
            widths={W10}
            head={HEAD}
            rows={rows}
            num={NUM10}
            fxRef={fxRef}
            fx={fx}
            sel={sel}
            marks={marks}
            fill={{ r0: 1, r1: 3, c0: 8, c1: 9, p: t > 14000 && t < 16800 ? Math.max(0.01, down) : 0 }}
          />
        </AppWindow>
      </Camera>
      <Keys t={t} at={8000} label="↵" x={640} y={600} />
      <Keys t={t} at={12100} label="↵" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [13600, [1080, 330]],
          [14300, [1150, 302]],
          [16400, [1150, 376]],
          [17600, [1000, 470]],
        ]}
        clicks={[14400]}
        hidden={t < 13600 || t > 18200}
      />
    </div>
  );
}

// ── 10 · Costes operativos ────────────────────────────────
function Operativos({ t }: SceneProps) {
  const items = [
    { k: "Licencias de software", v: "100 €/mes × 12", n: 1200, at: 4500 },
    { k: "Portátil (1.800 € en 3 años)", v: "amortizado", n: 600, at: 6000 },
    { k: "Formación", v: "al año", n: 300, at: 7500 },
    { k: "Viaje de equipo", v: "parte de 1 al año", n: 300, at: 9000 },
  ];
  const sum = items.reduce((a, it) => a + (t > it.at + 400 ? it.n : 0), 0);
  const filled = t > 10000;
  const g = filled ? ["2.400", "2.400", "1.800"] : ["", "", ""];
  const iFrom = [60600, 44600, 23580];
  const iTo = [63000, 47000, 25380];
  const iNow = iFrom.map((f, k) => count(t, 10000, 11400, f, iTo[k]));
  const head = ["Rol", "Contratación", "Operativos", "Cuota proveedor", "Total año 1"];
  const W5 = [150, 110, 110, 130, 120];
  const rows: SRow[] = FINAL.map((r, i) => ({
    cells: [r[0], r[5], g[i], <span key="h" style={{ color: t > 10500 ? AMBER : undefined, fontWeight: t > 10500 ? 800 : 400 }}>0</span>, n0(iNow[i])],
    hl: filled && t < 12000,
  }));
  rows.push({ cells: [] });
  rows.push({ cells: ["Total equipo", "", "", "", n0(count(t, 10000, 11400, 128780, 135380))], total: true });
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 100, width: 470, padding: "24px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Operativos · Backend</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 26, letterSpacing: "-0.02em" }}>Lo que no sale en la nómina</h3>
        {items.map((it) => (
          <div key={it.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "11px 0", borderTop: "1px dashed #e4e2ef", ...rise(inn(t, it.at, 400), 8) }}>
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 16 }}>{it.k}</b>
              <small style={{ color: "#6c6880" }}>{it.v}</small>
            </span>
            <b style={{ fontVariantNumeric: "tabular-nums" }}>{n0(it.n)} €</b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 12, borderTop: `2px solid ${INK}` }}>
          <b>Operativos al año</b>
          <b style={{ fontSize: 28, color: AMBER, fontVariantNumeric: "tabular-nums" }}>{n0(sum)} €</b>
        </div>
      </div>
      <AppWindow x={560} y={70} w={680} h={380} url="docs.google.com/spreadsheets" style={rise(inn(t, 300, 600), 30)}>
        <Sheet title={TITLE} widths={W5} head={head} rows={rows} num={[1, 2, 3, 4]} fxRef={t > 10500 ? "H2" : "G2"} fx={t > 10500 ? "0  ← pon la cuota de tu presupuesto" : filled ? "=1200+600+300+300" : ""} sel={t > 10500 ? [1, 3] : [1, 2]} />
      </AppWindow>
      <div style={{ position: "absolute", left: 840, top: 470, padding: "10px 16px", borderRadius: 12, background: INK, color: "#fff", fontWeight: 800, fontSize: 17, ...pop(inn(t, 11600, 500)) }}>
        +6.600 € al año que no estaban
      </div>
      <div className="axr-vs__rule" style={{ left: 560, bottom: 110, maxWidth: 420, ...rise(inn(t, 13200, 500)) }}>
        <b>Cuota del proveedor</b>
        La de tu presupuesto real. Aquí, a cero: no la inventamos.
      </div>
      <Turn t={t} at={17500} min={9} />
    </div>
  );
}

// ── 11 · Contractor o empleo ──────────────────────────────
function Modalidad({ t }: SceneProps) {
  const signals = [
    { k: "Horario fijo", at: 9800 },
    { k: "Exclusividad", at: 11000 },
    { k: "Dirección diaria", at: 12200 },
  ];
  const on = signals.filter((s) => t > s.at + 300).length;
  const needle = track(t, [
    [9500, -60],
    [10100, -30],
    [11300, 0],
    [12500, 45],
  ]);
  const eorGlow = inn(t, 15000, 600);
  const card = (x: number, title: string, lines: string[], at: number, glow: number, tone: string) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 150,
        width: 340,
        padding: "24px 26px",
        borderRadius: 22,
        background: "#fff",
        boxShadow: glow > 0 ? `0 0 0 ${4 * glow}px ${tone}66, 0 24px 60px rgba(0,0,0,.35)` : "0 24px 60px rgba(0,0,0,.35)",
        display: "grid",
        gap: 10,
        ...pop(inn(t, at, 600)),
      }}
    >
      <span style={{ justifySelf: "start", padding: "4px 12px", borderRadius: 999, background: `${tone}1c`, color: tone, fontWeight: 800, fontSize: 13 }}>{title}</span>
      {lines.map((l) => (
        <div key={l} style={{ display: "flex", gap: 10, fontSize: 16, lineHeight: 1.35 }}>
          <i style={{ fontStyle: "normal", color: tone, fontWeight: 800 }}>·</i>
          {l}
        </div>
      ))}
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        Contractor o empleo: <em>coste y riesgo</em>
      </h2>
      {card(60, "Contractor", ["Factura su tarifa", "Sin cargas de empleador", "Trabaja con autonomía", "Tú no eres su empleador"], 4500, 0, "#0f9d8a")}
      {card(880, "Empleo vía EOR", ["El proveedor la contrata en su país", "Nómina y cargas locales", "Beneficios obligatorios", "Tú diriges el trabajo"], 15000, eorGlow, AMBER)}
      <div style={{ position: "absolute", left: 440, top: 150, width: 400, height: 380, padding: "20px 24px", borderRadius: 22, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...rise(inn(t, 9500, 600), 20) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>¿Cómo trabajará la persona?</small>
        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          {signals.map((s) => (
            <div key={s.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 12, background: t > s.at + 300 ? "rgba(255,181,71,.16)" : "rgba(255,255,255,.05)", fontSize: 16 }}>
              <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 7, border: "2px solid #ffcf7a", color: INK, background: t > s.at + 300 ? "#ffcf7a" : "transparent", fontWeight: 800, fontSize: 13 }}>{t > s.at + 300 ? "✓" : ""}</span>
              {s.k}
            </div>
          ))}
        </div>
        <svg width="352" height="150" viewBox="0 0 352 150" style={{ marginTop: 10 }} aria-hidden>
          <path d="M46 130 A 130 130 0 0 1 306 130" stroke="rgba(255,255,255,.18)" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M46 130 A 130 130 0 0 1 306 130" stroke="url(#ce-gauge)" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="410" strokeDashoffset={410 * (1 - on / 3)} />
          <defs>
            <linearGradient id="ce-gauge" x1="0" x2="1">
              <stop offset="0" stopColor="#0f9d8a" />
              <stop offset="1" stopColor={AMBER} />
            </linearGradient>
          </defs>
          <line x1="176" y1="130" x2="176" y2="30" stroke="#fff" strokeWidth="4" strokeLinecap="round" transform={`rotate(${needle} 176 130)`} />
          <circle cx="176" cy="130" r="8" fill="#fff" />
          <text x="40" y="148" fill="#9ee0d3" fontSize="12" fontWeight="700">Contractor</text>
          <text x="232" y="148" fill="#ffcf7a" fontSize="12" fontWeight="700">Parece empleo</text>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 210, right: 210, top: 560, padding: "12px 18px", borderRadius: 14, background: "#ffb547", color: INK, fontWeight: 700, fontSize: 16, textAlign: "center", ...rise(inn(t, 19000, 500)) }}>
        Las reglas cambian por país: confírmalo con el proveedor o una asesoría. Esto no es asesoramiento legal.
      </div>
    </div>
  );
}

// ── 12 · El tipo de cambio ────────────────────────────────
function Divisa({ t }: SceneProps) {
  const FX = '=GOOGLEFINANCE("CURRENCY:USDEUR")';
  const rateShown = t > 8600;
  const rate = t > 15000 ? count(t, 15000, 17000, 0.92, 0.95) : 0.92;
  const d4 = t > 12000 ? 24000 * rate : null;
  const head = ["Rol", "Salario (USD)", "Salario bruto (€)", "Coste empleador", "Total año 1", "", "USD→EUR"];
  const W7 = [150, 110, 130, 130, 120, 40, 120];
  const rows: SRow[] = [
    { cells: ["Backend", "", "48.000", "57.600", "63.000", "", rateShown ? rate.toFixed(2).replace(".", ",") : t > 4500 ? <span key="r" style={{ color: BLUE }}>…</span> : ""] },
    { cells: ["Diseño de producto", "", "34.000", "42.100", "47.000", "", ""] },
    {
      cells: ["Soporte al cliente", "24.000", d4 ? n0(d4) : t > 10000 ? <span key="d" style={{ color: BLUE }}>=24000*$G$2</span> : "", d4 ? n0(d4) : "", d4 ? n0(d4 + 3300) : ""],
      hl: t > 12000 && t < 14000,
    },
  ];
  let fxRef = "G2";
  let fx: ReactNode = (
    <>
      {typed(FX, t, 4600, 10)}
      {t > 4600 && t < 8600 && <Caret t={t} color={BLUE} />}
    </>
  );
  let sel: [number, number] = [1, 6];
  if (t > 10000) {
    fxRef = "C4";
    sel = [3, 2];
    fx = "=24000*$G$2";
  }
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={40} w={900} h={430} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <Sheet title={TITLE} widths={W7} head={head} rows={rows} num={[1, 2, 3, 4, 6]} fxRef={fxRef} fx={fx} sel={sel} marks={t > 10000 && t < 12000 ? [{ r: 1, c: 6, color: "#9334e6" }] : []} />
      </AppWindow>
      <div style={{ position: "absolute", left: 990, top: 70, width: 250, display: "grid", gap: 14 }}>
        <div style={{ padding: "18px 20px", borderRadius: 18, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.15)", ...rise(inn(t, 8800, 500), 14) }}>
          <small style={{ color: "#6c6880" }}>Cambio del día (ejemplo)</small>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{rate.toFixed(2).replace(".", ",")}</div>
          <small style={{ color: t > 15000 ? AMBER : "#6c6880", fontWeight: 700 }}>{t > 15000 ? "el cambio se ha movido" : "1 USD en euros"}</small>
        </div>
        <div style={{ padding: "18px 20px", borderRadius: 18, background: INK, color: "#fff", display: "grid", gap: 6, ...rise(inn(t, 12200, 500), 14) }}>
          <small style={{ color: "#ffcf7a" }}>Soporte · Colombia</small>
          <b style={{ fontSize: 20 }}>24.000 USD</b>
          <span style={{ color: "#b9b2ff" }}>↓</span>
          <b style={{ fontSize: 28, fontVariantNumeric: "tabular-nums" }}>{d4 ? n0(d4) : "—"} €</b>
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 60, bottom: 110, maxWidth: 520, ...rise(inn(t, 15400, 500)) }}>
        <b>Sin tipos a mano</b>
        Si el cambio se mueve, tu presupuesto se mueve con él.
      </div>
      <Keys t={t} at={8300} label="↵" x={500} y={500} />
    </div>
  );
}

// ── 13 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Bruto = coste", bad: "48.000 €", good: "57.600 €", fix: "Presupuesta el coste total" },
    { at: 8000, title: "Cambio a mano", bad: "0,85 (de marzo)", good: "=GOOGLEFINANCE(…)", fix: "El cambio del día" },
    { at: 12500, title: "Falso contractor", bad: "Contractor · horario fijo", good: "Revisar: ¿EOR?", fix: "Pasa las preguntas" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2400, c.at + 3200);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              <p style={{ color: fixed > 0.5 ? INK : "#8a8597", fontSize: i === 1 && fixed > 0.5 ? 17 : 21, fontFamily: i === 1 && fixed > 0.5 ? "var(--axr-code, monospace)" : undefined }}>
                {fixed > 0.5 ? c.good : c.bad}
              </p>
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <Turn t={t} at={17000} min={5} />
    </div>
  );
}

// ── 14 · Escenarios y prueba final ────────────────────────
function Escenarios({ t }: SceneProps) {
  const bars = [
    { k: "Polonia", v: 63000, mod: "EOR", hours: "Misma hora", ok: true },
    { k: "Portugal", v: 58000, mod: "EOR", hours: "−1 h", ok: true },
    { k: "Colombia", v: 45000, mod: "Contractor · revisa", hours: "−6 h · solape bajo", ok: false },
  ];
  const max = 70000;
  const hire = t > 12600 ? count(t, 12600, 13600, 3000, 6000) : 3000;
  const total = 135380 + (hire - 3000);
  const budget = 140000;
  const pct = total / budget;
  const chips = inn(t, 5000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 60, width: 640, height: 470, padding: "24px 28px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Backend · total año 1 (ejemplo)</span>
        <div style={{ position: "relative", height: 300, marginTop: 20, display: "flex", alignItems: "flex-end", gap: 50, padding: "0 30px", borderBottom: "2px solid #e4e2ef" }}>
          {bars.map((b, i) => {
            const h = (b.v / max) * 280 * ease.out(prog(t, 800 + i * 400, 2200 + i * 400));
            return (
              <div key={b.k} style={{ width: 130, display: "grid", justifyItems: "center", gap: 6 }}>
                <b style={{ fontVariantNumeric: "tabular-nums", opacity: inn(t, 2000 + i * 400, 400) }}>{n0(b.v)} €</b>
                <i style={{ display: "block", width: 100, height: h, borderRadius: "10px 10px 0 0", background: b.ok ? AMBER : "#c9c4dc" }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 50, padding: "10px 30px 0" }}>
          {bars.map((b) => (
            <div key={b.k} style={{ width: 130, display: "grid", justifyItems: "center", gap: 6, textAlign: "center" }}>
              <b>{b.k}</b>
              <small style={{ opacity: chips, padding: "3px 8px", borderRadius: 999, background: b.ok ? "#e7f6f3" : "#fdecea", color: b.ok ? "#0b7a6b" : "#b3261e", fontWeight: 700, fontSize: 11 }}>{b.hours}</small>
              <small style={{ opacity: chips, color: "#6c6880", fontSize: 11 }}>{b.mod}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 730, top: 60, width: 500, padding: "22px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", display: "grid", gap: 12, ...rise(inn(t, 10800, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Prueba: cambia una celda</span>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 12, border: `2px solid ${t > 12400 && t < 14200 ? BLUE : "#ebe9f4"}` }}>
          <span>F2 · Contratación backend</span>
          <b style={{ fontVariantNumeric: "tabular-nums" }}>{n0(hire)} €</b>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 12, background: "#f1f8f3" }}>
          <span>I6 · Total equipo</span>
          <b style={{ fontSize: 22, fontVariantNumeric: "tabular-nums", color: GREEN }}>{n0(total)} €</b>
        </div>
        <small style={{ color: "#6c6880" }}>Presupuesto máximo: 140.000 €</small>
        <div style={{ height: 16, borderRadius: 999, background: "#eceaf6", overflow: "hidden" }}>
          <i style={{ display: "block", height: "100%", width: `${Math.min(1, pct) * 100}%`, background: pct > 0.98 ? "#e4462f" : GREEN, transition: "background .3s" }} />
        </div>
        <b style={{ color: pct > 0.98 ? "#b3261e" : "#0b7a6b" }}>{Math.round(pct * 100)} % del presupuesto</b>
      </div>
      <Toast t={t} at={14400} until={16800} x={760} y={430} tone="ok">
        ✓ Recalculado solo
      </Toast>
      <Cursor
        t={t}
        path={[
          [11400, [1100, 560]],
          [12300, [1100, 172]],
          [14000, [1000, 300]],
        ]}
        clicks={[12400]}
        hidden={t > 15000}
      />
      <Turn t={t} at={17000} min={4} />
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu calculadora de costes por persona y por país" },
    { n: "02", k: "Plantilla", v: "Columnas, fórmulas y costes operativos" },
    { n: "03", k: "Checklist", v: "Coste empleador, divisa, modalidad y confirmación" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 13400, 14200);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>{it.n}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5200 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 10000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Contrata talento internacional sin abrir una oficina →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14000 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 15600, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  roles: Roles,
  hoja: Hoja,
  "deel-calculadora": DeelCalculadora,
  "copiar-datos": CopiarDatos,
  formulas: Formulas,
  operativos: Operativos,
  modalidad: Modalidad,
  divisa: Divisa,
  errores: Errores,
  escenarios: Escenarios,
  cierre: Cierre,
};
