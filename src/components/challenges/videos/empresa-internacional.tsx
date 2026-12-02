"use client";

import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CRITERIA, PERFIL_EXAMPLE } from "@/lib/challenges/videos/empresa-internacional";

// ══════════════════════════════════════════════════════════
//  Challenge 19 · Abre tu empresa internacional: elige el país adecuado
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/empresa-internacional.ts.
//
//  ChatGPT y Google Sheets se dibujan con trazo propio y genérico. Las
//  respuestas de la IA se pintan como texto «en gris» a propósito: no se
//  enseña ni un dato fiscal o legal concreto, sólo el método. Las
//  puntuaciones son las del caso inventado.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const BLUE = "#1a73e8";
const CHAT = "#10a37f";

const COUNTRIES = ["España", "Estonia", "Irlanda", "EE. UU."];
const SCORES: number[][] = [
  [3, 3, 4, 5, 4, 3],
  [3, 4, 4, 3, 3, 5],
  [3, 2, 4, 4, 4, 3],
  [2, 4, 3, 4, 5, 4],
];
const W_BASE = CRITERIA.map((c) => c.w as number);
const W_ALT = [15, 15, 15, 20, 25, 10];

function total(ci: number, w: number[]): number {
  return SCORES[ci].reduce((a, s, i) => a + s * w[i], 0) / 100;
}

function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ── Iconos propios ────────────────────────────────────────
function ChatGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M8 8h24a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H18l-7 6v-6H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#e7f6f1" stroke={CHAT} strokeWidth="2" />
      <path d="M20 12l1.6 4.4L26 18l-4.4 1.6L20 24l-1.6-4.4L14 18l4.4-1.6z" fill={CHAT} />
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

/** Una línea de texto «en gris»: la IA ha escrito algo que hay que leer, no un dato. */
function Bar({ w, c = "#dcdbe8" }: { w: number | string; c?: string }) {
  return <i style={{ display: "block", width: w, height: 8, borderRadius: 6, background: c }} />;
}

function Verify() {
  return <span style={{ padding: "2px 8px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontWeight: 800, fontSize: 11 }}>(verificar)</span>;
}

// ── ChatGPT (recreación genérica) ─────────────────────────
function ChatShell({ children, input, focus }: { children: ReactNode; input: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK }}>
      <aside style={{ width: 200, flex: "none", padding: "16px 14px", background: "#f9f9f9", display: "grid", alignContent: "start", gap: 10 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 13 }}>
          <ChatGlyph size={22} /> Nuevo chat
        </span>
        <small style={{ color: "#8a8597", marginTop: 8 }}>Hoy</small>
        <Bar w="80%" />
        <Bar w="60%" />
        <Bar w="70%" />
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", padding: "0 20px", fontWeight: 600, color: "#55546a" }}>ChatGPT</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "4px 56px", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
        <div style={{ margin: "0 56px 18px", minHeight: 48, padding: "12px 18px", borderRadius: 24, border: `1.5px solid ${focus ? CHAT : "#e3e3e8"}`, boxShadow: "0 4px 14px rgba(0,0,0,.06)", fontSize: 13.5, lineHeight: 1.4 }}>{input}</div>
      </div>
    </div>
  );
}

function UserMsg({ children, p }: { children: ReactNode; p: number }) {
  return <div style={{ alignSelf: "flex-end", maxWidth: "72%", padding: "10px 16px", borderRadius: 18, background: "#f1f1f4", fontSize: 13.5, lineHeight: 1.45, ...rise(p, 8) }}>{children}</div>;
}

// ── Hoja de cálculo genérica ──────────────────────────────
const G = { tb: 46, fx: 32, ch: 24, hr: 40, rh: 36, rn: 40 } as const;
const LETTERS = "ABCDEFGH";
type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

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
          <div key={r} style={{ display: "flex", height: r === 0 ? G.hr : G.rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? "#fdf6e3" : row.hl ? "#fff4dc" : "#fff", fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: G.rn, flex: "none", textAlign: "center", alignSelf: "center", color: "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + 1}</div>
            {widths.map((w, c) => (
              <div key={c} style={{ width: w, flex: "none", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: num.includes(c) && r > 0 ? "center" : "flex-start", borderRight: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap", background: row.bg?.[c], transition: "background .3s", fontVariantNumeric: "tabular-nums" }}>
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

const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];
const MW = [250, 60, 96, 96, 96, 96];

/** La matriz: `shown(ci, ri)` decide si una puntuación ya está escrita. */
function matrixRows({ t, w, shown, heat, totals, ranks, hlRow, dragAt }: { t: number; w: number[]; shown: (ci: number, ri: number) => boolean; heat: number; totals?: number; ranks?: number; hlRow?: number; dragAt?: number }): SRow[] {
  const rows: SRow[] = CRITERIA.map((c, ri) => ({
    cells: [c.k, String(w[ri]), ...COUNTRIES.map((_, ci) => (shown(ci, ri) ? String(SCORES[ci][ri]) : ""))],
    bg: [undefined, undefined, ...COUNTRIES.map((_, ci) => (shown(ci, ri) && heat > 0 ? HEAT[SCORES[ci][ri]] : undefined))],
    hl: hlRow === ri,
  }));
  const tot = COUNTRIES.map((_, ci) => total(ci, w));
  const order = [...tot].sort((a, b) => b - a);
  rows.push({
    cells: ["Puntuación", String(w.reduce((a, b) => a + b, 0)), ...COUNTRIES.map((_, ci) => (totals !== undefined && t > (dragAt !== undefined && ci > 0 ? dragAt + (ci - 1) * 450 : totals + ci * 450) ? dec(tot[ci]) : ""))],
    bold: true,
  });
  rows.push({
    cells: ["Puesto", "", ...COUNTRIES.map((_, ci) => (ranks !== undefined && t > ranks ? `${order.indexOf(tot[ci]) + 1}.º` : ""))],
    bold: true,
    bg: [undefined, undefined, ...COUNTRIES.map((_, ci) => (ranks !== undefined && t > ranks && order.indexOf(tot[ci]) === 0 ? "#dcefd9" : undefined))],
  });
  return rows;
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Abre tu empresa internacional: elige el país adecuado".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ei-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ei-ring" x1="0" x2="1">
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
        <h1 style={{ fontSize: 54 }}>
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
  const rows = matrixRows({ t, w: W_BASE, shown: (ci, ri) => t > 600 + (ci * 6 + ri) * 60, heat: 1, totals: 5800, ranks: 7800 });
  const qs = ["¿Dónde tributaría la sociedad?", "¿Qué obligaciones tiene cada persona socia?", "¿Qué banco y en cuánto tiempo?", "¿Coste anual total?"];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={50} w={800} h={470} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 700), 40)}>
        <Sheet title="Matriz de país · Nómada Code" widths={MW} head={["Criterio", "Peso", ...COUNTRIES]} rows={rows} num={[1, 2, 3, 4, 5]} sel={t > 5800 ? [7, 2] : undefined} fxRef={t > 5800 ? "C8" : ""} fx={t > 5800 ? "=SUMAPRODUCTO($B$2:$B$7;C2:C7)/100" : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 880, top: 70, width: 350, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.35)", display: "grid", gap: 8, ...rise(inn(t, 11000, 600), 30) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ChatGlyph size={28} />
          <b style={{ fontSize: 17 }}>Preguntas para la asesoría</b>
        </span>
        {qs.map((q, i) => (
          <div key={q} style={{ display: "flex", gap: 8, padding: "8px 10px", borderRadius: 10, background: "#f7f6fb", fontSize: 14, ...rise(inn(t, 11600 + i * 400, 400), 8) }}>
            <b style={{ color: AMBER }}>{i + 1}</b>
            {q}
          </div>
        ))}
        <small style={{ color: "#6c6880" }}>…y 6 más</small>
      </div>
      <div style={{ position: "absolute", left: 50, top: 548, padding: "10px 16px", borderRadius: 12, background: "#ffb547", color: INK, fontWeight: 800, ...rise(inn(t, 15500, 500)) }}>
        No es una recomendación de país: es el método para llegar a la tuya
      </div>
      <Spot t={t} at={5600} until={10400} x={370} y={384} w={410} h={76} r={6} />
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
        <ChatGlyph size={64} />
        <b>ChatGPT</b>
        <span>Investigar rápido y preparar preguntas</span>
        <small>Plan gratuito</small>
      </div>
      <div className="axr-vs__tool" style={{ left: 710, width: 240, ...pop(inn(t, 9000, 600)) }}>
        <SheetsGlyph size={64} />
        <b>Google Sheets</b>
        <span>La matriz y las cuentas</span>
        <small>Gratis con tu cuenta de Google</small>
      </div>
      <div style={{ position: "absolute", left: 330, top: 520, width: 240, textAlign: "center", padding: "8px 10px", borderRadius: 10, background: "rgba(255,181,71,.14)", border: "1px solid rgba(255,181,71,.4)", color: "#ffcf7a", fontWeight: 700, fontSize: 14, ...rise(inn(t, 6200, 500)) }}>
        Nunca para decidir por ti
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <SheetsGlyph size={34} />, title: "Cuenta de Google", detail: "Para la matriz en sheets.new", at: 3000 },
    { icon: <ChatGlyph size={34} />, title: "ChatGPT", detail: "chatgpt.com · la cuenta gratuita basta", at: 6000 },
    {
      icon: (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <circle cx="17" cy="17" r="13" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <path d="M4 17h26M17 4c-5 5-5 21 0 26M17 4c5 5 5 21 0 26" stroke={AMBER} strokeWidth="1.6" fill="none" />
        </svg>
      ),
      title: "3–4 países candidatos",
      detail: "Si dudas, incluye el tuyo",
      at: 9500,
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten esto abierto</h3>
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
          [5700, [392, 268]],
          [6200, [392, 356]],
          [9200, [392, 356]],
          [9700, [392, 444]],
          [12500, [620, 560]],
        ]}
        clicks={[3000, 6200, 9700]}
      />
    </div>
  );
}

// ── 05 · El perfil ────────────────────────────────────────
function Necesidades({ t }: SceneProps) {
  const lines = PERFIL_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [5200, 8000, 9800, 11800, 13400, 15200];
  const pins = [
    { name: "Persona socia · Valencia", xy: [339, 109] as [number, number], at: 5400, tone: INK },
    { name: "Persona socia · CDMX", xy: [81, 196] as [number, number], at: 6400, tone: INK },
    { name: "Clientes · Europa", xy: [401, 63] as [number, number], at: 8400, tone: AMBER },
    { name: "Clientes · EE. UU.", xy: [110, 112] as [number, number], at: 9000, tone: AMBER },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ left: 50, top: 90, width: 640, ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Perfil · Nómada Code</span>
          <small>caso inventado</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 46);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 46);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ gridTemplateColumns: "170px 1fr", fontSize: 16, background: i === 1 && t > 17500 ? "#fff4dc" : undefined }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={AMBER} />}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 730, top: 130, width: 500, height: 320, borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.18)", overflow: "hidden", ...rise(inn(t, 4800, 600), 24) }}>
        <svg width="500" height="320" viewBox="0 0 500 320" aria-hidden>
          <defs>
            <pattern id="ei-dots" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#d9d6ea" />
            </pattern>
          </defs>
          <rect width="500" height="320" fill="url(#ei-dots)" />
          <path d={`M81 196 Q 210 40 339 109`} stroke={INK} strokeWidth="2" strokeDasharray="6 6" fill="none" opacity={inn(t, 7000, 600)} />
          {pins.map((p) => {
            const k = inn(t, p.at, 600);
            return (
              <g key={p.name} opacity={k}>
                <circle cx={p.xy[0]} cy={p.xy[1]} r={p.tone === AMBER ? 14 * k : 7} fill={p.tone} opacity={p.tone === AMBER ? 0.35 : 1} />
                <circle cx={p.xy[0]} cy={p.xy[1]} r="5" fill={p.tone} />
                <text x={p.xy[0] + 12} y={p.xy[1] + (p.name.includes("EE.") ? -12 : 18)} fontSize="12.5" fontWeight="700" fill={INK}>
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="axr-vs__rule" style={{ left: 730, bottom: 110, maxWidth: 500, ...rise(inn(t, 17500, 500)) }}>
        <b>Importa tanto como el país</b>
        Dónde vivís y desde dónde decidís.
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 06 · Criterios y pesos ────────────────────────────────
function Criterios({ t }: SceneProps) {
  const sum = CRITERIA.reduce((a, c, i) => a + Math.round(c.w * ease.out(prog(t, 10500 + i * 350, 11500 + i * 350))), 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 140, top: 60, width: 1000, padding: "26px 32px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}>Criterios y pesos</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: sum === 100 ? "#0b7a6b" : "#6c6880" }}>
            Total: {sum} / 100 {sum === 100 ? "✓" : ""}
          </span>
        </div>
        <div style={{ display: "grid", gap: 14, marginTop: 20 }}>
          {CRITERIA.map((c, i) => {
            const p = inn(t, 4000 + i * 900, 500);
            const w = c.w * ease.out(prog(t, 10500 + i * 350, 11500 + i * 350));
            const hl = (i === 0 || i === 3) && t > 14500;
            return (
              <div key={c.k} style={{ display: "grid", gridTemplateColumns: "340px 1fr 60px", alignItems: "center", gap: 18, padding: "8px 12px", borderRadius: 12, background: hl ? "#fff4dc" : undefined, ...rise(p, 10) }}>
                <b style={{ fontSize: 17 }}>{c.k}</b>
                <div style={{ position: "relative", height: 12, borderRadius: 999, background: "#eceaf6" }}>
                  <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(w / 30) * 100}%`, borderRadius: 999, background: AMBER }} />
                  <i style={{ position: "absolute", left: `calc(${(w / 30) * 100}% - 10px)`, top: -5, width: 22, height: 22, borderRadius: "50%", background: "#fff", border: `3px solid ${AMBER}` }} />
                </div>
                <b style={{ fontSize: 20, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{Math.round(w)}</b>
              </div>
            );
          })}
        </div>
      </div>
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 07 · ChatGPT investiga ────────────────────────────────
function ChatgptInvestiga({ t }: SceneProps) {
  const prompt =
    "Actúa como analista de expansión internacional. No me des asesoramiento legal ni fiscal: quiero un resumen para preparar una reunión con una asesoría. Compara España, Estonia, Irlanda y EE. UU. (LLC)… Para cada criterio dame: lo que hay que saber, qué depende de mi situación personal y la fuente oficial. Si no estás seguro de un dato, dilo.";
  const sent = t > 18800;
  const txt = typed(prompt, t, 2200, 26);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4600, [640, 360, 1]],
          [6000, [660, 520, 1.5]],
          [18000, [660, 520, 1.5]],
          [19200, [640, 360, 1]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
          <ChatShell
            focus={t > 1800 && !sent}
            input={
              sent || !txt ? (
                <span style={{ color: "#8a8597" }}>Pregunta lo que quieras</span>
              ) : (
                <span>
                  {txt.length > 260 ? `…${txt.slice(-260)}` : txt}
                  <Caret t={t} color={CHAT} />
                </span>
              )
            }
          >
            {!sent && (
              <div style={{ margin: "120px auto 0", fontSize: 28, fontWeight: 600, color: "#55546a", opacity: 1 - prog(t, 1800, 2400) }}>¿En qué puedo ayudarte?</div>
            )}
            {sent && (
              <>
                <UserMsg p={inn(t, 19000, 400)}>Actúa como analista de expansión internacional. No me des asesoramiento legal ni fiscal…</UserMsg>
                <div style={{ display: "flex", gap: 10, ...rise(inn(t, 19600, 400), 8) }}>
                  <ChatGlyph size={24} />
                  <div style={{ flex: 1, display: "grid", gap: 8 }}>
                    <span style={{ fontSize: 13.5 }}>{typed("Aquí tienes un resumen para preparar tu reunión. No sustituye a una asesoría.", t, 19800, 70)}</span>
                    <div style={{ display: "grid", gridTemplateColumns: "170px repeat(4, 1fr)", border: "1px solid #ececf3", borderRadius: 10, overflow: "hidden", fontSize: 12 }}>
                      {["Criterio", ...COUNTRIES].map((h) => (
                        <b key={h} style={{ padding: "7px 10px", background: "#f7f7fa" }}>
                          {h}
                        </b>
                      ))}
                      {CRITERIA.map((c, ri) => (
                        <div key={c.k} style={{ display: "contents" }}>
                          <span style={{ padding: "8px 10px", borderTop: "1px solid #ececf3", opacity: inn(t, 21000 + ri * 450, 300) }}>{c.k.split(" ")[0]}</span>
                          {COUNTRIES.map((k, ci) => (
                            <span key={k} style={{ padding: "8px 10px", borderTop: "1px solid #ececf3", display: "grid", gap: 4, opacity: inn(t, 21000 + ri * 450 + ci * 80, 300) }}>
                              <Bar w={`${60 + ((ri * 7 + ci * 13) % 35)}%`} />
                              {(ri + ci) % 4 === 1 ? <Verify /> : <Bar w="40%" c="#e9e8f0" />}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </ChatShell>
        </AppWindow>
      </Camera>
      <Spot t={t} at={11800} until={17200} x={300} y={540} w={680} h={60} r={20} />
      <Toast t={t} at={17600} until={20800} x={760} y={60}>
        «Si no estás seguro de un dato, dilo.»
      </Toast>
      <Keys t={t} at={18400} label="↵" x={640} y={640} />
    </div>
  );
}

// ── 08 · Verificar ────────────────────────────────────────
function Verificar({ t }: SceneProps) {
  const rows = [
    { c: "España · Fiscalidad", src: "Agencia tributaria", at: 4200, ok: true },
    { c: "Estonia · Estructura", src: "Registro mercantil", at: 5600, ok: true },
    { c: "Irlanda · Banca", src: "Web del banco", at: 7000, ok: true },
    { c: "EE. UU. · Fiscalidad", src: "Sin fuente clara", at: 9600, ok: false },
    { c: "España · Dirección efectiva", src: "Depende de tu caso", at: 11000, ok: false },
  ];
  const qCount = rows.filter((r) => !r.ok && t > r.at + 1400).length;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 60, width: 800, padding: "22px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Verificación</span>
        <div style={{ display: "grid", gridTemplateColumns: "230px 1fr 190px 120px", gap: 0, marginTop: 12, fontSize: 14 }}>
          {["Dato", "Lo que dice la IA", "Fuente", "Estado"].map((h) => (
            <b key={h} style={{ padding: "8px 10px", background: "#f7f6fb", color: "#55546a", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {h}
            </b>
          ))}
          {rows.map((r) => {
            const p = inn(t, r.at, 400);
            const done = t > r.at + 1400;
            return (
              <div key={r.c} style={{ display: "contents" }}>
                <span style={{ padding: "13px 10px", borderTop: "1px solid #efeef5", fontWeight: 700, opacity: p }}>{r.c}</span>
                <span style={{ padding: "13px 10px", borderTop: "1px solid #efeef5", display: "grid", gap: 5, alignContent: "center", opacity: p }}>
                  <Bar w="90%" />
                  <Bar w="60%" />
                </span>
                <span style={{ padding: "13px 10px", borderTop: "1px solid #efeef5", color: r.ok ? INK : "#8a5300", opacity: inn(t, r.at + 700, 400) }}>{r.src}</span>
                <span style={{ padding: "13px 10px", borderTop: "1px solid #efeef5", opacity: inn(t, r.at + 1400, 400) }}>
                  {done && (r.ok ? <b style={{ color: "#0b7a6b" }}>✓ 2 dic. 2026</b> : <b style={{ color: "#8a5300" }}>→ Pregunta</b>)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 890, top: 80, width: 340, padding: "20px 22px", borderRadius: 20, background: INK, color: "#fff", display: "grid", gap: 10, ...rise(inn(t, 9500, 600), 20) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Para la asesoría</small>
        <b style={{ fontSize: 44 }}>{qCount}</b>
        <span style={{ color: "#d4cffa" }}>preguntas añadidas desde la verificación</span>
      </div>
      <div className="axr-vs__rule" style={{ left: 890, bottom: 140, maxWidth: 340, ...rise(inn(t, 14500, 500)) }}>
        <b>Con fecha</b>
        Lo que vale hoy puede no valer el año que viene.
      </div>
      <Turn t={t} at={18500} min={12} />
    </div>
  );
}

// ── 09 · La matriz ────────────────────────────────────────
function Matriz({ t }: SceneProps) {
  const headAt = 3600;
  const scoreAt = (ci: number, ri: number) => 9200 + ci * 1300 + ri * 180;
  const heat = inn(t, 15000, 800);
  const rows = matrixRows({ t, w: W_BASE, shown: (ci, ri) => t > scoreAt(ci, ri), heat });
  const visibleRows = rows.map((r, i) => (t > headAt + i * 250 ? r : { cells: [] }));
  const cur = COUNTRIES.findIndex((_, ci) => t > scoreAt(ci, 0) && t < scoreAt(ci, 5) + 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={140} y={40} w={1000} h={470} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="Matriz de país · Nómada Code"
          widths={[300, 70, 130, 130, 130, 130]}
          head={t > headAt ? ["Criterio", "Peso", ...COUNTRIES] : ["", "", "", "", "", ""]}
          rows={visibleRows.slice(0, 6)}
          num={[1, 2, 3, 4, 5]}
          sel={cur >= 0 ? [Math.min(6, Math.max(1, Math.floor((t - scoreAt(cur, 0)) / 180) + 1)), cur + 2] : undefined}
          fxRef={cur >= 0 ? `${LETTERS[cur + 2]}2` : ""}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 140, top: 530, display: "flex", gap: 6, alignItems: "center", ...rise(inn(t, 15200, 500)) }}>
        <small style={{ fontWeight: 700, marginRight: 8 }}>Formato condicional · escala de colores</small>
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} style={{ width: 34, height: 26, borderRadius: 6, background: HEAT[s], display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>
            {s}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 820, top: 532, padding: "6px 14px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontWeight: 700, fontSize: 14, ...pop(inn(t, 19500, 500)) }}>
        Puntuaciones del caso inventado
      </div>
    </div>
  );
}

// ── 10 · SUMAPRODUCTO ─────────────────────────────────────
function Sumaproducto({ t }: SceneProps) {
  const F = "=SUMAPRODUCTO($B$2:$B$7;C2:C7)/100";
  const typedF = typed(F, t, 3200, 9);
  const first = t > 7400;
  const rows = matrixRows({ t, w: W_BASE, shown: () => true, heat: 1, totals: first ? 7400 : 999999, ranks: 12400, dragAt: 9000 });
  if (t > 3200 && !first) rows[6].cells[2] = <span style={{ color: BLUE, fontSize: 11 }}>{typedF}</span>;
  const tot = COUNTRIES.map((_, ci) => total(ci, W_BASE));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={780} h={500} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="Matriz de país · Nómada Code"
          widths={MW}
          head={["Criterio", "Peso", ...COUNTRIES]}
          rows={rows}
          num={[1, 2, 3, 4, 5]}
          sel={[7, t > 8600 ? Math.min(5, 2 + Math.floor((t - 8600) / 450)) : 2]}
          fxRef={t > 8600 ? `${LETTERS[Math.min(5, 2 + Math.floor((t - 8600) / 450))]}8` : "C8"}
          fx={
            first ? (
              F
            ) : (
              <>
                {typedF}
                {t > 3200 && <Caret t={t} color={BLUE} />}
              </>
            )
          }
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 860, top: 60, width: 370, padding: "20px 24px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", display: "grid", gap: 12, ...rise(inn(t, 8800, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Nota final (caso inventado)</span>
        {COUNTRIES.map((c, ci) => {
          const w = (tot[ci] / 5) * 100 * ease.out(prog(t, 9000 + ci * 450, 10400 + ci * 450));
          const win = t > 12400 && ci === 0;
          return (
            <div key={c} style={{ display: "grid", gridTemplateColumns: "80px 1fr 50px", alignItems: "center", gap: 10 }}>
              <b>{c}</b>
              <div style={{ height: 16, borderRadius: 999, background: "#eceaf6", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${w}%`, background: win ? "#22a06b" : AMBER, transition: "background .3s" }} />
              </div>
              <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{t > 10400 + ci * 450 ? dec(tot[ci]) : ""}</b>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 860, top: 330, width: 370, padding: "16px 20px", borderRadius: 16, background: INK, color: "#fff", fontSize: 17, fontWeight: 600, lineHeight: 1.4, ...rise(inn(t, 12800, 500)) }}>
        <b style={{ color: "#ffcf7a" }}>En el caso gana España.</b> A veces la respuesta es tu propio país.
      </div>
      <Keys t={t} at={7200} label="↵" x={440} y={600} />
      <Turn t={t} at={17500} min={8} />
    </div>
  );
}

// ── 11 · Sensibilidad ─────────────────────────────────────
function Sensibilidad({ t }: SceneProps) {
  const k = ease.inOut(prog(t, 3600, 7000));
  const w = W_BASE.map((b, i) => Math.round(b + (W_ALT[i] - b) * k));
  const tot = COUNTRIES.map((_, ci) => total(ci, w));
  const tie = t > 8000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 70, width: 560, padding: "22px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", display: "grid", gap: 12, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Pesos</span>
        {CRITERIA.map((c, i) => {
          const moving = i === 0 || i === 4;
          return (
            <div key={c.k} style={{ display: "grid", gridTemplateColumns: "300px 1fr 40px", alignItems: "center", gap: 12, padding: "4px 8px", borderRadius: 10, background: moving && t > 3000 ? "#fff4dc" : undefined }}>
              <span style={{ fontWeight: 600 }}>{c.k}</span>
              <div style={{ height: 10, borderRadius: 999, background: "#eceaf6" }}>
                <i style={{ display: "block", height: "100%", width: `${(w[i] / 30) * 100}%`, borderRadius: 999, background: moving ? AMBER : "#b9b5cf" }} />
              </div>
              <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{w[i]}</b>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 660, top: 70, width: 560, padding: "22px 26px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", display: "grid", gap: 14, ...rise(inn(t, 300, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Nota final</span>
        {COUNTRIES.map((c, ci) => {
          const lead = tot[ci] >= Math.max(...tot) - 0.001;
          return (
            <div key={c} style={{ display: "grid", gridTemplateColumns: "90px 1fr 56px", alignItems: "center", gap: 10 }}>
              <b>{c}</b>
              <div style={{ height: 18, borderRadius: 999, background: "#eceaf6", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${(tot[ci] / 5) * 100}%`, background: lead ? "#22a06b" : AMBER }} />
              </div>
              <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{dec(tot[ci])}</b>
            </div>
          );
        })}
        {tie && <div style={{ padding: "10px 14px", borderRadius: 12, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 800, ...pop(inn(t, 8000, 500)) }}>Empate: España y EE. UU. (LLC)</div>}
      </div>
      <div className="axr-vs__rule" style={{ left: 660, bottom: 100, maxWidth: 560, ...rise(inn(t, 12000, 500)) }}>
        <b>Cómo leerlo</b>
        {t < 16500 ? "Si el ganador cambia con un pequeño ajuste, la decisión está ajustada: pregunta más." : "Si aguanta, tienes una decisión sólida."}
      </div>
      <Cursor
        t={t}
        path={[
          [2600, [600, 640]],
          [3500, [380, 150]],
          [7000, [480, 330]],
          [8500, [560, 560]],
        ]}
        clicks={[3600]}
        hidden={t > 9000}
      />
    </div>
  );
}

// ── 12 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Sólo el impuesto", bad: "«El de menos impuestos»", good: "Seis criterios con peso", fix: "Decide con todo" },
    { at: 8000, title: "Olvidar dónde vives", bad: "Sólo el país del registro", good: "Residencia y dirección", fix: "Pregunta a la asesoría" },
    { at: 12500, title: "Coste del año 1", bad: "Sólo la constitución", good: "Banca + gestoría + cuentas", fix: "Coste anual real" },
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
      <div style={{ position: "absolute", left: 0, right: 0, top: 580, textAlign: "center", color: "#d4cffa", fontSize: 18, fontWeight: 600, ...rise(inn(t, 17000, 500)) }}>
        Tu matriz ya tiene los tres en cuenta.
      </div>
    </div>
  );
}

// ── 13 · Preguntas para la asesoría ───────────────────────
const QUESTIONS = [
  "¿Dónde tributaría la sociedad si la dirigimos desde Valencia y Ciudad de México?",
  "¿Qué obligaciones tiene cada persona socia en su país de residencia?",
  "¿Qué cuenta bancaria podemos abrir y en cuánto tiempo?",
  "¿Qué declaraciones y cuentas anuales hay que presentar?",
  "¿Cuál es el coste anual total de mantenerla?",
  "¿Cómo facturamos a clientes de la UE y de EE. UU.?",
  "¿Cómo pagamos a contractors en Latinoamérica?",
  "¿Qué pasa si una persona socia cambia de país?",
];

function Asesor({ t }: SceneProps) {
  const prompt = "Prepara 10 preguntas para una asesoría internacional sobre abrir la sociedad en España. Las personas socias viven en Valencia y Ciudad de México…";
  const sent = t > 8600;
  const txt = typed(prompt, t, 4200, 34);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell
          focus={t > 4000 && !sent}
          input={
            sent || !txt ? (
              <span style={{ color: "#8a8597" }}>Pregunta lo que quieras</span>
            ) : (
              <span>
                {txt}
                <Caret t={t} color={CHAT} />
              </span>
            )
          }
        >
          <UserMsg p={1}>Actúa como analista de expansión internacional…</UserMsg>
          {sent && (
            <>
              <UserMsg p={inn(t, 8800, 400)}>Prepara 10 preguntas para una asesoría internacional sobre abrir la sociedad en España…</UserMsg>
              <div style={{ display: "flex", gap: 10, ...rise(inn(t, 9200, 400), 8) }}>
                <ChatGlyph size={24} />
                <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6, fontSize: 14 }}>
                  {QUESTIONS.map((q, i) => (
                    <li key={q} style={{ opacity: inn(t, 9500 + i * 500, 300), padding: "3px 8px", borderRadius: 8, background: i === 0 && t > 9500 ? "#fff4dc" : undefined, fontWeight: i === 0 ? 700 : 400 }}>
                      {q}
                    </li>
                  ))}
                  <li style={{ listStyle: "none", color: "#8a8597", opacity: inn(t, 13800, 300) }}>…y 2 más</li>
                </ol>
              </div>
            </>
          )}
        </ChatShell>
      </AppWindow>
      <Turn t={t} at={15000} min={5} />
    </div>
  );
}

// ── 14 · El resumen de una página ─────────────────────────
function Prueba({ t }: SceneProps) {
  const fields = [
    { k: "País y forma", v: "España · sociedad limitada (en el caso)", at: 3500 },
    { k: "Por qué", v: "Banca y cobros · cercanía a clientes", at: 5200 },
    { k: "Riesgos y dudas", v: "Dirección desde dos países: confirmar dónde tributa", at: 8000 },
    { k: "Coste anual", v: "Pendiente de presupuesto real", at: 10200 },
    { k: "Reunión con asesoría", v: "12 ene. 2027 · con las 10 preguntas", at: 12500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 250, top: 40, width: 780, padding: "30px 40px", borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.18)", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase" }}>Resumen de la decisión · Nómada Code</small>
        <h3 style={{ margin: "6px 0 18px", fontSize: 28, letterSpacing: "-0.02em" }}>Una página</h3>
        {fields.map((f) => {
          const typing = t > f.at && !typingDone(f.v, t, f.at, 40);
          return (
            <div key={f.k} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 14, padding: "12px 0", borderTop: "1px solid #efeef5", fontSize: 17, opacity: t > f.at - 300 ? 1 : 0.4 }}>
              <b>{f.k}</b>
              <span>
                {typed(f.v, t, f.at, 40)}
                {typing && <Caret t={t} color={AMBER} />}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "grid", justifyItems: "center" }}>
        <span style={{ padding: "12px 24px", borderRadius: 999, background: INK, color: "#fff", fontWeight: 800, fontSize: 19, ...pop(inn(t, 16000, 500)) }}>Llegas a la reunión sabiendo qué preguntar</span>
      </div>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu matriz de país, con fuentes y preguntas" },
    { n: "02", k: "Plantilla", v: "Perfil, criterios, fórmulas y los tres prompts" },
    { n: "03", k: "Checklist", v: "Pesos, verificación, sensibilidad y resumen" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 13400, 14200);
  const glow = track(t, [
    [0, 1],
    [8000, 1.04],
  ]);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" style={{ transform: `scale(${glow})` }} />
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
  necesidades: Necesidades,
  criterios: Criterios,
  "chatgpt-investiga": ChatgptInvestiga,
  verificar: Verificar,
  matriz: Matriz,
  sumaproducto: Sumaproducto,
  sensibilidad: Sensibilidad,
  errores: Errores,
  asesor: Asesor,
  prueba: Prueba,
  cierre: Cierre,
};
