"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTE1, CRITERIA, FZ, FZ_LUGAR, IMPUESTO, SCENARIOS, SCORES, nota } from "@/lib/challenges/videos/dubai-free-zone";

// ══════════════════════════════════════════════════════════
//  Challenge 63 · Dubái: tu empresa en una free zone (PRO) · 24 escenas
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  dubai-free-zone.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Los portales de las free zones, EmaraTax y la app del banco se dibujan con
//  trazo propio y genérico: sin logotipos ni capturas. El caso (Andrés Lozano,
//  Alto Norte Digital FZ-LLC) es inventado; los precios son los que publica
//  cada free zone (comprobados el 4 dic. 2026) y coinciden con la hoja de
//  scripts/challenges/dubai-free-zone/build.py.
//
//  Este archivo exporta también las piezas comunes (hoja, portal, móvil,
//  tarjetas) que reutiliza el challenge 78 (emiratos-residencia).
// ══════════════════════════════════════════════════════════

export const GOLD = "#ca8a04";
export const TEAL = "#0d9488";
export const INK = "#161326";
export const MUTED = "#6c6880";
export const BLUE = "#1a73e8";
export const RED = "#b3261e";
export const GREEN = "#0f9d8a";
export const SAND = "#fff4dc";

export function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}

export function aed(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

// ── Piezas comunes ────────────────────────────────────────
export function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

export function Chip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 9px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 11.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

export function Example({ x = 40, y = 676, dark, text }: { x?: number; y?: number; dark?: boolean; text?: string }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      {text ?? "Caso ficticio · información general, no asesoramiento · comprobado el 04/12/2026"}
    </span>
  );
}

export function H({ t, children, top = 40, dark = true, at = 0 }: { t: number; children: ReactNode; top?: number; dark?: boolean; at?: number }) {
  return (
    <h2 className="axr-vs__h" style={{ top, color: dark ? "#fff" : INK, fontSize: 38, ...rise(inn(t, at)) }}>
      {children}
    </h2>
  );
}

export function GovGlyph({ size = 40, color = TEAL }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function BankGlyph({ size = 40, color = "#5b4bf5" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function TowerGlyph({ size = 40, color = GOLD }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M20 7v26M16 33l2-18h4l2 18M13 33h14M17 22h6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function IdGlyph({ size = 40, color = TEAL }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="8" width="34" height="24" rx="5" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <circle cx="13" cy="19" r="4" fill="none" stroke={color} strokeWidth="2" />
      <path d="M8 28c1-3 3-4 5-4s4 1 5 4M22 16h10M22 21h10M22 26h6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SheetsGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#23a566" />
      <path d="M25 3v8h8" fill="#8ed1ae" />
      <rect x="12" y="17" width="16" height="13" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M12 22h16M12 26h16M19 17v13" stroke="#fff" strokeWidth="2" />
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

// ── Hoja de cálculo ───────────────────────────────────────
const LETTERS = "ABCDEFGHIJKL";
export type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

export function Sheet({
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
  hr = 34,
  inputCols = [],
  inputRows,
  firstRow = 3,
  lead = 0,
}: {
  lead?: number;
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
  hr?: number;
  inputCols?: number[];
  inputRows?: number[];
  firstRow?: number;
}) {
  if (lead > 0) {
    const pad = Array.from({ length: lead }, () => "");
    return (
      <Sheet
        file={file}
        tabs={tabs}
        tab={tab}
        widths={[...pad.map(() => 26), ...widths]}
        head={[...pad, ...head]}
        rows={rows.map((r) => ({ ...r, cells: [...pad, ...r.cells], bg: r.bg ? [...pad.map(() => undefined), ...r.bg] : undefined }))}
        sel={sel ? [sel[0], sel[1] + lead] : undefined}
        fxRef={fxRef}
        fx={fx}
        num={num.map((n) => n + lead)}
        rh={rh}
        hr={hr}
        inputCols={inputCols.map((n) => n + lead)}
        inputRows={inputRows}
        firstRow={firstRow}
      />
    );
  }
  const RN = 36;
  const CH = 22;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => CH + (r === 0 ? 0 : hr + (r - 1) * rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={24} />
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
          <div key={r} style={{ display: "flex", height: r === 0 ? hr : rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? "#3d2f86" : row.hl ? SAND : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#d9d5ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + firstRow}</div>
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
                    background: row.bg?.[c] ?? (isIn ? SAND : undefined),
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
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: (sel[0] === 0 ? hr : rh) + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5, overflow: "hidden" }}>
        {tabs.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 10px", whiteSpace: "nowrap", background: x === tab ? "#e1f0e7" : undefined, color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Portal genérico (free zone, EmaraTax, GDRFA…) ─────────
export function Portal({ brand, sub, color, steps, active, children, user = "Andrés L." }: { brand: string; sub: string; color: string; steps: string[]; active: number; children: ReactNode; user?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#f6f7f9", color: INK }}>
      <div style={{ height: 50, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 20px", background: "#fff", borderBottom: `3px solid ${color}` }}>
        <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 8, background: color, color: "#fff", fontWeight: 800, fontSize: 14 }}>{brand.slice(0, 1)}</span>
        <span style={{ display: "grid", lineHeight: 1.1 }}>
          <b style={{ fontSize: 15 }}>{brand}</b>
          <small style={{ color: MUTED, fontSize: 11 }}>{sub}</small>
        </span>
        <span style={{ marginLeft: "auto", fontSize: 12.5, color: MUTED }}>EN · عربي</span>
        <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: "#e9e6f7", fontSize: 11, fontWeight: 800 }}>{user.split(" ").map((w) => w[0]).join("")}</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <aside style={{ width: 210, flex: "none", padding: "18px 14px", background: "#fff", borderRight: "1px solid #e6e6ec", display: "grid", alignContent: "start", gap: 6 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: i === active ? `${color}18` : undefined, color: i < active ? GREEN : i === active ? color : MUTED, fontWeight: i === active ? 800 : 600, fontSize: 13 }}>
              <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", border: `2px solid ${i < active ? GREEN : i === active ? color : "#cfcbe3"}`, background: i < active ? GREEN : "#fff", color: "#fff", fontSize: 11 }}>{i < active ? "✓" : ""}</span>
              {s}
            </div>
          ))}
        </aside>
        <main style={{ flex: 1, position: "relative", padding: "20px 28px", overflow: "hidden" }}>{children}</main>
      </div>
    </div>
  );
}

export function Field({ label, value, t, at, cps = 40, w = "100%", hint }: { label: string; value: string; t: number; at: number; cps?: number; w?: number | string; hint?: string }) {
  const v = typed(value, t, at, cps);
  const typing = t > at && !typingDone(value, t, at, cps);
  return (
    <label style={{ display: "grid", gap: 4, width: w, fontSize: 12, color: MUTED, fontWeight: 700 }}>
      {label}
      <span style={{ minHeight: 34, display: "flex", alignItems: "center", padding: "0 12px", borderRadius: 8, background: "#fff", border: `1.5px solid ${typing ? BLUE : "#dcdbe6"}`, color: INK, fontSize: 14, fontWeight: 500 }}>
        {v}
        {typing && <Caret t={t} color={BLUE} />}
      </span>
      {hint && <small style={{ fontWeight: 500, fontSize: 11 }}>{hint}</small>}
    </label>
  );
}

export function Upload({ name, file, t, at }: { name: string; file: string; t: number; at: number }) {
  const p = prog(t, at, at + 1200);
  const done = p >= 1;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e3e2ec", fontSize: 13 }}>
      <FileGlyph ext="PDF" color="#c0392b" size={20} />
      <span style={{ display: "grid", flex: 1 }}>
        <b>{name}</b>
        <small style={{ color: MUTED }}>{t > at ? file : "Arrastra o selecciona un archivo"}</small>
      </span>
      {t > at && !done && (
        <span style={{ width: 90, height: 6, borderRadius: 3, background: "#eceaf3", overflow: "hidden" }}>
          <i style={{ display: "block", width: `${p * 100}%`, height: "100%", background: BLUE }} />
        </span>
      )}
      {done && <Chip tone={GREEN}>✓ Subido</Chip>}
    </div>
  );
}

export function Btn({ children, color, press }: { children: ReactNode; color: string; press?: boolean }) {
  return (
    <span style={{ display: "inline-flex", padding: "9px 18px", borderRadius: 10, background: color, color: "#fff", fontWeight: 800, fontSize: 14, transform: `scale(${press ? 0.94 : 1})` }}>
      {children}
    </span>
  );
}

// ── Móvil ─────────────────────────────────────────────────
export function Phone({ x, y, children, style }: { x: number; y: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 600, padding: 12, borderRadius: 42, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.45), inset 0 0 0 2px #3a3555", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 32, background: "#fff", color: INK }}>{children}</div>
    </div>
  );
}

// ── Tarjetas ──────────────────────────────────────────────
export type CardItem = { k: string; v: string; src?: string; at: number; tone?: string };

export function Cards({ t, items, x = 70, y = 150, cols = 3, w = 360, h = 190, gap = 20, dark = true }: { t: number; items: CardItem[]; x?: number; y?: number; cols?: number; w?: number; h?: number; gap?: number; dark?: boolean }) {
  return (
    <>
      {items.map((it, i) => (
        <div
          key={it.k}
          style={{
            position: "absolute",
            left: x + (i % cols) * (w + gap),
            top: y + Math.floor(i / cols) * (h + gap),
            width: w,
            minHeight: h,
            padding: "18px 20px",
            borderRadius: 18,
            background: "#fff",
            color: INK,
            borderTop: `6px solid ${it.tone ?? GOLD}`,
            boxShadow: dark ? "0 20px 50px rgba(0,0,0,.35)" : "0 16px 40px rgba(41,29,112,.14)",
            display: "grid",
            alignContent: "start",
            gap: 8,
            ...pop(inn(t, it.at, 520)),
          }}
        >
          <b style={{ fontSize: 19, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{it.k}</b>
          <span style={{ fontSize: 14.5, lineHeight: 1.4, color: "#3c3a48" }}>{it.v}</span>
          {it.src && <small style={{ fontSize: 11.5, color: MUTED, fontWeight: 700 }}>{it.src}</small>}
        </div>
      ))}
    </>
  );
}

/** Lista de pestañas o cuentas que abrir, con su marca de hecho. */
export function OpenList({ t, title, items }: { t: number; title: string; items: { icon: ReactNode; title: string; url: string; at: number }[] }) {
  return (
    <div className="axr-vs__card axr-vs__card--list" style={{ left: 150, top: 40, width: 980, padding: "26px 34px", ...rise(inn(t, 0, 600), 30) }}>
      <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
      <h3 style={{ margin: "4px 0 16px" }}>{title}</h3>
      <ul style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {items.map((it, i) => {
          const done = t > it.at + 700;
          return (
            <li key={it.title} style={{ padding: "12px 14px", ...rise(inn(t, 400 + i * 200), 12) }} className={done ? "is-done" : undefined}>
              <span className="axr-vs__check">{done ? "✓" : ""}</span>
              {it.icon}
              <span>
                <b style={{ fontSize: 16 }}>{it.title}</b>
                <small style={{ fontSize: 12.5, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Files({ t, files, title }: { t: number; files: { ext: string; color: string; name: string; use: string; at: number }[]; title: ReactNode }) {
  const n = files.length;
  const w = Math.min(216, (1160 - (n - 1) * 16) / n);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        {title}
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: 60 + i * (w + 16), top: 180, width: w, minHeight: 250, alignContent: "start", padding: "22px 14px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.color} size={50} />
          <b style={{ fontSize: 12.5, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12.5 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", color: "#d4cffa", fontSize: 17, ...rise(inn(t, 4500, 500)) }}>
        Plantillas genéricas y editables: <b style={{ color: "#fff" }}>que las revise un profesional local antes de firmar nada</b>.
      </div>
    </div>
  );
}

/** Pantalla de título con el anillo de 45 minutos. */
export function TitleScene({ t, words, eyebrow, pills, from = "#ffd36a", to = "#ff8a3d" }: { t: number; words: string; eyebrow: string; pills: string[]; from?: string; to?: string }) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const ws = words.split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#gx-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gx-ring" x1="0" x2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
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
        <h1 style={{ fontSize: 52 }}>
          {ws.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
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

export function EndScene({ t, items, next }: { t: number; items: { n: string; k: string; v: string }[]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 10400, 11000);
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
            <i style={{ opacity: inn(t, 3800 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 5000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 11000 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 12600, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

/** Línea de tiempo horizontal de pasos con su plazo. */
export function Steps({ t, steps, x = 60, y = 200, w = 1160, color = GOLD }: { t: number; steps: { k: string; d: string; at: number; who?: string }[]; x?: number; y?: number; w?: number; color?: string }) {
  const n = steps.length;
  const step = w / n;
  const last = steps.filter((s) => t >= s.at).length;
  const lineP = n > 1 ? Math.min(1, Math.max(0, (last - 1) / (n - 1))) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 260 }}>
      <div style={{ position: "absolute", left: step / 2, right: step / 2, top: 28, height: 4, borderRadius: 2, background: "rgba(255,255,255,.18)" }} />
      <div style={{ position: "absolute", left: step / 2, top: 28, height: 4, borderRadius: 2, width: (w - step) * lineP, background: color, transition: "width .3s" }} />
      {steps.map((s, i) => {
        const on = t >= s.at;
        return (
          <div key={s.k} style={{ position: "absolute", left: i * step, top: 0, width: step, display: "grid", justifyItems: "center", textAlign: "center", gap: 8, ...rise(inn(t, s.at - 300, 500), 14) }}>
            <span style={{ display: "grid", placeItems: "center", width: 60, height: 60, borderRadius: "50%", background: on ? color : "#2b2560", color: "#fff", fontWeight: 800, fontSize: 20, boxShadow: on ? `0 0 0 6px ${color}33` : undefined }}>{i + 1}</span>
            <b style={{ color: "#fff", fontSize: 15, lineHeight: 1.2, padding: "0 6px" }}>{s.k}</b>
            <span style={{ padding: "3px 10px", borderRadius: 999, background: "rgba(255,255,255,.1)", color: "#ffe3a3", fontSize: 12.5, fontWeight: 700 }}>{s.d}</span>
            {s.who && <small style={{ color: "#c9c3f2", fontSize: 12, padding: "0 6px", lineHeight: 1.3 }}>{s.who}</small>}
          </div>
        );
      })}
    </div>
  );
}

/** Calendario de obligaciones: una tarjeta por mes con sus eventos. */
export function Agenda({ t, months, x = 60, y = 130, cols = 4, color = GOLD }: { t: number; months: { m: string; ev: { d: string; k: string; tone?: string }[]; at: number }[]; x?: number; y?: number; cols?: number; color?: string }) {
  const w = (1160 - (cols - 1) * 16) / cols;
  return (
    <>
      {months.map((mo, i) => (
        <div key={mo.m} style={{ position: "absolute", left: x + (i % cols) * (w + 16), top: y + Math.floor(i / cols) * 236, width: w, height: 220, borderRadius: 16, background: "#fff", color: INK, overflow: "hidden", boxShadow: "0 18px 44px rgba(0,0,0,.3)", ...pop(inn(t, mo.at, 500)) }}>
          <div style={{ padding: "8px 14px", background: color, color: "#fff", fontWeight: 800, fontSize: 14 }}>{mo.m}</div>
          <div style={{ display: "grid", gap: 6, padding: "10px 12px" }}>
            {mo.ev.map((e, j) => (
              <div key={j} style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: 8, alignItems: "start", fontSize: 12.5, lineHeight: 1.3, ...rise(inn(t, mo.at + 250 + j * 220, 400), 6) }}>
                <b style={{ color: e.tone ?? color, fontSize: 13 }}>{e.d}</b>
                <span>{e.k}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas del challenge 63
// ══════════════════════════════════════════════════════════

const FILE = "costes-plazos-free-zone.xlsx";
const TABS = ["Instrucciones", "Supuestos", "Costes", "Matriz", "Impuestos", "Cronograma", "Alternativas", "Fuentes"];
const W_BASE = SCENARIOS.base as readonly number[];

function rank(w: readonly number[]): number[] {
  const tot = FZ.map((_, i) => nota(i, w));
  const sorted = [...tot].sort((a, b) => b - a);
  return tot.map((x) => sorted.indexOf(x) + 1);
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  return <TitleScene t={t} words="Tu empresa en una free zone de los Emiratos" eyebrow="ActiveXRemote · 45 MIN CHALLENGE PRO · Global" pills={["Precio publicado", "Visado + Emirates ID", "9 % y Small Business Relief"]} />;
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const rk = rank(W_BASE);
  const rows: SRow[] = FZ.map((fz, i) => {
    const c = COSTE1[i];
    const on = t > 2000 + i * 500;
    return {
      cells: on
        ? [fz, FZ_LUGAR[i], c.total === null ? <Chip key="p" tone="#8a5300">presupuesto</Chip> : aed(c.total), i === 1 ? "14.000 (garantía)" : <Chip key="c" tone="#8a5300">confírmalo</Chip>, t > 6500 ? dec(nota(i)) : "", t > 7500 ? `${rk[i]}.º` : ""]
        : [],
      bg: [undefined, undefined, undefined, undefined, t > 6500 && rk[i] === 1 ? "#bfe5c6" : undefined, undefined],
      bold: rk[i] === 1 && t > 7500,
    };
  });
  const badges = [
    { at: 5500, icon: <SheetsGlyph size={30} />, b: "Año 1 y renovación", s: "Precios publicados hoy" },
    { at: 7000, icon: <SheetsGlyph size={30} />, b: "Matriz y escenarios", s: "RAKEZ gana 2 de 3" },
    { at: 11500, icon: <GovGlyph size={30} color={GOLD} />, b: "Sociedades e IVA", s: "9 % · SBR · umbral 375.000" },
    { at: 13500, icon: <FileGlyph ext="ICS" color="#0b7a6b" size={26} />, b: "Calendario", s: "Cada obligación con fecha" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={50} w={850} h={420} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 700), 40)}>
        <Sheet file={FILE} tabs={TABS} tab="Instrucciones" widths={[110, 120, 140, 160, 100, 80]} head={["Free zone", "Emirato", "Año 1 (AED)", "Renovación", "Nota", "Puesto"]} rows={rows} num={[2, 4]} rh={36} />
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
      <div style={{ position: "absolute", left: 40, top: 500, width: 850, display: "flex", gap: 14, alignItems: "center", padding: "16px 20px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...rise(inn(t, 17000, 600)) }}>
        <span style={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: "50%", background: GOLD, fontWeight: 800 }}>AL</span>
        <span style={{ display: "grid" }}>
          <b style={{ fontSize: 18 }}>Andrés Lozano · Alto Norte Digital FZ-LLC</b>
          <small style={{ color: "#d4cffa", fontSize: 14 }}>Consultoría de producto digital · se muda a Dubái el 10/01/2027 · persona y empresa inventadas</small>
        </span>
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 03 · Cuándo NO te sirve ───────────────────────────────
function CuandoNo({ t }: SceneProps) {
  const items: CardItem[] = [
    { k: "Sigues viviendo en España", v: "Más de 183 días o tu centro de intereses aquí: tributas en España por todo.", src: "Ley 35/2006 IRPF, art. 9", at: 4000, tone: RED },
    { k: "La diriges desde España", v: "La sociedad puede ser residente en España por su sede de dirección efectiva.", src: "Ley 27/2014, art. 8", at: 9500, tone: RED },
    { k: "Clientes, equipo o local en España", v: "Riesgo de establecimiento permanente en España.", src: "Convenio España–EAU, art. 5", at: 15000, tone: "#c2410c" },
    { k: "Transparencia fiscal internacional", v: "Si eres residente en España, las rentas de tu sociedad pueden imputarse a ti.", src: "Ley 35/2006 IRPF, art. 100", at: 16500, tone: "#c2410c" },
    { k: "CRS: los datos viajan", v: "Los Emiratos intercambian información de cuentas con tu país de residencia.", src: "OCDE · Common Reporting Standard", at: 21000, tone: GOLD },
    { k: "Consulta a dos asesores", v: "Uno colegiado en España y otro registrado ante la FTA de los Emiratos.", src: "Siempre, antes de firmar", at: 22500, tone: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Cuándo una free zone <em>NO</em> te sirve
      </H>
      <Cards t={t} items={items} y={140} h={180} />
      <Example dark y={640} />
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const cols = [
    { name: "RAKEZ", pick: true, vals: ["14.000 AED con 1 visado", "Sí", "Mismo precio (garantía)", "Coworking"] },
    { name: "Meydan", vals: ["12.500 AED con flexi desk", "Aparte (presupuesto)", "Confírmalo", "Flexi desk en Dubái"] },
    { name: "SPC", vals: ["6.875 AED + tasas publicadas", "Aparte: 2.530 AED con EID", "Confírmalo", "Flexi desk"] },
  ];
  const rowsL = ["Precio publicado", "Visado incluido", "Renovación", "Espacio"];
  const jobs = [
    { j: "Constituir", p: "RAKEZ", icon: <TowerGlyph size={26} />, at: 3500 },
    { j: "Banco", p: "Wio Business", icon: <BankGlyph size={26} />, at: 9500 },
    { j: "Impuestos", p: "EmaraTax (FTA)", icon: <GovGlyph size={26} color={GOLD} />, at: 15000 },
    { j: "Comparar", p: "Google Sheets", icon: <SheetsGlyph size={26} />, at: 19500 },
  ];
  const win = inn(t, 7500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 30, width: 1100, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Constituir · las 3 que publican precio</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>La mejor herramienta para cada trabajo</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 112, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 3500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", fontSize: 14 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", background: c.pick && win > 0.5 ? "#fdf3d7" : "#fafafe", borderLeft: "1px solid #efeef5" }}>
              <TowerGlyph size={30} color={c.pick ? GOLD : "#8a8597"} />
              <b style={{ fontSize: 17 }}>{c.name}</b>
              {c.pick && <Chip tone={GOLD} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "11px 18px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f", ...rise(inn(t, 4200 + ri * 500), 8) }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "11px 18px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: c.pick && win > 0.5 ? "#fffaf0" : undefined, color: "#45434f", ...rise(inn(t, 4400 + ri * 500), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 18px", borderTop: "1px solid #efeef5", fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, 8000, 500) }}>
          <b>Por qué RAKEZ en el caso:</b> el visado va dentro y publica que la renovación se queda al mismo precio. Fuentes: rakez.com · meydanfz.ae · spcfz.ae (04/12/2026).
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, top: 430, width: 1100, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {jobs.map((x) => (
          <div key={x.j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
            {x.icon}
            <span style={{ display: "grid" }}>
              <small style={{ color: MUTED, fontSize: 12 }}>{x.j}</small>
              <b style={{ fontSize: 14.5 }}>{x.p}</b>
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 520, width: 1100, fontSize: 14, color: MUTED, opacity: inn(t, 10500, 500) }}>
        Wio Business Essential: 99 AED/mes · Grow: 249 AED/mes (wio.io). EmaraTax: gratis; la multa por no registrarse, 10.000 AED.
      </div>
    </div>
  );
}

// ── 05 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <TowerGlyph size={30} />, title: "RAKEZ", url: "rakez.com/en/promotions/sme-business-setup", at: 3500 },
    { icon: <TowerGlyph size={30} color="#8a5300" />, title: "Meydan · SPC", url: "meydanfz.ae · spcfz.ae", at: 5200 },
    { icon: <GovGlyph size={30} color={GOLD} />, title: "EmaraTax (FTA)", url: "eservices.tax.gov.ae", at: 9000 },
    { icon: <IdGlyph size={30} color={GOLD} />, title: "UAE Pass", url: "uaepass.ae", at: 11000 },
    { icon: <BankGlyph size={30} />, title: "Wio Business (sólo mirar)", url: "wio.io/easy-onboarding", at: 15000 },
    { icon: <SheetsGlyph size={30} />, title: "La hoja del challenge", url: "Drive → Subir → Abrir con Sheets", at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <OpenList t={t} title="Abre estas seis pestañas" items={items} />
      <p style={{ position: "absolute", left: 184, top: 470, width: 900, margin: 0, fontSize: 14, color: MUTED, opacity: inn(t, 11500, 500) }}>
        UAE Pass necesita el Emirates ID para la cuenta verificada: hasta tenerlo, prepara la cuenta de EmaraTax con tu correo.
      </p>
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [3300, [234, 170]],
          [5000, [700, 170]],
          [8800, [234, 245]],
          [10800, [700, 245]],
          [14800, [234, 322]],
          [16300, [700, 322]],
          [19000, [760, 560]],
        ]}
        clicks={[3500, 5200, 9000, 11000, 15000, 16500]}
      />
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <Files
      t={t}
      title={
        <>
          6 archivos <em>de trabajo</em>
        </>
      }
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "costes-plazos-free-zone.xlsx", use: "8 pestañas con fórmulas", at: 3500 },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-free-zone.docx", use: "Guía senior con fuentes", at: 4500 },
        { ext: "ZIP", color: "#8a5300", name: "documentos-modelo-free-zone.zip", use: "8 modelos + checklist", at: 5500 },
        { ext: "ICS", color: "#0b7a6b", name: "calendario-obligaciones-free-zone.ics", use: "Obligaciones del año", at: 9000 },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-free-zone.csv", use: "Con su fuente oficial", at: 9800 },
        { ext: "MD", color: "#4b4860", name: "prompts-free-zone.md", use: "Para tus asesores", at: 10600 },
      ]}
    />
  );
}

// ── 07 · Perfil ───────────────────────────────────────────
const PERFIL_ROWS: [string, string][] = [
  ["Persona y pasaporte", "Andrés Lozano (ficticio) · español"],
  ["Dónde vivirás de verdad", "Dubái, desde el 10/01/2027"],
  ["Actividad (como al banco)", "Consultoría de producto digital y desarrollo web"],
  ["Clientes y moneda", "60 % UE (EUR) · 40 % EE. UU. (USD)"],
  ["Ingresos año 1 (AED)", "650.000"],
  ["Gastos año 1 (AED)", "150.000"],
  ["Socios", "Ninguno · persona física única"],
  ["Visados", "1 (inversor)"],
  ["Espacio", "Flexi desk o coworking"],
  ["Presupuesto año 1 (AED)", "25.000 sin seguro ni contabilidad"],
];

function Perfil({ t }: SceneProps) {
  const starts = [1200, 5000, 10000, 12800, 16000, 17200, 18200, 19000, 19600, 20100];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const rows: SRow[] = PERFIL_ROWS.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 60)}
        {i === cur && !typingDone(a, t, starts[i], 60) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === 1 && t > 5000,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={900} h={560} url={`docs.google.com/spreadsheets · Supuestos`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={1} file={FILE} tabs={TABS} tab="Supuestos" widths={[250, 540]} head={["Pregunta", "Tu respuesta"]} rows={rows} inputCols={[1]} rh={34} firstRow={3} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `C${cur + 4}` : "C4"} fx={cur >= 0 ? PERFIL_ROWS[cur][1] : ""} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 975, top: 90, bottom: "auto", width: 270, ...pop(inn(t, 5400, 500)) }}>
        <b>La fila que lo decide todo</b>
        Dónde vives de verdad. Si la respuesta es «España», una free zone no cambia dónde tributas.
      </div>
      <div style={{ position: "absolute", left: 975, top: 330, width: 270, padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", ...pop(inn(t, 10500, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Truco</small>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>Escribe la actividad con las palabras de tus facturas. Es la frase que repetirás en la licencia, en el banco y en EmaraTax.</p>
      </div>
      {t > 20500 && <Turn t={t} at={20500} min={4} />}
      <Example y={640} />
    </div>
  );
}

// ── 08 · Actividades ──────────────────────────────────────
function Actividades({ t }: SceneProps) {
  const q = "consult";
  const results = [
    { k: "Management consultancy", g: "Professional", at: 5200, add: 7000 },
    { k: "Computer systems & software design", g: "Professional", at: 5600, add: 8200 },
    { k: "Web design & development", g: "Professional", at: 6000, add: 9300 },
    { k: "Marketing management consultancy", g: "Professional", at: 6400 },
    { k: "Cryptocurrency consultancy", g: "Requiere aprobación externa", at: 6800, risk: true },
  ];
  const chosen = results.filter((r) => r.add !== undefined && t > r.add);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={860} h={560} url="portal de alta · actividades (recreación)" style={rise(inn(t, 0, 600), 30)}>
        <Portal brand="Portal de la free zone" sub="Recreación genérica · no es la web oficial" color={GOLD} steps={["Nombre", "Actividades", "Accionistas", "Documentos", "Pago"]} active={1}>
          <b style={{ fontSize: 20 }}>Elige tus actividades</b>
          <p style={{ margin: "4px 0 12px", color: MUTED, fontSize: 13 }}>Hasta 10 en el paquete del caso. Cada una aparece en tu licencia.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, border: `1.5px solid ${t > 4000 && t < 5200 ? BLUE : "#dcdbe6"}`, background: "#fff", fontSize: 14 }}>
            <span style={{ color: MUTED }}>Buscar:</span>
            {typed(q, t, 4000, 8)}
            {t > 4000 && t < 5200 && <Caret t={t} color={BLUE} />}
          </div>
          <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
            {results.map((r) => {
              const on = r.add !== undefined && t > r.add;
              return (
                <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px", borderRadius: 10, background: on ? "#fdf3d7" : "#fff", border: `1px solid ${r.risk && t > 16500 ? RED : "#e5e4ee"}`, ...rise(inn(t, r.at, 400), 8) }}>
                  <span style={{ display: "grid", flex: 1 }}>
                    <b style={{ fontSize: 14 }}>{r.k}</b>
                    <small style={{ color: r.risk ? RED : MUTED }}>{r.g}</small>
                  </span>
                  {on ? <Chip tone={GREEN}>✓ Añadida</Chip> : <Chip tone={r.risk ? RED : GOLD}>{r.risk ? "Evitar" : "+ Añadir"}</Chip>}
                </div>
              );
            })}
          </div>
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Nombres ilustrativos: confirma nombre y código en la lista oficial de tu free zone.</small>
        </Portal>
      </AppWindow>
      <div style={{ position: "absolute", left: 930, top: 60, width: 310, display: "grid", gap: 14 }}>
        <div style={{ padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", ...pop(inn(t, 7000, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>En tu licencia</small>
          <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
            {chosen.map((c) => (
              <span key={c.k} style={{ fontSize: 14, fontWeight: 700 }}>
                · {c.k}
              </span>
            ))}
          </div>
        </div>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", ...pop(inn(t, 10500, 500)) }}>
          <b>Joya</b>
          Actividades estrechas, iguales a tus facturas. Lo amplio «por si acaso» es lo que hace dudar al banco.
        </div>
        <div style={{ padding: 16, borderRadius: 16, background: "#fdecea", color: RED, fontSize: 14, fontWeight: 600, lineHeight: 1.4, ...pop(inn(t, 16500, 500)) }}>Trading, cripto o pagos: aprobaciones externas y más preguntas de cumplimiento normativo. Sólo si es tu negocio.</div>
      </div>
      <Cursor
        t={t}
        path={[
          [2500, [700, 640]],
          [3800, [420, 210]],
          [6800, [780, 272]],
          [8000, [780, 322]],
          [9100, [780, 372]],
          [12000, [700, 560]],
        ]}
        clicks={[3900, 7000, 8200, 9300]}
      />
      <Example y={640} />
    </div>
  );
}

// ── 09 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const spc = COSTE1[2].lineas;
  const show = (at: number) => t > at;
  const rows: SRow[] = [
    { cells: ["Licencia / paquete", show(15500) ? "12.500" : "", show(11000) ? "14.000" : "", show(4800) ? aed(spc[0][1] ?? 0) : "", show(17500) ? "43.780" : "", show(21000) ? <Chip key="p" tone="#8a5300">presupuesto</Chip> : ""] },
    ...spc.slice(1).map(([k, v], i) => ({ cells: [k, show(15800) ? (i === 3 ? <Chip key="m" tone="#8a5300">presupuesto</Chip> : "—") : "", show(11300) ? (i === 3 ? "incluido" : "—") : "", show(5600 + i * 650) ? aed(v ?? 0) : "", show(17700) ? (i === 3 ? "incluido" : "—") : "", ""], hl: show(5600 + i * 650) && i === 2 })),
    {
      cells: ["Total año 1 (1 visado)", show(16000) ? <Chip key="t" tone="#8a5300">incompleto</Chip> : "", show(11600) ? "14.000" : "", show(10000) ? "14.990" : "", show(18000) ? "43.780" : "", show(21200) ? <Chip key="t2" tone="#8a5300">presupuesto</Chip> : ""],
      bold: true,
      bg: [undefined, undefined, show(11600) ? "#dcefd9" : undefined, show(10000) ? "#dcefd9" : undefined, show(18000) ? "#f8d7d3" : undefined],
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1000} h={520} url="docs.google.com/spreadsheets · Costes" style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={1} file={FILE} tabs={TABS} tab="Costes" widths={[260, 116, 116, 116, 116, 120]} head={["Concepto (AED)", "Meydan", "RAKEZ", "SPC", "DMCC", "IFZA"]} rows={rows} num={[1, 2, 3, 4]} rh={38} firstRow={4} sel={t > 10000 && t < 11000 ? [8, 3] : t > 21000 ? [1, 5] : undefined} fxRef={t > 21000 ? "G5" : "E12"} fx={t > 21000 ? "presupuesto" : t > 10000 ? '=IF(COUNTIF(E5:E11,"presupuesto")+COUNTBLANK(E5:E11)>0,"incompleto",SUM(E5:E11))' : ""} />
      </AppWindow>
      <Spot t={t} at={4500} until={10800} x={40 + 36 + 26 + 260 + 232} y={36 + 40 + 74 + 22 + 34} w={116} h={38 * 8} />
      <div style={{ position: "absolute", left: 1060, top: 70, width: 190, display: "grid", gap: 12 }}>
        {[
          { k: "SPC", v: "Licencia + 6 tasas publicadas aparte", at: 5000 },
          { k: "RAKEZ", v: "Paquete con 1 visado", at: 11000 },
          { k: "DMCC", v: "Jump Start con 1 visado", at: 17500 },
          { k: "IFZA", v: "No publica: pide desglose", at: 21000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: 12, borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", fontSize: 13, ...pop(inn(t, x.at, 450)) }}>
            <b style={{ display: "block", fontSize: 15 }}>{x.k}</b>
            {x.v}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 40, top: 574, width: 1000, fontSize: 13, color: MUTED, opacity: inn(t, 6000, 500) }}>
        Fuentes (04/12/2026): spcfz.ae (licencia y tasas de gobierno) · rakez.com (paquete pymes) · meydanfz.ae (licencia) · dmcc.ae (Jump Start). Sin seguro médico, banco ni contabilidad.
      </div>
      <Example y={640} />
    </div>
  );
}

// ── 10 · Renovación ───────────────────────────────────────
function Renovacion({ t }: SceneProps) {
  const years = ["Año 1", "Año 2", "Año 3"];
  const base = 14000;
  const extra = [
    { k: "Seguro médico (referencia SPC: desde 450 AED/mes)", v: 5400, at: 10000 },
    { k: "Wio Business Essential (99 AED/mes)", v: 1188, at: 11500 },
  ];
  const maxH = 300;
  const scale = maxH / 22000;
  const mail = "Subject: Fixed quote · 1 shareholder, 1 investor visa\n\nPlease send an itemised quote for year 1 and renewal in years 2 and 3: licence, establishment card, visa allocation, entry permit, change of status, medical, Emirates ID, workspace. Please list what is NOT included and confirm if the renewal price is guaranteed.";
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        El año 1 engaña: mira <em>la renovación</em>
      </H>
      <div style={{ position: "absolute", left: 80, top: 130, width: 560, height: 400, borderRadius: 20, background: "#fff", padding: "20px 24px", color: INK, ...rise(inn(t, 1000, 600), 20) }}>
        <b style={{ fontSize: 16 }}>RAKEZ en el caso (AED)</b>
        <div style={{ position: "absolute", left: 40, right: 24, bottom: 50, height: maxH, display: "flex", alignItems: "flex-end", gap: 50, justifyContent: "center" }}>
          {years.map((y, i) => {
            const p = inn(t, 4000 + i * 700, 700);
            const e1 = inn(t, extra[0].at + i * 200, 500);
            const e2 = inn(t, extra[1].at + i * 200, 500);
            return (
              <div key={y} style={{ display: "grid", justifyItems: "center", gap: 6 }}>
                <small style={{ fontWeight: 800, fontSize: 13, opacity: e2 }}>{aed(base + 5400 + 1188)}</small>
                <div style={{ width: 90, display: "flex", flexDirection: "column-reverse" }}>
                  <div style={{ height: base * scale * p, background: GOLD, borderRadius: "0 0 6px 6px", display: "grid", placeItems: "center", color: "#fff", fontWeight: 800, fontSize: 13 }}>{p > 0.9 ? "14.000" : ""}</div>
                  <div style={{ height: 5400 * scale * e1, background: TEAL }} />
                  <div style={{ height: 1188 * scale * e2, background: "#5b4bf5", borderRadius: "6px 6px 0 0" }} />
                </div>
                <b style={{ fontSize: 13 }}>{y}</b>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 24, bottom: 16, display: "flex", gap: 14, fontSize: 11.5, color: MUTED }}>
          <span>■ Paquete (renovación garantizada)</span>
          <span style={{ color: TEAL }}>■ Seguro (referencia)</span>
          <span style={{ color: "#5b4bf5" }}>■ Banco</span>
          <span>+ contabilidad: presupuesto</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 670, top: 130, width: 540, display: "grid", gap: 12 }}>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", maxWidth: 540, ...pop(inn(t, 4200, 500)) }}>
          <b>Garantía publicada · rakez.com</b>
          «Renewal price guaranteed to stay the same»: el año 2 y el 3, al mismo precio que el 1.
        </div>
        {extra.map((x) => (
          <div key={x.k} style={{ padding: "10px 14px", borderRadius: 12, background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 14, ...rise(inn(t, x.at, 500)) }}>
            + {x.k}: <b>{aed(x.v)} AED/año</b>
          </div>
        ))}
        <div style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", color: INK, fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", fontFamily: "var(--axr-code, monospace)", ...rise(inn(t, 15500, 500)) }}>
          {typed(mail, t, 15700, 70)}
          {t > 15700 && !typingDone(mail, t, 15700, 70) && <Caret t={t} />}
        </div>
      </div>
      {t > 19000 && <Turn t={t} at={19000} min={6} />}
      <Example dark y={640} />
    </div>
  );
}

// ── 11 · Matriz ───────────────────────────────────────────
function matrizRows(t: number, w: readonly number[], showAt: number, totAt: number, rkAt: number): SRow[] {
  const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];
  const rk = rank(w);
  const rows: SRow[] = CRITERIA.map((c, ri) => ({
    cells: [c.k, String(w[ri]), ...FZ.map((_, fi) => (t > showAt + (ri * 5 + fi) * 40 ? String(SCORES[ri][fi]) : ""))],
    bg: [undefined, undefined, ...FZ.map((_, fi) => (t > showAt + (ri * 5 + fi) * 40 ? HEAT[SCORES[ri][fi]] : undefined))],
  }));
  rows.push({ cells: ["Suma de pesos", String(w.reduce((a, b) => a + b, 0))], bold: true, bg: [undefined, "#dcefd9"] });
  rows.push({ cells: ["Nota ponderada (sobre 5)", "", ...FZ.map((_, fi) => (t > totAt + fi * 350 ? dec(nota(fi, w)) : ""))], bold: true, bg: [undefined, undefined, ...FZ.map((_, fi) => (t > totAt + fi * 350 ? "#eef0ff" : undefined))] });
  rows.push({ cells: ["Puesto", "", ...FZ.map((_, fi) => (t > rkAt ? `${rk[fi]}.º` : ""))], bold: true, bg: [undefined, undefined, ...FZ.map((_, fi) => (t > rkAt && rk[fi] === 1 ? "#bfe5c6" : undefined))] });
  return rows;
}

function Matriz({ t }: SceneProps) {
  const rows = matrizRows(t, W_BASE, 6000, 11000, 15500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={960} h={540} url="docs.google.com/spreadsheets · Matriz" style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={1} file={FILE} tabs={TABS} tab="Matriz" widths={[280, 60, 96, 96, 96, 96, 96]} head={["Criterio", "Peso", ...FZ]} rows={rows} num={[1, 2, 3, 4, 5, 6]} inputCols={[1]} inputRows={[1, 2, 3, 4, 5, 6, 7]} rh={32} sel={t > 11000 ? [9, 2] : t > 4500 ? [1, 1] : undefined} fxRef={t > 11000 ? "D12" : "C4"} fx={t > 11000 ? "=SUMPRODUCT($C$4:$C$10,D4:D10)/100" : "20"} />
      </AppWindow>
      <Spot t={t} at={4500} until={10500} x={40 + 36 + 26 + 280} y={36 + 40 + 74 + 22 + 34} w={60} h={32 * 7} />
      <div style={{ position: "absolute", left: 1020, top: 80, width: 225, display: "grid", gap: 12 }}>
        {[...FZ.map((f, i) => ({ f, n: nota(i) }))]
          .sort((a, b) => b.n - a.n)
          .map((x, i) => (
            <div key={x.f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: i === 0 ? GOLD : "#fff", color: i === 0 ? "#fff" : INK, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, 11000 + i * 350, 450)) }}>
              <b style={{ fontSize: 18, width: 26 }}>{i + 1}.º</b>
              <span style={{ flex: 1, fontWeight: 700 }}>{x.f}</span>
              <b style={{ fontSize: 18 }}>{dec(x.n)}</b>
            </div>
          ))}
        <div style={{ padding: 14, borderRadius: 14, background: "#fdecea", color: RED, fontSize: 13.5, fontWeight: 600, ...pop(inn(t, 17000, 500)) }}>DMCC: prestigio máximo, pero 43.780 AED el año 1 en el caso.</div>
      </div>
      <Example y={640} />
    </div>
  );
}

// ── 12 · Escenarios ───────────────────────────────────────
function Escenarios({ t }: SceneProps) {
  const sc = [
    { k: "Base", w: SCENARIOS.base, at: 1000 },
    { k: "Dirección en Dubái", w: SCENARIOS.dubai, at: 3500 },
    { k: "Coste mínimo", w: SCENARIOS.coste, at: 8500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        ¿Y si cambian <em>tus prioridades</em>?
      </H>
      {sc.map((s, i) => {
        const tot = FZ.map((_, fi) => nota(fi, s.w));
        const best = tot.indexOf(Math.max(...tot));
        return (
          <div key={s.k} style={{ position: "absolute", left: 70 + i * 290, top: 140, width: 270, padding: "18px 18px", borderRadius: 18, background: "#fff", color: INK, ...pop(inn(t, s.at, 500)) }}>
            <small style={{ color: MUTED, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.k}</small>
            <div style={{ fontSize: 11.5, color: MUTED, margin: "4px 0 10px" }}>Pesos: {s.w.join(" · ")}</div>
            {FZ.map((f, fi) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, margin: "5px 0" }}>
                <span style={{ width: 62, fontSize: 13, fontWeight: 700 }}>{f}</span>
                <span style={{ flex: 1, height: 12, borderRadius: 6, background: "#eceaf3", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${(tot[fi] / 5) * 100 * inn(t, s.at + 300, 900)}%`, background: fi === best ? GOLD : "#b9b2d9" }} />
                </span>
                <b style={{ width: 36, fontSize: 13, textAlign: "right" }}>{dec(tot[fi])}</b>
              </div>
            ))}
            <div style={{ marginTop: 10 }}>
              <Chip tone={GOLD}>Gana {FZ[best]}</Chip>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960, top: 140, width: 270, height: 300, borderRadius: 18, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.16)", ...pop(inn(t, 13500, 500)) }}>
        <svg width="270" height="220" viewBox="0 0 270 220" aria-hidden>
          <path d="M30 170 C 70 150, 110 120, 150 100 C 190 80, 220 50, 245 30" stroke="rgba(255,255,255,.35)" strokeWidth="2" fill="none" />
          <circle cx="245" cy="30" r="8" fill={GOLD} />
          <text x="236" y="56" fill="#fff" fontSize="12" textAnchor="end" fontWeight="700">Ras al Jaima · licencia</text>
          <circle cx="150" cy="100" r="6" fill="#b9b2d9" />
          <text x="160" y="104" fill="#d4cffa" fontSize="12">Sharjah</text>
          <circle cx="110" cy="128" r="10" fill={TEAL} />
          <text x="40" y="160" fill="#fff" fontSize="13" fontWeight="700">Dubái · vives aquí</text>
          <path d="M245 30 C 200 70, 150 110, 110 128" stroke={GOLD} strokeWidth="3" strokeDasharray="7 6" strokeDashoffset={-t / 30} fill="none" />
        </svg>
        <p style={{ margin: "0 16px", color: "#fff", fontSize: 14, lineHeight: 1.4 }}>
          <b>Joya:</b> el visado de residencia es de los Emiratos. Licencia en un emirato, casa en otro.
        </p>
      </div>
      <Example dark y={640} />
      {t > 18500 && <Turn t={t} at={18500} min={4} />}
    </div>
  );
}

// ── 13 · Alta ─────────────────────────────────────────────
function Alta({ t }: SceneProps) {
  const step = t < 9500 ? 0 : t < 14500 ? 2 : t < 19500 ? 3 : 4;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={900} h={570} url="portal de alta de la free zone (recreación)" style={rise(inn(t, 0, 600), 30)}>
        <Portal brand="Portal de la free zone" sub="Recreación genérica · no es la web oficial" color={GOLD} steps={["Nombre", "Actividades", "Accionistas", "Documentos", "Pago y firma"]} active={step}>
          {step === 0 && (
            <div style={{ display: "grid", gap: 12 }}>
              <b style={{ fontSize: 20 }}>Nombre de la empresa · 3 opciones</b>
              <Field label="Opción 1" value="Alto Norte Digital FZ-LLC" t={t} at={4200} />
              <Field label="Opción 2" value="Alto Norte Product Studio FZ-LLC" t={t} at={5600} />
              <Field label="Opción 3" value="Norte Alto Consulting FZ-LLC" t={t} at={7000} hint="Sin palabras reservadas (Dubai, Emirates, bank…) ni nombres de terceros." />
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "grid", gap: 12 }}>
              <b style={{ fontSize: 20 }}>Accionista y manager</b>
              <div style={{ display: "flex", gap: 12 }}>
                <Field label="Nombre completo (como en el pasaporte)" value="ANDRES LOZANO" t={t} at={9800} w={330} />
                <Field label="Nacionalidad" value="Spain" t={t} at={10600} w={200} />
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <Field label="Participación" value="100 %" t={t} at={11200} w={150} />
                <Field label="Rol" value="Shareholder · Manager · UBO" t={t} at={11600} w={380} />
              </div>
              <Field label="Dirección de residencia" value="Dubái (contrato de alquiler en trámite)" t={t} at={12400} />
            </div>
          )}
          {step === 3 && (
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 20 }}>Documentos</b>
              <Upload name="Pasaporte (más de 6 meses de validez)" file="pasaporte-lozano.pdf" t={t} at={15000} />
              <Upload name="Foto en fondo blanco" file="foto-lozano.jpg" t={t} at={16000} />
              <Upload name="Justificante de domicilio" file="domicilio-lozano.pdf" t={t} at={17000} />
              <Upload name="CV o perfil profesional (si lo piden)" file="cv-lozano.pdf" t={t} at={17800} />
            </div>
          )}
          {step === 4 && (
            <div style={{ display: "grid", gap: 14 }}>
              <b style={{ fontSize: 20 }}>Firma electrónica y pago</b>
              <div style={{ padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e3e2ec", fontSize: 14 }}>
                Paquete con 1 visado <b style={{ float: "right" }}>14.000 AED</b>
              </div>
              <div>
                <Btn color={GOLD} press={t > 20500 && t < 20800}>
                  Firmar y pagar
                </Btn>
              </div>
              <div style={{ display: "flex", gap: 12, ...rise(inn(t, 22000, 500)) }}>
                {["Licencia.pdf", "Certificado de constitución.pdf", "Estatutos (MoA).pdf"].map((f) => (
                  <span key={f} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 10px", borderRadius: 10, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12.5, fontWeight: 700 }}>
                    <FileGlyph ext="PDF" color="#c0392b" size={16} /> {f}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Portal>
      </AppWindow>
      <div style={{ position: "absolute", left: 965, top: 80, width: 280, display: "grid", gap: 14 }}>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", ...pop(inn(t, 4500, 500)) }}>
          <b>Truco</b>
          Tres nombres por orden de preferencia: si rechazan el primero, no pierdes días.
        </div>
        <div style={{ padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", fontSize: 14, lineHeight: 1.4, ...pop(inn(t, 15000, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Antes de pagar</small>
          <p style={{ margin: "6px 0 0" }}>Presupuesto firmado con lo que NO incluye. Sin eso, el alta se queda en borrador.</p>
        </div>
      </div>
      <Toast t={t} at={22000} until={25800} x={300} y={620} tone="ok">
        ✓ Licencia emitida · descarga los tres PDF
      </Toast>
      <Cursor t={t} path={[[18500, [700, 640]], [20300, [190 + 40 + 210 + 28 + 40, 36 + 40 + 50 + 20 + 110]], [24000, [700, 560]]]} clicks={[20500]} />
    </div>
  );
}

// ── 14 · Documentos ───────────────────────────────────────
function Documentos({ t }: SceneProps) {
  const persona = [
    { k: "Pasaporte en vigor (> 6 meses)", tag: "Copia · sin apostilla", ok: true, at: 4500 },
    { k: "Foto en fondo blanco", tag: "Digital", ok: true, at: 5300 },
    { k: "Justificante de domicilio", tag: "Copia", ok: true, at: 6100 },
    { k: "Extractos que expliquen tus fondos", tag: "Para el banco", ok: true, at: 6900 },
  ];
  const sociedad = [
    { k: "Certificado de la sociedad accionista", tag: "Apostilla", at: 9500 },
    { k: "Estatutos de la sociedad accionista", tag: "Apostilla + traducción si la piden", at: 10300 },
    { k: "Acuerdo del consejo que aprueba la filial", tag: "Apostilla", at: 11100 },
    { k: "Poder a quien firma", tag: "Notario + apostilla", at: 11900 },
  ];
  const Col = ({ title, items, x, tone }: { title: string; items: { k: string; tag: string; at: number }[]; x: number; tone: string }) => (
    <div style={{ position: "absolute", left: x, top: 130, width: 520, padding: "18px 20px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, items[0].at - 600, 500), 20) }}>
      <b style={{ fontSize: 18 }}>{title}</b>
      <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
        {items.map((it) => (
          <div key={it.k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "1px solid #ebe9f4", ...rise(inn(t, it.at, 400), 8) }}>
            <span className="axr-vs__check" style={{ background: tone, borderColor: tone }}>✓</span>
            <span style={{ flex: 1, fontSize: 14.5, fontWeight: 600 }}>{it.k}</span>
            <Chip tone={tone}>{it.tag}</Chip>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Qué se <em>apostilla</em> y qué no
      </H>
      <Col title="Accionista persona física (el caso)" items={persona} x={70} tone={GREEN} />
      <Col title="Si el accionista fuera una sociedad" items={sociedad} x={690} tone={GOLD} />
      <div className="axr-vs__rule" style={{ left: 70, bottom: "auto", top: 470, maxWidth: 1140, ...pop(inn(t, 15500, 500)) }}>
        <b>Truco de quien lo ha hecho muchas veces</b>
        Apostilla en España antes de viajar (sede del Ministerio de Justicia o notaría). Desde Dubái, cada papel español son semanas de mensajería y citas.
      </div>
      <Example dark y={640} text="Lista orientativa · confirma con tu free zone qué documentos y traducciones pide hoy" />
      {t > 20500 && <Turn t={t} at={20500} min={5} />}
    </div>
  );
}

// ── 15 · Visado y Emirates ID ─────────────────────────────
function Visado({ t }: SceneProps) {
  const steps = [
    { k: "Licencia", d: "Día 0", at: 600, who: "Free zone" },
    { k: "Establishment card", d: "Tras la licencia", at: 4000, who: "Free zone · inmigración" },
    { k: "Entry permit o cambio de estatus", d: "Si estás dentro: cambio", at: 6000, who: "Inmigración" },
    { k: "Prueba médica", d: "Centro autorizado", at: 10000, who: "Autoridad sanitaria" },
    { k: "Biometría", d: "Huellas y foto", at: 12000, who: "ICP" },
    { k: "Visado + Emirates ID", d: "Electrónico", at: 13800, who: "ICP · GDRFA" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Visado de inversor y <em>Emirates ID</em>
      </H>
      <Steps t={t} steps={steps} y={170} />
      <div style={{ position: "absolute", left: 120, top: 440, width: 480, display: "flex", gap: 14, alignItems: "center", padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 15000, 500)) }}>
        <IdGlyph size={44} color={TEAL} />
        <span style={{ fontSize: 14.5, lineHeight: 1.4 }}>
          <b>Seguro médico desde el día 1.</b> En Dubái es obligatorio para residir; súmalo al coste aunque la free zone no lo incluya.
        </span>
      </div>
      <div style={{ position: "absolute", left: 640, top: 440, width: 520, padding: "16px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", fontSize: 14.5, lineHeight: 1.4, ...pop(inn(t, 20000, 500)) }}>
        <b style={{ color: "#ffe3a3" }}>Plazos orientativos.</b> El cronograma de la hoja los pone día a día; confírmalos con tu free zone por escrito: cambian por temporada y por festivos.
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 16 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const exp = [
    { k: "Visado de residencia + Emirates ID", at: 4500 },
    { k: "Contratos o propuestas firmadas", at: 6500 },
    { k: "Web con tu actividad y CV", at: 8500 },
    { k: "Origen de fondos (6 meses de extractos)", at: 9800 },
    { k: "Carta de perfil sobria (prompt del kit)", at: 10800 },
  ];
  const screen = t < 11500 ? 0 : t < 13500 ? 1 : t < 15500 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 70, top: 40, width: 560, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: GOLD }}>Lo que de verdad abre la cuenta</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 30, letterSpacing: "-0.03em" }}>El expediente, no la licencia</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {exp.map((e) => (
            <div key={e.k} className={t > e.at + 500 ? "is-done" : undefined} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.1)", ...rise(inn(t, e.at, 400), 8) }}>
              <span className="axr-vs__check" style={t > e.at + 500 ? { background: GREEN, borderColor: GREEN } : undefined}>
                {t > e.at + 500 ? "✓" : ""}
              </span>
              <b style={{ fontSize: 15.5 }}>{e.k}</b>
            </div>
          ))}
        </div>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", marginTop: 16, maxWidth: 560, ...pop(inn(t, 16500, 500)) }}>
          <b>Truco</b>
          Pide una segunda cuenta en paralelo (Mashreq NEO BIZ, Emirates NBD…). Si una se atasca en cumplimiento normativo, cobras por la otra.
        </div>
      </div>
      <Phone x={760} y={50} style={rise(inn(t, 11000, 600), 30)}>
        <div style={{ padding: "26px 18px 0", display: "grid", gap: 12 }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Banco digital · recreación</small>
          {screen === 0 && <b style={{ fontSize: 20 }}>Abre tu cuenta de empresa</b>}
          {screen >= 1 && (
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 18 }}>{screen === 1 ? "Entra con UAE Pass" : screen === 2 ? "Escanea tu licencia" : "Plan Essential"}</b>
              {screen === 1 && <div style={{ padding: 14, borderRadius: 14, background: "#eef7f5", color: "#0b7a6b", fontWeight: 700, textAlign: "center" }}>UAE Pass ✓ verificado</div>}
              {screen === 2 && (
                <div style={{ height: 160, borderRadius: 14, border: `2px dashed ${GOLD}`, display: "grid", placeItems: "center", position: "relative", overflow: "hidden" }}>
                  <FileGlyph ext="PDF" color="#c0392b" size={40} />
                  <i style={{ position: "absolute", left: 0, right: 0, top: `${(prog(t, 13500, 15500) * 100) % 100}%`, height: 3, background: GOLD }} />
                </div>
              )}
              {screen === 3 && (
                <div style={{ display: "grid", gap: 8 }}>
                  {[
                    ["Cuota", "99 AED/mes"],
                    ["Usuarios", "2"],
                    ["Transferencias locales", "10 gratis/mes"],
                    ["Cuenta multidivisa", "Incluida"],
                  ].map(([a, b]) => (
                    <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 10, background: "#f6f5fb", fontSize: 13 }}>
                      <span>{a}</span>
                      <b>{b}</b>
                    </div>
                  ))}
                  <small style={{ color: MUTED, fontSize: 11 }}>Precio publicado por Wio (04/12/2026)</small>
                </div>
              )}
            </div>
          )}
        </div>
      </Phone>
      <Example y={660} />
      {t > 21500 && <Turn t={t} at={21500} min={4} />}
    </div>
  );
}

// ── 17 · Impuesto de sociedades ───────────────────────────
function Impuestos({ t }: SceneProps) {
  const sbr = t > 17500;
  const tramo = inn(t, 1500, 1200);
  const w = 520;
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Impuesto de sociedades: <em>9 % y Small Business Relief</em>
      </H>
      <div style={{ position: "absolute", left: 70, top: 130, width: 600, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 600, 500), 20) }}>
        <b style={{ fontSize: 16 }}>Beneficio del caso: 500.000 AED</b>
        <div style={{ position: "relative", height: 54, marginTop: 14, width: w, borderRadius: 10, overflow: "hidden", background: "#eceaf3" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * (375 / 500) * tramo, background: "#bfe5c6" }} />
          <i style={{ position: "absolute", left: w * (375 / 500), top: 0, bottom: 0, width: w * (125 / 500) * inn(t, 2600, 800), background: sbr ? "#bfe5c6" : "#fbd0a1" }} />
          <span style={{ position: "absolute", left: 12, top: 16, fontWeight: 800, fontSize: 14 }}>0 % hasta 375.000</span>
          <span style={{ position: "absolute", left: w * (375 / 500) + 8, top: 16, fontWeight: 800, fontSize: 14 }}>{sbr ? "0 %" : "9 %"}</span>
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 14, fontSize: 15 }}>
          <span>Sin Small Business Relief: (500.000 − 375.000) × 9 % = <b>{aed(IMPUESTO.sinRelief)} AED</b></span>
          <span style={{ ...rise(inn(t, 17500, 500), 6) }}>
            Con Small Business Relief (ingresos ≤ 3.000.000 AED): <b style={{ color: GREEN }}>0 AED</b> · declara igual
          </span>
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Federal Decree-Law 47/2022 · Ministerial Decision 131 de 2026 (SBR hasta periodos que terminan el 31/12/2029) · mof.gov.ae</small>
      </div>
      <div style={{ position: "absolute", left: 700, top: 130, width: 510, display: "grid", gap: 12 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fdecea", color: INK, ...pop(inn(t, 5000, 500)) }}>
          <b style={{ color: RED }}>El mito: «en free zone, 0 %»</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>El 0 % de la Qualifying Free Zone Person es sólo para ingresos cualificados (lista cerrada), con sustancia y cuentas auditadas, y un de minimis del 5 % o 5 M AED.</p>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 9000, 500)) }}>
          <b>Consultoría a clientes de fuera</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>No suele estar en la lista. Para Andrés, el régimen de free zone no aporta: elige Small Business Relief, que una QFZP no puede usar.</p>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 14, ...pop(inn(t, 12000, 500)) }}>
          SBR: ingresos de hasta <b>3.000.000 AED</b> · prorrogada hasta 2029. Confírmalo con un agente fiscal registrado ante la FTA.
        </div>
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 18 · IVA ──────────────────────────────────────────────
function Iva({ t }: SceneProps) {
  const max = 700000;
  const w = 1000;
  const v = track(t, [[1000, 0], [11000, 650000]]);
  const x = (n: number) => (n / max) * w;
  const status = v > IMPUESTO.ivaUmbral ? "Registro obligatorio" : v > IMPUESTO.ivaVoluntario ? "Registro voluntario posible" : "No";
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        IVA del 5 %: <em>lo exportado cuenta</em>
      </H>
      <div style={{ position: "absolute", left: 140, top: 180, width: w, ...rise(inn(t, 500, 500), 20) }}>
        <div style={{ position: "relative", height: 46, borderRadius: 23, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: x(v), background: `linear-gradient(90deg, ${TEAL}, ${GOLD})` }} />
        </div>
        {[
          { n: IMPUESTO.ivaVoluntario, k: "187.500 · voluntario" },
          { n: IMPUESTO.ivaUmbral, k: "375.000 · obligatorio" },
        ].map((m) => (
          <div key={m.n} style={{ position: "absolute", left: x(m.n), top: -10, height: 66, borderLeft: "2px dashed #fff" }}>
            <span style={{ position: "absolute", top: 70, left: -70, width: 140, textAlign: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>{m.k}</span>
          </div>
        ))}
        <div style={{ position: "absolute", left: Math.min(x(v), w - 160) , top: -46, color: "#ffe3a3", fontWeight: 800, fontSize: 18 }}>{aed(v)} AED</div>
      </div>
      <div style={{ position: "absolute", left: 140, top: 330, width: 1000, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {[
          { k: "Clientes de la UE y EE. UU.", v: "Servicios exportados a tipo 0 % (si cumplen las condiciones): no repercutes IVA, pero cuentan para el umbral.", at: 5500 },
          { k: "Estado del caso", v: status, at: 11000, big: true },
          { k: "Ventaja", v: "Registrado, recuperas el IVA de tus gastos en los Emiratos.", at: 13500 },
        ].map((c) => (
          <div key={c.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, c.at, 500)) }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>{c.k}</small>
            <p style={{ margin: "6px 0 0", fontSize: c.big ? 22 : 14.5, fontWeight: c.big ? 800 : 500, color: c.big && v > IMPUESTO.ivaUmbral ? RED : INK, lineHeight: 1.35 }}>{c.v}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 140, top: 500, width: 1000, color: "#d4cffa", fontSize: 14, opacity: inn(t, 8000, 500) }}>
        Umbrales: mof.gov.ae (registro obligatorio si los suministros gravados superan 375.000 AED en 12 meses o se espera superarlos en 30 días). Regístrate en EmaraTax.
      </div>
      <Example dark y={640} />
      {t > 16500 && <Turn t={t} at={16500} min={4} />}
    </div>
  );
}

// ── 19 · El lado español ──────────────────────────────────
function Espana({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        El lado <em>español</em>
      </H>
      <div style={{ position: "absolute", left: 70, top: 130, width: 560, padding: "22px", borderRadius: 20, background: SAND, color: INK, ...pop(inn(t, 3800, 600)) }}>
        <small style={{ fontWeight: 800, color: "#8a5300", letterSpacing: "0.08em", textTransform: "uppercase" }}>Convenio España–EAU · art. 4.1.b</small>
        <p style={{ margin: "10px 0", fontSize: 18, lineHeight: 1.4, fontWeight: 600 }}>«en el caso de los Emiratos Árabes Unidos, las personas físicas domiciliadas en los Emiratos Árabes Unidos <b>y que sean nacionales de los Emiratos Árabes Unidos</b>…»</p>
        <small style={{ color: "#6a5f2e" }}>BOE-A-2007-1343 · en vigor desde el 02/04/2007</small>
      </div>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M640 230 C 680 230, 690 230, 720 230" stroke="#ffb547" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} opacity={inn(t, 10500, 500)} />
      </svg>
      <div style={{ position: "absolute", left: 730, top: 130, width: 480, display: "grid", gap: 12 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 10500, 500)) }}>
          <b>Con pasaporte español</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>No hay desempate del convenio. Decide la ley española (art. 9 LIRPF): más de 183 días en España, centro de intereses económicos, o tu familia aquí.</p>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 13500, 500)) }}>
          <b>La sociedad</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>Para el convenio, es residente en los EAU si se constituye allí y tiene allí su sede de dirección efectiva. Decide y firma desde los Emiratos.</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderRadius: 16, background: "#e7f6f3", color: INK, ...pop(inn(t, 17500, 500)) }}>
          <Chip tone={GREEN}>Hoy: fuera</Chip>
          <span style={{ fontSize: 14, lineHeight: 1.35 }}>Lista española de jurisdicciones no cooperativas: Orden HFP/115/2023, modificada por la Orden HAC/649/2026 (en vigor el 28/06/2026). Revísala cada año.</span>
        </div>
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const items: CardItem[] = [
    { k: "Elegir por el año 1", v: "Arreglo: coste a 3 años con renovación por escrito.", at: 3500, tone: RED },
    { k: "Actividades «por si acaso»", v: "Arreglo: las que coinciden con tus facturas; amplía después.", at: 8000, tone: RED },
    { k: "No registrarse en sociedades", v: "Multa de 10.000 AED aunque pagues 0. Arreglo: EmaraTax en cuanto tengas licencia.", at: 12500, tone: RED },
    { k: "Dirigir desde España", v: "Arreglo: vivir, decidir y firmar desde los Emiratos, con pruebas.", at: 17000, tone: RED },
    { k: "Una sola solicitud de banco", v: "Arreglo: dos en paralelo con el mismo expediente.", at: 19500, tone: "#c2410c" },
    { k: "Olvidar el seguro médico", v: "Arreglo: póliza válida en el emirato donde vives desde el primer día.", at: 21000, tone: "#c2410c" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Errores que <em>vemos siempre</em>
      </H>
      <Cards t={t} items={items} y={140} h={170} />
      <Example dark y={640} />
    </div>
  );
}

// ── 21 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const months = [
    { m: "Enero 2027", at: 1000, ev: [{ d: "10", k: "Llegas a Dubái · baja en España (modelo 030 antes)" }, { d: "15", k: "Licencia y certificado de constitución" }] },
    { m: "Febrero 2027", at: 2500, ev: [{ d: "—", k: "Visado, Emirates ID y seguro médico" }, { d: "—", k: "Solicitudes de banco (2)" }] },
    { m: "Abril 2027", at: 3500, ev: [{ d: "15", k: "Límite registro impuesto de sociedades (3 meses)", tone: RED }, { d: "—", k: "Registro de IVA: 30 días tras superar 375.000", tone: RED }] },
    { m: "Trimestral", at: 5500, ev: [{ d: "28", k: "Declaración de IVA del periodo que te asigne la FTA" }] },
    { m: "Enero 2028", at: 10000, ev: [{ d: "14", k: "Renovación de la licencia y del seguro" }, { d: "15d", k: "UBO: actualizar si cambia algo" }] },
    { m: "Septiembre 2028", at: 8000, ev: [{ d: "30", k: "Declaración y pago del impuesto de sociedades 2027 (9 meses)", tone: RED }] },
    { m: "Visado", at: 11000, ev: [{ d: "—", k: "Renovación según su caducidad: confírmala" }] },
    { m: "España", at: 12000, ev: [{ d: "abr–jun", k: "IRPF del año de salida, si sigues siendo residente ese año" }] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t} top={30}>
        Tu calendario de <em>obligaciones</em>
      </H>
      <Agenda t={t} months={months} y={110} />
      <Example dark y={640} text="Fechas del caso (constitución 15/01/2027, ejercicio natural) · confírmalas con la FTA y tu free zone" />
      {t > 17500 && <Turn t={t} at={17500} min={3} />}
    </div>
  );
}

// ── 22 · Decisión ─────────────────────────────────────────
function Decision({ t }: SceneProps) {
  const tiles = [
    { k: "Free zone elegida", v: "RAKEZ · 4,30", s: "Gana 2 de 3 escenarios", at: 4000, tone: GOLD },
    { k: "Año 1 (paquete)", v: "14.000 AED", s: "+ seguro, banco, contabilidad", at: 5000, tone: GOLD },
    { k: "Año 2 (paquete)", v: "14.000 AED", s: "Renovación garantizada", at: 6000, tone: GOLD },
    { k: "Sociedades 2027", v: "0 AED", s: "Small Business Relief · declarar", at: 9500, tone: GREEN },
    { k: "IVA", v: "Registro obligatorio", s: "650.000 > 375.000 AED", at: 10500, tone: RED },
    { k: "Preguntas abiertas", v: "7", s: "Para dos asesores", at: 14500, tone: "#5b4bf5" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 40, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: GOLD }}>Pestaña Instrucciones · panel</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>Alto Norte Digital FZ-LLC · decisión</h3>
      </div>
      {tiles.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 90 + (i % 3) * 375, top: 140 + Math.floor(i / 3) * 210, width: 350, height: 180, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", borderLeft: `8px solid ${x.tone}`, display: "grid", alignContent: "start", gap: 6, ...pop(inn(t, x.at, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
          <b style={{ fontSize: 30, letterSpacing: "-0.03em", color: INK }}>{x.v}</b>
          <span style={{ color: "#45434f", fontSize: 14.5 }}>{x.s}</span>
        </div>
      ))}
      <Example y={600} />
    </div>
  );
}

// ── 23 · Asesores ─────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const q = "1. ¿Desde dónde se dirige de verdad mi sociedad y qué pruebas necesito para demostrarlo?";
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Dos asesores, <em>una lista</em>
      </H>
      {[
        { k: "Asesor fiscal colegiado en España", v: "Residencia el año de salida · sede de dirección · TFI · establecimiento permanente", at: 600 },
        { k: "Agente fiscal registrado ante la FTA", v: "Small Business Relief · IVA · contabilidad · declaraciones", at: 1600 },
      ].map((a, i) => (
        <div key={a.k} style={{ position: "absolute", left: 100 + i * 560, top: 140, width: 520, padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, ...pop(inn(t, a.at, 500)) }}>
          <b style={{ fontSize: 18 }}>{a.k}</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#45434f" }}>{a.v}</p>
        </div>
      ))}
      <div style={{ position: "absolute", left: 100, top: 300, width: 1080, padding: "20px 24px", borderRadius: 18, background: "#fff", color: INK, fontSize: 15, ...rise(inn(t, 5500, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>prompts-free-zone.md · 20 preguntas ordenadas por riesgo</small>
        <p style={{ margin: "10px 0 0", fontSize: 20, fontWeight: 700, lineHeight: 1.35, background: t > 11000 ? SAND : undefined, borderRadius: 8, padding: "4px 6px" }}>
          {typed(q, t, 6500, 40)}
          {t > 6500 && !typingDone(q, t, 6500, 40) && <Caret t={t} />}
        </p>
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <EndScene
      t={t}
      items={[
        { n: "01", k: "Resultado", v: "Free zone elegida con precio publicado, coste a 3 años e impuestos" },
        { n: "02", k: "Archivos", v: "Hoja, guía senior, 8 modelos, calendario y prompts" },
        { n: "03", k: "Checklist", v: "Diez comprobaciones antes de firmar y pagar" },
      ]}
      next="Emiratos: visado de residencia y certificado de residencia fiscal"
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
  perfil: Perfil,
  actividades: Actividades,
  costes: Costes,
  renovacion: Renovacion,
  matriz: Matriz,
  escenarios: Escenarios,
  alta: Alta,
  documentos: Documentos,
  visado: Visado,
  banco: Banco,
  impuestos: Impuestos,
  iva: Iva,
  espana: Espana,
  errores: Errores,
  calendario: Calendario,
  decision: Decision,
  asesor: Asesor,
  cierre: Cierre,
};
