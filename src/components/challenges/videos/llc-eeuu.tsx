"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, COST_Y1, COST_Y2, CRITERIA, OPTIONS, SCENARIOS, SCORES, STATES } from "@/lib/challenges/videos/llc-eeuu";

// ══════════════════════════════════════════════════════════
//  Challenge 71 · LLC en EE. UU. para no residentes (PRO, línea GLOBAL)
//  25 escenas. Guion, tiempos y narración en lib/challenges/videos/llc-eeuu.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  Las pantallas (Firstbase, el registro de Wyoming, el SS-4, Mercury, el
//  Form 5472) se dibujan con trazo propio y genérico, sin logotipos ni
//  capturas. Caso ficticio: Álex Navarro y Norte Pixel LLC. Las cifras
//  coinciden con la hoja de scripts/challenges/llc-eeuu/build.py.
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
const LLC = "Norte Pixel LLC";
const FB = "#3b5bdb"; // Firstbase (trazo propio)
const MERC = "#1f2a44"; // Mercury (trazo propio)
const IRS = "#24405f";
const TABS = ["Instrucciones", "Diagnóstico", "Costes", "Proveedores", "Cronograma", "Matriz", "Escenarios", "Movimientos", "Fuentes"];
const FILE = "costes-plazos-llc.xlsx";

function total(ci: number, w: readonly number[]): number {
  return SCORES.reduce((a, row, ri) => a + row[ci] * w[ri], 0) / 100;
}
function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}
function usd(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} USD`;
}
const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleScene t={t} d={d} eyebrow="ActiveXRemote · 45 MIN CHALLENGE PRO · Global" title="LLC en EE. UU. para no residentes, sin multas" pills={["Estado", "EIN", "Banco", "Form 5472"]} />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const rows: SRow[] = COSTS.map((c, i) => ({
    cells: [c.k, t > 6200 + i * 250 ? usd(c.y1) : "", t > 6200 + i * 250 ? usd(c.y2) : "", <span key="s" style={{ fontSize: 11, color: MUTED }}>{c.src}</span>],
  }));
  rows.push({ cells: ["Total", t > 8200 ? usd(COST_Y1) : "", t > 8200 ? usd(COST_Y2) : "", ""], bold: true, bg: [undefined, "#dcefd9", "#dcefd9"] });
  rows.push({ cells: ["Asesoría en España", "presupuesto", "presupuesto", "pídelo cerrado"], bg: [undefined, "#fff4dc", "#fff4dc"] });
  const badges = [
    { at: 1200, kind: "doc" as const, b: `${LLC} · Wyoming`, s: "Articles aprobados · unipersonal" },
    { at: 2600, kind: "id" as const, b: "EIN recibido", s: "SS-4 con «Foreign» en 7b" },
    { at: 4000, kind: "bank" as const, b: "Cuenta en USD", s: "Mercury · plan base 0 USD/mes" },
    { at: 12500, kind: "cal" as const, b: "5472 + 1120 pro forma", s: "15 de abril · por fax, no e-file" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={50} w={820} h={470} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 700), 40)}>
        <Grid file={FILE} tabs={TABS} tab="Costes" widths={[300, 120, 140, 200]} head={["Partida (caso ficticio)", "Año 1", "Años siguientes", "Fuente"]} rows={rows} num={[1, 2]} sel={t > 8200 ? [7, 1] : undefined} fxRef={t > 8200 ? "B10" : "A3"} fx={t > 8200 ? "=SUM(B4:B9)" : "Partida"} rh={34} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 890, top: 70 + i * 112, width: 350, ...pop(inn(t, x.at, 520)) }}>
          <Glyph kind={x.kind} color={VIOLET} size={30} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <Spot t={t} at={8200} until={12000} x={40 + 34 + 300} y={50 + 40 + 70 + 22 + 34 * 7} w={260} h={34} />
      <Example x={40} y={560} dark />
    </div>
  );
}

// ── 03 · La advertencia de España ─────────────────────────
function AvisoEspana({ t }: SceneProps) {
  const nodes = [
    { x: 80, l: "Clientes de EE. UU.", s: "pagan 84.000 USD", at: 4000, kind: "globe" as const },
    { x: 470, l: LLC, s: "transparente · disregarded entity", at: 5200, kind: "doc" as const },
    { x: 860, l: "Álex, en Valencia", s: "IRPF: atribución de rentas", at: 10500, kind: "id" as const },
  ];
  const flow = prog(t, 5500, 12000);
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Objetivo · la advertencia que va primero" title="Si vives en España, la renta de tu LLC tributa en España" />
      {nodes.map((n) => (
        <div key={n.l} style={{ position: "absolute", left: n.x, top: 150, width: 340, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.14)", display: "grid", gap: 6, ...pop(inn(t, n.at, 600)) }}>
          <Glyph kind={n.kind} size={36} />
          <b style={{ fontSize: 20 }}>{n.l}</b>
          <small style={{ color: MUTED, fontSize: 14 }}>{n.s}</small>
        </div>
      ))}
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 420 + i * 390, top: 210, width: 50, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${VIOLET} ${Math.min(1, flow * 2 - i) * 100}%, #dcd8f0 0)` }} />
      ))}
      <div style={{ position: "absolute", left: 470, top: 310, width: 340, textAlign: "center", ...rise(inn(t, 4500, 500)) }}>
        <Chip tone={GREEN} style={{ fontSize: 13 }}>EE. UU.: sin impuesto de sociedades para la LLC</Chip>
      </div>
      <div style={{ position: "absolute", left: 860, top: 310, width: 340, textAlign: "center", ...rise(inn(t, 11000, 500)) }}>
        <Chip tone={RED} style={{ fontSize: 13 }}>España: todo a tu IRPF</Chip>
      </div>
      <Panel x={180} y={380} w={920} style={rise(inn(t, 17000, 600), 16)}>
        <span className="axr-vs__card-kicker">Fuente oficial</span>
        <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.45 }}>
          Resolución de la DGT de 6 de febrero de 2020 (BOE-A-2020-2108): una entidad extranjera es de <b>atribución de rentas</b> si no tributa por un impuesto personal en su país y sus rentas se atribuyen a sus miembros, se repartan o no.
        </p>
      </Panel>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontSize: 26, fontWeight: 800, color: INK, letterSpacing: "-0.02em", ...pop(inn(t, 21500, 600)) }}>
        Para cobrar y contratar como empresa de EE. UU. <span style={{ color: RED }}>No para pagar menos.</span>
      </div>
      <Example y={668} />
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <Compare
      t={t}
      kicker="Constituir · 3 proveedores con precio publicado"
      title="La mejor herramienta para cada trabajo"
      cols={[
        { name: "Firstbase", kind: "box", color: FB, pick: true, vals: ["99 USD + tasa del estado", "Wyoming o Delaware", "299 USD/año", "899 USD/año publicado"] },
        { name: "doola", kind: "box", color: "#7a4bd0", vals: ["Starter 297 USD/año", "Cualquier estado", "Incluido en el paquete", "Tax & Compliance 1.999 USD/año"] },
        { name: "Stripe Atlas", kind: "box", color: "#635bff", vals: ["500 USD una vez", "Solo Delaware (LLC o C corp)", "1.er año incl.; luego 100 USD", "No incluido"] },
      ]}
      rows={["Alta", "Estados", "Agente registrado", "5472 + 1120"]}
      winAt={21000}
      why={
        <>
          <b>Por qué Firstbase:</b> el coste anual queda cerrado con el 5472 incluido por escrito. Atlas, si vas a levantar capital con una C corp. Precios de lista del 4 dic. 2026.
        </>
      }
      whyAt={21500}
      jobs={[
        { j: "Constituir", p: "Firstbase", kind: "box", at: 21000 },
        { j: "EIN", p: "IRS · SS-4", kind: "form", at: 21800 },
        { j: "Cuenta en USD", p: "Mercury", kind: "bank", at: 22600 },
        { j: "5472 + 1120", p: "Firstbase · 899 USD", kind: "cal", at: 23400 },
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
          { kind: "box", color: FB, title: "Firstbase · alta", url: "onboarding.firstbase.io/start", at: 3500 },
          { kind: "gov", title: "Wyoming · buscador y tasas", url: "wyobiz.wyo.gov · sos.wyo.gov", at: 5500 },
          { kind: "form", color: IRS, title: "IRS · instrucciones del SS-4", url: "irs.gov/instructions/iss4", at: 8500 },
          { kind: "form", color: IRS, title: "IRS · instrucciones del 5472", url: "irs.gov/instructions/i5472", at: 10000 },
          { kind: "shield", title: "FinCEN · BOI", url: "fincen.gov/boi", at: 13000 },
          { kind: "bank", color: MERC, title: "Mercury · abrir cuenta", url: "app.mercury.com/signup", at: 14500 },
          { kind: "doc", color: RED, title: "BOE · atribución de rentas", url: "boe.es · BOE-A-2020-2108", at: 16000 },
          { kind: "gov", color: AMBER, title: "Delaware · impuesto anual", url: "corp.delaware.gov", at: 17200 },
        ]}
        note="Solo vas a mirar: no pagues nada hasta terminar el diagnóstico."
        noteAt={9000}
      />
      <Cursor t={t} path={[[1500, [900, 650]], [3300, [300, 165]], [5300, [820, 165]], [8300, [300, 230]], [9800, [820, 230]], [12800, [300, 295]], [14300, [820, 295]], [15800, [300, 360]], [17000, [820, 360]], [19500, [900, 600]]]} clicks={[3500, 5500, 8500, 10000, 13000, 14500, 16000, 17200]} />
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
        { ext: "XLSX", name: "costes-plazos-llc.xlsx", use: "Costes, cronograma, matriz y 5472", at: 3500 },
        { ext: "DOCX", name: "guia-senior-llc.docx", use: "Guía senior completa", at: 5500 },
        { ext: "ZIP", name: "documentos-modelo-llc.zip", use: "Operating Agreement, SS-4, carta al banco", at: 8500 },
        { ext: "ICS", name: "calendario-llc-2027.ics", use: "Obligaciones con aviso", at: 9800 },
        { ext: "CSV", name: "calendario-llc-2027.csv", use: "Las mismas fechas, con fuente", at: 10600 },
        { ext: "MD", name: "prompts-llc.md", use: "Revisión y asesor", at: 11400 },
      ]}
      foot={
        <>
          En Google Drive: <b style={{ color: "#fff" }}>Nuevo → Subir archivo → Abrir con Google Sheets</b>. Todo viene con el caso de Álex: sustitúyelo por el tuyo.
        </>
      }
    />
  );
}

// ── 07 · Diagnóstico ──────────────────────────────────────
function Diagnostico({ t }: SceneProps) {
  const qa: [string, string, number][] = [
    ["Residencia fiscal", "España (Valencia)", 2000],
    ["Desde dónde trabaja", "Valencia, en remoto", 3200],
    ["Clientes", "70 % EE. UU. (USD) · 30 % UE", 5500],
    ["Facturación año 1", "84.000 USD", 7500],
    ["Por qué una LLC", "ACH, Stripe US, contratos", 10000],
    ["¿Pagar menos?", "No", 15000],
    ["Producto", "Solo servicios", 16500],
    ["Presencia física en EE. UU.", "Ninguna", 17500],
  ];
  const rows: SRow[] = qa.map(([q, a, at], i) => ({
    cells: [q, typed(a, t, at, 40)],
    bg: [undefined, i === 5 && t > at ? "#dcefd9" : "#fff4dc"],
    hl: i === 5 && t > 15000,
  }));
  rows.push({ cells: ["Veredicto", t > 16000 ? "Seguir: motivos operativos, no fiscales" : ""], bold: true, bg: [undefined, t > 16000 ? "#dcefd9" : undefined] });
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={800} h={520} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Grid file={FILE} tabs={TABS} tab="Diagnóstico" widths={[260, 470]} head={["Pregunta", "Respuesta de Álex (caso ficticio)"]} rows={rows} sel={t > 15000 ? [6, 1] : undefined} fxRef={t > 16000 ? "B15" : "B9"} fx={t > 16000 ? '=IF(AND(ISNUMBER(SEARCH("España",B4)),LEFT(B9,2)="Sí"),"No abras la LLC por esto","Seguir…")' : ""} rh={38} />
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 880, top: 80, width: 350, ...pop(inn(t, 500, 500)) }}>
        <Glyph kind="id" size={32} />
        <span>
          <b>Álex Navarro</b>
          <small>Persona ficticia · diseño de producto y web</small>
        </span>
      </div>
      <Rule t={t} at={15000} x={880} y={210} w={350} k="La línea que más importa">
        Si vives en España y la respuesta es «sí, para pagar menos», la hoja te para. La LLC no cambia dónde tributas.
      </Rule>
      <Turn t={t} at={19500} min={4} />
      <Cursor t={t} path={[[1200, [700, 600]], [1900, [600, 180]], [9800, [600, 330]], [14800, [600, 370]], [17500, [600, 450]]]} clicks={[2000, 10000, 15000]} />
    </div>
  );
}

// ── 08 · Estados ──────────────────────────────────────────
function Estados({ t }: SceneProps) {
  const ats = [3500, 10000, 16500];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Preparación · tres estados" title="Wyoming, Delaware o New Mexico" />
      {STATES.map((s, i) => {
        const on = t > ats[i];
        return (
          <div key={s.k} style={{ position: "absolute", left: 70 + i * 384, top: 130, width: 364, minHeight: 380, padding: "22px 24px", borderRadius: 20, background: "#fff", boxShadow: on ? `0 0 0 3px ${VIOLET}, 0 24px 60px rgba(41,29,112,.18)` : "0 24px 60px rgba(41,29,112,.12)", display: "grid", alignContent: "start", gap: 12, ...rise(inn(t, 600 + i * 300, 500), 20) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph kind="gov" size={34} />
              <b style={{ fontSize: 24 }}>{s.k}</b>
            </div>
            <Row t={t} at={ats[i] + 400} l="Alta" r={s.alta} />
            <div style={{ ...rise(inn(t, ats[i] + 1200, 400), 8), padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", fontSize: 14, lineHeight: 1.4 }}>
              <small style={{ color: MUTED, display: "block" }}>Cada año</small>
              <b>{s.anual}</b>
            </div>
            <div style={{ ...rise(inn(t, ats[i] + 2200, 400), 8), padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", fontSize: 14, lineHeight: 1.4 }}>
              <small style={{ color: MUTED, display: "block" }}>Plazo</small>
              <b>{s.plazo}</b>
            </div>
            <small style={{ color: MUTED, opacity: inn(t, ats[i] + 2800, 400) }}>Fuente: {s.fuente} · 4 dic. 2026</small>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 70, right: 70, top: 540, padding: "14px 20px", borderRadius: 14, background: "#fff4dc", color: INK, fontSize: 16, fontWeight: 600, ...rise(inn(t, 22000, 500)) }}>
        En los tres: agente registrado con dirección física en el estado. Stripe Atlas solo constituye en Delaware.
      </div>
      <Example y={668} />
    </div>
  );
}

// ── 09 · Matriz ───────────────────────────────────────────
function Matriz({ t }: SceneProps) {
  const w = SCENARIOS.base;
  const shown = (ri: number, ci: number) => t > 5000 + (ri * 4 + ci) * 60;
  const tot = OPTIONS.map((_, ci) => total(ci, w));
  const order = [...tot].sort((a, b) => b - a);
  const rows: SRow[] = CRITERIA.map((c, ri) => ({
    cells: [c.k, t > 4500 + ri * 200 ? String(w[ri]) : "", ...OPTIONS.map((_, ci) => (shown(ri, ci) ? String(SCORES[ri][ci]) : ""))],
    bg: [undefined, "#fff4dc", ...OPTIONS.map((_, ci) => (shown(ri, ci) ? HEAT[SCORES[ri][ci]] : undefined))],
  }));
  rows.push({ cells: ["Suma de pesos", "100", "OK"], bold: true, bg: [undefined, "#dcefd9"] });
  rows.push({ cells: ["Nota ponderada", "", ...tot.map((v, ci) => (t > 10500 + ci * 300 ? dec(v) : ""))], bold: true, bg: [undefined, undefined, ...tot.map((v) => (t > 10500 && v === order[0] ? "#bfe5c6" : t > 10500 ? "#eef0ff" : undefined))] });
  rows.push({ cells: ["Puesto", "", ...tot.map((v) => (t > 12000 ? `${order.indexOf(v) + 1}.º` : ""))], bold: true });
  rows.push({ cells: ["Ganador · ventaja", "", t > 13000 ? `${OPTIONS[tot.indexOf(order[0])]} · ${dec(order[0] - order[1])}` : "", t > 13800 ? <Chip key="a" tone={AMBER}>Ajustada</Chip> : ""] });
  const coste = OPTIONS.map((_, ci) => total(ci, SCENARIOS.coste));
  const cMax = Math.max(...coste);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={30} y={36} w={900} h={540} url={`Google Sheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Grid file={FILE} tabs={TABS} tab="Matriz" widths={[290, 56, 110, 120, 110, 130]} head={["Criterio", "Peso", ...OPTIONS]} rows={rows} num={[1, 2, 3, 4, 5]} sel={t > 10500 ? [8, 2] : undefined} fxRef={t > 10500 ? "C12" : "B4"} fx={t > 10500 ? "=SUMPRODUCT($B$4:$B$9,C4:C9)/100" : "20"} rh={36} />
      </AppWindow>
      <Panel x={950} y={100} w={300} style={pop(inn(t, 16000, 600))}>
        <span className="axr-vs__card-kicker">Escenario: solo coste</span>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {OPTIONS.map((o, ci) => (
            <Row key={o} t={t} at={16400 + ci * 250} l={o} r={dec(coste[ci])} hl={coste[ci] === cMax} tone={coste[ci] === cMax ? GREEN : undefined} />
          ))}
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13, color: MUTED, lineHeight: 1.4 }}>Si solo cuenta el coste, gana no abrirla.</p>
      </Panel>
      <Turn t={t} at={20500} min={4} />
      <Example x={30} y={600} dark />
    </div>
  );
}

// ── 10 · Agente registrado ────────────────────────────────
function Agente({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · agente registrado" title="Quien recibe las cartas oficiales de tu LLC" />
      <div style={{ position: "absolute", left: 90, top: 140, width: 520, height: 330, borderRadius: 22, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.14)", padding: 26, ...rise(inn(t, 500, 600), 20) }}>
        <span className="axr-vs__card-kicker">Articles of Organization · extracto</span>
        <div style={{ display: "grid", gap: 10, marginTop: 14, fontSize: 15 }}>
          <Row t={t} at={1500} l="Nombre" r={LLC} />
          <Row t={t} at={5500} l="Agente registrado" r="Firstbase (agente)" hl={t > 5500 && t < 11500} />
          <Row t={t} at={6200} l="Dirección del agente" r="Dirección física en Wyoming" hl={t > 6200 && t < 11500} />
          <Row t={t} at={7000} l="Dirección postal" r="Valencia, España" />
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: RED, fontWeight: 700, opacity: inn(t, 8500, 400) }}>Sin agente contratado → riesgo de disolución administrativa.</p>
      </div>
      <Panel x={650} y={140} w={540} style={rise(inn(t, 11000, 600), 20)}>
        <span className="axr-vs__card-kicker">Coste</span>
        <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 6 }}>
          {Math.round(track(t, [[11500, 0], [13500, 299]]))} <small style={{ fontSize: 18, color: MUTED }}>USD/año · Firstbase</small>
        </div>
        <small style={{ color: MUTED }}>firstbase.io/pricing · por estado, facturado anualmente</small>
      </Panel>
      <Rule t={t} at={15500} x={650} y={330} w={540} k="Truco">
        Renovación en el calendario un mes antes y con una tarjeta que no caduque ese año.
      </Rule>
      <Example y={668} />
    </div>
  );
}

// ── 11 · Pedido en Firstbase ──────────────────────────────
function Pedido({ t }: SceneProps) {
  const steps = ["Entidad", "Estado", "Nombre", "Miembros", "Datos", "Pago"];
  const cur = t < 5500 ? 1 : t < 11500 ? 2 : t < 16500 ? 3 : 5;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={40} w={1160} h={580} url="onboarding.firstbase.io/start" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f8fc", color: INK, display: "flex" }}>
          <aside style={{ width: 230, padding: "22px 18px", background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 10 }}>
            <b style={{ color: FB, fontSize: 16 }}>Firstbase · Start</b>
            {steps.map((s, i) => (
              <span key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: i === cur ? 800 : 500, color: i <= cur ? INK : "#9a97aa" }}>
                <i style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: i < cur ? GREEN : i === cur ? FB : "#e6e4ef", color: "#fff", fontStyle: "normal", fontSize: 11 }}>{i < cur ? "✓" : i + 1}</i>
                {s}
              </span>
            ))}
          </aside>
          <div style={{ flex: 1, padding: "26px 34px", display: "grid", alignContent: "start", gap: 14 }}>
            <div style={{ display: "flex", gap: 12 }}>
              {["LLC", "C corp"].map((x) => (
                <span key={x} style={{ padding: "12px 22px", borderRadius: 12, border: `2px solid ${x === "LLC" && t > 1500 ? FB : LINE}`, background: "#fff", fontWeight: 700 }}>{x}</span>
              ))}
              {["Delaware", "Wyoming"].map((x) => (
                <span key={x} style={{ padding: "12px 22px", borderRadius: 12, border: `2px solid ${x === "Wyoming" && t > 3500 ? FB : LINE}`, background: "#fff", fontWeight: 700 }}>{x}</span>
              ))}
            </div>
            <label style={{ display: "grid", gap: 4, fontSize: 13, fontWeight: 700 }}>
              Nombre de la empresa
              <span style={{ padding: "10px 12px", borderRadius: 10, border: `2px solid ${t > 5500 && t < 11500 ? FB : LINE}`, background: "#fff", fontSize: 15, fontWeight: 500 }}>
                {typed(LLC, t, 6000, 14)}
                {t > 6000 && t < 11500 && <Caret t={t} />}
              </span>
            </label>
            {t > 9200 && <Chip tone={GREEN} style={{ justifySelf: "start", fontSize: 13, ...pop(inn(t, 9200, 400)) }}>✓ Disponible en el registro de Wyoming</Chip>}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, opacity: inn(t, 11500, 400) }}>
              <Row t={t} at={11800} l="Miembro" r="Álex Navarro" />
              <Row t={t} at={12600} l="Participación" r="100 %" />
              <Row t={t} at={13400} l="Gestión" r="Member-managed" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: inn(t, 16500, 400) }}>
              <Row t={t} at={16700} l="Dirección" r="Valencia, España" />
              <Row t={t} at={17300} l="Documento" r="Pasaporte ✓" />
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, display: "grid", gap: 6, ...rise(inn(t, 18500, 500), 10) }}>
              <Row t={t} at={18700} l="Firstbase Start" r="99 USD" />
              <Row t={t} at={19200} l="Tasa del estado (Wyoming)" r="100 USD" />
              <Row t={t} at={19700} l="Agente registrado" r="299 USD/año" />
            </div>
          </div>
        </div>
      </AppWindow>
      <Cursor t={t} path={[[800, [600, 600]], [1400, [420, 140]], [3300, [700, 140]], [5800, [600, 205]], [11400, [600, 205]], [12000, [500, 330]], [16300, [500, 330]], [18000, [900, 500]]]} clicks={[1500, 3500, 5800, 12000]} />
      <Example x={60} y={640} dark />
    </div>
  );
}

// ── 12 · Articles of Organization ─────────────────────────
function Articles({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={40} w={760} h={560} url="wyobiz.wyo.gov · Limited Liability Company" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Wyoming Secretary of State · Business Division (recreación)"
          title="Articles of Organization"
          sub="Limited Liability Company · los datos de este ejemplo son ficticios"
          fields={[
            { label: "1. Nombre de la LLC", value: LLC, at: 4500, span: 2, hl: true },
            { label: "2. Agente registrado", value: "Firstbase (agente)", at: 6500 },
            { label: "Dirección física del agente", value: "Dirección en Wyoming", at: 7300 },
            { label: "3. Dirección postal", value: "Calle Ficticia 1, Valencia, España", at: 8200, span: 2 },
            { label: "4. Organizador", value: "Firstbase (por Álex Navarro)", at: 9400 },
            { label: "Fecha", value: "07/12/2026", at: 10000 },
          ]}
          button="Presentar"
          buttonAt={10400}
          done="Presentado · pendiente de aprobación"
          color="#4b2e83"
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 860, top: 100, width: 370, padding: 24, borderRadius: 20, background: "#fff", color: INK, display: "grid", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, 11000, 600)) }}>
        <Glyph kind="doc" size={40} color={GREEN} />
        <b style={{ fontSize: 20 }}>Aprobado · PDF sellado</b>
        <small style={{ color: MUTED, fontSize: 14, lineHeight: 1.4 }}>Guárdalo en «LLC/01-constitución». Lo pedirán:</small>
        {["El IRS (EIN)", "Mercury", "Tu asesor en España"].map((x, i) => (
          <Row key={x} t={t} at={12500 + i * 600} l={x} r="✓" tone={GREEN} />
        ))}
      </div>
      <Toast t={t} at={10600} until={13500} x={360} y={560}>
        Tasa del estado: 100 USD
      </Toast>
      <Turn t={t} at={16500} min={5} />
      <Example x={60} y={630} dark />
    </div>
  );
}

// ── 13 · Operating Agreement ──────────────────────────────
function Operating({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={40} w={760} h={570} url="documentos-modelo-llc.zip › operating-agreement-unipersonal.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocPage
          t={t}
          file="operating-agreement-unipersonal.docx"
          lines={[
            { text: "OPERATING AGREEMENT OF NORTE PIXEL LLC", at: 600, h: true },
            { text: "A Wyoming Limited Liability Company · Single-Member", at: 1200, small: true },
            { text: "1. Formation. The Company was formed on [date] by filing Articles of Organization with the Wyoming Secretary of State.", at: 2200 },
            { text: "2. Sole Member. Álex Navarro holds 100 % of the membership interest.", at: 5000, hl: true },
            { text: "3. Management. The Company is member-managed.", at: 6000, hl: true },
            { text: "4. Fiscal year. The fiscal year ends on December 31.", at: 7000, hl: true },
            { text: "5. Tax classification. Disregarded entity for U.S. federal tax purposes.", at: 8000 },
            { text: "6. Capital contributions · 7. Distributions · 8. Dissolution · 9. Signature", at: 9000 },
            { text: "Modelo genérico: revísalo con un profesional antes de firmar.", at: 10000, small: true },
          ]}
        />
      </AppWindow>
      <Panel x={850} y={70} w={380} style={rise(inn(t, 10000, 600), 20)}>
        <span className="axr-vs__card-kicker">Prompt de revisión</span>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, fontFamily: "var(--axr-code, monospace)", color: "#3c3a48" }}>{typed("Comprueba nombre exacto, miembro único, member-managed, cierre en diciembre y coherencia con Articles y SS-4…", t, 10800, 40)}</p>
      </Panel>
      <Rule t={t} at={15500} x={850} y={330} w={380} k="Joya">
        «Norte Pixel LLC» y «Norte Pixel, LLC» son dos nombres para el banco. Copia el del certificado, hasta la coma.
      </Rule>
      <Example x={60} y={640} dark />
    </div>
  );
}

// ── 14 · SS-4 ─────────────────────────────────────────────
function Ss4({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={840} h={600} url="Form SS-4 · Application for Employer Identification Number" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Department of the Treasury · Internal Revenue Service (recreación)"
          title="Form SS-4 · Application for EIN"
          sub="Caso ficticio · solicitante sin SSN ni ITIN"
          color={IRS}
          cps={30}
          fields={[
            { label: "1  Legal name of entity", value: LLC, at: 6500, span: 2 },
            { label: "7a  Name of responsible party", value: "Álex Navarro", at: 8500 },
            { label: "7b  SSN, ITIN or EIN", value: "Foreign", at: 11000, hl: true, note: "sin ITIN" },
            { label: "8a  Is this application for an LLC?", value: "Yes", at: 16000 },
            { label: "8b  Number of members · 8c  Organized in US?", value: "1 · Yes", at: 17200 },
            { label: "9a  Type of entity", value: "Other: Foreign-owned disregarded entity", at: 20000, span: 2, hl: true },
            { label: "10  Reason for applying", value: "Started new business: digital services", at: 22200 },
            { label: "12  Closing month of accounting year", value: "December", at: 23300, hl: true },
          ]}
        />
      </AppWindow>
      <Panel x={900} y={60} w={340} style={rise(inn(t, 1500, 600), 20)}>
        <span className="axr-vs__card-kicker">Por qué el SS-4</span>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>El EIN en línea exige SSN o ITIN. Sin ellos, el IRS lo tramita con el SS-4 por fax, teléfono o correo.</p>
        <small style={{ color: MUTED }}>irs.gov/instructions/iss4</small>
      </Panel>
      <Rule t={t} at={11500} x={900} y={280} w={340} k="Joya · línea 7b" until={19500}>
        «Foreign» o N/A si no tienes ni puedes tener SSN o ITIN. No pidas el ITIN para esto.
      </Rule>
      <Rule t={t} at={24500} x={900} y={280} w={340} k="Tercero autorizado">
        Firstbase firma como Third Party Designee; su autorización termina al recibir el EIN. Firmas tú.
      </Rule>
      <Example x={40} y={650} dark />
    </div>
  );
}

// ── 15 · Envío del SS-4 y EIN ─────────────────────────────
function Ein({ t }: SceneProps) {
  const ways = [
    { at: 3500, kind: "fax" as const, k: "Fax (desde fuera de EE. UU.)", v: "304-707-9471", s: "En general, 4 días hábiles con fax de respuesta" },
    { at: 8000, kind: "chat" as const, k: "Teléfono internacional", v: "267-941-1099", s: "Lun–vie 6:00–23:00 (Este) · EIN en la llamada" },
    { at: 12500, kind: "doc" as const, k: "Correo", v: "EIN International Operation", s: "Cincinnati, OH 45999 · unas 4 semanas" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · enviar el SS-4" title="Tres vías oficiales para el EIN" />
      {ways.map((w, i) => (
        <div key={w.k} style={{ position: "absolute", left: 70 + i * 384, top: 140, width: 364, padding: 24, borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.14)", display: "grid", gap: 8, ...pop(inn(t, w.at, 600)) }}>
          <Glyph kind={w.kind} color={IRS} size={40} />
          <small style={{ color: MUTED, fontWeight: 700 }}>{w.k}</small>
          <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{w.v}</b>
          <small style={{ color: "#3c3a48", fontSize: 14, lineHeight: 1.4 }}>{w.s}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 330, top: 400, width: 620, padding: "20px 26px", borderRadius: 18, background: "#fff", border: `2px solid ${GREEN}`, display: "flex", gap: 18, alignItems: "center", ...pop(inn(t, 13500, 600)) }}>
        <Glyph kind="id" color={GREEN} size={46} />
        <span style={{ display: "grid" }}>
          <small style={{ color: MUTED }}>Carta del IRS · {LLC}</small>
          <b style={{ fontSize: 28, letterSpacing: "0.08em" }}>EIN XX-XXXXXXX</b>
          <small style={{ color: MUTED }}>Guárdala en «LLC/02-EIN»: el banco la pide</small>
        </span>
      </div>
      <Turn t={t} at={17500} min={5} />
      <Example y={668} />
    </div>
  );
}

// ── 16 · ITIN ─────────────────────────────────────────────
function Itin({ t }: SceneProps) {
  const cases = [
    { k: "Pedir el EIN de la LLC", v: "No hace falta", ok: false, at: 10500 },
    { k: "Presentar una declaración personal en EE. UU.", v: "Sí (si no tienes SSN)", ok: true, at: 5500 },
    { k: "Aplicar un beneficio del convenio", v: "Sí", ok: true, at: 7500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · ITIN (Form W-7)" title="¿Necesitas un ITIN?" />
      <Panel x={170} y={150} w={940} style={rise(inn(t, 600, 500), 16)}>
        <div style={{ display: "grid", gap: 12 }}>
          {cases.map((c) => (
            <div key={c.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderRadius: 14, background: c.ok ? "#f3fbf8" : "#fdecea", fontSize: 19, ...rise(inn(t, c.at, 500), 10) }}>
              <span>{c.k}</span>
              <b style={{ color: c.ok ? GREEN : RED }}>{c.v}</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 14, color: MUTED }}>irs.gov/individuals/individual-taxpayer-identification-number · SS-4 línea 7b</small>
      </Panel>
      <Example y={668} />
    </div>
  );
}

// ── 17 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const docs = ["Articles sellados", "Carta del EIN", "Operating Agreement firmado", "Pasaporte de Álex"];
  const desc = "Estudio de diseño de producto y desarrollo web para startups de EE. UU. Clientes B2B, contratos mensuales, cobro por ACH. Web: norte-pixel.example";
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={40} w={820} h={570} url="app.mercury.com/signup" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfbfd", color: INK, padding: "24px 32px", display: "grid", alignContent: "start", gap: 12 }}>
          <b style={{ fontSize: 20, color: MERC }}>Abrir cuenta de empresa · recreación</b>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {docs.map((d, i) => (
              <Row key={d} t={t} at={5200 + i * 700} l={d} r={t > 5600 + i * 700 ? "✓ subido" : "…"} tone={GREEN} />
            ))}
          </div>
          <label style={{ display: "grid", gap: 4, fontSize: 13, fontWeight: 700 }}>
            Describe tu negocio
            <span style={{ minHeight: 84, padding: "10px 12px", borderRadius: 10, border: `2px solid ${t > 10000 && t < 16000 ? MERC : LINE}`, background: "#fff", fontSize: 14, fontWeight: 500, lineHeight: 1.45 }}>
              {typed(desc, t, 10300, 22)}
              {t > 10300 && t < 16000 && <Caret t={t} />}
            </span>
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, opacity: inn(t, 14000, 400) }}>
            <Row t={t} at={14000} l="Volumen mensual previsto" r="7.000 USD" />
            <Row t={t} at={14600} l="Países de los clientes" r="EE. UU., UE" />
          </div>
          <div style={{ padding: "10px 14px", borderRadius: 10, background: "#fff4dc", fontSize: 13.5, fontWeight: 600, opacity: inn(t, 16000, 400) }}>Antes de enviar: comprueba que tu país de residencia está admitido. La lista cambia.</div>
        </div>
      </AppWindow>
      <Panel x={900} y={60} w={330} style={rise(inn(t, 1000, 600), 20)}>
        <span className="axr-vs__card-kicker">Mercury · plan base</span>
        <div style={{ fontSize: 46, fontWeight: 800, marginTop: 4 }}>0 USD<small style={{ fontSize: 16, color: MUTED }}>/mes</small></div>
        <small style={{ color: MUTED }}>Sin saldo mínimo · cambio de divisa 1 % · mercury.com/pricing</small>
      </Panel>
      <Panel x={900} y={300} w={330} style={rise(inn(t, 20000, 600), 20)}>
        <span className="axr-vs__card-kicker">Plan B · Wise Business</span>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>Datos de cuenta en USD por <b>31 USD</b>. Recibir USD sin wire, gratis; wire entrante 6,11 USD.</p>
      </Panel>
      <Cursor t={t} path={[[4500, [400, 600]], [5100, [250, 160]], [7500, [650, 200]], [10100, [400, 300]], [17000, [600, 520]]]} clicks={[5200, 5900, 6600, 7300, 10200]} />
      <Example x={50} y={640} dark />
    </div>
  );
}

// ── 18 · BOI ───────────────────────────────────────────────
function Boi({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Workshop · BOI (FinCEN)" title="El registro de titulares reales, hoy" />
      <Timeline
        t={t}
        top={150}
        now={prog(t, 2000, 9000)}
        steps={[
          { day: "2024", label: "Entra en vigor", detail: "Obligación general de informar", at: 1500, tone: "#9a97aa" },
          { day: "mar. 25", label: "Regla provisional", detail: "Exime a sociedades de EE. UU.", at: 4500 },
          { day: "ago. 26", label: "Regla final", detail: "11 ago., en vigor el 14 ago. 2026", at: 6500, tone: GREEN },
          { day: "Hoy", label: "Tu LLC", detail: "Constituida en EE. UU.: exenta", at: 10000, tone: GREEN },
        ]}
      />
      <Panel x={220} y={400} w={840} style={rise(inn(t, 10000, 500), 14)}>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45 }}>
          «U.S. companies are exempt from BOI reporting requirements.» <small style={{ color: MUTED }}>fincen.gov/boi</small>
        </p>
        <p style={{ margin: "8px 0 0", fontSize: 15, color: "#3c3a48" }}>Revísalo cada año: va en el calendario el 1 de septiembre.</p>
      </Panel>
      <Turn t={t} at={14500} min={4} />
      <Example y={668} />
    </div>
  );
}

// ── 19 · Form 5472 ────────────────────────────────────────
function F5472({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={800} h={600} url="Form 5472 + Form 1120 (pro forma)" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          agency="Internal Revenue Service (recreación)"
          title="Form 5472 · Information Return of a 25% Foreign-Owned U.S. Corporation"
          sub="Con un 1120 pro forma como portada · arriba: «Foreign-owned U.S. DE»"
          color={IRS}
          cps={36}
          fields={[
            { label: "1a  Name of reporting corporation", value: LLC, at: 5500 },
            { label: "1b  EIN", value: "XX-XXXXXXX", at: 6500 },
            { label: "Part II · 25 % foreign shareholder", value: "Álex Navarro · Spain", at: 8000, span: 2 },
            { label: "Part IV · contributions received", value: "558 USD (constitución, agente, software)", at: 11500, hl: true },
            { label: "Part IV · distributions paid", value: "0 USD (ejercicio 2026)", at: 13000, hl: true },
            { label: "Part V · other amounts", value: "Gastos pagados por el propietario", at: 14800, span: 2 },
          ]}
          button="Enviar por fax · 855-887-7737"
          buttonAt={18500}
          done="Fax confirmado · guarda el justificante"
        />
      </AppWindow>
      <Panel x={870} y={60} w={370} style={rise(inn(t, 17000, 600), 20)}>
        <span className="axr-vs__card-kicker">Cómo se presenta</span>
        <Row t={t} at={17400} l="Electrónico" r="No" tone={RED} />
        <div style={{ height: 6 }} />
        <Row t={t} at={17800} l="Fax" r="855-887-7737" />
        <div style={{ height: 6 }} />
        <Row t={t} at={18200} l="Correo" r="Ogden, UT 84201" />
      </Panel>
      <div style={{ position: "absolute", left: 870, top: 300, width: 370, padding: 22, borderRadius: 20, background: "#fdecea", color: RED, ...pop(inn(t, 22000, 600)) }}>
        <small style={{ fontWeight: 800, letterSpacing: "0.08em" }}>MULTA</small>
        <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em" }}>{Math.round(track(t, [[22000, 0], [23500, 25000]])).toLocaleString("es-ES")} USD</div>
        <small style={{ color: "#7a1d16", fontSize: 13.5 }}>Y otros 25.000 si sigue sin presentarse 90 días tras el aviso del IRS · irs.gov/instructions/i5472</small>
      </div>
      <Example x={40} y={650} dark text="Caso ficticio · importes ilustrativos · no es asesoramiento" />
    </div>
  );
}

// ── 20 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Optimización · calendario 2027 de Norte Pixel" title="Las fechas que no se pueden perder" />
      <YearCal
        t={t}
        y={120}
        marks={[
          { m: 2, label: "31 mar · Modelo 720 (si > 50.000 €)", at: 3500, color: RED },
          { m: 3, label: "15 abr · 5472 + 1120", at: 7500 },
          { m: 3, label: "Antes: Form 7004 si no llegas", at: 9500, color: AMBER },
          { m: 5, label: "Campaña de la renta: IRPF", at: 13000, color: RED },
          { m: 8, label: "1 sep · Revisar BOI", at: 14500, color: GREEN },
          { m: 9, label: "15 oct · 5472 con prórroga", at: 11000, color: AMBER },
          { m: 10, label: "Renovar agente (1 mes antes)", at: 15500, color: GREEN },
          { m: 11, label: "Informe anual de Wyoming", at: 16000 },
        ]}
      />
      <div style={{ position: "absolute", left: 70, top: 390, width: 1140, display: "flex", gap: 14, ...rise(inn(t, 16500, 500)) }}>
        <Chip tone={VIOLET} style={{ fontSize: 13 }}>EE. UU.</Chip>
        <Chip tone={RED} style={{ fontSize: 13 }}>España</Chip>
        <Chip tone={AMBER} style={{ fontSize: 13 }}>Prórroga</Chip>
        <Chip tone={GREEN} style={{ fontSize: 13 }}>Mantenimiento</Chip>
        <span style={{ marginLeft: "auto", fontSize: 13, color: MUTED }}>calendario-llc-2027.ics · aviso 7 días antes · confirma las fechas españolas con tu asesor</span>
      </div>
      <Turn t={t} at={18000} min={4} />
      <Example y={668} />
    </div>
  );
}

// ── 21 · ECI y sales tax ──────────────────────────────────
function Eci({ t }: SceneProps) {
  const cases = [
    { k: "Diseñas desde Valencia para un cliente de Nueva York", v: "Fuente extranjera", ok: true, at: 6000 },
    { k: "Trabajas dos meses en una oficina de Austin", v: "Revisar: posible ECI", ok: false, at: 11000 },
    { k: "Contratas a alguien en EE. UU. que vende por ti", v: "Revisar: posible ECI", ok: false, at: 12500 },
    { k: "Vendes plantillas digitales a consumidores de EE. UU.", v: "Revisar sales tax por estado", ok: false, at: 17500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Optimización · origen de la renta" title="Por qué EE. UU. no grava a Álex (y cuándo sí podría)" />
      <Panel x={120} y={130} w={1040} style={rise(inn(t, 3000, 500), 16)}>
        <p style={{ margin: "0 0 12px", fontSize: 16 }}>
          IRS: servicios personales → fuente <b>donde se prestan</b>. Renta conectada (ECI): la de fuente de EE. UU. ligada a un negocio allí.
        </p>
        <div style={{ display: "grid", gap: 10 }}>
          {cases.map((c) => (
            <div key={c.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderRadius: 12, background: c.ok ? "#f3fbf8" : "#fff4dc", fontSize: 17, ...rise(inn(t, c.at, 500), 10) }}>
              <span>{c.k}</span>
              <b style={{ color: c.ok ? GREEN : AMBER }}>{c.v}</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>irs.gov · Effectively Connected Income · Nonresident aliens: source of income</small>
      </Panel>
      <Example y={668} />
    </div>
  );
}

// ── 22 · IRPF ─────────────────────────────────────────────
function Irpf({ t }: SceneProps) {
  const qs = [
    { k: "¿Cómo declaro en el IRPF la renta atribuida de la LLC?", at: 5000 },
    { k: "¿Sigo de alta como autónomo mientras facturo por la LLC?", at: 6500 },
    { k: "¿Qué IVA aplica a clientes de EE. UU. y de la UE?", at: 8000 },
    { k: "¿Me toca el modelo 720 por la cuenta de Mercury?", at: 9500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        En España: <em>tu IRPF</em>
      </h2>
      <div style={{ position: "absolute", left: 90, top: 140, width: 620, display: "grid", gap: 12 }}>
        {qs.map((q) => (
          <div key={q.k} style={{ padding: "16px 20px", borderRadius: 14, background: "#fff", color: INK, fontSize: 17, fontWeight: 600, display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, q.at, 500), 12) }}>
            <Glyph kind="chat" size={28} />
            {q.k}
          </div>
        ))}
      </div>
      <Panel x={750} y={140} w={440} style={rise(inn(t, 11500, 600), 20)}>
        <span className="axr-vs__card-kicker">Lista de jurisdicciones no cooperativas</span>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Orden HFP/115/2023, modificada por la Orden HAC/649/2026: <b>EE. UU. no está</b>. Sí algunos territorios: Guam, Samoa Americana, Islas Marianas e Islas Vírgenes de EE. UU.</p>
        <small style={{ color: MUTED }}>boe.es · BOE-A-2023-3508</small>
      </Panel>
      <Rule t={t} at={17500} x={750} y={400} w={440} k="Siguiente paso">
        Lleva estas preguntas a un asesor fiscal colegiado en España. El prompt del challenge te prepara quince.
      </Rule>
      <Example x={90} y={640} dark />
    </div>
  );
}

// ── 23 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <>
      <ErrorCards
        t={t}
        title={
          <>
            5 errores y <em>su arreglo</em>
          </>
        }
        cards={[
          { at: 3000, title: "LLC para pagar menos", bad: "«Con la LLC no tributo en España»", good: "Atribución de rentas: va a tu IRPF", fix: "Diagnóstico honesto" },
          { at: 6000, title: "Sin ingresos, sin 5472", bad: "«Este año no facturé nada»", good: "Aportaciones y gastos también cuentan", fix: "Pestaña Movimientos" },
          { at: 9000, title: "ITIN para el EIN", bad: "«Primero pido el ITIN»", good: "«Foreign» en la línea 7b", fix: "SS-4 directo" },
          { at: 11500, title: "Agente caducado", bad: "«Ya lo renuevo luego»", good: "Renovación un mes antes", fix: "Calendario" },
          { at: 14500, title: "Cuenta mezclada", bad: "«Pago la cena con la de la LLC»", good: "Retirada anotada y luego gasto personal", fix: "Separar y anotar" },
        ]}
      />
      <Turn t={t} at={19000} min={4} />
    </>
  );
}

// ── 24 · Revisión final ───────────────────────────────────
function Revision({ t }: SceneProps) {
  const items = [
    { k: "LLC aprobada en Wyoming", at: 4000 },
    { k: "Operating Agreement firmado", at: 5200 },
    { k: "EIN recibido (carta del IRS)", at: 6400 },
    { k: "Cuenta en USD abierta", at: 7600 },
    { k: "Calendario importado", at: 15000 },
    { k: "Reunión con tu asesor con fecha", at: 16200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Resultado · comprobación final" title={`${LLC}, en regla en los dos países`} />
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 70, top: 130, width: 600, padding: "22px 26px", ...rise(inn(t, 300, 500), 20) }}>
        <ul>
          {items.map((it) => {
            const done = t > it.at + 500;
            return (
              <li key={it.k} className={done ? "is-done" : undefined} style={{ padding: "10px 14px" }}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <span>
                  <b style={{ fontSize: 17 }}>{it.k}</b>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Panel x={710} y={130} w={500} style={rise(inn(t, 10000, 600), 20)}>
        <span className="axr-vs__card-kicker">Coste cerrado (caso ficticio)</span>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          <Row t={t} at={10300} l="Año 1" r={usd(COST_Y1)} />
          <Row t={t} at={10800} l="Años siguientes" r={usd(COST_Y2)} />
          <Row t={t} at={11300} l="Asesoría en España" r="tu presupuesto" hl />
        </div>
      </Panel>
      <Example y={668} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Close
      t={t}
      items={[
        { k: "Resultado", v: "Tu LLC con EIN, cuenta en USD y el 5472 calendarizado" },
        { k: "Archivos", v: "Hoja de costes y plazos, guía senior, modelos, calendario y prompts" },
        { k: "Checklist", v: "Diez comprobaciones en EE. UU. y en España" },
      ]}
      next="Reino Unido: una Ltd desde fuera"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "aviso-espana": AvisoEspana,
  herramientas: Herramientas,
  enlaces: Enlaces,
  descargables: Descargables,
  diagnostico: Diagnostico,
  estados: Estados,
  matriz: Matriz,
  agente: Agente,
  pedido: Pedido,
  articles: Articles,
  operating: Operating,
  ss4: Ss4,
  ein: Ein,
  itin: Itin,
  banco: Banco,
  boi: Boi,
  f5472: F5472,
  calendario: Calendario,
  eci: Eci,
  irpf: Irpf,
  errores: Errores,
  revision: Revision,
  cierre: Cierre,
};
