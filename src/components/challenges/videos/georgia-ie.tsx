"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, COST_Y1, COST_Y2, CRITERIA, FX, OPTIONS, SCENARIOS, SCORES, THRESHOLD } from "@/lib/challenges/videos/georgia-ie";

// ══════════════════════════════════════════════════════════
//  Challenge 73 · Georgia: Individual Entrepreneur al 1 % (PRO, línea GLOBAL)
//  23 escenas. Guion, tiempos y narración en lib/challenges/videos/georgia-ie.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  Las pantallas (Public Service Hall, rs.ge, el banco, la hoja) se dibujan
//  con trazo propio y genérico, sin logotipos ni capturas. Caso ficticio:
//  Noa Vidal. Las cifras coinciden con scripts/challenges/georgia-ie/build.py.
// ══════════════════════════════════════════════════════════

// ── Paleta ────────────────────────────────────────────────
const INK = "#161326";
const MUTED = "#6c6880";
const VIOLET = "#5b4bf5";
const GREEN = "#0f9d8a";
const AMBER = "#d97706";
const RED = "#b3261e";
const BLUE = "#1a73e8";
const LINE = "#e6e4ef";

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  if (t < at) return null;
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Chip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 9px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 11.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function Example({ x = 40, y = 640, dark, text }: { x?: number; y?: number; dark?: boolean; text?: string }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED, zIndex: 5 }}>
      {text ?? "Caso ficticio · cifras comprobadas el 4 dic. 2026 · no es asesoramiento"}
    </span>
  );
}

type GlyphKind = "gov" | "bank" | "doc" | "sheet" | "form" | "cal" | "chat" | "shield" | "globe" | "box" | "fax" | "id";

function Glyph({ kind, color = VIOLET, size = 34 }: { kind: GlyphKind; color?: string; size?: number }) {
  const p = { stroke: color, strokeWidth: 2, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const inner: Record<GlyphKind, ReactNode> = {
    gov: <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" {...p} />,
    bank: <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" {...p} />,
    doc: <path d="M13 9h10l5 5v17H13zM23 9v5h5M16 19h9M16 23h9M16 27h6" {...p} />,
    sheet: <path d="M10 11h20v18H10zM10 17h20M10 23h20M17 11v18" {...p} />,
    form: <path d="M11 10h18v20H11zM14 15h5M14 20h12M14 25h12M22 15h4" {...p} />,
    cal: <path d="M10 13h20v17H10zM10 18h20M15 10v6M25 10v6M15 23h3M21 23h3M15 27h3" {...p} />,
    chat: <path d="M10 11h20v13H18l-5 5v-5h-3zM15 17h10" {...p} />,
    shield: <path d="M20 9l9 4v6c0 6-4 10-9 12-5-2-9-6-9-12v-6zM16 20l3 3 5-6" {...p} />,
    globe: <path d="M20 10a10 10 0 1 0 0 20a10 10 0 1 0 0-20M10 20h20M20 10c-4 5-4 15 0 20M20 10c4 5 4 15 0 20" {...p} />,
    box: <path d="M11 15l9-5 9 5v10l-9 5-9-5zM11 15l9 5 9-5M20 20v10" {...p} />,
    fax: <path d="M12 17h16v11H12zM15 17v-6h10v6M15 22h10M15 25h6" {...p} />,
    id: <path d="M9 12h22v16H9zM13 17h6v7h-6zM22 18h6M22 22h5" {...p} />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}16`} stroke={color} strokeWidth="2" />
      {inner[kind]}
    </svg>
  );
}

function FileGlyph({ ext, color, size = 46 }: { ext: string; color: string; size?: number }) {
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

const EXT_COLOR: Record<string, string> = { XLSX: "#1e7e45", DOCX: "#2b579a", ZIP: "#7a4bd0", ICS: "#c0392b", CSV: "#0b7a6b", MD: "#4b4860", PDF: "#c0392b" };

// ── Título ────────────────────────────────────────────────
function TitleScene({ t, d, title, pills, eyebrow, size = 52 }: { t: number; d: number; title: string; pills: string[]; eyebrow: string; size?: number }) {
  const ring = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#gl-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gl-ring" x1="0" x2="1">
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
      <div className="axr-vs__title-text" style={{ top: 170 }}>
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> {eyebrow}
        </span>
        <h1 style={{ fontSize: size }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 120, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills" style={{ flexWrap: "wrap" }}>
          {pills.map((p, i) => (
            <span key={p} style={pop(inn(t, 3400 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Cabecera de escena clara ──────────────────────────────
function Head({ t, kicker, title, x = 70, y = 30, w = 1140, dark }: { t: number; kicker: string; title: ReactNode; x?: number; y?: number; w?: number; dark?: boolean }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, color: dark ? "#fff" : INK, ...rise(inn(t, 0)) }}>
      <span className="axr-vs__card-kicker" style={dark ? { color: "#b9b2ff" } : undefined}>
        {kicker}
      </span>
      <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em", lineHeight: 1.1 }}>{title}</h3>
    </div>
  );
}

// ── Lista de enlaces ──────────────────────────────────────
type LinkItem = { kind: GlyphKind; color?: string; title: string; url: string; at: number };
function LinkList({ t, kicker, title, items, note, noteAt = 6000 }: { t: number; kicker: string; title: string; items: LinkItem[]; note?: string; noteAt?: number }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 120, top: 28, width: 1040, padding: "24px 32px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">{kicker}</span>
        <h3 style={{ margin: "4px 0 14px" }}>{title}</h3>
        <ul style={{ gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={{ padding: "10px 14px", minWidth: 0, ...rise(inn(t, 300 + i * 160), 12) }} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph kind={it.kind} color={it.color} size={30} />
                <span style={{ minWidth: 0 }}>
                  <b style={{ fontSize: 15.5 }}>{it.title}</b>
                  <small style={{ fontSize: 12, fontFamily: "var(--axr-code, monospace)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
        {note && <p style={{ margin: "14px 0 0", fontSize: 13.5, color: MUTED, opacity: inn(t, noteAt, 500) }}>{note}</p>}
      </div>
    </div>
  );
}

// ── Descargables ──────────────────────────────────────────
type FileCard = { ext: string; name: string; use: string; at: number };
function FilesRow({ t, n, files, foot }: { t: number; n: string; files: FileCard[]; foot: ReactNode }) {
  const w = Math.min(216, Math.floor((1180 - (files.length - 1) * 14) / files.length));
  const left = (1280 - (files.length * w + (files.length - 1) * 14)) / 2;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        {n} archivos <em>de trabajo</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: left + i * (w + 14), top: 180, width: w, minHeight: 240, alignContent: "start", padding: "22px 14px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={EXT_COLOR[f.ext] ?? VIOLET} size={50} />
          <b style={{ fontSize: 12.5, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12.5, lineHeight: 1.35 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 80, right: 80, top: 480, textAlign: "center", color: "#d4cffa", fontSize: 17, lineHeight: 1.45, ...rise(inn(t, 4200, 500)) }}>{foot}</div>
    </div>
  );
}

// ── Comparativa de herramientas ───────────────────────────
type Col = { name: string; kind: GlyphKind; color?: string; vals: string[]; pick?: boolean };
function Compare({ t, kicker, title, cols, rows, winAt, why, whyAt, jobs }: { t: number; kicker: string; title: string; cols: Col[]; rows: string[]; winAt: number; why: ReactNode; whyAt: number; jobs?: { j: string; p: string; kind: GlyphKind; at: number }[] }) {
  const win = inn(t, winAt, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} x={90} w={1100} />
      <div style={{ position: "absolute", left: 90, top: 118, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 1500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: `210px repeat(${cols.length}, 1fr)`, fontSize: 13.5 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: c.pick && win > 0.5 ? "#e7f6f1" : "#fafafe", borderLeft: `1px solid ${LINE}` }}>
              <Glyph kind={c.kind} color={c.color} size={30} />
              <b style={{ fontSize: 16 }}>{c.name}</b>
              {c.pick && <Chip tone={GREEN} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</Chip>}
            </div>
          ))}
          {rows.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "10px 16px", borderTop: `1px solid ${LINE}`, fontWeight: 700, color: "#45434f", ...rise(inn(t, 2200 + ri * 450), 8) }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "10px 16px", borderTop: `1px solid ${LINE}`, borderLeft: `1px solid ${LINE}`, background: c.pick && win > 0.5 ? "#f3fbf8" : undefined, color: "#45434f", lineHeight: 1.3, ...rise(inn(t, 2400 + ri * 450), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 18px", borderTop: `1px solid ${LINE}`, fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", lineHeight: 1.4, opacity: inn(t, whyAt, 500) }}>{why}</div>
      </div>
      {jobs && (
        <div style={{ position: "absolute", left: 90, top: 450, width: 1100, display: "grid", gridTemplateColumns: `repeat(${jobs.length}, 1fr)`, gap: 14 }}>
          {jobs.map((x) => (
            <div key={x.j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
              <Glyph kind={x.kind} size={28} />
              <span style={{ display: "grid" }}>
                <small style={{ color: MUTED, fontSize: 12 }}>{x.j}</small>
                <b style={{ fontSize: 14 }}>{x.p}</b>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Formulario oficial (recreación genérica) ──────────────
type Field = { label: string; value: string; at: number; span?: 1 | 2; hl?: boolean; note?: string };
function FormPage({ t, agency, title, sub, fields, color = "#1f3a5f", cps = 34, button, buttonAt, done }: { t: number; agency: string; title: string; sub?: string; fields: Field[]; color?: string; cps?: number; button?: string; buttonAt?: number; done?: string }) {
  const sent = buttonAt !== undefined && t > buttonAt;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f6f7f9", color: "#1b1b1f", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 46, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 20px", background: color, color: "#fff" }}>
        <Glyph kind="gov" color="#ffffff" size={26} />
        <b style={{ fontSize: 14, letterSpacing: "0.02em" }}>{agency}</b>
      </div>
      <div style={{ padding: "14px 26px 0", flex: 1, overflow: "hidden" }}>
        <b style={{ fontSize: 19, display: "block" }}>{title}</b>
        {sub && <small style={{ color: "#5b5b66", fontSize: 12.5 }}>{sub}</small>}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px", marginTop: 10 }}>
          {fields.map((f) => {
            const v = typed(f.value, t, f.at, cps);
            const typing = t > f.at && v.length < f.value.length;
            const on = f.hl && t > f.at;
            return (
              <label key={f.label} style={{ gridColumn: f.span === 2 ? "span 2" : undefined, display: "grid", gap: 3, fontSize: 11.5, fontWeight: 700, color: "#3d3d48", minWidth: 0 }}>
                <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {f.label}
                  {f.note && t > f.at && <Chip tone={AMBER}>{f.note}</Chip>}
                </span>
                <span style={{ minHeight: 30, display: "flex", alignItems: "center", padding: "4px 10px", borderRadius: 6, background: on ? "#fff6dd" : "#fff", border: `1.5px solid ${typing ? BLUE : on ? "#f2b233" : "#cfd3da"}`, fontSize: 13, fontWeight: 500, color: "#111", whiteSpace: "nowrap", overflow: "hidden" }}>
                  {v}
                  {typing && <Caret t={t} />}
                </span>
              </label>
            );
          })}
        </div>
        {button && (
          <span style={{ display: "inline-block", marginTop: 14, padding: "8px 20px", borderRadius: 6, background: sent ? GREEN : color, color: "#fff", fontWeight: 700, fontSize: 13.5 }}>
            {sent && done ? `✓ ${done}` : button}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const LETTERS = "ABCDEFGHIJKL";
type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };
function Grid({ file, tabs, tab, widths, head, rows, sel, fxRef, fx, num = [], rh = 32, first = 3 }: { file: string; tabs: string[]; tab: string; widths: number[]; head: ReactNode[]; rows: SRow[]; sel?: [number, number]; fxRef?: string; fx?: ReactNode; num?: number[]; rh?: number; first?: number }) {
  const RN = 34;
  const CH = 22;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => CH + r * rh;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 42, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <Glyph kind="sheet" color="#1e7e45" size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 13.5, fontWeight: 600 }}>{file}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</span>
        </div>
      </div>
      <div style={{ height: 28, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 48, padding: "1px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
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
          <div key={r} style={{ display: "flex", height: rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? VIOLET : row.hl ? "#fff4dc" : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#d9d5ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + first}</div>
            {widths.map((w, c) => (
              <div key={c} style={{ width: w, flex: "none", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start", borderRight: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap", fontSize: r === 0 ? 11.5 : 12.5, background: row.bg?.[c], fontVariantNumeric: "tabular-nums" }}>
                {row.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {sel && (
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: rh + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
      <div style={{ height: 28, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11 }}>
        {tabs.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 9px", background: x === tab ? "#e1f0e7" : undefined, color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Documento (Word) ──────────────────────────────────────
type DocLine = { text: string; at: number; h?: boolean; hl?: boolean; small?: boolean };
function DocPage({ file, lines, t }: { file: string; lines: DocLine[]; t: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#e9ebef", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", background: "#2b579a", color: "#fff", fontSize: 13 }}>
        <Glyph kind="doc" color="#ffffff" size={22} />
        <b>{file}</b>
        <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: 12 }}>Modelo · revisar con un profesional</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden", display: "grid", justifyItems: "center", paddingTop: 16 }}>
        <div style={{ width: "86%", minHeight: "100%", background: "#fff", boxShadow: "0 4px 18px rgba(0,0,0,.12)", padding: "26px 40px", color: "#1b1b1f", display: "grid", alignContent: "start", gap: 7 }}>
          {lines.map((l, i) => {
            const p = inn(t, l.at, 450);
            if (p <= 0) return null;
            return (
              <div key={i} style={{ ...rise(p, 6), fontSize: l.h ? 16 : l.small ? 11.5 : 13, fontWeight: l.h ? 800 : 400, color: l.small ? "#6b6b76" : undefined, lineHeight: 1.45, padding: l.hl ? "2px 6px" : undefined, margin: l.hl ? "0 -6px" : undefined, borderRadius: 4, background: l.hl ? "#fff1c7" : undefined }}>
                {l.text}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Cronograma ────────────────────────────────────────────
type Step = { day: string; label: string; detail: string; at: number; tone?: string };
function Timeline({ t, steps, top = 150, now }: { t: number; steps: Step[]; top?: number; now?: number }) {
  const n = steps.length;
  const gap = 1140 / n;
  const fill = now ?? 1;
  return (
    <div style={{ position: "absolute", left: 70, top, width: 1140 }}>
      <div style={{ position: "absolute", left: gap / 2, right: gap / 2, top: 26, height: 4, borderRadius: 2, background: "#dcd8f0" }} />
      <div style={{ position: "absolute", left: gap / 2, top: 26, height: 4, borderRadius: 2, background: VIOLET, width: (1140 - gap) * fill }} />
      {steps.map((s, i) => (
        <div key={s.label} style={{ position: "absolute", left: i * gap, width: gap, display: "grid", justifyItems: "center", textAlign: "center", gap: 8, ...pop(inn(t, s.at, 500)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 56, height: 56, borderRadius: "50%", background: s.tone ?? VIOLET, color: "#fff", fontWeight: 800, fontSize: 13, boxShadow: "0 10px 24px rgba(91,75,245,.3)" }}>{s.day}</span>
          <b style={{ fontSize: 14.5, color: INK, padding: "0 6px" }}>{s.label}</b>
          <small style={{ fontSize: 12, color: MUTED, lineHeight: 1.35, padding: "0 8px" }}>{s.detail}</small>
        </div>
      ))}
    </div>
  );
}

// ── Calendario anual ──────────────────────────────────────
const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
type Mark = { m: number; label: string; at: number; color?: string };
function YearCal({ t, marks, x = 70, y = 130, w = 1140 }: { t: number; marks: Mark[]; x?: number; y?: number; w?: number }) {
  const cw = (w - 11 * 10) / 12;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, display: "grid", gridTemplateColumns: `repeat(12, ${cw}px)`, gap: 10 }}>
      {MONTHS.map((m, i) => {
        const ms = marks.filter((k) => k.m === i);
        const on = ms.some((k) => t > k.at);
        return (
          <div key={m} style={{ minHeight: 230, borderRadius: 14, background: on ? "#fff" : "rgba(255,255,255,.7)", border: `1.5px solid ${on ? VIOLET : LINE}`, padding: "10px 6px", display: "grid", alignContent: "start", gap: 6, ...rise(inn(t, 200 + i * 60, 400), 10) }}>
            <b style={{ fontSize: 14, color: INK, textAlign: "center" }}>{m}</b>
            {ms.map((k) => (
              <span key={k.label} style={{ fontSize: 10.5, lineHeight: 1.25, padding: "5px 5px", borderRadius: 8, background: `${k.color ?? VIOLET}18`, color: k.color ?? VIOLET, fontWeight: 700, ...pop(inn(t, k.at, 450)) }}>
                {k.label}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ── Errores ───────────────────────────────────────────────
type ErrCard = { at: number; title: string; bad: string; good: string; fix: string };
function ErrorCards({ t, title, cards }: { t: number; title: ReactNode; cards: ErrCard[] }) {
  const w = cards.length > 4 ? 226 : 280;
  const gap = 14;
  const left = (1280 - (cards.length * w + (cards.length - 1) * gap)) / 2;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        {title}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2400, c.at + 3000) > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: left + i * (w + gap), width: w, height: 360, top: 150, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b style={{ fontSize: 18 }}>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ height: 150 }}>
              <p style={{ fontSize: 15.5, color: fixed ? INK : "#8a8597" }}>{fixed ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`} style={{ fontSize: 13 }}>
              {fixed ? `✓ ${c.fix}` : "✕ Error"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── Cierre ────────────────────────────────────────────────
function Close({ t, items, next }: { t: number; items: { k: string; v: string }[]; next: string }) {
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>0{i + 1}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5200 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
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

// ── Tarjeta de regla / joya ───────────────────────────────
function Rule({ t, at, x, y, w = 330, k = "Joya", children, until }: { t: number; at: number; x: number; y: number; w?: number; k?: string; children: ReactNode; until?: number }) {
  const p = until ? window_(t, at, until) : inn(t, at, 500);
  if (p <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ left: x, top: y, bottom: "auto", maxWidth: w, width: w, ...rise(p, 14) }}>
      <b>{k}</b>
      {children}
    </div>
  );
}

// ── Panel blanco y filas ──────────────────────────────────
function Panel({ x, y, w, h, children, style }: { x: number; y: number; w: number; h?: number; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, padding: "18px 22px", borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(41,29,112,.16)", ...style }}>{children}</div>;
}

function Row({ t, at, l, r, tone, hl }: { t: number; at: number; l: ReactNode; r: ReactNode; tone?: string; hl?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "8px 12px", borderRadius: 10, background: hl ? "#fff4dc" : "#f7f6fb", boxShadow: hl ? "inset 0 0 0 2px #ffb547" : undefined, fontSize: 14, ...rise(inn(t, at, 400), 8) }}>
      <span style={{ color: "#3c3a48" }}>{l}</span>
      <b style={{ color: tone ?? INK, whiteSpace: "nowrap" }}>{r}</b>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Datos y utilidades del caso
// ══════════════════════════════════════════════════════════
const PSH = "#0b6e4f"; // Public Service Hall (trazo propio)
const RS = "#1d4e89"; // Revenue Service (trazo propio)
const TBC = "#00a3e0";
const TABS = ["Instrucciones", "Diagnóstico", "Costes", "Cronograma", "Ingresos", "Días", "Matriz", "Escenarios", "Fuentes"];
const FILE = "costes-plazos-georgia.xlsx";
const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];

function total(ci: number, w: readonly number[]): number {
  return SCORES.reduce((a, row, ri) => a + row[ci] * w[ri], 0) / 100;
}
function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}
function gel(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} GEL`;
}
function eur(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}

/** Ingresos mensuales del caso (GEL), de febrero a diciembre de 2027. */
const MONTHLY = [0, 9800, 14000, 14000, 16800, 14000, 15400, 14000, 16800, 15400, 19600, 18200];

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleScene t={t} d={d} eyebrow="ActiveXRemote · 45 MIN CHALLENGE PRO · Global" title="Georgia: autónomo con estatus de pequeño negocio al 1 %" size={50} pills={["Public Service Hall", "rs.ge", "Banco", "Declaración mensual"]} />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const tax = Math.round(track(t, [[6500, 0], [9000, 1680]]));
  const badges = [
    { at: 1200, kind: "id" as const, b: "Individual Entrepreneur", s: "Registrado en el Public Service Hall" },
    { at: 2600, kind: "shield" as const, b: "Estatus de pequeño negocio", s: "Certificado del Revenue Service" },
    { at: 4000, kind: "bank" as const, b: "Cuenta en Tiflis", s: "Cuenta de IE en GEL, EUR y USD" },
    { at: 17000, kind: "cal" as const, b: "Declaración mensual", s: "Antes del día 15 · también a cero" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Panel x={60} y={60} w={760} h={460} style={rise(inn(t, 0, 700), 30)}>
        <span className="axr-vs__card-kicker">Noa Vidal · caso ficticio · 2027</span>
        <div style={{ display: "flex", gap: 30, alignItems: "flex-end", marginTop: 14 }}>
          <div>
            <small style={{ color: MUTED }}>Facturación anual</small>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em" }}>168.000 GEL</div>
            <small style={{ color: MUTED }}>≈ 60.000 € · 1 EUR = {String(FX).replace(".", ",")} GEL (BNG)</small>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <small style={{ color: MUTED }}>Impuesto al 1 %</small>
            <div style={{ fontSize: 44, fontWeight: 800, color: GREEN, letterSpacing: "-0.03em" }}>{gel(tax)}</div>
          </div>
        </div>
        <div style={{ position: "relative", height: 150, marginTop: 24, display: "flex", alignItems: "flex-end", gap: 10 }}>
          {MONTHLY.map((m, i) => (
            <div key={i} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 4 }}>
              <div style={{ width: "100%", height: (m / 20000) * 120 * inn(t, 1500 + i * 150, 500), borderRadius: 6, background: i === 2 ? VIOLET : "#c9c3f5" }} />
              <small style={{ fontSize: 11, color: MUTED }}>{["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</small>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
          <Row t={t} at={11500} l="Coste año 1 (impuesto incluido)" r={gel(COST_Y1)} />
          <Row t={t} at={12300} l="Años siguientes" r={gel(COST_Y2)} />
        </div>
      </Panel>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 860, top: 70 + i * 112, width: 370, ...pop(inn(t, x.at, 520)) }}>
          <Glyph kind={x.kind} color={VIOLET} size={30} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <Example x={60} y={560} dark />
    </div>
  );
}

// ── 03 · Cuándo no te sirve ───────────────────────────────
function CuandoNo({ t }: SceneProps) {
  const cards = [
    { at: 3500, k: "Sigues viviendo en España", v: "España grava tu renta mundial en el IRPF", src: "Ley del IRPF, art. 9" },
    { at: 10500, k: "Tu actividad está excluida", v: "Consultoría, licencias, cambio de divisa, profesiones reguladas…", src: "Resolución n.º 415 de 2010, anexo 4" },
    { at: 16500, k: "Facturas más de 500.000 GEL", v: "3 % desde ese mes; dos años seguidos, pierdes el estatus", src: "Código Tributario, arts. 89 y 90" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        Cuándo <em>no</em> te sirve
      </h2>
      {cards.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 70 + i * 384, top: 160, width: 364, minHeight: 280, padding: 26, borderRadius: 22, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, c.at, 600)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "50%", background: "#fdecea", color: RED, fontSize: 22, fontWeight: 800 }}>✕</span>
          <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{c.k}</b>
          <span style={{ fontSize: 16, color: "#3c3a48", lineHeight: 1.4 }}>{c.v}</span>
          <small style={{ color: MUTED }}>{c.src}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 490, textAlign: "center", fontSize: 26, fontWeight: 800, color: "#fff", ...pop(inn(t, 21000, 600)) }}>
        Para quien <span style={{ color: "#ffcf7a" }}>se muda de verdad</span> y presta servicios admitidos.
      </div>
      <Example x={70} y={600} dark />
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <Compare
      t={t}
      kicker="Registrar el IE · 3 caminos"
      title="La mejor opción para cada trabajo"
      cols={[
        { name: "Hacerlo tú", kind: "gov", color: PSH, vals: ["26 GEL (1 día) · 75 GEL (en el día)", "Solo el registro", "Tú, en georgiano", "No"] },
        { name: "ExpatHub", kind: "box", color: VIOLET, pick: true, vals: ["Desde 600 GEL + IVA", "Registro, rs.ge y estatus", "Incluido", "+600 GEL"] },
        { name: "PB Services", kind: "box", color: "#7a4bd0", vals: ["Presupuesto", "Registro y estatus", "Incluido", "Sí"] },
      ]}
      rows={["Precio", "Qué incluye", "Alta en rs.ge", "Por poder (remoto)"]}
      winAt={19000}
      why={
        <>
          <b>Por qué ExpatHub:</b> el único con precio publicado que incluye el alta en rs.ge y el estatus, que es donde se pierden semanas. Precios del 4 dic. 2026.
        </>
      }
      whyAt={19300}
      jobs={[
        { j: "Registrar y estatus", p: "ExpatHub", kind: "box", at: 19000 },
        { j: "Declarar cada mes", p: "rs.ge (o ExpatHub Lite)", kind: "form", at: 19800 },
        { j: "Cuenta", p: "TBC Bank", kind: "bank", at: 20600 },
        { j: "Tipo de cambio", p: "nbg.gov.ge", kind: "globe", at: 21400 },
      ]}
    />
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Enlaces({ t }: SceneProps) {
  return (
    <>
      <LinkList
        t={t}
        kicker="Preparación · enlaces"
        title="Abre estas ocho pestañas"
        items={[
          { kind: "gov", color: PSH, title: "NAPR · tasas y plazos", url: "napr.gov.ge/en/page/fees-and-terms", at: 3000 },
          { kind: "form", color: RS, title: "Revenue Service · portal", url: "rs.ge", at: 5000 },
          { kind: "doc", title: "Código Tributario de Georgia", url: "matsne.gov.ge/en/document/view/1043717", at: 8000 },
          { kind: "globe", title: "Tipo de cambio oficial", url: "nbg.gov.ge", at: 9800 },
          { kind: "box", title: "ExpatHub · registro de IE", url: "expathub.ge", at: 11000 },
          { kind: "bank", color: TBC, title: "TBC · solicitud no residente", url: "tbcbank.ge", at: 11800 },
          { kind: "doc", color: RED, title: "BOE · convenio España–Georgia", url: "boe.es · BOE-A-2011-9527", at: 13000 },
          { kind: "shield", color: AMBER, title: "AEAT · jurisdicciones no cooperativas", url: "sede.agenciatributaria.gob.es", at: 15000 },
        ]}
        note="Matsne tiene versión en inglés del Código Tributario: comprueba que lees la última consolidación."
        noteAt={9000}
      />
      <Cursor t={t} path={[[1200, [900, 650]], [2800, [300, 165]], [4800, [820, 165]], [7800, [300, 230]], [9600, [820, 230]], [10800, [300, 295]], [11600, [820, 295]], [12800, [300, 360]], [14800, [820, 360]], [18000, [900, 600]]]} clicks={[3000, 5000, 8000, 9800, 11000, 11800, 13000, 15000]} />
    </>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <FilesRow
      t={t}
      n="6"
      files={[
        { ext: "XLSX", name: "costes-plazos-georgia.xlsx", use: "Costes, cronograma, umbral y 183 días", at: 3000 },
        { ext: "DOCX", name: "guia-senior-georgia.docx", use: "Guía senior completa", at: 5000 },
        { ext: "ZIP", name: "documentos-modelo-georgia.zip", use: "Consentimiento, poder, carta al banco", at: 8000 },
        { ext: "ICS", name: "calendario-georgia-2027.ics", use: "12 declaraciones con aviso", at: 13000 },
        { ext: "CSV", name: "calendario-georgia-2027.csv", use: "Las mismas fechas, con fuente", at: 13800 },
        { ext: "MD", name: "prompts-georgia.md", use: "Actividad, declaración y asesor", at: 14600 },
      ]}
      foot={
        <>
          En Google Drive: <b style={{ color: "#fff" }}>Nuevo → Subir archivo → Abrir con Google Sheets</b>. Todo viene con el caso de Noa: sustitúyelo por el tuyo.
        </>
      }
    />
  );
}

// ── 07 · Diagnóstico ──────────────────────────────────────
function Diagnostico({ t }: SceneProps) {
  const qa: [string, string, number][] = [
    ["Dónde viviré", "Tiflis desde feb. 2027", 4500],
    ["Pareja o hijos menores en España", "No", 7500],
    ["Actividad", "Desarrollo de apps por encargo", 2000],
    ["¿Consultoría o licencia?", "No", 3000],
    ["Clientes", "Empresas de DE, NL y EE. UU.", 10000],
    ["Facturación anual", "≈ 60.000 € ≈ 168.000 GEL", 15000],
    ["¿Más de 500.000 GEL?", "No", 16500],
    ["Días previstos en España", "55", 17500],
  ];
  const rows: SRow[] = qa.map(([q, a, at]) => ({ cells: [q, typed(a, t, at, 40)], bg: [undefined, "#fff4dc"] }));
  rows.push({ cells: ["Veredicto", t > 18200 ? "Encaja: vives en Georgia y tu actividad está admitida" : ""], bold: true, bg: [undefined, t > 18200 ? "#dcefd9" : undefined] });
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={800} h={520} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Grid file={FILE} tabs={TABS} tab="Diagnóstico" widths={[270, 460]} head={["Pregunta", "Respuesta de Noa (caso ficticio)"]} rows={rows} sel={t > 15000 ? [6, 1] : undefined} fxRef={t > 18200 ? "B16" : "B4"} fx={t > 18200 ? '=IF(OR(B14>183,B15="Sí"),"Sigues siendo residente en España…","Encaja…")' : ""} rh={38} />
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 880, top: 80, width: 350, ...pop(inn(t, 500, 500)) }}>
        <Glyph kind="id" size={32} />
        <span>
          <b>Noa Vidal</b>
          <small>Persona ficticia · apps móviles por encargo</small>
        </span>
      </div>
      <Panel x={880} y={200} w={350} style={rise(inn(t, 15000, 500), 14)}>
        <span className="axr-vs__card-kicker">Al cambio oficial</span>
        <div style={{ fontSize: 34, fontWeight: 800, marginTop: 4 }}>{gel(Math.round(track(t, [[15000, 0], [16500, 168000]])))}</div>
        <small style={{ color: MUTED }}>1 EUR = {String(FX).replace(".", ",")} GEL · Banco Nacional de Georgia, 5 dic. 2026</small>
        <div style={{ height: 10, borderRadius: 5, background: "#ece9f7", marginTop: 12, overflow: "hidden" }}>
          <div style={{ width: `${(168000 / THRESHOLD) * 100 * inn(t, 16500, 900)}%`, height: "100%", background: GREEN }} />
        </div>
        <small style={{ color: MUTED }}>34 % del umbral de 500.000 GEL</small>
      </Panel>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 08 · Actividades excluidas ────────────────────────────
function Actividad({ t }: SceneProps) {
  const ex = [
    { k: "Consultoría", at: 4500 },
    { k: "Actividades con licencia o permiso", at: 5600 },
    { k: "Cambio de divisa", at: 6700 },
    { k: "Actividad médica", at: 9500 },
    { k: "Arquitectura", at: 10200 },
    { k: "Jurídica, notarial o auditoría", at: 10900 },
    { k: "Juego", at: 11600 },
    { k: "Cesión de personal", at: 12300 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Preparación · actividades excluidas del estatus" title="La lista que más solicitudes tumba" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 640, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {ex.map((e) => (
          <div key={e.k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", fontSize: 16, fontWeight: 700, ...pop(inn(t, e.at, 450)) }}>
            <span style={{ color: RED, fontSize: 18 }}>✕</span>
            {e.k}
          </div>
        ))}
        <small style={{ gridColumn: "span 2", color: MUTED, opacity: inn(t, 13000, 400) }}>Resolución del Gobierno n.º 415 de 2010, anexo 4 (texto original). Confirma la versión vigente en matsne.gov.ge.</small>
      </div>
      <Panel x={750} y={130} w={460} style={rise(inn(t, 15000, 600), 20)}>
        <span className="axr-vs__card-kicker">La factura de Noa</span>
        <div style={{ marginTop: 10, padding: "12px 14px", borderRadius: 10, background: "#fdecea", textDecoration: t > 17500 ? "line-through" : undefined, color: "#7a1d16", fontSize: 15 }}>«Consultoría tecnológica para apps»</div>
        <div style={{ marginTop: 10, padding: "12px 14px", borderRadius: 10, background: "#f3fbf8", color: GREEN, fontSize: 15, fontWeight: 700, ...pop(inn(t, 17500, 500)) }}>«Desarrollo de aplicaciones móviles por encargo»</div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, color: MUTED, lineHeight: 1.4 }}>Precisa y veraz: si de verdad es consultoría, el estatus no es para ti.</p>
      </Panel>
      <Turn t={t} at={20500} min={3} />
      <Example y={668} />
    </div>
  );
}

// ── 09 · Matriz ───────────────────────────────────────────
function Matriz({ t }: SceneProps) {
  const w = SCENARIOS.base;
  const shown = (ri: number, ci: number) => t > 4500 + (ri * 4 + ci) * 60;
  const tot = OPTIONS.map((_, ci) => total(ci, w));
  const order = [...tot].sort((a, b) => b - a);
  const rows: SRow[] = CRITERIA.map((c, ri) => ({
    cells: [c.k, String(w[ri]), ...OPTIONS.map((_, ci) => (shown(ri, ci) ? String(SCORES[ri][ci]) : ""))],
    bg: [undefined, "#fff4dc", ...OPTIONS.map((_, ci) => (shown(ri, ci) ? HEAT[SCORES[ri][ci]] : undefined))],
    hl: ri === 3 && t > 14000,
  }));
  rows.push({ cells: ["Suma de pesos", "100", "OK"], bold: true, bg: [undefined, "#dcefd9"] });
  rows.push({ cells: ["Nota ponderada", "", ...tot.map((v, ci) => (t > 9500 + ci * 300 ? dec(v) : ""))], bold: true, bg: [undefined, undefined, ...tot.map((v) => (t > 9500 && v === order[0] ? "#bfe5c6" : t > 9500 ? "#eef0ff" : undefined))] });
  rows.push({ cells: ["Puesto", "", ...tot.map((v) => (t > 11000 ? `${order.indexOf(v) + 1}.º` : ""))], bold: true });
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={30} y={36} w={900} h={500} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Grid file={FILE} tabs={TABS} tab="Matriz" widths={[270, 56, 130, 130, 110, 140]} head={["Criterio", "Peso", ...OPTIONS]} rows={rows} num={[1, 2, 3, 4, 5]} sel={t > 9500 ? [8, 2] : undefined} fxRef={t > 9500 ? "C12" : "B4"} fx={t > 9500 ? "=SUMPRODUCT($B$4:$B$9,C4:C9)/100" : "25"} rh={36} />
      </AppWindow>
      <Rule t={t} at={14000} x={950} y={70} w={290} k="El criterio que manda">
        «Encaje con dónde vas a vivir». Si te quedas en España, el IE georgiano baja a 1 y deja de ganar.
      </Rule>
      <Example x={30} y={560} dark />
    </div>
  );
}

// ── 10 · Domicilio legal ──────────────────────────────────
function Domicilio({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={40} w={720} h={560} url="documentos-modelo-georgia.zip › consentimiento-propietario.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocPage
          t={t}
          file="consentimiento-propietario.docx"
          lines={[
            { text: "CONSENT OF THE OWNER OF REAL ESTATE", at: 600, h: true },
            { text: "Bilingüe inglés / georgiano · modelo genérico", at: 1100, small: true },
            { text: "I, [owner full name], personal number [ ], owner of the property at [address, Tbilisi], cadastral code [ ],", at: 4200 },
            { text: "give my consent to register this address as the legal address of the Individual Entrepreneur [Noa Vidal].", at: 5200, hl: true },
            { text: "Period: [from] – [to]. This consent does not create a lease or any right of residence.", at: 6400 },
            { text: "Signature of the owner: ____________  Date: ____________", at: 7600 },
            { text: "Revisa el formato que acepta el Public Service Hall antes de firmar.", at: 8400, small: true },
          ]}
        />
      </AppWindow>
      <Panel x={810} y={70} w={420} style={rise(inn(t, 4000, 600), 20)}>
        <span className="axr-vs__card-kicker">La regla (NAPR)</span>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Sin consentimiento solo si la dirección es la de tu documento de identidad. En los demás casos, hace falta el del propietario.</p>
        <small style={{ color: MUTED }}>napr.gov.ge · preguntas frecuentes</small>
      </Panel>
      <Panel x={810} y={290} w={420} style={rise(inn(t, 9500, 600), 20)}>
        <span className="axr-vs__card-kicker">Plan B · domicilio legal virtual</span>
        <div style={{ fontSize: 40, fontWeight: 800, marginTop: 4 }}>
          {Math.round(track(t, [[10000, 0], [11500, 390]]))} <small style={{ fontSize: 16, color: MUTED }}>GEL/año + IVA</small>
        </div>
        <small style={{ color: MUTED }}>ExpatHub · expathub.ge</small>
      </Panel>
    </div>
  );
}

// ── 11 · Registro en el Public Service Hall ───────────────
function Registro({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={820} h={590} url="Public Service Hall · Tiflis · registro de IE" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Public Service Hall · National Agency of Public Registry (recreación)"
          title="Registration of an Individual Entrepreneur"
          sub="Solicitud en ventanilla · caso ficticio"
          color={PSH}
          fields={[
            { label: "Applicant (passport)", value: "Noa Vidal · ES pasaporte", at: 4500 },
            { label: "Georgian phone", value: "+995 5XX XXX XXX", at: 5600 },
            { label: "E-mail", value: "noa@ejemplo.com", at: 6500 },
            { label: "Legal address (with owner consent)", value: "Domicilio legal virtual, Tbilisi", at: 7400 },
            { label: "Activity", value: "Mobile application development to order", at: 10000, span: 2, hl: true },
            { label: "Service term", value: "1 working day · 26 GEL", at: 15500, hl: true },
            { label: "Extract (English)", value: "20 GEL + 26 GEL", at: 20000 },
          ]}
          button="Pagar y presentar"
          buttonAt={17500}
          done="Registrado · número de identificación asignado"
        />
      </AppWindow>
      <Panel x={890} y={60} w={350} style={rise(inn(t, 15500, 600), 20)}>
        <span className="axr-vs__card-kicker">Tasas NAPR</span>
        <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
          <Row t={t} at={15700} l="1 día hábil" r="26 GEL" hl />
          <Row t={t} at={16200} l="En el mismo día" r="75 GEL" />
          <Row t={t} at={20200} l="Extracto (1 día)" r="20 GEL" />
          <Row t={t} at={20800} l="Extracto en inglés" r="+26 GEL" />
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>napr.gov.ge/en/page/fees-and-terms</small>
      </Panel>
      <Cursor t={t} path={[[9600, [700, 600]], [10000, [400, 330]], [17300, [150, 500]]]} clicks={[10000, 17500]} />
      <Example x={40} y={640} dark />
    </div>
  );
}

// ── 12 · Por poder notarial ───────────────────────────────
function Poder({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · registro en remoto" title="Por representante, con poder notarial" />
      <Timeline
        t={t}
        top={150}
        now={prog(t, 4500, 10000)}
        steps={[
          { day: "1", label: "Notario en España", detail: "Poder para registrar el IE y pedir el estatus", at: 4500 },
          { day: "2", label: "Apostilla", detail: "En el colegio notarial (La Haya)", at: 6000 },
          { day: "3", label: "Traducción", detail: "Al georgiano; confirma el formato", at: 7500 },
          { day: "4", label: "Envío", detail: "Original al representante en Tiflis", at: 9000 },
          { day: "5", label: "Registro", detail: "Sin que tú viajes", at: 10000, tone: GREEN },
        ]}
      />
      <Panel x={220} y={380} w={840} style={rise(inn(t, 10000, 600), 16)}>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.45 }}>
          ExpatHub: <b>+600 GEL</b> por el trámite remoto. Pero el 1 % solo tiene sentido si <b>vives en Georgia</b>: registrarte desde España no te cambia la residencia fiscal.
        </p>
        <small style={{ color: MUTED }}>napr.gov.ge (representación con documento notarial) · expathub.ge</small>
      </Panel>
      <Turn t={t} at={15000} min={5} />
      <Example y={668} />
    </div>
  );
}

// ── 13 · rs.ge ─────────────────────────────────────────────
function RsGe({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={200} y={50} w={880} h={540} url="rs.ge · Revenue Service" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Revenue Service of Georgia · portal (recreación)"
          title="Authorization"
          sub="Usuario del contribuyente · caso ficticio"
          color={RS}
          fields={[
            { label: "Username", value: "noa.vidal.ie", at: 4500 },
            { label: "Password", value: "••••••••••••", at: 5800 },
            { label: "SMS code (+995)", value: "4 8 1 9 2 7", at: 7200, hl: true },
            { label: "Taxpayer ID", value: "3XXXXXXXX (IE)", at: 8500 },
          ]}
          button="Entrar"
          buttonAt={9300}
          done="Dentro · Declaraciones · Pagos · Estatus"
        />
      </AppWindow>
      <Rule t={t} at={14500} x={890} y={420} w={340} k="Truco">
        Guarda usuario y número de contribuyente en tu gestor de contraseñas el mismo día. El SMS llega al número georgiano: no lo des de baja.
      </Rule>
      <Example x={200} y={620} dark />
    </div>
  );
}

// ── 14 · Estatus de pequeño negocio ───────────────────────
function Estatus({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={800} h={560} url="rs.ge · Small business status" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Revenue Service of Georgia (recreación)"
          title="Application for small business status"
          sub="Tax Code, arts. 88–90 · caso ficticio"
          color={RS}
          fields={[
            { label: "Individual Entrepreneur", value: "Noa Vidal", at: 2000 },
            { label: "Taxpayer ID", value: "3XXXXXXXX", at: 2800 },
            { label: "Activity", value: "Mobile application development to order", at: 10500, span: 2, hl: true },
            { label: "Start date", value: "Confírmala con tu contable", at: 15500, note: "cambió en 2026" },
            { label: "Expected annual turnover", value: "168.000 GEL", at: 16500 },
          ]}
          button="Solicitar"
          buttonAt={18000}
          done="Certificado de pequeño negocio emitido"
        />
      </AppWindow>
      <Panel x={870} y={100} w={370} style={rise(inn(t, 4000, 600), 20)}>
        <span className="axr-vs__card-kicker">Código Tributario</span>
        <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
          <Row t={t} at={4400} l="Art. 88" r="Para personas físicas empresarias" />
          <Row t={t} at={5000} l="Art. 89" r="Certificado · pérdida" />
          <Row t={t} at={5600} l="Art. 90" r="1 % · 3 % > 500.000" />
        </div>
      </Panel>
      <Turn t={t} at={20000} min={4} />
      <Example x={40} y={630} dark />
    </div>
  );
}

// ── 15 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const docs = ["Pasaporte", "Extracto del registro (inglés)", "Número georgiano", "Contratos y facturas de clientes"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · la cuenta" title="TBC o Bank of Georgia" />
      <Panel x={70} y={130} w={540} style={rise(inn(t, 3500, 600), 20)}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph kind="bank" color={TBC} size={36} />
          <b style={{ fontSize: 22 }}>TBC Bank</b>
          <Chip tone={GREEN} style={{ marginLeft: "auto" }}>La elegida</Chip>
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, marginTop: 10 }}>
          {Math.round(track(t, [[4000, 0], [5500, 50]]))} GEL <small style={{ fontSize: 15, color: MUTED }}>por estudiar la solicitud</small>
        </div>
        <small style={{ color: RED, fontWeight: 700 }}>No reembolsable aunque te la denieguen</small>
      </Panel>
      <Panel x={650} y={130} w={560} style={rise(inn(t, 9500, 600), 20)}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph kind="bank" color="#ff5b00" size={36} />
          <b style={{ fontSize: 22 }}>Bank of Georgia</b>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 15.5, lineHeight: 1.45 }}>Solicitud en línea para no residentes (kyc.bog.ge). Tasa de estudio: <b>no publica el importe</b>.</p>
      </Panel>
      <Panel x={70} y={360} w={1140} style={rise(inn(t, 15000, 600), 16)}>
        <span className="axr-vs__card-kicker">Lleva</span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 10 }}>
          {docs.map((d, i) => (
            <Row key={d} t={t} at={15400 + i * 500} l={d} r="✓" tone={GREEN} />
          ))}
        </div>
      </Panel>
      <Turn t={t} at={20000} min={4} />
      <Example y={668} />
    </div>
  );
}

// ── 16 · Declaración mensual ──────────────────────────────
function Declaracion({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={820} h={590} url="rs.ge · Declarations · Small business monthly return" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Revenue Service of Georgia (recreación)"
          title="Small business income tax return · March 2027"
          sub="Caso ficticio · ingresos convertidos con el tipo oficial de cada cobro"
          color={RS}
          fields={[
            { label: "Period", value: "03/2027", at: 2500 },
            { label: "Status", value: "Small business · 1 %", at: 3200 },
            { label: "Gross income (GEL)", value: "14.000", at: 5500, hl: true },
            { label: "Of which: invoice 1 (EUR → GEL)", value: "2.500 € × 2,80 = 7.000", at: 6800 },
            { label: "Of which: invoice 2 (USD → GEL)", value: "2.600 $ × 2,69 = 7.000", at: 8000, note: "tipos ilustrativos" },
            { label: "Tax 1 %", value: "140 GEL", at: 10000, hl: true },
            { label: "Due date (return and payment)", value: "15/04/2027", at: 14500, hl: true },
          ]}
          button="Presentar y pagar"
          buttonAt={16500}
          done="Presentada · pago de 140 GEL"
        />
      </AppWindow>
      <Rule t={t} at={19000} x={890} y={70} w={350} k="Regla segura">
        Mes sin ingresos: presenta la declaración igualmente. Proveedores locales informan de multas desde 2026 (no confirmado en fuente oficial).
      </Rule>
      <Toast t={t} at={16800} until={19500} x={360} y={560} tone="ok">
        ✓ Declaración de marzo presentada
      </Toast>
      <Example x={40} y={640} dark text="Caso ficticio · tipos de cambio ilustrativos · usa los del BNG" />
    </div>
  );
}

// ── 17 · Umbral ───────────────────────────────────────────
function Umbral({ t }: SceneProps) {
  let acc = 0;
  const cum = MONTHLY.map((m) => (acc += m));
  const W0 = 980;
  const scale = (v: number) => (v / 520000) * W0;
  const p = prog(t, 1000, 6000);
  const shownTo = Math.floor(p * 12);
  const val = cum[Math.max(0, Math.min(11, shownTo - 1))] * (shownTo > 0 ? 1 : 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · control del umbral" title="Acumulado del año frente a 500.000 GEL" />
      <div style={{ position: "absolute", left: 150, top: 170, width: W0, height: 60, borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", overflow: "hidden" }}>
        <div style={{ width: scale(val), height: "100%", background: GREEN }} />
      </div>
      <div style={{ position: "absolute", left: 150 + scale(400000), top: 150, height: 100, borderLeft: `3px dashed ${AMBER}`, opacity: inn(t, 14000, 400) }}>
        <small style={{ position: "absolute", top: -22, left: -60, width: 120, textAlign: "center", color: AMBER, fontWeight: 800 }}>Aviso 400.000</small>
      </div>
      <div style={{ position: "absolute", left: 150 + scale(500000), top: 150, height: 100, borderLeft: `3px solid ${RED}` }}>
        <small style={{ position: "absolute", top: -22, left: -60, width: 120, textAlign: "center", color: RED, fontWeight: 800 }}>500.000</small>
      </div>
      <div style={{ position: "absolute", left: 150, top: 250, fontSize: 30, fontWeight: 800, color: INK }}>{gel(val)} <small style={{ fontSize: 15, color: MUTED }}>acumulado 2027 · caso ficticio</small></div>
      <div style={{ position: "absolute", left: 150, top: 320, width: W0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Panel x={0} y={0} w={470} style={{ position: "relative", ...rise(inn(t, 4000, 500), 14) }}>
          <b style={{ fontSize: 18 }}>Por encima de 500.000 GEL</b>
          <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>3 % desde el mes en que lo superas hasta final de año (art. 90).</p>
        </Panel>
        <Panel x={0} y={0} w={470} style={{ position: "relative", ...rise(inn(t, 9500, 500), 14) }}>
          <b style={{ fontSize: 18 }}>Dos años seguidos</b>
          <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Pierdes el estatus desde el año siguiente (art. 89).</p>
        </Panel>
      </div>
      <Turn t={t} at={17500} min={5} />
      <Example y={668} />
    </div>
  );
}

// ── 18 · IVA y pensiones ──────────────────────────────────
function IvaPension({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Optimización · lo que se olvida" title="IVA y pensiones" />
      <Panel x={70} y={130} w={550} style={rise(inn(t, 2500, 600), 20)}>
        <span className="axr-vs__card-kicker">IVA · art. 165</span>
        <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6 }}>100.000 GEL</div>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>de operaciones sujetas en 12 meses → registro obligatorio, solicitud en 2 días hábiles.</p>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3c3a48", opacity: inn(t, 8000, 400) }}>Servicios a empresas de fuera: se localizan donde está el cliente (art. 162¹). Confírmalo con tu contable.</p>
      </Panel>
      <Panel x={660} y={130} w={550} style={rise(inn(t, 13500, 600), 20)}>
        <span className="axr-vs__card-kicker">Pensión acumulativa</span>
        <div style={{ fontSize: 40, fontWeight: 800, marginTop: 6 }}>4 %</div>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Voluntaria para autónomos; una vez dentro, obligatoria. Alcanza a extranjeros con residencia permanente.</p>
        <small style={{ color: MUTED }}>Ley de pensiones acumulativas · matsne.gov.ge</small>
      </Panel>
      <Example y={668} />
    </div>
  );
}

// ── 19 · Residencia fiscal ────────────────────────────────
function Residencia({ t }: SceneProps) {
  const days = Math.round(track(t, [[1000, 0], [5500, 183]]));
  const cells = 12 * 31;
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Optimización · residencia fiscal en Georgia" title="183 días en cualquier periodo de 12 meses" />
      <Panel x={70} y={130} w={640} style={rise(inn(t, 400, 500), 16)}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(31, 1fr)", gap: 3 }}>
          {Array.from({ length: cells }, (_, i) => (
            <i key={i} style={{ display: "block", height: 9, borderRadius: 2, background: i >= 31 && i - 31 < days ? GREEN : "#ece9f7" }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
          <b style={{ fontSize: 28 }}>{days} / 183 días</b>
          <small style={{ color: MUTED }}>Código Tributario, art. 34</small>
        </div>
      </Panel>
      <Rule t={t} at={6000} x={750} y={130} w={460} k="Cuenta cualquier parte de un día">
        Guarda sellos, tarjetas de embarque y el contrato de alquiler. Apunta cada entrada y salida en la pestaña Días.
      </Rule>
      <Panel x={750} y={330} w={460} style={rise(inn(t, 11500, 500), 14)}>
        <span className="axr-vs__card-kicker">Vía de grandes patrimonios</span>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>El art. 34 permite la residencia por patrimonio según una orden del Ministerio de Finanzas. Requisitos: confírmalos en fuente oficial.</p>
      </Panel>
      <Panel x={70} y={420} w={640} style={rise(inn(t, 17000, 500), 14)}>
        <b style={{ fontSize: 18 }}>Con los días cumplidos: certificado de residencia fiscal</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3c3a48" }}>Pídelo al Revenue Service: es la prueba que usará tu asesor en España.</p>
      </Panel>
      <Example y={668} />
    </div>
  );
}

// ── 20 · España ───────────────────────────────────────────
function Espana({ t }: SceneProps) {
  const rules = [
    { k: "Más de 183 días en España en el año", at: 3000 },
    { k: "Centro de intereses económicos en España", at: 5500 },
    { k: "Cónyuge no separado e hijos menores viven en España (presunción)", at: 8000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        En España: <em>lo que decide todo</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 140, width: 620, display: "grid", gap: 12 }}>
        <small style={{ color: "#b9b2ff", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Eres residente en España si… (Ley del IRPF, art. 9)</small>
        {rules.map((r) => (
          <div key={r.k} style={{ padding: "16px 20px", borderRadius: 14, background: "#fff", color: INK, fontSize: 17, fontWeight: 600, ...rise(inn(t, r.at, 500), 12) }}>
            {r.k}
          </div>
        ))}
      </div>
      <Panel x={740} y={140} w={460} style={rise(inn(t, 10500, 600), 20)}>
        <span className="axr-vs__card-kicker">Convenio España–Georgia</span>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Firmado el 7 jun. 2010, en vigor el 1 jul. 2011. Su art. 4 desempata si los dos países te consideran residente.</p>
        <small style={{ color: MUTED }}>boe.es · BOE-A-2011-9527</small>
      </Panel>
      <Panel x={740} y={360} w={460} style={rise(inn(t, 16000, 600), 20)}>
        <span className="axr-vs__card-kicker">Lista de no cooperativas</span>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Georgia <b>no está</b> (Orden HFP/115/2023, modificada en 2026).</p>
        <small style={{ color: MUTED }}>sede.agenciatributaria.gob.es</small>
      </Panel>
      <Turn t={t} at={20500} min={5} />
      <Example x={80} y={640} dark />
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorCards
      t={t}
      title={
        <>
          5 errores y <em>su arreglo</em>
        </>
      }
      cards={[
        { at: 3000, title: "Seguir en España", bad: "«Me registro y sigo en Barcelona»", good: "Mudarte de verdad y acreditarlo", fix: "Diagnóstico de residencia" },
        { at: 6000, title: "Llamarlo consultoría", bad: "«Consultoría tecnológica»", good: "«Desarrollo de apps por encargo»", fix: "Descripción precisa" },
        { at: 9000, title: "Mes sin declarar", bad: "«Este mes no facturé»", good: "Declaración presentada antes del 15", fix: "Calendario" },
        { at: 11500, title: "Cambio inventado", bad: "«Pongo 3 lari por euro»", good: "Tipo oficial del BNG de cada cobro", fix: "Pestaña Ingresos" },
        { at: 15000, title: "Sin certificado", bad: "«Ya lo pediré si me lo piden»", good: "Certificado al cumplir 183 días", fix: "Pestaña Días" },
      ]}
    />
  );
}

// ── 22 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows: SRow[] = COSTS.map((c, i) => ({
    cells: [c.k, t > 3500 + i * 250 ? gel(c.y1) : "", t > 3500 + i * 250 ? gel(c.y2) : "", <span key="s" style={{ fontSize: 11, color: MUTED }}>{c.src}</span>],
    hl: i === 2 && t > 10000,
  }));
  rows.push({ cells: ["Total (GEL)", gel(COST_Y1), gel(COST_Y2), ""], bold: true, bg: [undefined, "#dcefd9", "#dcefd9"] });
  rows.push({ cells: ["Total (EUR, BNG 2,7966)", t > 5500 ? eur(COST_Y1 / FX) : "", t > 5500 ? eur(COST_Y2 / FX) : "", ""], bold: true });
  rows.push({ cells: ["Asesor en España (año de salida)", "presupuesto", "—", "pídelo cerrado"], bg: [undefined, "#fff4dc"] });
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={50} w={1200} h={470} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Grid file={FILE} tabs={TABS} tab="Costes" widths={[380, 140, 160, 440]} head={["Partida (caso ficticio, sin IVA de servicios)", "Año 1", "Años siguientes", "Fuente"]} rows={rows} num={[1, 2]} sel={t > 3500 ? [6, 1] : undefined} fxRef="B9" fx="=SUM(B4:B8)" rh={36} />
      </AppWindow>
      <Rule t={t} at={10000} x={820} y={540} w={420} k="Si declaras tú en rs.ge">
        Quitas la contabilidad: 3.000 GEL menos al año.
      </Rule>
      <Example x={40} y={560} dark />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Close
      t={t}
      items={[
        { k: "Resultado", v: "Tu IE con estatus de pequeño negocio, cuenta y declaración mensual" },
        { k: "Archivos", v: "Hoja de costes y umbral, guía senior, modelos, calendario y prompts" },
        { k: "Checklist", v: "Diez comprobaciones en Georgia y en España" },
      ]}
      next="Bulgaria: una EOOD en la Unión Europea"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "cuando-no": CuandoNo,
  herramientas: Herramientas,
  enlaces: Enlaces,
  descargables: Descargables,
  diagnostico: Diagnostico,
  actividad: Actividad,
  matriz: Matriz,
  domicilio: Domicilio,
  registro: Registro,
  poder: Poder,
  rsge: RsGe,
  estatus: Estatus,
  banco: Banco,
  declaracion: Declaracion,
  umbral: Umbral,
  "iva-pension": IvaPension,
  residencia: Residencia,
  espana: Espana,
  errores: Errores,
  costes: Costes,
  cierre: Cierre,
};
