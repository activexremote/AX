"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, NEXT, TAX, YEAR1 } from "@/lib/challenges/videos/singapur-pte";

// ══════════════════════════════════════════════════════════
//  Challenge 64 · Singapur: Pte Ltd · 25 escenas
//  El guion (tiempos y narración) está en lib/challenges/videos/singapur-pte.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  ACRA, Bizfile, IRAS, MOM, el proveedor, la cuenta y la hoja se dibujan con
//  trazo propio y genérico: sin logotipos ni capturas («recreación»). Las
//  cifras son las del caso inventado y coinciden con la hoja que se descarga
//  (scripts/challenges/singapur-pte/build.py).
//
//  Los ayudantes de la primera parte (G*) los reutiliza también el challenge
//  hermano de Hong Kong (videos/hong-kong-ltd.tsx).
// ══════════════════════════════════════════════════════════

export const INK = "#161326";
export const MUTED = "#6c6880";
export const VIOLET = "#5b4bf5";
export const GREEN = "#0f9d8a";
export const RED = "#c62828";
export const AMBER = "#d97706";
export const BLUE = "#1a73e8";
const SG = "#d7263d";

export function nf(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}

export function GTurn({ t, at, min }: { t: number; at: number; min: number }) {
  if (t < at) return null;
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

export function GChip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 9px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 11.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

export function GExample({ x = 40, y = 650, dark, text }: { x?: number; y?: number; dark?: boolean; text?: string }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      {text ?? "Caso inventado · recreación · información general, no es asesoramiento"}
    </span>
  );
}

export function GHead({ t, kicker, title, x = 70, y = 34, w = 1140, dark }: { t: number; kicker: string; title: ReactNode; x?: number; y?: number; w?: number; dark?: boolean }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, color: dark ? "#fff" : INK, ...rise(inn(t, 0)) }}>
      <span className="axr-vs__card-kicker" style={dark ? { color: "#b9b2ff" } : undefined}>
        {kicker}
      </span>
      <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>{title}</h3>
    </div>
  );
}

export function GCard({ x, y, w, h, p = 1, children, tone, style }: { x: number; y: number; w: number; h?: number; p?: number; children: ReactNode; tone?: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, padding: "16px 18px", borderRadius: 18, background: tone ?? "#fff", color: INK, boxShadow: "0 18px 46px rgba(41,29,112,.16)", ...rise(p, 16), ...style }}>
      {children}
    </div>
  );
}

// ── Iconos propios (no logotipos) ─────────────────────────
export function GovGlyph({ size = 36, color = VIOLET }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function BankGlyph({ size = 36, color = "#2f7d32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CaseGlyph({ size = 36, color = AMBER }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <rect x="10" y="15" width="20" height="14" rx="3" fill="none" stroke={color} strokeWidth="2" />
      <path d="M16 15v-3h8v3M10 21h20" stroke={color} strokeWidth="2" fill="none" />
    </svg>
  );
}

export function CalGlyph({ size = 36, color = BLUE }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <rect x="10" y="12" width="20" height="17" rx="3" fill="none" stroke={color} strokeWidth="2" />
      <path d="M10 18h20M15 9v6M25 9v6" stroke={color} strokeWidth="2" />
      <circle cx="24" cy="24" r="2" fill={color} />
    </svg>
  );
}

export function FileGlyph({ ext, color, size = 46 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" aria-hidden>
      <path d="M6 2h20l10 10v32a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke={color} strokeWidth="2" />
      <path d="M26 2v10h10" fill="none" stroke={color} strokeWidth="2" />
      <rect x="4" y="28" width="32" height="12" rx="2" fill={color} />
      <text x="20" y="37" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

function SheetsGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#23a566" />
      <path d="M25 3v8h8" fill="#8ed1ae" />
      <rect x="12" y="17" width="16" height="13" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M12 22h16M12 26h16M19 17v13" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const LETTERS = "ABCDEFGHIJ";
export type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

export function GSheet({
  file,
  tabs,
  tab,
  widths,
  head,
  rows,
  sel,
  fxRef,
  fx,
  num = [],
  rh = 32,
  inputCols = [],
  inputRows,
}: {
  file: string;
  tabs: string[];
  tab: string;
  widths: number[];
  head: ReactNode[];
  rows: SRow[];
  sel?: [number, number];
  fxRef?: string;
  fx?: ReactNode;
  num?: number[];
  rh?: number;
  inputCols?: number[];
  inputRows?: number[];
}) {
  const RN = 36;
  const CH = 22;
  const HR = 34;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => CH + (r === 0 ? 0 : HR + (r - 1) * rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>{file}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</span>
        </div>
        <span style={{ marginLeft: "auto", padding: "5px 14px", borderRadius: 999, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 48, padding: "2px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden" }}>{fx}</span>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div style={{ display: "flex", height: CH, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 11 }}>
          <div style={{ width: RN, flex: "none", borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${CH}px`, borderRight: "1px solid #e2e3e3" }}>
              {LETTERS[c]}
            </div>
          ))}
        </div>
        {[{ cells: head, bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: r === 0 ? HR : rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? VIOLET : row.hl ? "#fff4dc" : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#d9d5ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + 3}</div>
            {widths.map((w, c) => {
              const isIn = r > 0 && inputCols.includes(c) && (!inputRows || inputRows.includes(r));
              return (
                <div
                  key={c}
                  style={{
                    width: w,
                    flex: "none",
                    padding: "0 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start",
                    borderRight: "1px solid #e2e3e3",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    fontSize: r === 0 ? 12 : 13,
                    background: row.bg?.[c] ?? (isIn ? "#fff4dc" : undefined),
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {row.cells[c] ?? ""}
                </div>
              );
            })}
          </div>
        ))}
        {sel && (
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: (sel[0] === 0 ? HR : rh) + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5, overflow: "hidden" }}>
        {tabs.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 9px", whiteSpace: "nowrap", background: x === tab ? "#e1f0e7" : undefined, color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Escenas genéricas reutilizables ───────────────────────
export function GIntro({ t, words, pills, eyebrow, accent = ["#ffb547", "#ff6a4d"], id }: { t: number; words: string; pills: string[]; eyebrow: string; accent?: [string, string]; id: string }) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const ws = words.split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke={`url(#${id})`} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id={id} x1="0" x2="1">
            <stop offset="0" stopColor={accent[0]} />
            <stop offset="1" stopColor={accent[1]} />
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
          <BrandMark size={14} /> {eyebrow}
        </span>
        <h1 style={{ fontSize: 50 }}>
          {ws.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 120, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {pills.map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export type ToolCol = { name: string; icon: ReactNode; pick?: boolean; vals: ReactNode[] };
export function GCompare({ t, kicker, title, rowsL, cols, why, jobs, winAt, rowsAt = 4500 }: { t: number; kicker: string; title: string; rowsL: string[]; cols: ToolCol[]; why: ReactNode; jobs: { j: string; p: string; icon: ReactNode; at: number }[]; winAt: number; rowsAt?: number }) {
  const win = inn(t, winAt, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker={kicker} title={title} />
      <div style={{ position: "absolute", left: 70, top: 116, width: 1140, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", color: INK, ...rise(inn(t, rowsAt - 500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: `210px repeat(${cols.length}, 1fr)`, fontSize: 13.5 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: c.pick && win > 0.5 ? "#e7f6f1" : "#fafafe", borderLeft: "1px solid #efeef5" }}>
              {c.icon}
              <b style={{ fontSize: 15.5 }}>{c.name}</b>
              {c.pick && <GChip tone={GREEN} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</GChip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "10px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f", ...rise(inn(t, rowsAt + ri * 450), 8) }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "10px 16px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: c.pick && win > 0.5 ? "#f3fbf8" : undefined, color: "#45434f", lineHeight: 1.35, ...rise(inn(t, rowsAt + 200 + ri * 450), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, winAt + 900, 500) }}>{why}</div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 570, width: 1140, display: "grid", gridTemplateColumns: `repeat(${jobs.length}, 1fr)`, gap: 14 }}>
        {jobs.map((x) => (
          <div key={x.j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
            {x.icon}
            <span style={{ display: "grid" }}>
              <small style={{ color: MUTED, fontSize: 12 }}>{x.j}</small>
              <b style={{ fontSize: 14.5 }}>{x.p}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GLinks({ t, title, items, note }: { t: number; title: string; items: { icon: ReactNode; title: string; url: string; at: number }[]; note: string }) {
  const rowH = 70;
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 150, top: 30, width: 980, padding: "24px 32px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces</span>
        <h3 style={{ margin: "4px 0 14px" }}>{title}</h3>
        <ul style={{ gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={{ padding: "10px 14px", ...rise(inn(t, 400 + i * 160), 12) }} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b style={{ fontSize: 15.5 }}>{it.title}</b>
                  <small style={{ fontSize: 12, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: "14px 0 0", fontSize: 13.5, color: MUTED, opacity: inn(t, 6000, 500) }}>{note}</p>
      </div>
      <Cursor
        t={t}
        path={[[1500, [900, 660]] as const, ...items.map((it, i) => [it.at - 300, [i % 2 ? 690 : 230, 172 + Math.floor(i / 2) * rowH] as const] as const), [items[items.length - 1].at + 1800, [760, 650]] as const]}
        clicks={items.map((it) => it.at)}
      />
    </div>
  );
}

export function GFiles({ t, files, hint }: { t: number; files: { ext: string; color: string; name: string; use: string; at: number }[]; hint: ReactNode }) {
  const w = Math.min(216, Math.floor((1180 - (files.length - 1) * 14) / files.length));
  const left = (1280 - (files.length * w + (files.length - 1) * 14)) / 2;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        {files.length} archivos <em>de verdad</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: left + i * (w + 14), top: 180, width: w, minHeight: 250, alignContent: "start", padding: "20px 12px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.color} size={48} />
          <b style={{ fontSize: 12, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 80, right: 80, top: 480, textAlign: "center", color: "#d4cffa", fontSize: 17, lineHeight: 1.45, ...rise(inn(t, 4500, 500)) }}>{hint}</div>
    </div>
  );
}

export function GChecklist({ t, items, title, foot }: { t: number; items: string[]; title: string; foot: string }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        {title}
      </h2>
      <div style={{ position: "absolute", left: 150, top: 130, width: 980, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {items.map((x, i) => {
          const on = t > 4000 + i * 750;
          return (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: 14, background: on ? "#e7f6f1" : "rgba(255,255,255,.08)", color: on ? INK : "#d4cffa", fontSize: 17, fontWeight: 600, ...rise(inn(t, 600 + i * 120), 10) }}>
              <span style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: 8, background: on ? GREEN : "transparent", border: on ? "none" : "2px solid #6c6880", color: "#fff", fontWeight: 800 }}>{on ? "✓" : ""}</span>
              <span style={{ color: on ? MUTED : "#8d87a8", fontSize: 13, width: 22 }}>{String(i + 1).padStart(2, "0")}</span>
              {x}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 590, textAlign: "center", color: "#fff", fontSize: 20, fontWeight: 700, ...rise(inn(t, 12000, 500)) }}>{foot}</div>
    </div>
  );
}

export function GCierre({ t, items, next }: { t: number; items: { n: string; k: string; v: string }[]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14400, 15200);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" style={{ transform: `scale(${track(t, [[0, 1], [8000, 1.04]])})` }} />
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
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next}</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 15000 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16600, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

/** Página web oficial recreada: cabecera de organismo + cuerpo. */
export function GovPage({ org, color, children }: { org: string; color: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 48, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", background: color, color: "#fff" }}>
        <GovGlyph size={26} color="#fff" />
        <b style={{ fontSize: 15 }}>{org}</b>
        <small style={{ marginLeft: "auto", opacity: 0.8 }}>recreación</small>
      </div>
      <div style={{ flex: 1, padding: "18px 24px", overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
  );
}

/** Cronología horizontal con hitos. */
export function GTimeline({ t, x, y, w, items, start = 1000, every = 900, color = VIOLET }: { t: number; x: number; y: number; w: number; items: { d: string; k: string; tone?: string }[]; start?: number; every?: number; color?: string }) {
  const grow = ease.inOut(prog(t, start, start + every * items.length));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 130 }}>
      <div style={{ position: "absolute", left: 0, top: 30, height: 4, width: w, borderRadius: 2, background: "rgba(108,104,128,.2)" }} />
      <div style={{ position: "absolute", left: 0, top: 30, height: 4, width: w * grow, borderRadius: 2, background: color }} />
      {items.map((it, i) => {
        const px = (w / (items.length - 1 || 1)) * i;
        const p = inn(t, start + i * every, 500);
        return (
          <div key={it.k} style={{ position: "absolute", left: px - 75, top: 0, width: 150, textAlign: "center", ...pop(p) }}>
            <small style={{ display: "block", fontWeight: 800, color: it.tone ?? color, fontSize: 12.5 }}>{it.d}</small>
            <span style={{ display: "block", width: 18, height: 18, margin: "4px auto 6px", borderRadius: "50%", background: it.tone ?? color, border: "3px solid #fff", boxShadow: "0 2px 8px rgba(0,0,0,.2)" }} />
            <span style={{ fontSize: 13, lineHeight: 1.3, color: INK, display: "block", fontWeight: 600 }}>{it.k}</span>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Datos de pantalla del caso (coinciden con build.py)
// ══════════════════════════════════════════════════════════
const FILE = "singapur-pte-costes-plazos.xlsx";
const TABS = ["Perfil", "Costes", "Impuesto", "Cronograma", "Calendario", "Proveedores", "Banca", "Comparativa", "Fuentes"];

export const MATRIX = {
  criteria: [
    { k: "Fiscalidad real para tu caso", w: 25 },
    { k: "Coste anual", w: 15 },
    { k: "Requisitos de director y residencia", w: 15 },
    { k: "Banca y cobros", w: 15 },
    { k: "Credibilidad con clientes de APAC", w: 15 },
    { k: "Traslado y pase de trabajo", w: 15 },
  ],
  countries: ["Singapur Pte", "Hong Kong Ltd", "Estonia OÜ", "España"],
  /** Diego se muda a Singapur. */
  moves: [
    [5, 3, 2, 3],
    [3, 3, 4, 5],
    [4, 4, 5, 5],
    [4, 3, 4, 5],
    [5, 4, 2, 3],
    [5, 2, 1, 1],
  ],
  /** Si siguiera en España. */
  stays: [
    [1, 1, 1, 4],
    [2, 3, 4, 5],
    [2, 4, 5, 5],
    [4, 3, 4, 5],
    [5, 4, 2, 3],
    [1, 1, 1, 5],
  ],
};

function score(m: number[][], ci: number): number {
  return MATRIX.criteria.reduce((a, c, ri) => a + m[ri][ci] * c.w, 0) / 100;
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  return <GIntro t={t} id="sg-ring" words="Singapur: Pte Ltd con director residente, cuenta y exención de startup" pills={["ACRA", "IRAS", "Precio cerrado"]} eyebrow="ActiveXRemote · 45 MIN CHALLENGE · Global" accent={["#ff8a8a", SG]} />;
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const rows: SRow[] = [
    ...COSTS.year1.map((c, i) => ({ cells: [c.k, t > 5000 + i * 300 ? nf(c.v) : "", "", <span key="s" style={{ color: MUTED, fontSize: 11.5 }}>{c.src}</span>] })),
    ...COSTS.next.map((c, i) => ({ cells: [c.k, "", t > 6800 + i * 300 ? nf(c.v) : "", <span key="s" style={{ color: MUTED, fontSize: 11.5 }}>{c.src}</span>] })),
    { cells: ["Total SGD", t > 8200 ? nf(YEAR1) : "", t > 8200 ? nf(NEXT) : ""], bold: true, bg: [undefined, "#dcefd9", "#dcefd9"] },
  ];
  const badges = [
    { at: 4500, icon: <CalGlyph size={30} />, b: "Cronograma día a día", s: "de la constitución al traslado" },
    { at: 7500, icon: <GovGlyph size={30} color={SG} />, b: "Impuesto con SUTE", s: `${nf(TAX.sute.tax)} SGD sobre ${nf(TAX.chargeable)}` },
    { at: 11500, icon: <CalGlyph size={30} color={GREEN} />, b: "Calendario .ics", s: "ECI · junta · AR · Form C-S" },
    { at: 13500, icon: <FileGlyph ext="ZIP" color="#4b4860" size={26} />, b: "Documentos modelo", s: "actas, cartas, checklist" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={850} h={500} url="docs.google.com/spreadsheets · Costes" style={rise(inn(t, 0, 700), 40)}>
        <GSheet file={FILE} tabs={TABS} tab="Costes" widths={[330, 90, 110, 250]} head={["Concepto", "Año 1", "Siguientes", "Fuente"]} rows={rows} num={[1, 2]} sel={t > 8200 ? [9, 1] : undefined} fxRef={t > 8200 ? "B12" : "A3"} fx={t > 8200 ? "=SUM(B4:B11)" : "Concepto"} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 920, top: 60 + i * 112, width: 320, ...pop(inn(t, x.at, 520)) }}>
          {x.icon}
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <div style={{ position: "absolute", left: 40, top: 566, display: "flex", gap: 12, alignItems: "center", color: "#fff", ...rise(inn(t, 17000, 500)) }}>
        <span style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: SG, fontWeight: 800 }}>DA</span>
        <span style={{ display: "grid" }}>
          <b>Diego Arce · Arce Analytics Pte. Ltd.</b>
          <small style={{ color: "#b9b2ff" }}>Persona y empresa inventadas</small>
        </span>
      </div>
      <GExample x={40} y={650} dark />
    </div>
  );
}

// ── 03 · Cuándo no ────────────────────────────────────────
function CuandoNo({ t }: SceneProps) {
  const cards = [
    { k: "España · Ley 27/2014, art. 8", v: "Residente en España la entidad con su sede de dirección efectiva aquí: «la dirección y control del conjunto de sus actividades».", at: 4500, col: AMBER },
    { k: "España · Ley 27/2014, art. 100", v: "Transparencia fiscal internacional: rentas de una filial que tributa poco y sin medios propios, imputadas a quien la controla.", at: 12000, col: AMBER },
    { k: "Singapur · IRAS", v: "La residencia fiscal de una sociedad se determina por dónde se controla y gestiona: normalmente, dónde se reúne el consejo.", at: 16500, col: SG },
  ];
  const plan = inn(t, 21500, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <GHead t={t} dark kicker="Antes de empezar" title={<>Cuándo <span style={{ color: "#ff8a8a" }}>no</span> te sirve una Pte Ltd</>} />
      {cards.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 70, top: 130 + i * 140, width: 640, padding: "16px 20px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `8px solid ${c.col}`, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, c.at, 600), 20) }}>
          <small style={{ color: c.col, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12 }}>{c.k}</small>
          <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.4 }}>{c.v}</p>
        </div>
      ))}
      <div style={{ position: "absolute", left: 760, top: 130, width: 450, padding: "18px 22px", borderRadius: 18, background: "#fdecea", color: INK, ...pop(inn(t, 8000, 500)) }}>
        <b style={{ color: RED, fontSize: 18 }}>Vives en España y diriges desde aquí</b>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Tributa en España, pagas la contabilidad de los dos países y pierdes la exención de Singapur. Además, CRS comunica tu cuenta a tu país de residencia.</p>
      </div>
      <div style={{ position: "absolute", left: 760, top: 340, width: 450, padding: "18px 22px", borderRadius: 18, background: "#e7f6f1", color: INK, ...rise(plan, 16) }}>
        <b style={{ color: GREEN, fontSize: 18 }}>El plan de Diego</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 15 }}>
          {[
            ["15 mar. 2027", "constituye con director nominal"],
            ["15 mar. – 31 may.", "no factura"],
            ["1 jun. 2027", "se muda con su EP y dirige desde allí"],
          ].map(([d, k], i) => (
            <span key={d} style={{ display: "flex", gap: 10, ...rise(inn(t, 22000 + i * 500), 6) }}>
              <b style={{ width: 140, flex: "none" }}>{d}</b>
              {k}
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 760, top: 556, width: 450, fontSize: 13, color: "#b9b2ff", ...rise(inn(t, 9500), 6) }}>Singapur no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023). Hay convenio España–Singapur.</div>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <GCompare
      t={t}
      kicker="Constituir con director nominal · 3 opciones"
      title="La mejor opción para cada trabajo"
      winAt={9500}
      rowsL={["Precio publicado", "Director nominal", "Depósito", "Employment Pass", "Contabilidad y C-S"]}
      cols={[
        { name: "Osome", icon: <CaseGlyph size={30} color={GREEN} />, pick: true, vals: ["Paquetes desde 2.228 SGD", "3, 6 o 12 meses", "Sin depósito", "En el paquete Visa", "Incluida"] },
        { name: "Sleek", icon: <CaseGlyph size={30} color={VIOLET} />, vals: ["Nominal 2.000 SGD/año", "3, 6 o 12 meses", "No publicado", "Servicio aparte", "Obligatoria, desde 900 SGD/año"] },
        { name: "CSP que elijas", icon: <GovGlyph size={30} />, vals: ["Tasas 15 + 300 SGD + honorarios", "Según proveedor", "Presupuesto", "Presupuesto", "Presupuesto"] },
      ]}
      why={
        <>
          <b>Por qué Osome:</b> el paquete «Fully compliant + Visa» (3.612 SGD) junta nominal 6 meses, secretaría, domicilio, contabilidad, ECI, Form C-S y la solicitud del EP en un precio publicado.
        </>
      }
      jobs={[
        { j: "Constituir", p: "Osome", icon: <CaseGlyph size={26} color={GREEN} />, at: 16000 },
        { j: "Cuenta", p: "Aspire", icon: <BankGlyph size={26} />, at: 17200 },
        { j: "Pase", p: "MOM · Employment Pass", icon: <GovGlyph size={26} color={SG} />, at: 18400 },
        { j: "Impuestos", p: "IRAS myTax Portal", icon: <GovGlyph size={26} color={BLUE} />, at: 19600 },
      ]}
    />
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <GLinks
      t={t}
      title="Abre estas ocho pestañas"
      note="Todas las cifras del challenge están comprobadas en estas páginas el 4 dic. 2026. Cambian: vuelve a mirarlas el día que firmes."
      items={[
        { icon: <GovGlyph size={28} color={SG} />, title: "ACRA · Bizfile", url: "acra.gov.sg · bizfile.gov.sg", at: 4000 },
        { icon: <GovGlyph size={28} color={BLUE} />, title: "IRAS · impuesto de sociedades", url: "iras.gov.sg", at: 5600 },
        { icon: <GovGlyph size={28} color={VIOLET} />, title: "MOM · Employment Pass", url: "mom.gov.sg/passes-and-permits", at: 7200 },
        { icon: <CaseGlyph size={28} color={GREEN} />, title: "Osome · director nominal", url: "osome.com/sg/nominee-director", at: 10000 },
        { icon: <CaseGlyph size={28} />, title: "Sleek · director nominal", url: "sleek.com/sg/nominee-director-…", at: 11200 },
        { icon: <BankGlyph size={28} />, title: "Aspire · Airwallex", url: "aspireapp.com/sg/pricing", at: 12400 },
        { icon: <GovGlyph size={28} color={AMBER} />, title: "BOE · Ley 27/2014", url: "boe.es · BOE-A-2014-12328", at: 15500 },
        { icon: <GovGlyph size={28} color={AMBER} />, title: "BOE · no cooperativas", url: "boe.es · BOE-A-2023-3508", at: 17000 },
      ]}
    />
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <GFiles
      t={t}
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "singapur-pte-costes-plazos.xlsx", use: "9 pestañas con fórmulas", at: 3500 },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-singapur-pte.docx", use: "De requisitos a riesgos", at: 5200 },
        { ext: "ZIP", color: "#4b4860", name: "documentos-modelo-singapur.zip", use: "Actas, cartas, checklist", at: 8500 },
        { ext: "ICS", color: "#c0392b", name: "calendario-obligaciones-singapur.ics", use: "Para importar", at: 9700 },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-singapur.csv", use: "Con norma y fuente", at: 10500 },
        { ext: "MD", color: "#6c6880", name: "prompts-singapur-pte.md", use: "Revisar y preguntar", at: 11300 },
      ]}
      hint={
        <>
          Todo trae el caso de Diego relleno. <b style={{ color: "#fff" }}>Las celdas amarillas son las tuyas</b>; los documentos son modelos que revisa un profesional.
        </>
      }
    />
  );
}

// ── 07 · Caso ─────────────────────────────────────────────
const PERFIL: [string, string][] = [
  ["Actividad y clientes", "Analítica de datos · Australia, Japón, Singapur"],
  ["Dónde vives / traslado", "Valencia → Singapur, 1 jun. 2027"],
  ["Quién decide y desde dónde", "Diego, desde Singapur tras el traslado"],
  ["Pase previsto", "Employment Pass de su sociedad"],
  ["Facturación / beneficio", "300.000 / 180.000 SGD (año tipo)"],
  ["Sueldo", "8.000 SGD/mes (verificar mínimo por edad)"],
  ["Presupuesto anual", "3.000 SGD"],
  ["Alternativas", "Hong Kong · Estonia · España"],
];

function Caso({ t }: SceneProps) {
  const starts = [4500, 6500, 14500, 9000, 10400, 11600, 12800, 13600];
  const order = [0, 1, 3, 4, 5, 6, 7, 2];
  const cur = order.filter((i) => t >= starts[i]).pop() ?? -1;
  const rows: SRow[] = PERFIL.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 46)}
        {i === cur && !typingDone(a, t, starts[i], 46) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === 2 && t > 14500,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={900} h={520} url="docs.google.com/spreadsheets · Perfil" style={rise(inn(t, 0, 600), 30)}>
        <GSheet file={FILE} tabs={TABS} tab="Perfil" widths={[250, 560]} head={["Pregunta", "Respuesta"]} rows={rows} inputCols={[1]} rh={38} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `B${cur + 4}` : "B4"} fx={cur >= 0 ? PERFIL[cur][1] : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 980, top: 92, width: 260, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 600, 500)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: "50%", background: SG, color: "#fff", fontWeight: 800 }}>DA</span>
          <span style={{ display: "grid" }}>
            <b>Diego Arce</b>
            <small style={{ color: MUTED }}>Consultor de datos · inventado</small>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 14px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.14)", fontWeight: 700, ...pop(inn(t, 9000, 500)) }}>
          Valencia <span style={{ color: SG }}>→</span> Singapur
          <GChip tone={SG} style={{ marginLeft: "auto" }}>1 jun. 2027</GChip>
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 980, top: 272, bottom: "auto", width: 260, ...pop(inn(t, 14800, 500)) }}>
        <b>La fila clave</b>
        Quién decide, firma y gestiona la cuenta, y desde qué ciudad. Si es una ciudad de España, para.
      </div>
      <GExample x={50} y={580} />
      <GTurn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 08 · Director residente ───────────────────────────────
function Residente({ t }: SceneProps) {
  const who = [
    { k: "Ciudadano de Singapur", ok: true, at: 4500 },
    { k: "Residente permanente", ok: true, at: 5600 },
    { k: "Employment Pass", ok: true, at: 6900, note: "+ Letter of Consent de MOM" },
    { k: "Personalised Employment Pass", ok: true, at: 8000 },
    { k: "ONE Pass", ok: true, at: 9100 },
    { k: "EntrePass", ok: false, at: 12000, note: "no está en la lista de ACRA" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={760} h={560} url="acra.gov.sg · requirements for local residency" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="ACRA · Requisitos de residencia local" color={SG}>
          <h4 style={{ margin: "0 0 4px", fontSize: 20 }}>¿Quién cuenta como residente local?</h4>
          <p style={{ margin: "0 0 14px", color: MUTED, fontSize: 13.5 }}>Toda sociedad necesita al menos un director residente habitualmente en Singapur, mayor de 18 años.</p>
          <div style={{ display: "grid", gap: 8 }}>
            {who.map((w) => (
              <div key={w.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, background: w.ok ? "#f3fbf8" : "#fdecea", fontSize: 15, ...rise(inn(t, w.at, 400), 8) }}>
                <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: "50%", background: w.ok ? GREEN : RED, color: "#fff", fontWeight: 800, fontSize: 13 }}>{w.ok ? "✓" : "✕"}</span>
                <b style={{ textDecoration: w.ok ? undefined : "line-through" }}>{w.k}</b>
                {w.note && <GChip tone={w.ok ? AMBER : RED} style={{ marginLeft: "auto" }}>{w.note}</GChip>}
              </div>
            ))}
          </div>
        </GovPage>
      </AppWindow>
      <GCard x={850} y={80} w={380} p={inn(t, 18000, 600)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Mientras Diego vive en Valencia</small>
        <div style={{ fontSize: 22, fontWeight: 800, margin: "6px 0" }}>Director nominal del proveedor</div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3c3a48" }}>Del 15 mar. al 1 jun. Después, Diego con su EP y la Letter of Consent es el director residente.</p>
      </GCard>
      <GCard x={850} y={300} w={380} p={inn(t, 12500, 600)} tone="#fff4dc">
        <small style={{ color: "#8a5300", fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase" }}>Joya</small>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Con EP, pide la Letter of Consent a la vez que el pase: sin ella no puedes ser director aunque vivas allí.</p>
      </GCard>
    </div>
  );
}

// ── 09 · Paquete ──────────────────────────────────────────
const PACKS = [
  { n: "Starter", p: "2.228", nom: "3 meses", extra: "", at: 4500 },
  { n: "Fully compliant", p: "3.562", nom: "1 año", extra: "", at: 9000 },
  { n: "Fully compliant + Visa", p: "3.612", nom: "6 meses", extra: "Employment Pass", at: 11500, pick: true },
];
const INCL = ["Tasa de ACRA (315 SGD)", "Constitución y libros", "Secretaría y annual return (60 SGD)", "Domicilio social 1 año", "Contabilidad, ECI y Form C-S", "Sin depósito por el nominal"];

function Paquete({ t }: SceneProps) {
  const picked = t > 21500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="osome.com/sg/nominee-director" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfaf7", color: INK, padding: "18px 28px" }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Proveedor de servicios societarios · recreación</small>
          <h4 style={{ margin: "4px 0 14px", fontSize: 24 }}>Incorporación con director nominal</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {PACKS.map((pk) => {
              const on = pk.pick && picked;
              return (
                <div key={pk.n} style={{ padding: "16px 20px", borderRadius: 16, background: "#fff", border: `2px solid ${on ? GREEN : pk.pick && t > 9000 ? "#bfe7dd" : "#ecebe6"}`, boxShadow: on ? "0 16px 40px rgba(15,157,138,.25)" : "0 8px 20px rgba(0,0,0,.05)", ...rise(inn(t, pk.at, 500), 14) }}>
                  <b style={{ fontSize: 17 }}>{pk.n}</b>
                  <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: "4px 0 8px" }}>
                    <small style={{ fontSize: 14, color: MUTED, fontWeight: 600 }}>desde </small>
                    {pk.p} <small style={{ fontSize: 15 }}>SGD</small>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <GChip tone={VIOLET}>Nominal {pk.nom}</GChip>
                    {pk.extra && <GChip tone={SG}>{pk.extra}</GChip>}
                  </div>
                  <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 5, fontSize: 13 }}>
                    {INCL.map((x, i) => (
                      <li key={x} style={{ opacity: t > 16500 + i * 250 ? 1 : 0.25 }}>✓ {x}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: 14, textAlign: "center", padding: "8px 0", borderRadius: 999, background: on ? GREEN : INK, color: "#fff", fontWeight: 700, fontSize: 13 }}>{on ? "✓ Elegido por Diego" : "Empezar"}</div>
                </div>
              );
            })}
          </div>
          <p style={{ margin: "12px 0 0", fontSize: 12.5, color: MUTED }}>Aparte: Letter of Consent 400 SGD · Dependant's Pass 550 SGD. Precios publicados el 4 dic. 2026; la web no indica el precio de renovación: pídelo.</p>
        </div>
      </AppWindow>
      <Cursor t={t} path={[[17000, [700, 660]], [21000, [1010, 515]], [24000, [1010, 515]]]} clicks={[21400]} />
      <GTurn t={t} at={21800} min={5} />
    </div>
  );
}

// ── 10 · Nombre ───────────────────────────────────────────
function Nombre({ t }: SceneProps) {
  const name1 = "Arce Analytics Pte. Ltd.";
  const name2 = "Arce Finance Holdings Pte. Ltd.";
  const second = t > 15000;
  const value = second ? typed(name2, t, 15200, 30) : typed(name1, t, 1200, 26);
  const res1 = t > 3200 && !second;
  const res2 = t > 17000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={40} w={740} h={520} url="bizfile.gov.sg · reserva de nombre" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="Bizfile · Reserva de nombre" color={SG}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: MUTED }}>Nombre propuesto</label>
          <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 10, border: `2px solid ${BLUE}`, fontSize: 18, minHeight: 24 }}>
            {value}
            <Caret t={t} color={BLUE} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 12, fontSize: 13 }}>
            <GChip tone={MUTED}>Private Company Limited by Shares</GChip>
            <GChip tone={MUTED}>Código SSIC de la actividad</GChip>
          </div>
          {res1 && (
            <div style={{ marginTop: 18, padding: "14px 16px", borderRadius: 12, background: "#e7f6f1", ...rise(inn(t, 3200, 400), 8) }}>
              <b style={{ color: GREEN }}>✓ Disponible</b>
              <p style={{ margin: "6px 0 0", fontSize: 14 }}>Tasa de solicitud: 15 SGD · revisión de hasta 3 días hábiles · reserva válida 120 días.</p>
            </div>
          )}
          {res2 && (
            <div style={{ marginTop: 18, padding: "14px 16px", borderRadius: 12, background: "#fff4dc", ...rise(inn(t, 17000, 400), 8) }}>
              <b style={{ color: "#8a5300" }}>⚠ Requiere revisión de otra autoridad</b>
              <p style={{ margin: "6px 0 0", fontSize: 14 }}>Términos como «finance» o «holdings» envían la solicitud a una autoridad de referencia: de 14 a 60 días.</p>
            </div>
          )}
        </GovPage>
      </AppWindow>
      <GCard x={840} y={80} w={380} p={inn(t, 4500, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Quién lo presenta</small>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Un extranjero no puede reservar ni registrar por sí mismo: lo hace un <b>Corporate Service Provider</b>.</p>
      </GCard>
      <GCard x={840} y={260} w={380} p={inn(t, 10500, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Reserva</small>
        <div style={{ fontSize: 40, fontWeight: 800 }}>120 días</div>
        <small style={{ color: MUTED }}>Para firmar y registrar sin prisas.</small>
      </GCard>
      <GExample x={60} y={590} text="Recreación · nombres inventados" />
    </div>
  );
}

// ── 11 · KYC y documentos ─────────────────────────────────
const DOCS = [
  { k: "Pasaporte en vigor (escaneo a color)", at: 4000 },
  { k: "Prueba de domicilio de menos de 3 meses", at: 5500 },
  { k: "Consentimiento para ser director (lo firma el nominal)", at: 7000 },
  { k: "Copias certificadas con apostilla, si las piden", at: 9500 },
  { k: "Traducción jurada si un documento no está en inglés", at: 12000 },
  { k: "Descripción de la actividad (2 líneas)", at: 15500 },
];

function Kyc({ t }: SceneProps) {
  const stamp = inn(t, 10000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 36, width: 680, padding: "22px 26px", borderRadius: 20, background: "#fffdf5", border: "1px solid #f0e9cf", boxShadow: "0 24px 60px rgba(41,29,112,.16)", color: INK, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: "#8a5300" }}>checklist-documentacion.md</span>
        <h3 style={{ margin: "4px 0 14px", fontSize: 26 }}>Documentos para la diligencia debida</h3>
        {DOCS.map((d, i) => {
          const on = t > d.at + 400;
          return (
            <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderTop: "1px dashed #e6dfc4", fontSize: 16, ...rise(inn(t, 600 + i * 150), 8) }}>
              <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 7, background: on ? GREEN : "transparent", border: on ? "none" : "2px solid #cfcbe3", color: "#fff", fontWeight: 800, fontSize: 13 }}>{on ? "✓" : ""}</span>
              {d.k}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 790, top: 50, width: 420, height: 270, ...pop(inn(t, 9500, 600)) }}>
        <svg width="420" height="270" viewBox="0 0 420 270" aria-hidden>
          <rect x="40" y="20" width="220" height="230" rx="10" fill="#fff" stroke="#d9d6e6" />
          {[50, 72, 94, 116, 138].map((y) => (
            <rect key={y} x="62" y={y} width={y === 50 ? 120 : 170} height="8" rx="4" fill="#ebe9f4" />
          ))}
          <g transform={`translate(270 180) rotate(${-12 + (1 - stamp) * 30}) scale(${0.8 + stamp * 0.2})`} opacity={stamp}>
            <circle r="62" fill="#fff" fillOpacity="0.6" stroke={VIOLET} strokeWidth="4" />
            <circle r="50" fill="none" stroke={VIOLET} strokeWidth="1.5" />
            <text textAnchor="middle" y="-4" fontSize="15" fontWeight="800" fill={VIOLET}>
              APOSTILLE
            </text>
            <text textAnchor="middle" y="16" fontSize="10" fill={VIOLET}>
              La Haya · 1961
            </text>
          </g>
        </svg>
      </div>
      <GCard x={790} y={340} w={420} p={inn(t, 15500, 500)} tone="#fff4dc">
        <small style={{ color: "#8a5300", fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase" }}>Truco</small>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>La misma descripción de actividad en el proveedor, en ACRA y en el banco. Las incoherencias son la primera causa de preguntas de cumplimiento.</p>
      </GCard>
      <GTurn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 12 · Director nominal ─────────────────────────────────
const CLAUSES = [
  { k: "Qué firma", v: "Sólo documentos de cumplimiento; nada operativo ni bancario sin tu instrucción escrita.", at: 11500 },
  { k: "Poderes sobre la cuenta", v: "Ninguno: no es firmante del banco.", at: 13500 },
  { k: "Dimisión", v: "Dimite el día que Diego sea director residente (EP + Letter of Consent).", at: 17000 },
];

function Nominal({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 36, width: 640, height: 570, padding: "24px 30px", borderRadius: 14, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", color: INK, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Puntos del contrato de director nominal · modelo</small>
        <h4 style={{ margin: "4px 0 14px", fontSize: 21 }}>Nominee Director Agreement</h4>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ height: 8, width: `${90 - i * 12}%`, borderRadius: 4, background: "#ebe9f4", margin: "8px 0" }} />
        ))}
        {CLAUSES.map((c) => (
          <div key={c.k} style={{ margin: "14px 0", padding: "12px 14px", borderRadius: 10, background: t > c.at ? "#fff4dc" : "#f7f6fb", boxShadow: t > c.at ? "inset 0 0 0 2px #ffb547" : undefined, ...rise(inn(t, c.at - 300, 400), 6) }}>
            <b style={{ fontSize: 15 }}>{c.k}</b>
            <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.4 }}>{c.v}</p>
          </div>
        ))}
      </div>
      <AppWindow x={740} y={50} w={480} h={290} url="ACRA · perfil de la empresa" style={rise(inn(t, 4000, 600), 20)}>
        <GovPage org="Perfil de la empresa" color={SG}>
          <div style={{ display: "grid", gap: 9, fontSize: 14 }}>
            <span>
              <b>Director</b> · nominal del proveedor
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <b>Nominee director</b> <GChip tone={RED} style={pop(inn(t, 7000, 400))}>Sí · público</GChip>
            </span>
            <span>
              <b>Accionista</b> · Diego Arce (100 %)
            </span>
            <span style={{ color: MUTED, fontSize: 12.5 }}>Los datos de quien lo nombra sólo los ven las agencias públicas.</span>
          </div>
        </GovPage>
      </AppWindow>
      <GCard x={740} y={370} w={480} p={inn(t, 8000, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Desde junio de 2025</small>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Corporate Service Providers Act 2024: un director nominal profesional se nombra a través de un CSP registrado que comprueba que es apto. Y la condición de nominal sale en el perfil público.</p>
      </GCard>
    </div>
  );
}

// ── 13 · Registro en Bizfile ──────────────────────────────
function Bizfile({ t }: SceneProps) {
  const steps = ["Datos de la empresa", "Domicilio social", "Directores y accionistas", "Controladores y nominales", "Pago 300 SGD"];
  const done = steps.filter((_, i) => t > 1500 + i * 1200).length;
  const cert = inn(t, 10000, 700);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={620} h={520} url="bizfile.gov.sg · registro de la sociedad" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="Bizfile · Registro (presenta el CSP)" color={SG}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #efeef5", fontSize: 15.5 }}>
              <span style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", background: i < done ? GREEN : "#efeef5", color: i < done ? "#fff" : MUTED, fontWeight: 800, fontSize: 13 }}>{i < done ? "✓" : i + 1}</span>
              {s}
              {i === 4 && t > 6500 && <GChip tone={GREEN} style={{ marginLeft: "auto" }}>Pagado</GChip>}
            </div>
          ))}
          <p style={{ margin: "14px 0 0", fontSize: 13, color: MUTED, opacity: inn(t, 5500) }}>La mayoría de los registros se aprueban poco después del pago; los complejos pueden tardar hasta 15 días hábiles.</p>
        </GovPage>
      </AppWindow>
      <div style={{ position: "absolute", left: 710, top: 40, width: 520, padding: "22px 26px", borderRadius: 16, background: "#fff", border: `2px solid ${SG}33`, boxShadow: "0 24px 60px rgba(41,29,112,.18)", color: INK, opacity: cert, transform: `scale(${0.92 + cert * 0.08})` }}>
        <small style={{ color: SG, fontWeight: 800, letterSpacing: "0.08em" }}>CERTIFICADO DE CONSTITUCIÓN · RECREACIÓN</small>
        <div style={{ fontSize: 24, fontWeight: 800, margin: "8px 0 4px" }}>Arce Analytics Pte. Ltd.</div>
        <div style={{ fontSize: 14, color: MUTED }}>Fecha: 15 mar. 2027 · número UEN en el perfil · datos ficticios</div>
        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          {["Perfil de la empresa", "Constitución", "Certificados de acciones", "Registro de controladores"].map((x, i) => (
            <GChip key={x} tone={VIOLET} style={pop(inn(t, 16000 + i * 400, 400))}>
              {x}
            </GChip>
          ))}
        </div>
      </div>
      <GCard x={710} y={270} w={520} p={inn(t, 10500, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Desde el 16 jun. 2025</small>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Las sociedades nuevas presentan la información de controladores y nominales el mismo día de la constitución.</p>
      </GCard>
      <GCard x={710} y={410} w={520} p={inn(t, 16500, 500)} tone="#fff4dc">
        <b>Carpeta «Banco»</b>
        <p style={{ margin: "4px 0 0", fontSize: 14 }}>Certificado, perfil de ACRA, constitución, registro de accionistas y pasaportes en un PDF: el banco los pide todos.</p>
      </GCard>
    </div>
  );
}

// ── 14 · Secretario ───────────────────────────────────────
function Secretario({ t }: SceneProps) {
  const fill = ease.inOut(prog(t, 1000, 4500));
  return (
    <div className="axr-vs axr-vs--dark">
      <GHead t={t} dark kicker="Companies Act · ACRA" title="El secretario: seis meses desde el registro" />
      <div style={{ position: "absolute", left: 90, top: 180, width: 1100, height: 64, borderRadius: 16, background: "rgba(255,255,255,.08)" }}>
        <div style={{ height: "100%", width: `${fill * 100}%`, borderRadius: 16, background: `linear-gradient(90deg, ${GREEN}, #ffb547)` }} />
        {["15 mar.", "15 abr.", "15 may.", "15 jun.", "15 jul.", "15 ago.", "15 sep."].map((m, i) => (
          <span key={m} style={{ position: "absolute", left: `${(i / 6) * 100}%`, top: 74, transform: "translateX(-50%)", color: "#d4cffa", fontSize: 13 }}>
            {m}
          </span>
        ))}
        <span style={{ position: "absolute", left: 6, top: -30, color: "#fff", fontWeight: 700, opacity: inn(t, 1500) }}>Día 1 · nombrado en el paquete ✓</span>
        <span style={{ position: "absolute", right: 0, top: -30, color: "#ffb547", fontWeight: 700, opacity: inn(t, 3500) }}>Límite legal · 15 sep. 2027</span>
      </div>
      {[
        { k: "Persona física residente", v: "Habitualmente residente en Singapur.", at: 4500 },
        { k: "Nunca el director único", v: "Si eres el único director, no puedes ser también secretario.", at: 6500 },
        { k: "Multa de hasta 1.000 SGD", v: "Para el director si no se nombra a tiempo.", at: 8500 },
      ].map((c, i) => (
        <GCard key={c.k} x={90 + i * 375} y={300} w={350} p={inn(t, c.at, 500)}>
          <b style={{ fontSize: 18 }}>{c.k}</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3c3a48" }}>{c.v}</p>
        </GCard>
      ))}
      <div style={{ position: "absolute", left: 90, top: 470, width: 1100, color: "#d4cffa", fontSize: 17, lineHeight: 1.45, ...rise(inn(t, 11500, 500)) }}>
        Qué hace en el paquete de Diego: <b style={{ color: "#fff" }}>actas y resoluciones, libros y registros, la junta y la annual return</b> con su tasa de 60 SGD.
      </div>
    </div>
  );
}

// ── 15 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const pick = inn(t, 19500, 500);
  const cols = [
    { n: "Aspire", rows: ["Starter 0 SGD/mes", "Sin comisión de apertura", "Alta online", "Scale 25 · Max 75 SGD/mes"], at: 4500, pick: true },
    { n: "Airwallex", rows: ["Explore gratis", "Transferencias locales gratis", "FX desde 0,4 % (principales)", "Grow 79 SGD/mes"], at: 9500 },
    { n: "DBS", rows: ["Banco local", "Saldo medio 10.000 SGD", "Cuenta multidivisa", "Comisiones en su guía"], at: 14500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Cuenta corporativa · 3 opciones" title="Dónde cobra Arce Analytics" />
      {cols.map((c, i) => (
        <div key={c.n} style={{ position: "absolute", left: 70 + i * 290, top: 120, width: 270, padding: "18px 20px", borderRadius: 18, background: c.pick && pick > 0.5 ? "#e7f6f1" : "#fff", border: c.pick && pick > 0.5 ? `2px solid ${GREEN}` : "2px solid transparent", boxShadow: "0 18px 46px rgba(41,29,112,.14)", color: INK, ...rise(inn(t, c.at, 500), 16) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BankGlyph size={30} color={i === 2 ? RED : i === 1 ? VIOLET : GREEN} />
            <b style={{ fontSize: 19 }}>{c.n}</b>
          </div>
          <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 14 }}>
            {c.rows.map((r) => (
              <li key={r}>· {r}</li>
            ))}
          </ul>
          {c.pick && <GChip tone={GREEN} style={{ marginTop: 12, ...pop(pick) }}>La elige Diego</GChip>}
        </div>
      ))}
      <AppWindow x={960} y={110} w={280} h={460} url="app · alta de empresa" style={rise(inn(t, 19800, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, padding: 16, background: "#fff", color: INK, fontSize: 13 }}>
          <b style={{ fontSize: 15 }}>Verificación de empresa</b>
          {["UEN y perfil de ACRA", "Constitución", "Pasaporte del director", "Accionistas ≥ 25 %", "Actividad y web"].map((x, i) => (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: "1px solid #efeef5" }}>
              <span style={{ color: t > 20500 + i * 600 ? GREEN : "#c9c6d6", fontWeight: 800 }}>{t > 20500 + i * 600 ? "✓" : "○"}</span>
              {x}
            </div>
          ))}
          <div style={{ marginTop: 14, padding: "9px 0", textAlign: "center", borderRadius: 999, background: t > 24000 ? GREEN : INK, color: "#fff", fontWeight: 700 }}>{t > 24000 ? "Enviado" : "Enviar"}</div>
        </div>
      </AppWindow>
      <GCard x={70} y={460} w={850} p={inn(t, 9500, 500)} tone="#fff4dc">
        <b>Truco:</b> pide los datos de cuenta en cada moneda de tus clientes (AUD, JPY, SGD) y ponlos en la primera factura: cobras como un proveedor local y evitas comisiones de transferencia internacional.
      </GCard>
      <GTurn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 16 · Impuesto ─────────────────────────────────────────
function Impuesto({ t }: SceneProps) {
  const rows: SRow[] = [
    { cells: ["Facturación", nf(TAX.revenue)] },
    { cells: ["Sueldo de Diego", nf(TAX.salary)] },
    { cells: ["Otros gastos", nf(TAX.other)] },
    { cells: ["Beneficio sujeto", nf(TAX.chargeable)], bold: true },
    { cells: ["Exento SUTE (75 % de 100.000 + 50 % del resto)", t > 6000 ? nf(TAX.sute.exempt) : ""], bg: [undefined, "#eef0ff"] },
    { cells: ["Base imponible", t > 11000 ? nf(TAX.sute.taxable) : ""], bg: [undefined, "#eef0ff"] },
    { cells: ["Impuesto al 17 % con SUTE", t > 12500 ? nf(TAX.sute.tax) : ""], bold: true, bg: [undefined, t > 12500 ? "#dcefd9" : undefined] },
    { cells: ["Impuesto con PTE (año 4 en adelante)", t > 17000 ? nf(TAX.pte.tax) : ""] },
    { cells: ["Impuesto sin exención", t > 18500 ? nf(TAX.none) : ""] },
  ];
  const bars = [
    { k: "Con SUTE", v: TAX.sute.tax, at: 12500, c: GREEN, s: "6,1 % del beneficio · 3 primeros YA" },
    { k: "Con PTE", v: TAX.pte.tax, at: 17000, c: "#8d7dff", s: "8,3 % del beneficio" },
    { k: "Sin exención", v: TAX.none, at: 18500, c: "#e4462f", s: "17 %" },
  ];
  const fx = t > 12500 ? "=B9*0,17" : t > 6000 ? "=MIN(B7;100000)*0,75+MAX(0;MIN(B7-100000;100000))*0,5" : "=B4-B5-B6";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={740} h={462} url="docs.google.com/spreadsheets · Impuesto" style={rise(inn(t, 0, 600), 30)}>
        <GSheet rh={27} file={FILE} tabs={TABS} tab="Impuesto" widths={[420, 150]} head={["Concepto (SGD, año tipo)", "Importe"]} rows={rows} num={[1]} inputCols={[1]} inputRows={[1, 2, 3]} sel={t > 12500 ? [7, 1] : t > 6000 ? [5, 1] : [4, 1]} fxRef={t > 12500 ? "B10" : t > 6000 ? "B8" : "B7"} fx={fx} />
      </AppWindow>
      <div style={{ position: "absolute", left: 810, top: 36, width: 430, height: 440, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", padding: "18px 22px", color: INK, ...rise(inn(t, 11000, 600), 20) }}>
        <b style={{ fontSize: 15 }}>Impuesto sobre 180.000 SGD</b>
        {bars.map((b) => {
          const g = ease.out(prog(t, b.at, b.at + 800));
          return (
            <div key={b.k} style={{ marginTop: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{b.k}</span>
                <b style={{ opacity: g }}>{nf(b.v * g)} SGD</b>
              </div>
              <div style={{ height: 22, marginTop: 6, borderRadius: 8, background: "#f1f0f6" }}>
                <div style={{ height: "100%", width: `${(b.v / TAX.none) * 100 * g}%`, borderRadius: 8, background: b.c }} />
              </div>
              <small style={{ color: MUTED }}>{b.s}</small>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 40, top: 514, bottom: "auto", maxWidth: 1200, width: 1200, ...pop(inn(t, 21500, 500)) }}>
        <b>Condición</b>
        Sólo si la sociedad es residente fiscal en Singapur (controlada y gestionada allí), tiene 20 accionistas como máximo y al menos una persona física con un 10 % o más.
      </div>
      <GExample x={40} y={650} text="Caso inventado · tipos y exenciones de IRAS a 4 dic. 2026" />
    </div>
  );
}

// ── 17 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const items = [
    { d: "31 dic. 2027", k: "Cierre del ejercicio", tone: VIOLET },
    { d: "31 mar. 2028", k: "ECI (3 meses)", tone: BLUE },
    { d: "30 jun. 2028", k: "Junta (6 meses)", tone: VIOLET },
    { d: "31 jul. 2028", k: "Annual return (7 meses)", tone: SG },
    { d: "30 nov. 2028", k: "Form C-S · YA 2028", tone: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Pestaña Calendario · fechas que se recalculan" title="El primer ejercicio de Arce Analytics" />
      <GTimeline t={t} x={140} y={150} w={1000} items={items} start={1500} every={3000} />
      <AppWindow x={140} y={320} w={620} h={300} url="calendar.google.com · Importar" style={rise(inn(t, 14000, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "16px 20px", fontSize: 14 }}>
          <b>Importar</b>
          <div style={{ marginTop: 10, padding: "12px 14px", borderRadius: 10, border: "1px dashed #c9c6d6", display: "flex", alignItems: "center", gap: 10 }}>
            <FileGlyph ext="ICS" color="#c0392b" size={26} />
            calendario-obligaciones-singapur.ics
          </div>
          <div style={{ marginTop: 10 }}>
            Añadir al calendario: <b>Arce Analytics · cumplimiento</b>
          </div>
          <div style={{ marginTop: 14, display: "inline-block", padding: "8px 18px", borderRadius: 999, background: t > 17000 ? GREEN : BLUE, color: "#fff", fontWeight: 700 }}>{t > 17000 ? "✓ Eventos importados" : "Importar"}</div>
        </div>
      </AppWindow>
      <GCard x={800} y={320} w={340} p={inn(t, 6000, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>ECI dispensada</small>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>
          Sólo si los ingresos son de 5 M SGD o menos <b>y</b> la ECI es cero. Con beneficio, se presenta.
        </p>
      </GCard>
      <GCard x={800} y={470} w={340} p={inn(t, 10000, 500)} tone="#fff4dc">
        <small style={{ color: "#8a5300", fontWeight: 700 }}>Annual return tarde</small>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>300 SGD hasta 3 meses de retraso; 600 SGD después.</p>
      </GCard>
      <Cursor t={t} path={[[15000, [700, 690]], [16500, [470, 590]], [18000, [470, 590]]]} clicks={[16800]} />
      <GTurn t={t} at={19000} min={5} />
    </div>
  );
}

// ── 18 · GST ──────────────────────────────────────────────
function Gst({ t }: SceneProps) {
  const quarters = [62000, 135000, 210000, 300000];
  const max = 1000000;
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="IRAS · GST al 9 %" title="¿Cuándo tienes que registrarte?" />
      <GCard x={70} y={120} w={520} p={inn(t, 4000, 500)}>
        <b style={{ fontSize: 17 }}>Retrospectivo</b>
        <p style={{ margin: "4px 0 12px", fontSize: 14.5 }}>Volumen sujeto del año natural por encima de 1 M SGD: solicitas del 1 al 30 de enero y quedas registrado el 1 de marzo.</p>
        <b style={{ fontSize: 17 }}>Prospectivo</b>
        <p style={{ margin: "4px 0 0", fontSize: 14.5 }}>Si prevés superar 1 M SGD en los 12 meses siguientes: 30 días para solicitar.</p>
      </GCard>
      <div style={{ position: "absolute", left: 640, top: 120, width: 570, height: 380, padding: "18px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 18px 46px rgba(41,29,112,.14)", color: INK, ...rise(inn(t, 6000, 600), 16) }}>
        <b>Acumulado de 12 meses · revisión trimestral</b>
        <svg width="526" height="300" viewBox="0 0 526 300" aria-hidden>
          <line x1="40" x2="520" y1={30} y2={30} stroke={RED} strokeDasharray="6 6" />
          <text x="520" y={22} fontSize="12" textAnchor="end" fill={RED}>
            1.000.000 SGD
          </text>
          {quarters.map((q, i) => {
            const g = ease.out(prog(t, 12500 + i * 700, 13300 + i * 700));
            const h = (q / max) * 240 * g;
            return (
              <g key={i}>
                <rect x={70 + i * 110} y={270 - h} width="70" height={h} rx="6" fill={VIOLET} />
                <text x={105 + i * 110} y={262 - h} fontSize="12" fontWeight="700" textAnchor="middle" fill={INK} opacity={g}>
                  {nf(q / 1000)}k
                </text>
                <text x={105 + i * 110} y="292" fontSize="12" textAnchor="middle" fill={MUTED}>
                  T{i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <GCard x={70} y={370} w={520} p={inn(t, 14500, 500)} tone="#e7f6f1">
        <b style={{ color: GREEN }}>Diego: lejos del umbral</b>
        <p style={{ margin: "4px 0 0", fontSize: 14.5 }}>El calendario recuerda revisar el acumulado cada trimestre. El registro voluntario existe: piénsalo con tu asesor.</p>
      </GCard>
      <GExample x={70} y={650} text="Facturación del caso inventado" />
    </div>
  );
}

// ── 19 · Pase ─────────────────────────────────────────────
function Pase({ t }: SceneProps) {
  const paths = [
    { k: "Propiedad en remoto", v: "Accionista desde fuera. Director residente: otra persona. La sociedad probablemente no es residente: sin SUTE y con el riesgo de España.", tone: RED, at: 4000, tag: "No para Diego" },
    { k: "EntrePass", v: "Empresa con capital riesgo o tecnología propia registrada y al menos un 30 % del fundador. Y no figura en la lista de ACRA de residentes locales.", tone: AMBER, at: 11500, tag: "No encaja" },
    { k: "Employment Pass", v: "Sueldo mínimo: 5.600 SGD a los 23 años y más con la edad; 6.000 desde el 1 ene. 2027 para solicitudes nuevas. COMPASS: 40 puntos. Tasas 105 + 225 SGD.", tone: GREEN, at: 17500, tag: "El de Diego" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <GHead t={t} dark kicker="Optimización · MOM" title="¿Propiedad en remoto o mudarte?" />
      {paths.map((p, i) => (
        <div key={p.k} style={{ position: "absolute", left: 70 + i * 385, top: 130, width: 365, minHeight: 330, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, borderTop: `8px solid ${p.tone}`, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, p.at, 600), 20) }}>
          <GChip tone={p.tone}>{p.tag}</GChip>
          <div style={{ fontSize: 24, fontWeight: 800, margin: "10px 0 8px" }}>{p.k}</div>
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.5, color: "#3c3a48" }}>{p.v}</p>
        </div>
      ))}
      <div style={{ position: "absolute", left: 70, top: 500, width: 1140, color: "#d4cffa", fontSize: 16, lineHeight: 1.45, ...rise(inn(t, 21000, 500)) }}>
        Comprueba tu sueldo mínimo por edad y tus puntos con la herramienta de autoevaluación de MOM antes de solicitar. El EP lo pide tu sociedad por ti.
      </div>
    </div>
  );
}

// ── 20 · Alternativas ─────────────────────────────────────
function Alternativas({ t }: SceneProps) {
  const stays = t > 10500;
  const m = stays ? MATRIX.stays : MATRIX.moves;
  const tot = MATRIX.countries.map((_, ci) => score(m, ci));
  const best = tot.indexOf(Math.max(...tot));
  const rows: SRow[] = MATRIX.criteria.map((c, ri) => ({
    cells: [c.k, String(c.w), ...MATRIX.countries.map((_, ci) => (t > 1500 + ri * 300 ? String(m[ri][ci]) : ""))],
  }));
  rows.push({
    cells: ["Nota ponderada (sobre 5)", "", ...tot.map((v, ci) => (t > 4500 + ci * 250 ? dec(v) : ""))],
    bold: true,
    bg: [undefined, undefined, ...tot.map((_, ci) => (t > 5500 && ci === best ? "#bfe5c6" : undefined))],
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={900} h={420} url="docs.google.com/spreadsheets · Comparativa" style={rise(inn(t, 0, 600), 30)}>
        <GSheet file={FILE} tabs={TABS} tab="Comparativa" widths={[290, 56, 120, 120, 110, 110]} head={["Criterio", "Peso", ...MATRIX.countries]} rows={rows} num={[1, 2, 3, 4, 5]} sel={[7, 2 + best]} fxRef="C10" fx="=SUMPRODUCT($B$4:$B$9;C4:C9)/100" />
      </AppWindow>
      <div style={{ position: "absolute", left: 970, top: 92, width: 270, display: "grid", gap: 12 }}>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: stays ? "#fff" : "#e7f6f1", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 4500, 500)) }}>
          <small style={{ color: MUTED }}>Diego se muda</small>
          <b style={{ display: "block", fontSize: 22 }}>Singapur {dec(score(MATRIX.moves, 0))}</b>
        </div>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: stays ? "#fff4dc" : "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 10500, 500)) }}>
          <small style={{ color: MUTED }}>Si se quedara en España</small>
          <b style={{ display: "block", fontSize: 22 }}>España {dec(score(MATRIX.stays, 3))}</b>
        </div>
      </div>
      <GCard x={40} y={480} w={900} p={inn(t, 15500, 500)}>
        La matriz no decide por ti: cambia los pesos (columna B) y comprueba si el ganador aguanta. Si la ventaja es menor de 0,2, lleva la duda a tus asesores.
      </GCard>
      <GExample x={40} y={650} text="Notas del caso inventado · ilustrativas" />
    </div>
  );
}

// ── 21 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows: SRow[] = [
    ...COSTS.year1.map((c) => ({ cells: [c.k, nf(c.v), "", c.src], hl: c.k.includes("supuesto") && t > 4000 && t < 10500 })),
    ...COSTS.next.map((c) => ({ cells: [c.k, "", nf(c.v), c.src], hl: c.k.includes("supuesto") && t > 10500 && t < 16500 })),
    { cells: ["Total SGD", t > 1200 ? nf(YEAR1) : "", t > 10500 ? nf(NEXT) : ""], bold: true, bg: [undefined, "#dcefd9", t > 10500 ? "#dcefd9" : undefined] },
    { cells: ["Total EUR (tipo de la celda F3, ilustrativo)", t > 2500 ? nf(YEAR1 * 0.66) : "", t > 11500 ? nf(NEXT * 0.66) : ""], bg: [undefined, "#eef0ff", "#eef0ff"] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1200} h={490} url="docs.google.com/spreadsheets · Costes" style={rise(inn(t, 0, 600), 30)}>
        <GSheet rh={26} file={FILE} tabs={TABS} tab="Costes" widths={[420, 110, 120, 460]} head={["Concepto", "Año 1", "Siguientes", "Fuente"]} rows={rows} num={[1, 2]} inputCols={[1, 2]} sel={t > 10500 ? [9, 2] : [9, 1]} fxRef={t > 10500 ? "C12" : "B12"} fx={t > 10500 ? "=SUM(C4:C11)" : "=SUM(B4:B11)"} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 40, top: 548, bottom: "auto", maxWidth: 1200, width: 1200, ...pop(inn(t, 16500, 500)) }}>
        <b>La pregunta que nadie hace</b>
        ¿Cuánto cuesta la renovación del año 2 (secretaría, domicilio, contabilidad)? Pídelo por escrito antes de firmar.
      </div>
      <GTurn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 22 · Trucos ───────────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const tips = [
    { n: "01", k: "Constituye poco antes de mudarte", v: "Pagas menos meses de director nominal (3, 6 o 12).", at: 3500 },
    { n: "02", k: "Cierre del ejercicio pensado", v: "La SUTE cubre los 3 primeros YA: planifica cuándo empiezan.", at: 8500 },
    { n: "03", k: "183 días y consejo en Singapur", v: "Sal antes de pasar 183 días en España en el año; actas con lugar y fecha.", at: 13500 },
    { n: "04", k: "Un solo texto de actividad", v: "Igual en ACRA, web, proveedor y banco.", at: 19500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        Lo que hace <em>quien lo ha hecho muchas veces</em>
      </h2>
      {tips.map((x, i) => (
        <div key={x.n} style={{ position: "absolute", left: 90 + (i % 2) * 560, top: 150 + Math.floor(i / 2) * 210, width: 540, minHeight: 180, padding: "22px 24px", borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, x.at, 600)) }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: VIOLET }}>{x.n}</span>
          <b style={{ display: "block", fontSize: 22, letterSpacing: "-0.02em", margin: "4px 0 8px" }}>{x.k}</b>
          <span style={{ fontSize: 16, color: "#3c3a48", lineHeight: 1.45 }}>{x.v}</span>
        </div>
      ))}
    </div>
  );
}

// ── 23 · Asesores ─────────────────────────────────────────
const QS = [
  "¿Desde qué fecha dejo de ser residente en España y desde cuándo la sociedad es residente en Singapur?",
  "Si el consejo se reúne en Singapur pero atiendo a un cliente desde España, ¿cambia algo la sede de dirección?",
  "¿Me afecta la transparencia fiscal internacional en el año de salida?",
  "¿Cómo tributan los dividendos si vuelvo a España?",
  "¿Cumplo los requisitos de la SUTE con un solo accionista persona física?",
];

function Asesor({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={760} h={570} url="guia-senior-singapur-pte.docx · Preguntas" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "20px 30px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <GChip tone={AMBER}>Asesor fiscal colegiado · España</GChip>
            <GChip tone={SG}>Profesional · Singapur</GChip>
          </div>
          <b style={{ fontSize: 16, color: VIOLET }}>Residencia, sede de dirección y exención</b>
          {QS.map((q, i) => (
            <p key={i} style={{ margin: "9px 0", fontSize: 14, lineHeight: 1.4, padding: i === 0 && t > 11000 ? "6px 8px" : undefined, background: i === 0 && t > 11000 ? "#fff4dc" : undefined, borderRadius: 8, ...rise(inn(t, 4000 + i * 900, 400), 6) }}>
              <b>{i + 1}.</b> {q}
              <br />
              <span style={{ color: "#b0adbf" }}>Respuesta y norma: ____________________</span>
            </p>
          ))}
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 96, width: 380, display: "grid", gap: 14 }}>
        {[
          { k: "15 preguntas · 6 bloques", v: "Generadas con el prompt y revisadas por ti", at: 4000 },
          { k: "Cada una con su norma", v: "Art. 8 y 100 LIS, convenio España–Singapur, IRAS", at: 8000 },
          { k: "Envíalas 48 h antes", v: "Con la hoja de costes y tu perfil", at: 17000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ fontSize: 16 }}>{x.k}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 13.5, marginTop: 4 }}>{x.v}</small>
          </div>
        ))}
      </div>
      <GTurn t={t} at={17000} min={4} />
    </div>
  );
}

// ── 24 · Checklist ────────────────────────────────────────
function Checklist({ t }: SceneProps) {
  return (
    <GChecklist
      t={t}
      title="Diez comprobaciones antes de firmar"
      items={["Residencia y dirección", "Director residente", "Presupuesto cerrado", "Documentos de KYC", "Secretario en 6 meses", "Cuenta corporativa", "Impuesto calculado", "Calendario importado", "Costes año 1 y siguientes", "Preguntas a los asesores"]}
      foot="Diez en verde: ya puedes firmar con el proveedor."
    />
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <GCierre
      t={t}
      items={[
        { n: "01", k: "Resultado", v: "Tu Pte Ltd planificada: proveedor, director, cuenta, impuesto y calendario" },
        { n: "02", k: "Archivos", v: "Hoja con fórmulas, guía senior, documentos modelo, .ics y prompts" },
        { n: "03", k: "Checklist", v: "Diez comprobaciones antes de firmar" },
      ]}
      next="Hong Kong: Limited, territorialidad y offshore claim →"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "cuando-no": CuandoNo,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  residente: Residente,
  paquete: Paquete,
  nombre: Nombre,
  kyc: Kyc,
  nominal: Nominal,
  bizfile: Bizfile,
  secretario: Secretario,
  banco: Banco,
  impuesto: Impuesto,
  calendario: Calendario,
  gst: Gst,
  pase: Pase,
  alternativas: Alternativas,
  costes: Costes,
  trucos: Trucos,
  asesor: Asesor,
  checklist: Checklist,
  cierre: Cierre,
};
