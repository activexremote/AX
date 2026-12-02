"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ROLE_CARD_EXAMPLE } from "@/lib/challenges/videos/primer-equipo-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 18 · Construye tu primer equipo remoto
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/primer-equipo-remoto.ts.
//
//  Whimsical y Google Sheets se dibujan con trazo propio y genérico: sin
//  logotipos ni capturas. «Tilde» y sus cifras son inventadas.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const BLUE = "#1a73e8";
const WH = "#7b3ff2";
const PHASE = { 1: "#22a06b", 2: "#f2b705", 3: "#a5a3b5" } as const;

function n0(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ── Iconos propios ────────────────────────────────────────
function BoardGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#f3edff" stroke={WH} strokeWidth="2" />
      <rect x="9" y="10" width="10" height="7" rx="2" fill={WH} />
      <rect x="22" y="23" width="10" height="7" rx="2" fill="#f2b705" />
      <path d="M14 17v9h8" stroke={WH} strokeWidth="2" fill="none" />
    </svg>
  );
}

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

// ── Tablero (recreación genérica) ─────────────────────────
function BoardShell({ title, children, tool = 0 }: { title: string; children: ReactNode; tool?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK }}>
      <div style={{ height: 44, display: "flex", alignItems: "center", gap: 12, padding: "0 16px", borderBottom: "1px solid #ecebf3" }}>
        <BoardGlyph size={24} />
        <b style={{ fontSize: 14 }}>{title}</b>
        <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 8, background: WH, color: "#fff", fontSize: 12, fontWeight: 700 }}>Compartir</span>
      </div>
      <div style={{ position: "absolute", left: 14, top: 64, width: 40, padding: "8px 0", borderRadius: 12, background: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,.1)", display: "grid", justifyItems: "center", gap: 10, zIndex: 3 }}>
        {["↖", "▢", "◇", "↗", "T"].map((g, i) => (
          <span key={g} style={{ width: 28, height: 28, display: "grid", placeItems: "center", borderRadius: 8, background: tool === i ? "#f3edff" : undefined, color: tool === i ? WH : "#55546a", fontSize: 14, fontWeight: 700 }}>
            {i === 1 ? <i style={{ width: 14, height: 14, background: "#ffe58a", borderRadius: 2, display: "block" }} /> : g}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 44, bottom: 0, backgroundImage: "radial-gradient(#e6e4ef 1.2px, transparent 1.2px)", backgroundSize: "18px 18px" }}>{children}</div>
    </div>
  );
}

function Sticky({ x, y, text, o = 1, color = "#ffe58a", style }: { x: number; y: number; text: ReactNode; o?: number; color?: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 118, height: 74, padding: "10px 10px", background: color, borderRadius: 3, boxShadow: "0 6px 14px rgba(0,0,0,.12)", fontSize: 13, fontWeight: 600, lineHeight: 1.25, opacity: o, ...style }}>
      {text}
    </div>
  );
}

// ── El caso: Tilde ─────────────────────────────────────────
const NOTES = [
  { k: "Presupuestar encargos", a: 0 },
  { k: "Asignar traductores", a: 0 },
  { k: "Controlar plazos", a: 0 },
  { k: "Revisar calidad", a: 1 },
  { k: "Glosarios de cliente", a: 1 },
  { k: "Captar clientes", a: 2 },
  { k: "Traducir encargos grandes", a: 1 },
  { k: "Facturar y cobrar", a: 0 },
  { k: "Llevar cuentas clave", a: 2 },
  { k: "Responder dudas de clientes", a: 3 },
  { k: "Publicar en redes", a: 3 },
  { k: "Newsletter mensual", a: 3 },
];
const AREAS = ["Operaciones y proyectos", "Traducción y calidad", "Ventas y cuentas", "Atención y marketing"];
const ROLES = [
  { k: "Operaciones y proyectos", phase: 1 as const },
  { k: "Lead de traducción y calidad", phase: 1 as const },
  { k: "Ventas y cuentas", phase: 2 as const },
  { k: "Atención y marketing", phase: 3 as const },
];

function scatter(i: number): [number, number] {
  const jx = [0, 30, -10, 20, 10, -20, 25, 5, -15, 15, 0, 30][i];
  const jy = [10, -5, 20, 0, 15, 5, -10, 20, 0, 10, -5, 15][i];
  return [90 + (i % 4) * 250 + jx, 30 + Math.floor(i / 4) * 130 + jy];
}

function clusterPos(i: number): [number, number] {
  const a = NOTES[i].a;
  const k = NOTES.slice(0, i).filter((n) => n.a === a).length;
  return [80 + a * 262 + (k % 2) * 126, 70 + Math.floor(k / 2) * 86];
}

/** Organigrama: dirección arriba y los cuatro roles debajo. */
function OrgChart({ t, at = -1, names = -1, lines = -1, colors = -1, hl, owners = -1, scale = 1 }: { t: number; at?: number; names?: number; lines?: number; colors?: number; hl?: number; owners?: number; scale?: number }) {
  const boxes = ROLES.map((r, i) => ({ ...r, x: 30 + i * 262, y: 200 }));
  const top = { x: 420, y: 40 };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1100, height: 460, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
      <svg width="1100" height="460" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {boxes.map((b, i) => {
          const k = lines < 0 ? 1 : ease.inOut(prog(t, lines + i * 500, lines + i * 500 + 700));
          const d = `M${top.x + 120} ${top.y + 60} V 140 H ${b.x + 110} V ${b.y}`;
          return <path key={i} d={d} stroke="#55546a" strokeWidth="2" fill="none" strokeDasharray="700" strokeDashoffset={700 * (1 - k)} markerEnd={k > 0.95 ? "url(#pe-arrow)" : undefined} />;
        })}
        <path d={`M${boxes[1].x + 110} ${boxes[1].y + 64} V 330`} stroke="#9a98ad" strokeWidth="2" strokeDasharray="5 5" fill="none" opacity={lines < 0 ? 1 : inn(t, lines + 2600, 500)} />
        <defs>
          <marker id="pe-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#55546a" />
          </marker>
        </defs>
      </svg>
      <div style={{ position: "absolute", left: top.x, top: top.y, width: 240, height: 60, borderRadius: 12, background: INK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(at < 0 ? 1 : inn(t, at, 500)) }}>
        <span style={{ display: "grid", justifyItems: "center" }}>
          Dirección
          <small style={{ fontWeight: 500, color: "#b9b2ff" }}>persona fundadora</small>
        </span>
      </div>
      {boxes.map((b, i) => {
        const nAt = names < 0 ? -1 : names + i * 1300;
        const c = colors < 0 ? 0 : inn(t, colors + i * 400, 400);
        const ph = PHASE[b.phase];
        const label = nAt < 0 ? b.k : typed(b.k, t, nAt, 30);
        return (
          <div
            key={b.k}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: 220,
              height: 64,
              padding: "0 14px",
              borderRadius: 12,
              background: c > 0 ? `color-mix(in srgb, ${ph} ${Math.round(c * 22)}%, #fff)` : "#fff",
              border: `2px solid ${hl === i ? WH : c > 0.5 ? ph : "#cfcbe3"}`,
              boxShadow: hl === i ? `0 0 0 5px ${WH}33` : "0 8px 20px rgba(41,29,112,.08)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontWeight: 700,
              fontSize: 15,
              ...pop(nAt < 0 ? 1 : inn(t, nAt - 300, 400)),
            }}
          >
            {c > 0 && <i style={{ width: 10, height: 10, borderRadius: "50%", background: ph, flex: "none", opacity: c }} />}
            <span>
              {label}
              {nAt >= 0 && t > nAt && !typingDone(b.k, t, nAt, 30) && <Caret t={t} color={WH} />}
            </span>
            {owners >= 0 && t > owners + i * 500 && (
              <span style={{ position: "absolute", right: -10, top: -12, padding: "3px 8px", borderRadius: 999, background: "#0f9d8a", color: "#fff", fontSize: 11, fontWeight: 800, ...pop(inn(t, owners + i * 500, 400)) }}>✓ 1 responsable</span>
            )}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: boxes[1].x + 20, top: 330, width: 180, height: 46, borderRadius: 10, border: "2px dashed #9a98ad", display: "grid", placeItems: "center", fontSize: 13, color: "#55546a", fontWeight: 600, opacity: lines < 0 ? 1 : inn(t, lines + 2800, 500) }}>
        Traductores freelance
      </div>
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const G = { tb: 46, fx: 32, ch: 24, hr: 40, rh: 36, rn: 40 } as const;
const LETTERS = "ABCDEFGHIJ";
type SRow = { cells: ReactNode[]; hl?: string; bold?: boolean };

function Sheet({ title, widths, head, rows, sel, fxRef, fx, num = [] }: { title: string; widths: number[]; head: string[]; rows: SRow[]; sel?: [number, number]; fxRef?: string; fx?: ReactNode; num?: number[] }) {
  const xAt = (c: number) => G.rn + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => G.ch + (r === 0 ? 0 : G.hr + (r - 1) * G.rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13 }}>
      <div style={{ height: G.tb, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={26} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 15, fontWeight: 500 }}>{title}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</span>
        </div>
      </div>
      <div style={{ height: G.fx, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 52, padding: "3px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)" }}>{fx}</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", height: G.ch, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 11 }}>
          <div style={{ width: G.rn, borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, textAlign: "center", lineHeight: `${G.ch}px`, borderRight: "1px solid #e2e3e3" }}>
              {LETTERS[c]}
            </div>
          ))}
        </div>
        {[{ cells: head as ReactNode[], bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: r === 0 ? G.hr : G.rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? "#fdf6e3" : row.hl ?? "#fff", fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: G.rn, flex: "none", textAlign: "center", alignSelf: "center", color: "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + 1}</div>
            {widths.map((w, c) => (
              <div key={c} style={{ width: w, flex: "none", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start", borderRight: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                {row.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {sel && (
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: (sel[0] === 0 ? G.hr : G.rh) + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
    </div>
  );
}

const BAND = [
  { k: "Operaciones y proyectos", lvl: "2", mid: 36000 },
  { k: "Lead de traducción", lvl: "3", mid: 42000 },
  { k: "Ventas y cuentas", lvl: "2", mid: 34000 },
  { k: "Atención al cliente", lvl: "1", mid: 24000 },
  { k: "Marketing", lvl: "2", mid: 32000 },
];

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu primer equipo remoto: roles, salarios y estructura".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#pe-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="pe-ring" x1="0" x2="1">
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
        <h1 style={{ fontSize: 52 }}>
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
  const split = ease.inOut(prog(t, 10000, 11500));
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60 - split * 20} y={50} w={1160 - split * 520} h={500} url="whimsical.com" style={rise(inn(t, 0, 700), 40)}>
        <BoardShell title="Tilde · primer equipo">
          <div style={{ position: "absolute", left: 60, top: 20 }}>
            <OrgChart t={t} colors={1500} scale={1 - split * 0.45} hl={t > 5000 && t < 10000 ? 0 : undefined} />
          </div>
        </BoardShell>
      </AppWindow>
      {split > 0 && (
        <AppWindow x={700} y={50} w={540} h={500} url="docs.google.com/spreadsheets" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
          <Sheet
            title="Bandas · Tilde"
            widths={[150, 100, 100, 100]}
            head={["Rol", "Mínimo", "Punto medio", "Máximo"]}
            num={[1, 2, 3]}
            rows={BAND.map((b, i) => ({ cells: [b.k, n0(b.mid * 0.85), n0(b.mid), n0(b.mid * 1.15)], hl: t > 12000 + i * 300 && t < 12600 + i * 300 ? "#fff4dc" : undefined }))}
          />
        </AppWindow>
      )}
      <div style={{ position: "absolute", left: 60, top: 570, display: "flex", gap: 18, color: "#d4cffa", fontSize: 14, fontWeight: 600, ...rise(inn(t, 5600, 500)) }}>
        {([1, 2, 3] as const).map((p) => (
          <span key={p} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <i style={{ width: 12, height: 12, borderRadius: "50%", background: PHASE[p] }} /> Fase {p}
          </span>
        ))}
        <span style={{ color: "#ffcf7a" }}>Cifras de ejemplo</span>
      </div>
      <div className="axr-vs__rule" style={{ left: 760, bottom: 70, ...rise(inn(t, 16000, 500)) }}>
        <b>Con criterio</b>
        Cada oferta sale de una banda, no de una negociación a ciegas.
      </div>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <div className="axr-vs__tool" style={{ left: 330, width: 240, ...pop(inn(t, 3500, 600)) }}>
        <BoardGlyph size={64} />
        <b>Whimsical</b>
        <span>Inventario de tareas y organigrama</span>
        <small>Plan gratuito</small>
      </div>
      <div className="axr-vs__tool" style={{ left: 710, width: 240, ...pop(inn(t, 8500, 600)) }}>
        <SheetsGlyph size={64} />
        <b>Google Sheets</b>
        <span>Bandas salariales y presupuesto</span>
        <small>Gratis con tu cuenta de Google</small>
      </div>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path d="M590 360 C 630 320, 670 320, 700 360" stroke="rgba(255,207,122,.6)" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} style={{ opacity: inn(t, 9000, 500) }} />
      </svg>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <BoardGlyph size={34} />, title: "Whimsical (plan gratuito)", detail: "whimsical.com · puedes entrar con Google", at: 3000 },
    { icon: <SheetsGlyph size={34} />, title: "Google Sheets", detail: "Una hoja nueva en sheets.new", at: 6500 },
    {
      icon: (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <rect x="4" y="6" width="26" height="24" rx="4" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <path d="M4 13h26M11 3v6M23 3v6" stroke={AMBER} strokeWidth="2" />
        </svg>
      ),
      title: "Tu agenda del último mes",
      detail: "En qué se va tu tiempo, semana a semana",
      at: 9500,
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Abre esto</h3>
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
          [9200, [392, 356]],
          [9700, [392, 444]],
          [12500, [620, 560]],
        ]}
        clicks={[3000, 6700, 9700]}
      />
    </div>
  );
}

// ── 05 · Inventario ───────────────────────────────────────
function Inventario({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="whimsical.com" style={rise(inn(t, 0, 600), 30)}>
        <BoardShell title="Tilde · inventario de trabajo" tool={1}>
          <div style={{ position: "absolute", left: 80, top: 0, right: 0, bottom: 0 }}>
            {NOTES.map((n, i) => {
              const at = 6400 + i * 900;
              const p = inn(t, at, 400);
              if (p <= 0) return null;
              const [x, y] = scatter(i);
              return (
                <Sticky
                  key={n.k}
                  x={x}
                  y={y}
                  o={p}
                  style={{ transform: `rotate(${((i * 37) % 7) - 3}deg) scale(${0.8 + p * 0.2})` }}
                  text={
                    <>
                      {typed(n.k, t, at + 200, 40)}
                      {!typingDone(n.k, t, at + 200, 40) && <Caret t={t} color={INK} />}
                    </>
                  }
                />
              );
            })}
          </div>
        </BoardShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 90, top: 70, padding: "8px 14px", borderRadius: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 15, zIndex: 5, ...rise(inn(t, 600, 500)), opacity: 1 - prog(t, 5600, 6200) }}>
        Tilde · agencia de traducción online (caso inventado)
      </div>
      <div className="axr-vs__rule" style={{ left: 840, bottom: 90, ...rise(inn(t, 17000, 500)) }}>
        <b>Sin nombres</b>
        Si no está en una nota, nadie se va a encargar.
      </div>
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 06 · Áreas ────────────────────────────────────────────
function Areas({ t }: SceneProps) {
  const areaAt = [4500, 6500, 9500, 11500];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="whimsical.com" style={{ opacity: 1 }}>
        <BoardShell title="Tilde · inventario de trabajo">
          <div style={{ position: "absolute", left: 70, top: 0, right: 0, bottom: 0 }}>
            {AREAS.map((a, i) => {
              const p = inn(t, areaAt[i], 500);
              return (
                <div key={a} style={{ position: "absolute", left: 70 + i * 262, top: 20, width: 252, height: 300, borderRadius: 16, border: `2px dashed ${p > 0 ? WH : "transparent"}`, background: `rgba(123,63,242,${0.05 * p})`, opacity: p }}>
                  <b style={{ position: "absolute", left: 12, top: 12, color: WH, fontSize: 15 }}>{a}</b>
                </div>
              );
            })}
            {NOTES.map((n, i) => {
              const at = areaAt[n.a] + 200 + (i % 3) * 200;
              const k = ease.inOut(prog(t, at, at + 1100));
              const [sx, sy] = scatter(i);
              const [cx, cy] = clusterPos(i);
              return <Sticky key={n.k} x={sx + (cx - sx) * k} y={sy + (cy - sy) * k} text={n.k} style={{ transform: `rotate(${(1 - k) * (((i * 37) % 7) - 3)}deg)` }} />;
            })}
            {t > 14500 &&
              ROLES.map((r, i) => (
                <div key={r.k} style={{ position: "absolute", left: 80 + i * 262, top: 340, width: 232, padding: "12px 14px", borderRadius: 12, background: INK, color: "#fff", fontWeight: 700, fontSize: 14, ...pop(inn(t, 14500 + i * 400, 500)) }}>
                  <small style={{ display: "block", color: "#b9b2ff", fontWeight: 600 }}>1 área = 1 rol</small>
                  {r.k}
                </div>
              ))}
          </div>
        </BoardShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 90, bottom: 100, maxWidth: 520, ...rise(inn(t, 18500, 500)) }}>
        <b>La regla</b>
        Una persona puede cubrir dos roles. Un área no puede quedarse sin dueño.
      </div>
    </div>
  );
}

// ── 07 · Organigrama ──────────────────────────────────────
function Organigrama({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="whimsical.com" style={rise(inn(t, 0, 600), 30)}>
        <BoardShell title="Tilde · organigrama" tool={t > 14000 && t < 19000 ? 3 : t > 3500 ? 2 : 0}>
          <div style={{ position: "absolute", left: 70, top: 20 }}>
            <OrgChart t={t} at={3600} names={7800} lines={14200} colors={19800} />
          </div>
        </BoardShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 120, top: 540, display: "flex", gap: 18, fontSize: 14, fontWeight: 700, ...rise(inn(t, 19800, 500)) }}>
        {([
          [1, "ahora"],
          [2, "después"],
          [3, "más adelante"],
        ] as const).map(([p, k]) => (
          <span key={p} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: "#fff", boxShadow: "0 6px 16px rgba(0,0,0,.08)" }}>
            <i style={{ width: 12, height: 12, borderRadius: "50%", background: PHASE[p] }} /> Fase {p} · {k}
          </span>
        ))}
      </div>
      <Cursor
        t={t}
        path={[
          [2800, [700, 200]],
          [3600, [620, 200]],
          [7600, [270, 360]],
          [11500, [800, 360]],
          [14000, [620, 220]],
          [16500, [880, 300]],
          [19000, [400, 400]],
        ]}
        clicks={[3600, 7700, 14200]}
      />
    </div>
  );
}

// ── 08 · Fichas de rol ────────────────────────────────────
function Responsabilidades({ t }: SceneProps) {
  const lines = ROLE_CARD_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [600, 3600, 8600, 11200, 14200, 17200];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 30, top: 120, width: 520, height: 300, ...rise(inn(t, 0, 600), 20) }}>
        <OrgChart t={t} scale={0.47} hl={0} />
      </div>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M150 250 C 250 330, 420 330, 560 260" stroke={WH} strokeWidth="2.5" fill="none" strokeDasharray="6 6" opacity={inn(t, 700, 500)} />
      </svg>
      <div className="axr-vs__note" style={{ left: 560, top: 70, width: 680, ...rise(inn(t, 300, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Ficha de rol</span>
          <small>una por caja</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 50);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 50);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ gridTemplateColumns: "150px 1fr", fontSize: 16, background: i === 4 && t > 14000 && t < 19000 ? "#fff4dc" : undefined }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={WH} />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 60, bottom: 110, ...rise(inn(t, 14500, 500)) }}>
        <b>En remoto</b>
        Se mide por resultados, no por horas conectadas.
      </div>
      <Turn t={t} at={19500} min={10} />
    </div>
  );
}

// ── 09 · Bandas ───────────────────────────────────────────
function Bandas({ t }: SceneProps) {
  const F1 = "=D2*0,85";
  const F2 = "=D2*1,15";
  const midAt = BAND.map((_, i) => 4400 + i * 900);
  const c2 = t > 12400;
  const e2 = t > 15000;
  const down = prog(t, 16800, 18200);
  const rows: SRow[] = BAND.map((b, i) => {
    const mid = t > midAt[i] ? (t < midAt[i] + 600 ? typed(String(b.mid), t, midAt[i], 14) : n0(b.mid)) : "";
    const lowOk = (i === 0 && c2) || (i > 0 && down >= i / BAND.length);
    const highOk = (i === 0 && e2) || (i > 0 && down >= i / BAND.length);
    return { cells: [b.k, b.lvl, lowOk ? n0(b.mid * 0.85) : "", mid, highOk ? n0(b.mid * 1.15) : ""] };
  });
  let fxRef = "D2";
  let fx: ReactNode = "";
  let sel: [number, number] = [1, 3];
  if (t > 4000 && t < 10500) {
    const i = Math.min(BAND.length - 1, Math.max(0, Math.floor((t - 4400) / 900)));
    fxRef = `D${i + 2}`;
    sel = [i + 1, 3];
    fx = String(BAND[i].mid);
  } else if (t >= 10500 && t < 13000) {
    fxRef = "C2";
    sel = [1, 2];
    fx = (
      <>
        {typed(F1, t, 10800, 6)}
        <Caret t={t} color={BLUE} />
      </>
    );
  } else if (t >= 13000 && t < 16500) {
    fxRef = "E2";
    sel = [1, 4];
    fx = (
      <>
        {typed(F2, t, 13400, 6)}
        {t < 15000 && <Caret t={t} color={BLUE} />}
      </>
    );
  } else if (t >= 16500) {
    fxRef = "E2";
    sel = [1, 4];
    fx = F2;
  }
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={40} w={820} h={420} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <Sheet title="Bandas · Tilde" widths={[200, 70, 130, 130, 130]} head={["Rol", "Nivel", "Mínimo", "Punto medio", "Máximo"]} rows={rows} num={[2, 3, 4]} sel={sel} fxRef={fxRef} fx={fx} />
      </AppWindow>
      <div style={{ position: "absolute", left: 910, top: 60, width: 320, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", display: "grid", gap: 12, ...rise(inn(t, 10600, 600), 20) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Una banda</small>
        <svg width="276" height="90" viewBox="0 0 276 90" aria-hidden>
          <rect x="20" y="34" width="236" height="22" rx="11" fill="#eceaf6" />
          <rect x="20" y="34" width={236 * ease.out(prog(t, 11200, 15600))} height="22" rx="11" fill="#ffcf7a" />
          <line x1="138" y1="24" x2="138" y2="66" stroke={INK} strokeWidth="3" />
          <text x="20" y="84" fontSize="12" fill="#6c6880">−15 %</text>
          <text x="124" y="18" fontSize="12" fill={INK} fontWeight="700">medio</text>
          <text x="226" y="84" fontSize="12" fill="#6c6880">+15 %</text>
        </svg>
        <small style={{ color: "#6c6880" }}>El punto medio sale de tus datos de mercado. Anota la fuente.</small>
      </div>
      <div style={{ position: "absolute", left: 60, top: 480, padding: "8px 14px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontSize: 14, fontWeight: 700, ...pop(inn(t, 20500, 500)) }}>
        Cifras de ejemplo · fija las tuyas con datos de tu sector y tus países
      </div>
      <Keys t={t} at={12200} label="↵" x={470} y={560} />
      <Cursor
        t={t}
        path={[
          [16200, [800, 230]],
          [16700, [856, 218]],
          [18300, [856, 380]],
          [19500, [760, 470]],
        ]}
        clicks={[16800]}
        hidden={t < 16200 || t > 20000}
      />
    </div>
  );
}

// ── 10 · Zonas ────────────────────────────────────────────
function Zonas({ t }: SceneProps) {
  const zones: [string, number][] = [
    ["A", 1],
    ["B", 0.85],
    ["C", 0.7],
  ];
  const people = ["B", "A", "A", "C", "B"];
  const fxText = "=BUSCARV(F2;Zonas!A:B;2;FALSO)";
  const factorOn = (i: number) => t > 12800 + i * 350;
  const rows: SRow[] = BAND.map((b, i) => {
    const f = zones.find((z) => z[0] === people[i])![1];
    return {
      cells: [b.k, n0(b.mid), t > 6800 ? people[i] : "", factorOn(i) ? f.toFixed(2).replace(".", ",") : "", factorOn(i) ? n0(b.mid * f) : ""],
      hl: factorOn(i) && t < 13600 + i * 350 ? "#fff4dc" : undefined,
    };
  });
  const policy = t > 2600;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, display: "flex", gap: 14, ...rise(inn(t, 0, 500), 14) }}>
        {[
          ["Global", "Mismo salario en todas partes"],
          ["Por zona", "Ajustado al mercado de cada zona"],
        ].map(([k, d], i) => (
          <div key={k} style={{ width: 300, padding: "14px 18px", borderRadius: 14, background: "#fff", border: `2px solid ${policy && i === 1 ? AMBER : "#e1e0ea"}`, boxShadow: "0 12px 30px rgba(41,29,112,.1)" }}>
            <b style={{ fontSize: 17 }}>{k}</b>
            <div style={{ color: "#6c6880", fontSize: 14 }}>{d}</div>
          </div>
        ))}
        <span style={{ alignSelf: "center", padding: "6px 12px", borderRadius: 999, background: INK, color: "#fff", fontSize: 13, fontWeight: 700, ...pop(inn(t, 15500, 500)) }}>Las dos son válidas</span>
      </div>
      <AppWindow x={60} y={150} w={800} h={360} url="docs.google.com/spreadsheets" style={rise(inn(t, 400, 600), 30)}>
        <Sheet
          title="Bandas · Tilde"
          widths={[190, 120, 80, 120, 150]}
          head={["Rol", "Punto medio", "Zona", "Factor", "Medio ajustado"]}
          rows={rows}
          num={[1, 3, 4]}
          sel={t > 10500 ? [1, 3] : [1, 2]}
          fxRef={t > 10500 ? "G2" : "F2"}
          fx={
            t > 10500 ? (
              <>
                {typed(fxText, t, 10700, 16)}
                {t < 12700 && <Caret t={t} color={BLUE} />}
              </>
            ) : t > 6800 ? (
              "B"
            ) : (
              ""
            )
          }
        />
      </AppWindow>
      <AppWindow x={890} y={150} w={330} h={250} url="pestaña «Zonas»" style={rise(inn(t, 6000, 600), 30)}>
        <Sheet title="Zonas" widths={[120, 120]} head={["Zona", "Factor"]} rows={zones.map(([z, f]) => ({ cells: [z, f.toFixed(2).replace(".", ",")] }))} num={[1]} />
      </AppWindow>
      <Keys t={t} at={12600} label="↵" x={460} y={560} />
      <Turn t={t} at={18500} min={9} />
    </div>
  );
}

// ── 11 · Fases ────────────────────────────────────────────
function Fases({ t }: SceneProps) {
  const phases = [
    { p: 1 as const, k: "Meses 0–3", why: "Lo que hoy te quita más horas", roles: [0, 1], at: 3000 },
    { p: 2 as const, k: "Meses 3–6", why: "Lo que hace crecer los ingresos", roles: [2], at: 8500 },
    { p: 3 as const, k: "Meses 6–12", why: "Lo que hoy cubren freelancers", roles: [3], at: 12500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ color: INK, top: 40, ...rise(inn(t, 0)) }}>
        ¿A quién contratas <em>primero</em>?
      </h2>
      <div style={{ position: "absolute", left: 80, right: 80, top: 190, height: 6, borderRadius: 6, background: "#dcdbe8" }}>
        <i style={{ display: "block", height: "100%", width: `${ease.inOut(prog(t, 2600, 15000)) * 100}%`, background: `linear-gradient(90deg, ${PHASE[1]}, ${PHASE[2]}, ${PHASE[3]})`, borderRadius: 6 }} />
      </div>
      {phases.map((ph, i) => (
        <div key={ph.p} style={{ position: "absolute", left: 80 + i * 380, top: 220, width: 350, display: "grid", gap: 12, ...rise(inn(t, ph.at, 600), 20) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <i style={{ width: 18, height: 18, borderRadius: "50%", background: PHASE[ph.p] }} />
            <b style={{ fontSize: 22 }}>Fase {ph.p}</b>
            <small style={{ color: "#6c6880", fontSize: 15 }}>{ph.k}</small>
          </span>
          <small style={{ color: "#55546a", fontSize: 15 }}>{ph.why}</small>
          {ph.roles.map((r, j) => (
            <div key={r} style={{ padding: "16px 18px", borderRadius: 14, background: "#fff", borderLeft: `6px solid ${PHASE[ph.p]}`, boxShadow: "0 14px 34px rgba(41,29,112,.12)", fontWeight: 700, fontSize: 17, ...pop(inn(t, ph.at + 900 + j * 500, 500)) }}>
              {ROLES[r].k}
            </div>
          ))}
        </div>
      ))}
      <Turn t={t} at={16500} min={3} />
    </div>
  );
}

// ── 12 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Personas, no roles", bad: "«Lucas» · «Marta»", good: "Operaciones · Ventas", fix: "Una caja por rol" },
    { at: 8000, title: "Dos responsables", bad: "Ventas: 2 dueños", good: "Ventas: 1 dueño", fix: "Uno por área" },
    { at: 12500, title: "Sin banda", bad: "Cada sueldo, a ojo", good: "Mín · medio · máx", fix: "Oferta con criterio" },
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
              <p style={{ color: fixed > 0.5 ? INK : "#8a8597" }}>{fixed > 0.5 ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 13 · Masa salarial ────────────────────────────────────
function Presupuesto({ t }: SceneProps) {
  const parts = BAND.slice(0, 3);
  const sum = parts.reduce((a, b, i) => a + (t > 3800 + i * 900 ? b.mid : 0), 0);
  const revenue = 420000;
  const pct = t > 7800 ? (112000 / revenue) * ease.out(prog(t, 7800, 9800)) : 0;
  const R = 90;
  const C = 2 * Math.PI * R;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 80, width: 520, padding: "24px 28px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Roles de este año (fases 1 y 2)</span>
        {parts.map((b, i) => (
          <div key={b.k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px dashed #e4e2ef", ...rise(inn(t, 3800 + i * 900, 400), 8) }}>
            <span>{b.k}</span>
            <b style={{ fontVariantNumeric: "tabular-nums" }}>{n0(b.mid)} €</b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 12, borderTop: `2px solid ${INK}` }}>
          <b>Masa salarial</b>
          <b style={{ fontSize: 30, fontVariantNumeric: "tabular-nums" }}>{n0(sum)} €</b>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, color: "#6c6880", ...rise(inn(t, 7500, 400), 8) }}>
          <span>Ingresos previstos (ejemplo)</span>
          <b style={{ color: INK }}>{n0(revenue)} €</b>
        </div>
      </div>
      <div style={{ position: "absolute", left: 680, top: 90, width: 500, display: "grid", justifyItems: "center", gap: 10, ...rise(inn(t, 7600, 600), 20) }}>
        <svg width="240" height="240" viewBox="0 0 240 240" aria-hidden>
          <circle cx="120" cy="120" r={R} stroke="#eceaf6" strokeWidth="26" fill="none" />
          <circle cx="120" cy="120" r={R} stroke={AMBER} strokeWidth="26" fill="none" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 120 120)" strokeLinecap="round" />
          <text x="120" y="130" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK}>
            {(pct * 100).toFixed(1).replace(".", ",")} %
          </text>
          <text x="120" y="156" textAnchor="middle" fontSize="13" fill="#6c6880">
            de los ingresos
          </text>
        </svg>
        <code style={{ padding: "6px 12px", borderRadius: 8, background: "#fff", fontSize: 15 }}>=J2/J3</code>
      </div>
      <div style={{ position: "absolute", left: 680, top: 440, width: 500, padding: "16px 20px", borderRadius: 16, background: INK, color: "#fff", fontSize: 16, lineHeight: 1.4, ...rise(inn(t, 11500, 500)) }}>
        <b style={{ color: "#ffcf7a" }}>Salario ≠ coste.</b> El coste de empleador de cada país se suma aparte: usa la calculadora del challenge 16.
      </div>
      <Turn t={t} at={16000} min={4} />
    </div>
  );
}

// ── 14 · Prueba final ─────────────────────────────────────
function Prueba({ t }: SceneProps) {
  const b = BAND[0];
  const lo = b.mid * 0.85;
  const hi = b.mid * 1.15;
  const ask = 44000;
  const scaleX = (v: number) => 40 + ((v - 26000) / (48000 - 26000)) * 440;
  const m = ease.out(prog(t, 4000, 6000));
  const flag = t > 9000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 60, width: 560, padding: "22px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Candidatura de prueba</span>
        <h3 style={{ margin: "6px 0 4px", fontSize: 24 }}>Operaciones y proyectos</h3>
        <small style={{ color: "#6c6880" }}>Pide {n0(ask)} € · banda de ejemplo {n0(lo)}–{n0(hi)} €</small>
        <svg width="520" height="130" viewBox="0 0 520 130" style={{ marginTop: 10 }} aria-hidden>
          <rect x="40" y="56" width="440" height="14" rx="7" fill="#eceaf6" />
          <rect x={scaleX(lo)} y="50" width={scaleX(hi) - scaleX(lo)} height="26" rx="13" fill="#ffcf7a" opacity={inn(t, 1200, 500)} />
          <line x1={scaleX(b.mid)} y1="40" x2={scaleX(b.mid)} y2="86" stroke={INK} strokeWidth="3" opacity={inn(t, 1600, 400)} />
          <text x={scaleX(lo)} y="104" fontSize="12" fill="#6c6880" textAnchor="middle">{n0(lo)}</text>
          <text x={scaleX(hi)} y="104" fontSize="12" fill="#6c6880" textAnchor="middle">{n0(hi)}</text>
          <g transform={`translate(${scaleX(26000 + (ask - 26000) * m)} 0)`} opacity={inn(t, 3600, 300)}>
            <path d="M0 46 L-8 30 H8 Z" fill={flag ? "#e4462f" : INK} />
            <text x="0" y="22" fontSize="13" fontWeight="800" textAnchor="middle" fill={flag ? "#b3261e" : INK}>
              {n0(ask)}
            </text>
          </g>
        </svg>
        {flag && (
          <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "12px 14px", borderRadius: 12, background: "#fdecea", color: "#b3261e", fontWeight: 800, ...pop(inn(t, 9000, 500)) }}>
            Fuera de banda · +{n0(ask - hi)} € sobre el máximo
          </div>
        )}
        <div style={{ marginTop: 10, color: "#55546a", fontSize: 15, ...rise(inn(t, 11000, 500)) }}>Respuesta: ofrecer dentro de la banda o revisar el nivel del rol, con motivos.</div>
      </div>
      <div style={{ position: "absolute", left: 640, top: 80, width: 600, height: 300, ...rise(inn(t, 14000, 600), 20) }}>
        <OrgChart t={t} scale={0.55} owners={14600} />
      </div>
      <div style={{ position: "absolute", left: 680, top: 470, padding: "14px 24px", borderRadius: 999, background: INK, color: "#fff", fontSize: 22, fontWeight: 800, ...pop(inn(t, 18500, 600)) }}>Estructura · roles · salarios ✓</div>
      <Toast t={t} at={9200} until={12800} x={660} y={30}>
        Formato condicional: petición {">"} máximo
      </Toast>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Organigrama, fichas de rol y bandas salariales" },
    { n: "02", k: "Plantilla", v: "Ficha de rol, fórmulas de bandas y orden de contratación" },
    { n: "03", k: "Checklist", v: "Inventario, roles, bandas, zonas, fases y masa salarial" },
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
          <b>Crea tu sistema de gestión de una empresa remota →</b>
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
  inventario: Inventario,
  areas: Areas,
  organigrama: Organigrama,
  responsabilidades: Responsabilidades,
  bandas: Bandas,
  zonas: Zonas,
  fases: Fases,
  errores: Errores,
  presupuesto: Presupuesto,
  prueba: Prueba,
  cierre: Cierre,
};
