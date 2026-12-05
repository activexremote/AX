"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASE, COSTS, PLAN_2027, VIDEO, WATERFALL, total } from "@/lib/challenges/videos/chipre-ltd";
import type { VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 68 · Chipre: Ltd, non-dom y regla de los 60 días · 25 escenas
//
//  La primera mitad del archivo es un kit de escenas de la línea GLOBAL
//  (portal de registro, expediente, cronograma, cascada de impuestos, hoja de
//  cálculo, calendario…) que también usa malta-ltd.tsx. Cada escena recibe
//  los instantes de sus subtítulos (`c`) y anima cada elemento en su frase:
//  si cambias un subtítulo en lib/challenges/videos/chipre-ltd.ts, la
//  animación le sigue.
//
//  Portales y apps se dibujan con trazo propio y genérico: sin logotipos ni
//  capturas. El caso (Sara Lledó, Lledó Digital Ltd) es inventado.
// ══════════════════════════════════════════════════════════

export const INK = "#161326";
export const MUTED = "#6c6880";
export const OK = "#137333";
export const BAD = "#b3261e";
export const BLUE = "#1a73e8";

export function cuesOf(v: VideoScript, id: string): number[] {
  return v.scenes.find((s) => s.id === id)?.captions.map((x) => x[0]) ?? [];
}

export function minutesOf(v: VideoScript, id: string): number | undefined {
  const s = v.scenes.find((x) => x.id === id);
  if (!s?.checkpoint) return undefined;
  return v.checkpoints.find((k) => k.id === s.checkpoint)?.minutes;
}

export function eur(n: number, d = 0): string {
  const s = n.toFixed(d).replace(".", ",");
  const [a, b] = s.split(",");
  return `${a.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${b ? "," + b : ""} €`;
}

export function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  if (t < at) return null;
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

export function Chip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 12.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

export function Note({ x = 40, y = 676, dark, text = "Caso inventado · cifras ilustrativas · no es asesoramiento legal ni fiscal" }: { x?: number; y?: number; dark?: boolean; text?: string }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      {text}
    </span>
  );
}

export function Head({ t, kicker, title, dark, x = 70, y = 36, w = 1140, acc }: { t: number; kicker: string; title: ReactNode; dark?: boolean; x?: number; y?: number; w?: number; acc: string }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, ...rise(inn(t, 0)) }}>
      <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? "#ffcf7a" : acc }}>{kicker}</span>
      <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em", lineHeight: 1.12, color: dark ? "#fff" : INK }}>{title}</h3>
    </div>
  );
}

function Glyph({ label, color, size = 40 }: { label: string; color: string; size?: number }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: size, height: size, flex: "none", borderRadius: size / 3.4, background: `${color}1c`, border: `2px solid ${color}`, color, fontWeight: 800, fontSize: size * 0.32, letterSpacing: "-0.02em" }}>
      {label}
    </span>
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

// ── 1 · Título ────────────────────────────────────────────
export function TitleScene({ t, title, pills, flag, acc }: { t: number; title: string; pills: string[]; flag: ReactNode; acc: string }) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke={acc} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffcf7a" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Global
        </span>
        <h1 style={{ fontSize: 50 }}>
          {words.map((w, i) => (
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
      <div style={{ position: "absolute", right: 60, top: 50, ...pop(inn(t, 1200, 600)) }}>{flag}</div>
    </div>
  );
}

// ── 2 · Tarjetas en rejilla ───────────────────────────────
export type CardItem = { tag: string; b: string; s: string; tone?: string };

export function CardsScene({ t, c, kicker, title, items, at, cols = 2, dark, acc, foot, footAt, check = true, cardH }: { t: number; c: number[]; kicker: string; title: ReactNode; items: CardItem[]; at: number[]; cols?: number; dark?: boolean; acc: string; foot?: ReactNode; footAt?: number; check?: boolean; cardH?: number }) {
  const gap = 16;
  const W0 = 1140;
  const w = (W0 - gap * (cols - 1)) / cols;
  return (
    <div className={`axr-vs ${dark ? "axr-vs--dark" : "axr-vs--soft"}`}>
      <Head t={t} kicker={kicker} title={title} dark={dark} acc={acc} />
      <div style={{ position: "absolute", left: 70, top: 140, width: W0, display: "grid", gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap }}>
        {items.map((it, i) => {
          const a = at[i] ?? c[Math.min(i + 1, c.length - 1)] ?? 0;
          const on = t > a + 900;
          const tone = it.tone ?? acc;
          return (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", minHeight: cardH, padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `6px solid ${tone}`, boxShadow: dark ? "0 20px 50px rgba(0,0,0,.35)" : "0 14px 34px rgba(41,29,112,.12)", ...rise(inn(t, a, 550), 16) }}>
              <Glyph label={it.tag} color={tone} size={42} />
              <span style={{ display: "grid", gap: 4, flex: 1 }}>
                <b style={{ fontSize: 18.5, letterSpacing: "-0.01em", lineHeight: 1.2 }}>{it.b}</b>
                <small style={{ fontSize: 14.5, color: "#45434f", lineHeight: 1.35 }}>{it.s}</small>
              </span>
              {check && (
                <span style={{ flex: "none", width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: on ? OK : "#eceaf3", color: "#fff", fontSize: 13, fontWeight: 800, transform: `scale(${on ? 1 : 0.85})` }}>{on ? "✓" : ""}</span>
              )}
            </div>
          );
        })}
      </div>
      {foot && (
        <div style={{ position: "absolute", left: 70, top: 600, width: 1140, fontSize: 16, color: dark ? "#d4cffa" : "#3c3a48", ...rise(inn(t, footAt ?? 0, 500)) }}>{foot}</div>
      )}
    </div>
  );
}

// ── 3 · Comparativa de opciones ───────────────────────────
export type CompareCol = { name: string; sub: string; pick?: boolean; vals: string[] };

export function CompareScene({ t, c, kicker, title, cols, rows, winAt, colAt, why, acc, side }: { t: number; c: number[]; kicker: string; title: ReactNode; cols: CompareCol[]; rows: string[]; winAt: number; colAt?: number[]; why: ReactNode; acc: string; side?: ReactNode }) {
  const win = inn(t, winAt, 600);
  const w = side ? 820 : 1140;
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 70, top: 132, width: w, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", color: INK, ...rise(inn(t, c[0] ?? 0, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: `${side ? 170 : 220}px repeat(${cols.length}, 1fr)`, fontSize: 14 }}>
          <span />
          {cols.map((col, ci) => {
            const ap = inn(t, colAt?.[ci] ?? 0, 500);
            return (
              <div key={col.name} style={{ padding: "14px 16px", background: col.pick && win > 0.5 ? `${acc}18` : "#fafafe", borderLeft: "1px solid #efeef5", opacity: 0.3 + ap * 0.7 }}>
                <b style={{ fontSize: 17, display: "block" }}>{col.name}</b>
                <small style={{ color: MUTED, fontSize: 12.5 }}>{col.sub}</small>
                {col.pick && (
                  <div style={{ marginTop: 6, ...pop(win) }}>
                    <Chip tone={acc}>La elegida</Chip>
                  </div>
                )}
              </div>
            );
          })}
          {rows.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f", fontSize: 13.5 }}>{r}</span>
              {cols.map((col, ci) => (
                <span key={col.name} style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: col.pick && win > 0.5 ? `${acc}0d` : undefined, color: "#45434f", fontSize: 13.5, lineHeight: 1.3, ...rise(inn(t, (colAt?.[ci] ?? 0) + ri * 160, 400), 6) }}>
                  {col.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 16px", borderTop: "1px solid #efeef5", fontSize: 14, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, winAt + 300, 500), lineHeight: 1.4 }}>{why}</div>
      </div>
      {side && <div style={{ position: "absolute", left: 920, top: 132, width: 300 }}>{side}</div>}
    </div>
  );
}

// ── 4 · Enlaces y cuentas ─────────────────────────────────
export function LinksScene({ t, c, kicker, title, items, acc, note }: { t: number; c: number[]; kicker: string; title: string; items: { tag: string; title: string; url: string; at: number; color?: string }[]; acc: string; note?: string }) {
  const rowsY = (i: number) => 150 + Math.floor(i / 2) * 104;
  const colX = (i: number) => 70 + (i % 2) * 575;
  const path: [number, readonly [number, number]][] = [[c[0] ?? 0, [1100, 650]]];
  items.forEach((it, i) => {
    path.push([Math.max(0, it.at - 500), [colX(i) + 60, rowsY(i) + 40]]);
    path.push([it.at + 200, [colX(i) + 60, rowsY(i) + 40]]);
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      {items.map((it, i) => {
        const done = t > it.at + 600;
        return (
          <div key={it.title} style={{ position: "absolute", left: colX(i), top: rowsY(i), width: 560, display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 16, background: done ? "#f1fbf4" : "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, 300 + i * 180), 12) }}>
            <span style={{ width: 24, height: 24, borderRadius: 7, border: `2px solid ${done ? OK : "#cfcbe0"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800 }}>{done ? "✓" : ""}</span>
            <Glyph label={it.tag} color={it.color ?? acc} size={40} />
            <span style={{ display: "grid", minWidth: 0 }}>
              <b style={{ fontSize: 17 }}>{it.title}</b>
              <small style={{ fontSize: 13, fontFamily: "var(--axr-code, monospace)", color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.url}</small>
            </span>
          </div>
        );
      })}
      {note && <p style={{ position: "absolute", left: 70, top: 640, width: 1140, margin: 0, fontSize: 15, color: MUTED, opacity: inn(t, c[1] ?? 0, 500) }}>{note}</p>}
      <Cursor t={t} path={path} clicks={items.map((it) => it.at)} />
    </div>
  );
}

// ── 5 · Descargables ──────────────────────────────────────
export function FilesScene({ t, files, foot, footAt }: { t: number; files: { ext: string; color: string; name: string; use: string; at: number }[]; foot: ReactNode; footAt: number }) {
  const n = files.length;
  const w = (1160 - (n - 1) * 16) / n;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        {n} archivos <em>de trabajo</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: 60 + i * (w + 16), top: 190, width: w, minHeight: 236, alignContent: "start", padding: "22px 12px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.color} size={50} />
          <b style={{ fontSize: 13, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12.5, lineHeight: 1.3 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, right: 60, top: 480, textAlign: "center", color: "#d4cffa", fontSize: 17, lineHeight: 1.45, ...rise(inn(t, footAt, 500)) }}>{foot}</div>
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const LETTERS = "ABCDEFGHIJ";
export type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

export function Sheet({ file, tabs, tab, widths, head, rows, sel, fxRef, fx, num = [], rh = 34, inputCols = [], headBg = "#5b4bf5" }: { file: string; tabs: string[]; tab: string; widths: number[]; head: ReactNode[]; rows: SRow[]; sel?: [number, number]; fxRef?: string; fx?: ReactNode; num?: number[]; rh?: number; inputCols?: number[]; headBg?: string }) {
  const RN = 36;
  const CH = 22;
  const HR = 36;
  const xAt = (col: number) => RN + widths.slice(0, col).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => CH + (r === 0 ? 0 : HR + (r - 1) * rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <svg width="22" height="26" viewBox="0 0 40 48" aria-hidden>
          <path d="M6 2h20l10 10v32a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#23a566" />
          <rect x="10" y="20" width="20" height="16" fill="none" stroke="#fff" strokeWidth="2.4" />
          <path d="M10 26h20M10 31h20M18 20v16" stroke="#fff" strokeWidth="2.4" />
        </svg>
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
          {widths.map((w, col) => (
            <div key={col} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${CH}px`, borderRight: "1px solid #e2e3e3" }}>
              {LETTERS[col]}
            </div>
          ))}
        </div>
        {[{ cells: head, bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: r === 0 ? HR : rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? headBg : row.hl ? "#fff4dc" : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#e8e6ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + 2}</div>
            {widths.map((w, col) => {
              const isIn = r > 0 && inputCols.includes(col);
              return (
                <div key={col} style={{ width: w, flex: "none", padding: "0 8px", display: "flex", alignItems: "center", justifyContent: num.includes(col) && r > 0 ? "flex-end" : "flex-start", borderRight: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap", fontSize: r === 0 ? 12 : 13, background: row.bg?.[col] ?? (isIn ? "#fff4dc" : undefined), fontVariantNumeric: "tabular-nums" }}>
                  {row.cells[col] ?? ""}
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
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5 }}>
        {tabs.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 10px", background: x === tab ? "#e1f0e7" : undefined, color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 6 · Perfil (hoja con texto tecleado) ──────────────────
export function ProfileScene({ t, c, file, tabs, rows, starts, person, acc, keyRow }: { t: number; c: number[]; file: string; tabs: string[]; rows: [string, string][]; starts: number[]; person: { initials: string; name: string; place: string; note: string }; acc: string; keyRow: number }) {
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const srows: SRow[] = rows.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 48)}
        {i === cur && !typingDone(a, t, starts[i], 48) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === keyRow && t > starts[keyRow],
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={900} h={560} url={`docs.google.com/spreadsheets · ${file}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet file={file} tabs={tabs} tab="Perfil" widths={[300, 520]} head={["Pregunta", "Respuesta"]} rows={srows} inputCols={[1]} rh={38} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `B${cur + 3}` : "B3"} fx={cur >= 0 ? rows[cur][1] : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 980, top: 70, width: 250, display: "grid", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, c[0] ?? 0, 500)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 46, height: 46, borderRadius: "50%", background: acc, color: "#fff", fontWeight: 800, fontSize: 16 }}>{person.initials}</span>
          <span style={{ display: "grid" }}>
            <b style={{ fontSize: 16 }}>{person.name}</b>
            <small style={{ color: MUTED, fontSize: 13 }}>{person.place}</small>
          </span>
        </div>
        <small style={{ color: MUTED, fontSize: 13, ...rise(inn(t, (c[0] ?? 0) + 800, 400)) }}>{person.note}</small>
        <div style={{ padding: 16, borderRadius: 16, background: "#fff4dc", color: INK, fontSize: 14.5, lineHeight: 1.4, ...pop(inn(t, starts[keyRow] + 600, 500)) }}>
          <b style={{ display: "block", color: "#8a5300", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>La fila clave</b>
          Quién dirige y desde dónde firma. Si es «desde España», la sociedad puede ser residente en España.
        </div>
      </div>
      <Note x={50} y={620} />
    </div>
  );
}

// ── 7 · Capas y la ley ────────────────────────────────────
export function LayersScene({ t, kicker, title, layers, law, acc }: { t: number; kicker: string; title: ReactNode; layers: { k: string; v: string; note: string; col: string; at: number }[]; law: { kicker: string; text: ReactNode; src: string; at: number; extra?: { text: ReactNode; at: number } }; acc: string }) {
  const lp = inn(t, law.at, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <Head t={t} kicker={kicker} title={title} dark acc={acc} />
      {layers.map((l, i) => (
        <div key={l.k} style={{ position: "absolute", left: 70 + i * 30, top: 150 + i * 132, width: 640, padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, borderLeft: `8px solid ${l.col}`, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, l.at, 600), 24) }}>
          <small style={{ color: l.col, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12.5 }}>{l.k}</small>
          <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: "-0.02em", margin: "2px 0" }}>{l.v}</div>
          <small style={{ color: MUTED, fontSize: 14.5 }}>{l.note}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 800, top: 160, width: 410, padding: 24, borderRadius: 20, background: "#fff4dc", color: INK, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...pop(lp) }}>
        <small style={{ fontWeight: 800, color: "#8a5300", letterSpacing: "0.08em", textTransform: "uppercase" }}>{law.kicker}</small>
        <p style={{ margin: "8px 0 10px", fontSize: 18, lineHeight: 1.38, fontWeight: 600 }}>{law.text}</p>
        <small style={{ color: "#6a5f2e", fontSize: 13 }}>{law.src}</small>
      </div>
      {law.extra && (
        <div style={{ position: "absolute", left: 800, top: 470, width: 410, padding: "16px 20px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", color: "#fff", fontSize: 15.5, lineHeight: 1.4, ...rise(inn(t, law.extra.at, 500)) }}>{law.extra.text}</div>
      )}
    </div>
  );
}

// ── 8 · Antes → ahora ─────────────────────────────────────
export function DeltaScene({ t, kicker, title, rows, acc, foot, footAt, src }: { t: number; kicker: string; title: ReactNode; rows: { k: string; before: string; after: string; at: number; good?: boolean }[]; acc: string; foot?: ReactNode; footAt?: number; src: string }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 70, top: 140, width: 1140, borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "460px 300px 1fr", padding: "12px 22px", background: "#f6f5fb", fontSize: 13, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: MUTED }}>
          <span>Concepto</span>
          <span>Antes</span>
          <span>Ahora</span>
        </div>
        {rows.map((r) => {
          const p = inn(t, r.at, 500);
          const strike = prog(t, r.at + 500, r.at + 1300);
          const after = inn(t, r.at + 1200, 500);
          return (
            <div key={r.k} style={{ display: "grid", gridTemplateColumns: "460px 300px 1fr", alignItems: "center", padding: "16px 22px", borderTop: "1px solid #efeef5", ...rise(p, 10) }}>
              <b style={{ fontSize: 18 }}>{r.k}</b>
              <span style={{ fontSize: 22, fontWeight: 700, color: "#8a8597", backgroundImage: "linear-gradient(#b3261e,#b3261e)", backgroundRepeat: "no-repeat", backgroundPosition: "0 55%", backgroundSize: `${strike * 100}% 2px`, justifySelf: "start" }}>{r.before}</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: r.good === false ? BAD : r.good ? OK : acc, ...pop(after) }}>{r.after}</span>
            </div>
          );
        })}
      </div>
      {foot && <div style={{ position: "absolute", left: 70, top: 590, width: 1140, fontSize: 16, color: "#3c3a48", ...rise(inn(t, footAt ?? 0, 500)) }}>{foot}</div>}
      <span style={{ position: "absolute", left: 70, top: 650, fontSize: 13, color: MUTED }}>{src}</span>
    </div>
  );
}

// ── 9 · Portal oficial (recreación genérica) ──────────────
export function PortalScene({ t, url, org, orgColor, title, fields, button, clickAt, toast, toastAt, side, acc }: { t: number; url: string; org: string; orgColor: string; title: string; fields: { label: string; value: string; at: number; hint?: string }[]; button: string; clickAt: number; toast: ReactNode; toastAt: number; side?: ReactNode; acc: string }) {
  const typing = fields.findIndex((f, i) => t >= f.at && (i === fields.length - 1 || t < fields[i + 1].at));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={800} h={600} url={url} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f5f6f8", color: INK, display: "flex", flexDirection: "column" }}>
          <div style={{ height: 56, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 22px", background: orgColor, color: "#fff" }}>
            <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden>
              <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
            </svg>
            <b style={{ fontSize: 15.5 }}>{org}</b>
            <span style={{ marginLeft: "auto", fontSize: 12.5, opacity: 0.85 }}>e-filing · Mi cuenta</span>
          </div>
          <div style={{ padding: "20px 32px", display: "grid", gap: 12 }}>
            <b style={{ fontSize: 21 }}>{title}</b>
            {fields.map((f, i) => {
              const v = typed(f.value, t, f.at, 40);
              const active = i === typing && !typingDone(f.value, t, f.at, 40);
              return (
                <label key={f.label} style={{ display: "grid", gap: 4, fontSize: 13, color: "#45434f", fontWeight: 600, opacity: t > f.at - 1500 ? 1 : 0.45 }}>
                  {f.label}
                  <span style={{ minHeight: 34, display: "flex", alignItems: "center", padding: "6px 12px", borderRadius: 8, background: "#fff", border: `1.5px solid ${active ? acc : "#d6d4e0"}`, fontSize: 14.5, fontWeight: 500, color: INK }}>
                    {v}
                    {active && <Caret t={t} color={acc} />}
                  </span>
                  {f.hint && <small style={{ fontWeight: 500, color: MUTED, fontSize: 12 }}>{f.hint}</small>}
                </label>
              );
            })}
            <span style={{ justifySelf: "start", marginTop: 6, padding: "10px 22px", borderRadius: 8, background: t > clickAt ? "#2b6b3f" : orgColor, color: "#fff", fontWeight: 700, fontSize: 14.5, transform: `scale(${t > clickAt && t < clickAt + 180 ? 0.95 : 1})` }}>{button}</span>
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={toastAt} until={toastAt + 6000} x={300} y={560} tone="ok">
        {toast}
      </Toast>
      {side && <div style={{ position: "absolute", left: 890, top: 60, width: 340 }}>{side}</div>}
      <Cursor
        t={t}
        path={[
          [Math.max(0, (fields[0]?.at ?? 0) - 800), [700, 600]],
          [fields[0]?.at ?? 0, [300, 190]],
          [clickAt - 600, [300, 190 + fields.length * 64]],
          [clickAt, [160, 156 + fields.length * 66 + 70]],
        ]}
        clicks={[fields[0]?.at ?? 0, clickAt]}
      />
    </div>
  );
}

export function SideCard({ t, at, kicker, children, tone = "#fff4dc", kc = "#8a5300" }: { t: number; at: number; kicker: string; children: ReactNode; tone?: string; kc?: string }) {
  return (
    <div style={{ padding: 18, borderRadius: 18, background: tone, color: INK, fontSize: 15, lineHeight: 1.42, boxShadow: "0 16px 40px rgba(41,29,112,.14)", marginBottom: 14, ...pop(inn(t, at, 500)) }}>
      <b style={{ display: "block", color: kc, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>{kicker}</b>
      {children}
    </div>
  );
}

// ── 10 · Documento (Word) ─────────────────────────────────
export function DocScene({ t, file, heading, blocks, side, scrollAt, scrollBy = 0 }: { t: number; file: string; heading: string; blocks: { h?: string; p: string; at: number; tag?: string; tone?: string }[]; side?: ReactNode; scrollAt?: number; scrollBy?: number }) {
  const sc = scrollAt !== undefined ? track(t, [[scrollAt, 0], [scrollAt + 1800, scrollBy]]) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={790} h={600} url={file} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#eceef1", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 60, top: 22 - sc, width: 660, minHeight: 900, padding: "34px 44px", background: "#fff", color: INK, boxShadow: "0 4px 18px rgba(0,0,0,.08)" }}>
            <h4 style={{ margin: "0 0 14px", fontSize: 21 }}>{heading}</h4>
            {blocks.map((b, i) => {
              const p = inn(t, b.at, 500);
              return (
                <div key={i} style={{ margin: "0 0 12px", padding: b.tone ? "10px 12px" : 0, borderRadius: 10, background: b.tone && p > 0.5 ? `${b.tone}14` : undefined, borderLeft: b.tone ? `4px solid ${b.tone}` : undefined, ...rise(p, 8) }}>
                  {b.h && (
                    <b style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15.5, marginBottom: 3 }}>
                      {b.h} {b.tag && <Chip tone={b.tone ?? MUTED}>{b.tag}</Chip>}
                    </b>
                  )}
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#33313d" }}>{b.p}</p>
                </div>
              );
            })}
          </div>
        </div>
      </AppWindow>
      {side && <div style={{ position: "absolute", left: 880, top: 50, width: 350 }}>{side}</div>}
    </div>
  );
}

// ── 11 · Cronograma (Gantt) ───────────────────────────────
export function GanttScene({ t, kicker, title, days, tasks, acc, marks = [], foot, footAt }: { t: number; kicker: string; title: ReactNode; days: number; tasks: { k: string; from: number; to: number; who: string; at: number; tone?: string }[]; acc: string; marks?: { d: number; label: string }[]; foot?: ReactNode; footAt?: number }) {
  const X0 = 400;
  const WD = 800;
  const px = (d: number) => X0 + (d / days) * WD;
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 50, top: 128, width: 1180, height: 470, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.14)", color: INK }}>
        {marks.map((m) => (
          <div key={m.label} style={{ position: "absolute", left: px(m.d) - 50, top: 10, width: 100, textAlign: "center", fontSize: 12, color: MUTED, fontWeight: 700 }}>
            {m.label}
            <div style={{ position: "absolute", left: 50, top: 20, width: 1, height: 430, background: "#e7e5f0" }} />
          </div>
        ))}
        {tasks.map((k, i) => {
          const y = 44 + i * (410 / tasks.length);
          const g = ease.out(prog(t, k.at, k.at + 900));
          const tone = k.tone ?? acc;
          return (
            <div key={k.k} style={{ position: "absolute", left: 0, top: y, width: 1180, height: 36, ...rise(inn(t, k.at - 200, 400), 6) }}>
              <span style={{ position: "absolute", left: 20, top: 2, width: 360, fontSize: 14.5, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{k.k}</span>
              <small style={{ position: "absolute", left: 20, top: 20, fontSize: 11.5, color: MUTED }}>{k.who}</small>
              <span style={{ position: "absolute", left: px(k.from), top: 6, height: 24, width: Math.max(10, (px(k.to) - px(k.from)) * g), borderRadius: 7, background: tone, opacity: 0.9 }} />
              <small style={{ position: "absolute", left: px(k.from) + Math.max(10, px(k.to) - px(k.from)) + 8, top: 9, fontSize: 12, fontWeight: 800, color: tone, opacity: g > 0.95 ? 1 : 0 }}>{k.to === k.from ? `día ${k.from}` : `${k.from}–${k.to}`}</small>
            </div>
          );
        })}
      </div>
      {foot && <div style={{ position: "absolute", left: 50, top: 615, width: 1180, fontSize: 15.5, color: "#3c3a48", ...rise(inn(t, footAt ?? 0, 500)) }}>{foot}</div>}
    </div>
  );
}

// ── 12 · Cascada de impuestos ─────────────────────────────
export function WaterfallScene({ t, kicker, title, bars, acc, max, side }: { t: number; kicker: string; title: ReactNode; bars: { k: string; v: number; kind: "total" | "minus"; at: number; sub?: string }[]; acc: string; max: number; side?: ReactNode }) {
  const H0 = 380;
  const Y0 = 560;
  const bw = 120;
  let run = 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 50, top: 128, width: side ? 820 : 1180, height: 500, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.14)" }} />
      {bars.map((b, i) => {
        const g = ease.out(prog(t, b.at, b.at + 900));
        let top: number;
        let h: number;
        if (b.kind === "total") {
          run = b.v;
          h = (b.v / max) * H0;
          top = Y0 - h;
        } else {
          h = (b.v / max) * H0;
          top = Y0 - (run / max) * H0;
          run -= b.v;
        }
        const x = 90 + i * ((side ? 760 : 1100) / bars.length);
        const col = b.kind === "total" ? acc : "#d9534f";
        return (
          <div key={b.k} style={{ position: "absolute", left: x, top: 128, width: bw, height: 500, opacity: inn(t, b.at - 200, 300) }}>
            <span style={{ position: "absolute", left: 0, top: top - 128 + (b.kind === "total" ? h * (1 - g) : 0), width: bw, height: Math.max(3, h * g), borderRadius: 8, background: col }} />
            <b style={{ position: "absolute", left: -20, width: bw + 40, textAlign: "center", top: top - 128 - 30, fontSize: 17, color: b.kind === "total" ? INK : "#b3261e", opacity: g }}>
              {b.kind === "minus" ? "− " : ""}
              {eur(Math.round(b.v * g * 100) / 100, b.v % 1 ? 2 : 0)}
            </b>
            <span style={{ position: "absolute", left: -20, width: bw + 40, textAlign: "center", top: Y0 - 128 + 10, fontSize: 13.5, fontWeight: 700, color: INK, lineHeight: 1.2 }}>{b.k}</span>
            {b.sub && <small style={{ position: "absolute", left: -20, width: bw + 40, textAlign: "center", top: Y0 - 128 + 46, fontSize: 11.5, color: MUTED }}>{b.sub}</small>}
          </div>
        );
      })}
      {side && <div style={{ position: "absolute", left: 900, top: 128, width: 330 }}>{side}</div>}
      <Note x={70} y={650} />
    </div>
  );
}

// ── 13 · Hoja con filas que aparecen ──────────────────────
export function SheetScene({ t, file, tabs, tab, widths, head, rows, at, num, sel, fxRef, fx, side, inputCols, rh }: { t: number; file: string; tabs: string[]; tab: string; widths: number[]; head: ReactNode[]; rows: SRow[]; at: number[]; num?: number[]; sel?: [number, number]; fxRef?: string; fx?: ReactNode; side?: ReactNode; inputCols?: number[]; rh?: number }) {
  const shown: SRow[] = rows.map((r, i) => (t > (at[i] ?? 0) ? r : { cells: [] }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={side ? 860 : 1200} h={600} url={`docs.google.com/spreadsheets · ${tab}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet file={file} tabs={tabs} tab={tab} widths={widths} head={head} rows={shown} num={num} sel={sel} fxRef={fxRef} fx={fx} inputCols={inputCols} rh={rh} />
      </AppWindow>
      {side && <div style={{ position: "absolute", left: 930, top: 50, width: 310 }}>{side}</div>}
    </div>
  );
}

// ── 14 · Calendario de obligaciones ───────────────────────
export function CalendarScene({ t, kicker, title, items, acc, foot, footAt }: { t: number; kicker: string; title: ReactNode; items: { date: string; mon: string; k: string; s: string; at: number; tone?: string }[]; acc: string; foot?: ReactNode; footAt?: number }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 70, top: 140, width: 1140, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {items.map((it) => (
          <div key={it.k + it.date} style={{ display: "flex", gap: 14, padding: 16, borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 14px 34px rgba(41,29,112,.12)", ...pop(inn(t, it.at, 500)) }}>
            <span style={{ flex: "none", width: 64, borderRadius: 12, overflow: "hidden", textAlign: "center", border: `2px solid ${it.tone ?? acc}` }}>
              <small style={{ display: "block", background: it.tone ?? acc, color: "#fff", fontSize: 11.5, fontWeight: 800, padding: "3px 0", textTransform: "uppercase" }}>{it.mon}</small>
              <b style={{ display: "block", fontSize: 24, padding: "4px 0" }}>{it.date}</b>
            </span>
            <span style={{ display: "grid", gap: 3, alignContent: "start" }}>
              <b style={{ fontSize: 16 }}>{it.k}</b>
              <small style={{ fontSize: 13.5, color: "#45434f", lineHeight: 1.35 }}>{it.s}</small>
            </span>
          </div>
        ))}
      </div>
      {foot && <div style={{ position: "absolute", left: 70, top: 610, width: 1140, fontSize: 15.5, color: "#3c3a48", ...rise(inn(t, footAt ?? 0, 500)) }}>{foot}</div>}
    </div>
  );
}

// ── 15 · Errores y arreglos / trucos ──────────────────────
export function FixScene({ t, kicker, title, cards, acc }: { t: number; kicker: string; title: ReactNode; cards: { title: string; bad: string; good: string; at: number }[]; acc: string }) {
  const w = (1140 - (cards.length - 1) * 16) / cards.length;
  return (
    <div className="axr-vs axr-vs--dark">
      <Head t={t} kicker={kicker} title={title} dark acc={acc} />
      {cards.map((cd, i) => {
        const p = inn(t, cd.at, 600);
        const fixed = t > cd.at + 2400;
        return (
          <div key={cd.title} style={{ position: "absolute", left: 70 + i * (w + 16), top: 170, width: w, height: 380, padding: 20, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(p) }}>
            <span style={{ fontSize: 34, fontWeight: 800, color: acc, letterSpacing: "-0.04em" }}>0{i + 1}</span>
            <b style={{ fontSize: 19, lineHeight: 1.2 }}>{cd.title}</b>
            <div style={{ minHeight: 150, padding: 14, borderRadius: 14, background: fixed ? "#eef8f0" : "#fbeceb", fontSize: 15.5, lineHeight: 1.4, color: fixed ? INK : "#7a2a24" }}>{fixed ? cd.good : cd.bad}</div>
            <span style={{ justifySelf: "start", padding: "4px 12px", borderRadius: 999, background: fixed ? OK : BAD, color: "#fff", fontSize: 12.5, fontWeight: 800 }}>{fixed ? "✓ Así sí" : "✕ El error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 16 · Resumen final de una página ──────────────────────
export function SummaryScene({ t, kicker, title, rows, acc, big }: { t: number; kicker: string; title: ReactNode; rows: { k: string; v: string; at: number }[]; acc: string; big: { k: string; v: string; at: number } }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker={kicker} title={title} acc={acc} />
      <div style={{ position: "absolute", left: 70, top: 140, width: 760, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", color: INK, overflow: "hidden" }}>
        {rows.map((r) => {
          const on = t > r.at + 600;
          return (
            <div key={r.k} style={{ display: "grid", gridTemplateColumns: "34px 280px 1fr", alignItems: "center", gap: 10, padding: "13px 20px", borderTop: "1px solid #efeef5", ...rise(inn(t, r.at, 400), 6) }}>
              <span style={{ width: 24, height: 24, borderRadius: 7, background: on ? OK : "#eceaf3", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{on ? "✓" : ""}</span>
              <b style={{ fontSize: 15.5 }}>{r.k}</b>
              <span style={{ fontSize: 15, color: "#45434f" }}>{r.v}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 870, top: 140, width: 340, padding: 26, borderRadius: 22, background: INK, color: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.3)", ...pop(inn(t, big.at, 600)) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>{big.k}</small>
        <b style={{ display: "block", fontSize: 46, letterSpacing: "-0.03em", margin: "8px 0" }}>{big.v}</b>
        <small style={{ color: "#d4cffa", fontSize: 14 }}>Coste de la sociedad sin IVA, con presupuestos ilustrativos. Sustitúyelos por los tuyos.</small>
      </div>
      <Note x={70} y={650} />
    </div>
  );
}

// ── 17 · Cierre ───────────────────────────────────────────
export function CierreScene({ t, c, items, next }: { t: number; c: number[]; items: { n: string; k: string; v: string }[]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const endAt = c[3] ?? 15000;
  const end = prog(t, endAt - 600, endAt + 200);
  const w = (1100 - (items.length - 1) * 20) / items.length;
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" style={{ transform: `scale(${track(t, [[0, 1], [8000, 1.04]])})` }} />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} style={{ position: "absolute", left: 90 + i * (w + 20), top: 200, width: w, padding: "22px 18px", borderRadius: 20, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", display: "grid", gap: 8, ...pop(inn(t, 600 + i * 400, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>{it.n}</span>
            <b style={{ fontSize: 18 }}>{it.k}</b>
            <small style={{ fontSize: 13.5, color: "#d4cffa", lineHeight: 1.35 }}>{it.v}</small>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, c[2] ?? 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w2, i) => (
          <span key={w2} style={rise(inn(t, endAt + i * 500, 600), 30)}>
            {w2}
          </span>
        ))}
        <em style={{ opacity: inn(t, endAt + 1600, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

// ── Móvil de banca (recreación genérica) ──────────────────
export function PhoneBank({ t, at, company, iban, rows, acc }: { t: number; at: number; company: string; iban: string; rows: { k: string; v: string; at: number }[]; acc: string }) {
  return (
    <div style={{ width: 290, height: 500, borderRadius: 38, background: "#0f0e17", padding: 10, boxShadow: "0 30px 70px rgba(0,0,0,.35)", ...rise(inn(t, at, 700), 40) }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 30, background: "#f4f4f8", overflow: "hidden", color: INK, display: "grid", alignContent: "start" }}>
        <div style={{ padding: "26px 18px 18px", background: acc, color: "#fff" }}>
          <small style={{ opacity: 0.85 }}>Cuenta de empresa</small>
          <b style={{ display: "block", fontSize: 17 }}>{company}</b>
          <b style={{ display: "block", fontSize: 30, marginTop: 8 }}>{eur(Math.round(track(t, [[at + 1500, 0], [at + 4500, 18400]])))}</b>
          <small style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 11.5 }}>{iban}</small>
        </div>
        {rows.map((r) => (
          <div key={r.k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #e5e4ee", fontSize: 13, ...rise(inn(t, r.at, 400), 8) }}>
            <span>{r.k}</span>
            <b style={{ color: OK }}>{r.v}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas de Chipre
// ══════════════════════════════════════════════════════════

const ACC = "#c2611f";
const OLIVE = "#5d7a2f";
const c = (id: string) => cuesOf(VIDEO, id);
const TABS = ["Perfil", "Costes", "Impuestos", "Cronograma", "Dias60", "Comparativa", "Fuentes"];
const FILE = "hoja-costes-plazos-chipre.xlsx";

function CyprusFlag() {
  return (
    <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden>
      <rect width="150" height="100" rx="10" fill="#fff" />
      <path d="M38 40c10-12 32-16 52-12 14 3 24 0 30-6-2 12-12 20-26 22-6 1-10 6-16 8-14 4-30 2-40-12z" fill={ACC} />
      <path d="M58 70c10 6 22 6 32 0M64 76c8 3 14 3 20 0" stroke={OLIVE} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Intro({ t }: SceneProps) {
  return <TitleScene t={t} acc={ACC} title="Chipre: Ltd, non-dom y la regla de los 60 días" pills={["Reforma 2026", "Coste año 1 y siguientes", "Fuentes oficiales"]} flag={<CyprusFlag />} />;
}

function Resultado({ t }: SceneProps) {
  const k = c("resultado");
  const rows: SRow[] = COSTS.year1.map(([n, v]) => ({ cells: [n, eur(v)] }));
  rows.push({ cells: ["Total año 1 (sin IVA)", eur(total(COSTS.year1))], bold: true, bg: [undefined, "#e8f5ea"] });
  rows.push({ cells: ["Total años siguientes", eur(total(COSTS.next))], bold: true, bg: [undefined, "#eef0ff"] });
  const badges = [
    { at: k[1], tag: "€", b: "Coste año 1 y siguientes", s: `${eur(total(COSTS.year1))} · ${eur(total(COSTS.next))}/año` },
    { at: k[2], tag: "D", b: "Cronograma día a día", s: "Nombre, registro, TIC, IVA, banco" },
    { at: k[2] + 1600, tag: "60", b: "Contador de días", s: "Chipre ≥ 60 · ningún Estado > 183" },
    { at: k[3], tag: "Z", b: "Documentos y calendario", s: "7 modelos · .ics · 20 preguntas" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={830} h={560} url="docs.google.com/spreadsheets · Costes" style={rise(inn(t, 0, 700), 40)}>
        <SheetLite rows={rows} t={t} at={k[1]} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 900, top: 70 + i * 122, width: 340, ...pop(inn(t, x.at, 520)) }}>
          <Glyph label={x.tag} color={ACC} size={34} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <Note x={40} y={630} dark />
    </div>
  );
}

function SheetLite({ rows, t, at }: { rows: SRow[]; t: number; at: number }) {
  const shown = rows.map((r, i) => (t > at + i * 350 ? r : { cells: [] }));
  return <Sheet file={FILE} tabs={TABS} tab="Costes" widths={[580, 150]} head={["Partida (año 1)", "Importe"]} rows={shown} num={[1]} rh={40} />;
}

function Comparativa({ t }: SceneProps) {
  const k = c("comparativa");
  return (
    <CompareScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Constituir · 3 proveedores con precio publicado"
      title="¿Quién te monta la Ltd y qué incluye?"
      colAt={[k[1], k[2], k[2] + 2500]}
      winAt={k[3]}
      rows={["Precio publicado", "Tasas del Registro", "Domicilio y secretaría año 1", "Número fiscal (TIC)", "Plazo", "Lo que no incluye"]}
      cols={[
        { name: "Legarithm", sub: "Nicosia · autorizado por el Colegio de Abogados", pick: true, vals: ["Starter 1.699 € + IVA", "Incluidas (175 €)", "Sí", "Sí", "8–12 días laborables", "IVA, renovación, banco"] },
        { name: "Expanship", sub: "Paquete en dólares", vals: ["Basic 1.799 USD", "Incluidas", "Sí", "No indicado", "10 días (Premium 5)", "Contabilidad, auditoría"] },
        { name: "Icon Partners", sub: "Oferta hasta 31-12-2026", vals: ["Start desde 700 €", "Incluidas", "No (desde Basic)", "Desde Business", "No indicado", "Casi todo: sólo registro"] },
      ]}
      why={
        <>
          <b>Por qué Legarithm:</b> precio cerrado en euros que detalla lo incluido y lo excluido, plazos publicados y contabilidad desde 290 €/mes. Fuentes: legarithm.io, expanship.com, icon.partners (consultadas el 4-12-2026).
        </>
      }
    />
  );
}

function Cuentas({ t }: SceneProps) {
  const k = c("cuentas");
  return (
    <LinksScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Preparación · enlaces"
      title="Abre estas seis pestañas"
      items={[
        { tag: "RoC", title: "Registrar of Companies", url: "companies.gov.cy → name approval · fees", at: k[1] },
        { tag: "TAX", title: "Tax For All (Tax Department)", url: "taxforall.mof.gov.cy", at: k[2] },
        { tag: "R", title: "Revolut Business", url: "business.revolut.com/signup", at: k[3], color: "#191c1f" },
        { tag: "L", title: "Legarithm · paquete Starter", url: "legarithm.io/company-formation/cyprus", at: k[3] + 1500 },
        { tag: "MJ", title: "Apostilla electrónica", url: "sede.mjusticia.gob.es", at: k[4], color: "#8a1c1c" },
        { tag: "BOE", title: "Convenio España–Chipre", url: "boe.es · BOE-A-2014-5485", at: k[4] + 1500, color: "#8a1c1c" },
      ]}
      note="Todas las cifras del vídeo se comprobaron en estas webs el 4-12-2026. Antes de pagar, vuelve a mirarlas."
    />
  );
}

function Descargables({ t }: SceneProps) {
  const k = c("descargables");
  return (
    <FilesScene
      t={t}
      footAt={k[3] + 1500}
      foot={
        <>
          Sube el .xlsx a Google Drive y ábrelo con Sheets: <b style={{ color: "#fff" }}>fórmulas, listas desplegables y formatos se conservan</b>.
        </>
      }
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "hoja-costes-plazos-chipre.xlsx", use: "7 pestañas con fórmulas", at: k[1] },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-chipre-ltd.docx", use: "Guía senior completa", at: k[2] },
        { ext: "ZIP", color: "#7a4cc2", name: "documentos-modelo-chipre.zip", use: "7 modelos editables", at: k[2] + 1200 },
        { ext: "ICS", color: ACC, name: "calendario-obligaciones-chipre.ics", use: "Obligaciones del año", at: k[3] },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-chipre.csv", use: "Mismas fechas, con fuente", at: k[3] + 700 },
        { ext: "MD", color: "#4b4860", name: "prompts-chipre-ltd.md", use: "Revisar y preguntar", at: k[3] + 1400 },
      ]}
    />
  );
}

function Caso({ t }: SceneProps) {
  const k = c("caso");
  return (
    <ProfileScene
      t={t}
      c={k}
      acc={ACC}
      file={FILE}
      tabs={TABS}
      keyRow={5}
      starts={[1200, 5000, 7200, 10500, 11800, 13000, 14200, 15000, 15600]}
      person={{ initials: "SL", name: "Sara Lledó", place: "Valencia → Limasol", note: "Persona y empresa inventadas para el ejemplo." }}
      rows={[
        ["Actividad y clientes", "Diseño de producto y web B2B · 60 % UE · 40 % UK"],
        ["Facturación prevista", "220.000 €"],
        ["Beneficio previsto año 1", "140.000 €"],
        ["Dónde vivirás", "Limasol desde el 15-01-2027"],
        ["Días 2027", "Chipre 95 · España 120 · Portugal 45"],
        ["Quién dirige y desde dónde", "Sara, administradora única, desde Limasol"],
        ["Vivienda en Chipre", "Alquiler de 12 meses a su nombre"],
        ["Domicilio de origen", "España → non-dom en Chipre"],
        ["Presupuesto anual", "8.000 €"],
      ]}
    />
  );
}

function Capas({ t }: SceneProps) {
  const k = c("capas");
  return (
    <LayersScene
      t={t}
      acc={ACC}
      kicker="Antes de Chipre"
      title={
        <>
          ¿Te vas <em style={{ color: "#ffcf7a", fontStyle: "normal" }}>de verdad</em>?
        </>
      }
      layers={[
        { k: "1 · Dónde se registra", v: "Nicosia · Lledó Digital Ltd", note: "El Registrar of Companies de Chipre", col: "#4f8cff", at: k[0] + 1200 },
        { k: "2 · Desde dónde se dirige", v: "¿Valencia o Limasol?", note: "Quién decide, firma y maneja la cuenta", col: ACC, at: k[1] },
        { k: "3 · Dónde vive Sara", v: "Residencia fiscal de la persona", note: "183 días, centro de intereses, familia", col: "#e4462f", at: k[1] + 2500 },
      ]}
      law={{
        kicker: "Ley 27/2014 · arts. 8 y 100",
        text: (
          <>
            Es residente en España la entidad con aquí su <b>sede de dirección efectiva</b>. Y la transparencia fiscal internacional puede imputarte las rentas de una filial extranjera.
          </>
        ),
        src: "Fuente: boe.es · BOE-A-2014-12328. Cómo aplica a tu caso: tu asesor colegiado.",
        at: k[2],
        extra: { text: <>Sin mudanza real y sustancia en Chipre, <b>la Ltd no te ahorra nada</b>: suma riesgo y costes.</>, at: k[3] },
      }}
    />
  );
}

function Reforma({ t }: SceneProps) {
  const k = c("reforma");
  return (
    <DeltaScene
      t={t}
      acc={ACC}
      kicker="Reforma fiscal · en vigor el 1-1-2026"
      title="Lo que los blogs aún no dicen"
      rows={[
        { k: "Impuesto de sociedades", before: "12,5 %", after: "15 %", at: k[1], good: false },
        { k: "SDC sobre dividendos (domiciliado)", before: "17 %", after: "5 %", at: k[2], good: true },
        { k: "Distribución presunta de dividendos", before: "Sí", after: "Suprimida", at: k[3], good: true },
        { k: "60 días: «no residente en otro Estado»", before: "Exigido", after: "Ya no", at: k[3] + 1800, good: true },
        { k: "Tasa anual del Registro", before: "350 €", after: "0 € (desde 2024)", at: k[4], good: true },
      ]}
      src="Fuentes: leyes publicadas en la Gaceta Oficial el 31-12-2025 (resumen EY, 7-1-2026) · PwC Tax Summaries Chipre (rev. 4-8-2026) · companies.gov.cy (Ley 25(I)/2024)"
    />
  );
}

function Nombre({ t }: SceneProps) {
  const k = c("nombre");
  return (
    <PortalScene
      t={t}
      acc={ACC}
      url="companies.gov.cy · e-filing · Name approval"
      org="Registrar of Companies · Republic of Cyprus"
      orgColor="#1f3f6e"
      title="Application for approval of company name"
      fields={[
        { label: "Proposed name 1", value: "LLEDÓ DIGITAL LTD", at: k[1] },
        { label: "Proposed name 2", value: "LLEDO PRODUCT STUDIO LTD", at: k[1] + 1400 },
        { label: "Proposed name 3", value: "LD DESIGN SERVICES LTD", at: k[1] + 2600 },
        { label: "Main activity", value: "Digital product design and web development services", at: k[1] + 3600, hint: "Una línea; la misma que pondrás en el banco." },
        { label: "Procedure", value: "Accelerated (+20 € per name)", at: k[2], hint: "Normal: 10 € por nombre" },
      ]}
      button="Submit and pay"
      clickAt={k[2] + 2600}
      toastAt={k[2] + 3200}
      toast="Solicitud enviada · 3 nombres"
      side={
        <>
          <SideCard t={t} at={k[2]} kicker="Tasa oficial">
            <b style={{ fontSize: 26 }}>10 €</b> por nombre · <b>+20 €</b> por la vía urgente.
            <small style={{ display: "block", color: MUTED, marginTop: 6 }}>companies.gov.cy · form for name approval</small>
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Truco" tone="#fbeceb" kc={BAD}>
            Evita <b>bank, insurance, trust</b> o palabras reguladas: piden permisos previos y frenan la aprobación.
          </SideCard>
        </>
      }
    />
  );
}

function Estatutos({ t }: SceneProps) {
  const k = c("estatutos");
  return (
    <DocScene
      t={t}
      file="Expediente de constitución · Lledó Digital Ltd"
      heading="Expediente para el Registrar of Companies"
      blocks={[
        { h: "Estatutos (Memorandum and Articles)", p: "En griego, o en inglés con traducción: el Registro cobra 160 € más por el archivo de traducciones. Socia única, 1.000 acciones de 1 €.", at: k[1], tag: "+160 € si van en inglés", tone: ACC },
        { h: "HE1 · declaración jurada", p: "La firma y la jura ante el tribunal el abogado que presenta la constitución. No la firmas tú.", at: k[2], tag: "abogado", tone: "#1f3f6e" },
        { h: "HE2 · domicilio social", p: "Dirección en Chipre: la del proveedor el primer año (incluida en el Starter).", at: k[2] + 1800 },
        { h: "HE3 · administradores y secretaría", p: "Sara como administradora única; secretaría del proveedor.", at: k[2] + 3200 },
        { h: "Tasa de constitución", p: "165 € por la vía normal o 265 € por la urgente (+100 €). Con el paquete, ya incluida.", at: k[3], tag: "oficial", tone: OK },
      ]}
      side={
        <>
          <SideCard t={t} at={k[1]} kicker="Fuente">
            companies.gov.cy · Applying to incorporate a company: HE1, HE2, HE3, estatutos y tasas.
          </SideCard>
          <SideCard t={t} at={k[3] + 1000} kicker="En tu carpeta de modelos" tone="#eef0ff" kc="#3b2fb0">
            03 Acta de nombramiento · 04 Contrato de domiciliación · 07 Pacto de socios básico. Modelos que revisa el abogado.
          </SideCard>
        </>
      }
    />
  );
}

function Apostillas({ t }: SceneProps) {
  const k = c("apostillas");
  return (
    <CardsScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Diligencia debida · lo que retrasa 3 semanas"
      title="Legaliza antes de enviar"
      cols={2}
      items={[
        { tag: "1", b: "Copia del pasaporte legitimada", s: "En notaría en España. La copia simple escaneada no vale para la diligencia debida.", tone: ACC },
        { tag: "2", b: "Prueba de domicilio legitimada", s: "Factura de suministros o certificado de empadronamiento de menos de 3 meses.", tone: ACC },
        { tag: "A", b: "Apostilla electrónica", s: "En la sede del Ministerio de Justicia, sin coste. Se verifica con un código seguro.", tone: "#8a1c1c" },
        { tag: "B", b: "Referencia bancaria en inglés", s: "Pídela a tu banco el mismo día: tarda. Sin ella, el expediente queda parado.", tone: "#1f3f6e" },
        { tag: "T", b: "Traducción jurada si hace falta", s: "Sólo si el documento no está en inglés o griego. Pregunta al proveedor antes de pagarla.", tone: MUTED },
        { tag: "CV", b: "CV breve y origen de fondos", s: "Una página: experiencia y de dónde sale el capital. Lo pide el compliance del proveedor y del banco.", tone: MUTED },
      ]}
      at={[k[1], k[1] + 1500, k[2], k[3], k[3] + 1800, k[3] + 3200]}
    />
  );
}

function Cronograma({ t }: SceneProps) {
  const k = c("cronograma");
  return (
    <GanttScene
      t={t}
      acc={ACC}
      kicker="Pestaña Cronograma · vía normal"
      title="Del día 1 a facturar, en días reales"
      days={95}
      marks={[
        { d: 1, label: "Día 1" },
        { d: 30, label: "Día 30" },
        { d: 60, label: "Día 60" },
        { d: 90, label: "Día 90" },
      ]}
      tasks={[
        { k: "Documentos legitimados y apostillados", from: 1, to: 6, who: "Tú · notaría · Ministerio", at: k[1] },
        { k: "Aprobación del nombre", from: 3, to: 5, who: "Proveedor · Registro", at: k[1] + 1000 },
        { k: "Constitución (HE1, HE2, HE3)", from: 7, to: 14, who: "Abogado · Registro", at: k[1] + 2000 },
        { k: "Número fiscal (TIC) · ≤ 60 días", from: 16, to: 40, who: "Proveedor · Tax Department", at: k[2], tone: OLIVE },
        { k: "Titulares reales · ≤ 90 días", from: 16, to: 50, who: "Proveedor · Registro", at: k[2] + 1200, tone: OLIVE },
        { k: "Alta de IVA y VIES", from: 18, to: 45, who: "Proveedor · Tax Department", at: k[2] + 2200, tone: OLIVE },
        { k: "Revolut Business", from: 17, to: 24, who: "Tú", at: k[3], tone: "#191c1f" },
        { k: "Banco local", from: 17, to: 90, who: "Tú · banco", at: k[3] + 1500, tone: "#1f3f6e" },
      ]}
      foot={<>Plazos del proveedor (8–12 días laborables de registro, 4–12 semanas de banco local) y del Registro. Cambia la fecha de inicio en <b>B3</b> y todo se recalcula.</>}
      footAt={k[4] - 1500}
    />
  );
}

function Tic({ t }: SceneProps) {
  const k = c("tic");
  return (
    <PortalScene
      t={t}
      acc={OLIVE}
      url="taxforall.mof.gov.cy · Registration"
      org="Tax Department · Tax For All"
      orgColor="#2d4a1f"
      title="Registro de la sociedad (TIC) e IVA"
      fields={[
        { label: "Company registration number", value: "HE 4xxxxx (ejemplo)", at: k[1] },
        { label: "Taxpayer type", value: "Legal entity · Cyprus tax resident", at: k[1] + 1600 },
        { label: "VAT registration", value: "Yes · B2B services to EU customers", at: k[2], hint: "Y alta en VIES para la inversión del sujeto pasivo" },
        { label: "Beneficial owner", value: "Sara Lledó · 100 %", at: k[3] },
      ]}
      button="Submit registration"
      clickAt={k[3] + 2200}
      toastAt={k[3] + 2700}
      toast="Solicitud registrada · plazos en tu calendario"
      side={
        <>
          <SideCard t={t} at={k[1]} kicker="Plazos">
            TIC: en los <b>60 días</b> siguientes a la constitución. Titulares reales: en <b>90 días</b>.
            <small style={{ display: "block", color: MUTED, marginTop: 6 }}>Plazos publicados por el proveedor (Legarithm). Confírmalos con él.</small>
          </SideCard>
          <SideCard t={t} at={k[2]} kicker="IVA" tone="#eef0ff" kc="#3b2fb0">
            Alta de IVA 350 € y VIES 149 € con Legarithm. Si facturas a empresas de la UE, tu factura lleva tu número de IVA y la mención de inversión del sujeto pasivo.
          </SideCard>
        </>
      }
    />
  );
}

// ── Regla de los 60 días: el contador ─────────────────────
const DAY_COL: Record<string, string> = { Chipre: ACC, España: "#c62828", Portugal: "#2e7d32", Otros: "#6d5bd0", "Sin asignar": "#d8d6e3" };

function Regla60({ t }: SceneProps) {
  const k = c("regla60");
  const seq: string[] = [];
  // El año del caso: bloques alternos que suman el plan.
  const blocks: [string, number][] = [
    ["España", 14], ["Chipre", 30], ["España", 20], ["Portugal", 20], ["Chipre", 25], ["España", 30], ["Otros", 20], ["Sin asignar", 30],
    ["Chipre", 20], ["España", 26], ["Portugal", 25], ["Otros", 20], ["Chipre", 20], ["España", 30], ["Sin asignar", 35],
  ];
  blocks.forEach(([cc, n]) => {
    for (let i = 0; i < n; i++) seq.push(cc);
  });
  const fill = Math.floor(track(t, [[k[0] + 500, 0], [k[2] + 2500, 365]]));
  const count = (cc: string) => seq.slice(0, fill).filter((x) => x === cc).length;
  const conds = [
    { k: "Ningún otro Estado > 183 días", v: `España ${count("España")} · Portugal ${count("Portugal")}`, at: k[1] },
    { k: "Al menos 60 días en Chipre", v: `${count("Chipre")} días`, at: k[2] },
    { k: "Negocio, empleo o cargo en sociedad residente", v: "Administradora de Lledó Digital Ltd todo el año", at: k[3] },
    { k: "Vivienda permanente en Chipre", v: "Alquiler de 12 meses a su nombre", at: k[4] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Pestaña Dias60 · año 2027 del caso" title="La regla de los 60 días, condición a condición" acc={ACC} />
      <div style={{ position: "absolute", left: 60, top: 136, width: 560, padding: 18, borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.14)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(26, 1fr)", gap: 3 }}>
          {seq.slice(0, 364).map((cc, i) => (
            <i key={i} style={{ height: 14, borderRadius: 3, background: i < fill ? DAY_COL[cc] : "#f0eff5" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
          {PLAN_2027.map((p) => (
            <span key={p.c} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: INK, fontWeight: 700 }}>
              <i style={{ width: 12, height: 12, borderRadius: 3, background: DAY_COL[p.c] }} />
              {p.c} {count(p.c)}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 10, color: INK }}>
          <b style={{ fontSize: 54, letterSpacing: "-0.04em", color: count("Chipre") >= 60 ? OK : ACC }}>{count("Chipre")}</b>
          <span style={{ fontSize: 16, color: MUTED }}>días en Chipre · objetivo ≥ 60</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 650, top: 136, width: 570, display: "grid", gap: 12 }}>
        {conds.map((cd, i) => {
          const on = t > cd.at + 1200;
          return (
            <div key={cd.k} style={{ display: "flex", gap: 12, padding: "14px 16px", borderRadius: 16, background: on ? "#f1fbf4" : "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, cd.at, 500), 14) }}>
              <span style={{ flex: "none", width: 30, height: 30, borderRadius: 9, background: on ? OK : "#eceaf3", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{on ? "✓" : i + 1}</span>
              <span style={{ display: "grid", gap: 2 }}>
                <b style={{ fontSize: 16.5 }}>{cd.k}</b>
                <small style={{ fontSize: 14, color: "#45434f" }}>{cd.v}</small>
              </span>
            </div>
          );
        })}
        <small style={{ fontSize: 13, color: MUTED, lineHeight: 1.4, opacity: inn(t, k[4] + 1500, 400) }}>
          Desde el 1-1-2026 ya no se exige «no ser residente fiscal en otro Estado» (PwC Tax Summaries, rev. 4-8-2026). Pero España puede seguir considerándote residente: lo desempata el convenio.
        </small>
      </div>
      <Note x={60} y={650} />
    </div>
  );
}

function NonDom({ t }: SceneProps) {
  const k = c("nondom");
  const rows = [
    { k: "SDC sobre dividendos", dom: "5 %", nd: "0 %", at: k[1] },
    { k: "GeSY (sanidad pública)", dom: "2,65 %", nd: "2,65 %", at: k[2] },
    { k: "Sobre un dividendo de 119.000 €", dom: eur(WATERFALL.sdc + WATERFALL.gesy, 2), nd: eur(WATERFALL.gesy, 2), at: k[2] + 2500 },
    { k: "Antes de 2026, el SDC era", dom: "17 %", nd: "0 %", at: k[3] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Estatus non-dom" title="Qué te ahorra hoy (y qué no)" acc={ACC} />
      <div style={{ position: "absolute", left: 70, top: 140, width: 760, borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 170px 170px", padding: "14px 22px", background: "#f6f5fb", fontWeight: 800, fontSize: 14 }}>
          <span />
          <span>Domiciliada</span>
          <span style={{ color: ACC }}>Non-dom</span>
        </div>
        {rows.map((r) => (
          <div key={r.k} style={{ display: "grid", gridTemplateColumns: "1fr 170px 170px", padding: "18px 22px", borderTop: "1px solid #efeef5", alignItems: "center", ...rise(inn(t, r.at, 500), 10) }}>
            <b style={{ fontSize: 17 }}>{r.k}</b>
            <span style={{ fontSize: 21, fontWeight: 700 }}>{r.dom}</span>
            <span style={{ fontSize: 21, fontWeight: 800, color: ACC }}>{r.nd}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 870, top: 140, width: 340 }}>
        <SideCard t={t} at={k[0] + 1500} kicker="Qué es">
          Non-dom: tu domicilio de origen no está en Chipre. Dura un número limitado de años de residencia; pasado ese plazo hay un régimen opcional de pago fijo. Confirma tus años con tu asesor.
        </SideCard>
        <SideCard t={t} at={k[3] + 1000} kicker="Conclusión" tone="#eef0ff" kc="#3b2fb0">
          Tras la reforma, el non-dom te ahorra <b>5 puntos</b> sobre dividendos, no 17. El GeSY se paga igual (tiene tope de base: confírmalo en gesy.org.cy).
        </SideCard>
      </div>
      <Note x={70} y={650} />
    </div>
  );
}

function Numeros({ t }: SceneProps) {
  const k = c("numeros");
  return (
    <WaterfallScene
      t={t}
      acc={ACC}
      max={CASE.profit}
      kicker="Pestaña Impuestos · caso de Sara"
      title="Del beneficio a tu bolsillo"
      bars={[
        { k: "Beneficio", v: CASE.profit, kind: "total", at: k[1] },
        { k: "Sociedades 15 %", v: WATERFALL.tax, kind: "minus", at: k[1] + 2500 },
        { k: "Dividendo", v: WATERFALL.div, kind: "total", at: k[2] },
        { k: "GeSY 2,65 %", v: WATERFALL.gesy, kind: "minus", at: k[2] + 2000, sub: "SDC non-dom: 0 €" },
        { k: "Neto", v: WATERFALL.netNonDom, kind: "total", at: k[3] },
      ]}
      side={
        <>
          <SideCard t={t} at={k[3] + 1200} kicker="Coste de la Ltd (sin IVA)">
            <b style={{ fontSize: 24 }}>{eur(total(COSTS.year1))}</b> el año 1
            <br />
            <b style={{ fontSize: 24 }}>{eur(total(COSTS.next))}</b> los siguientes
          </SideCard>
          <SideCard t={t} at={k[4] - 2500} kicker="Fórmula" tone="#eef0ff" kc="#3b2fb0">
            <code style={{ fontSize: 13 }}>B12 =B7-B9-B11 · B11 =IF(B4=&quot;Domiciliada&quot;;B7*B10;0)</code>
            <small style={{ display: "block", color: MUTED, marginTop: 6 }}>Tu salario, IRPF chipriota y cotizaciones van aparte: pregúntalo a tu asesor.</small>
          </SideCard>
        </>
      }
    />
  );
}

function IpBox({ t }: SceneProps) {
  const k = c("ipbox");
  const bars = [
    { k: "Beneficio de servicios", v: 15, s: "Diseño y desarrollo a medida", at: k[0] + 1500 },
    { k: "Beneficio cualificado de IP", v: 3, s: "80 % exento × 15 %", at: k[1] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="IP box" title="Sólo si tienes propiedad intelectual propia" acc={ACC} />
      <div style={{ position: "absolute", left: 70, top: 150, width: 640, height: 430, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.14)" }}>
        {bars.map((b, i) => {
          const g = ease.out(prog(t, b.at, b.at + 900));
          const h = (b.v / 15) * 280 * g;
          return (
            <div key={b.k} style={{ position: "absolute", left: 90 + i * 270, top: 30, width: 190, height: 380 }}>
              <b style={{ position: "absolute", top: 300 - h - 40, width: 190, textAlign: "center", fontSize: 30, color: i ? OK : INK, opacity: g }}>≈ {b.v} %</b>
              <span style={{ position: "absolute", top: 300 - h, width: 190, height: h, borderRadius: 10, background: i ? OK : ACC }} />
              <b style={{ position: "absolute", top: 312, width: 190, textAlign: "center", fontSize: 15, color: INK }}>{b.k}</b>
              <small style={{ position: "absolute", top: 336, width: 190, textAlign: "center", fontSize: 12.5, color: MUTED }}>{b.s}</small>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 750, top: 150, width: 460 }}>
        <SideCard t={t} at={k[2]} kicker="Requisitos" tone="#fbeceb" kc={BAD}>
          Activos cualificados (patentes, software protegido por derechos de autor), <b>desarrollo propio</b> y enfoque nexo de la OCDE. Las marcas y vender horas de servicio no cuentan.
        </SideCard>
        <SideCard t={t} at={k[3]} kicker="Pregunta 1 para tu asesor" tone="#eef0ff" kc="#3b2fb0">
          «Tengo un producto de software propio: ¿qué parte del beneficio sería cualificado y cómo documento los gastos de I+D?»
        </SideCard>
        <small style={{ fontSize: 13, color: MUTED, opacity: inn(t, k[1] + 1500, 400) }}>Cálculo orientativo: 15 % × 20 % = 3 %. Confirma el régimen vigente con el Tax Department.</small>
      </div>
    </div>
  );
}

function Sustancia({ t }: SceneProps) {
  const k = c("sustancia");
  return (
    <CardsScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Sustancia · el dosier"
      title="Lo que demuestra que la Ltd vive en Chipre"
      cols={3}
      cardH={150}
      items={[
        { tag: "A", b: "Actas firmadas en Chipre", s: "Fecha, lugar (Limasol) y decisiones: contratos, cuentas, dividendos." },
        { tag: "D", b: "Administradora residente", s: "Sara vive en Chipre y firma desde allí. Nada de decidir desde Valencia." },
        { tag: "€", b: "Cuenta gestionada desde Chipre", s: "Accesos y aprobaciones de pagos desde Chipre; el banco ve la IP." },
        { tag: "O", b: "Despacho o coworking", s: "Contrato a nombre de la Ltd, aunque sea un puesto flexible." },
        { tag: "C", b: "Contabilidad y auditoría locales", s: "Libros al día y cuentas auditadas cada año." },
        { tag: "F", b: "Carpeta de pruebas", s: "Contratos, facturas, alquiler, tarjetas de embarque. Para banco, auditor y Hacienda." },
      ]}
      at={[k[1], k[1] + 1800, k[1] + 3600, k[2], k[2] + 2200, k[3]]}
    />
  );
}

function Banca({ t }: SceneProps) {
  const k = c("banca");
  return (
    <CompareScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Banca · dos cuentas"
      title="Cobra ya y construye sustancia"
      colAt={[k[1], k[2], k[2] + 1500]}
      winAt={k[1] + 3000}
      rows={["Alta", "Plazo", "Precio publicado", "Para qué"]}
      cols={[
        { name: "Revolut Business", sub: "Cuenta de pago", pick: true, vals: ["Online", "Días", "Basic 10 €/mes · 1 mes de prueba", "Facturar desde la semana 1"] },
        { name: "Wise Business", sub: "Cuenta de pago", vals: ["Online", "Días", "Sin cuota mensual", "Clientes en GBP"] },
        { name: "Bank of Cyprus", sub: "Banco local", vals: ["Con cita", "4–12 semanas", "Tarifa del banco", "Sustancia y pagos locales"] },
      ]}
      why={<><b>El dosier que abre cuentas:</b> contratos con clientes, facturación prevista, alquiler y CV. Contesta igual en todos los formularios.</>}
      side={<PhoneBank t={t} at={k[1] + 1500} company="Lledó Digital Ltd" iban="LT•• •••• •••• •••• 4021" acc="#191c1f" rows={[{ k: "Cliente UE · factura 001", v: "+ 9.200 €", at: k[3] }, { k: "Cliente UK · factura 002", v: "+ 9.200 €", at: k[3] + 1200 }]} />}
    />
  );
}

function Obligaciones({ t }: SceneProps) {
  const k = c("obligaciones");
  return (
    <CalendarScene
      t={t}
      acc={ACC}
      kicker="calendario-obligaciones-chipre.ics"
      title="El año de la Ltd, con fechas"
      items={[
        { mon: "Jul", date: "31", k: "Impuesto provisional · 1.º", s: "Primer plazo del año en curso.", at: k[1] },
        { mon: "Dic", date: "31", k: "Impuesto provisional · 2.º", s: "Segundo plazo.", at: k[1] + 1200 },
        { mon: "Trim.", date: "IVA", k: "Declaración de IVA", s: "Trimestral. Fecha exacta: confírmala con tu contable.", at: k[2], tone: OLIVE },
        { mon: "+18 m", date: "HE32", k: "Declaración anual al Registro", s: "20 €. La primera, a los 18 meses de constituir.", at: k[2] + 1600, tone: "#1f3f6e" },
        { mon: "Anual", date: "AUD", k: "Cuentas auditadas", s: "Auditoría cada año. Presupuesto ilustrativo: 1.800 €.", at: k[3], tone: BAD },
        { mon: "Anual", date: "IR4", k: "Declaración del impuesto", s: "La reforma de 2026 cambió el plazo: confírmalo.", at: k[3] + 1600, tone: BAD },
      ]}
      foot={<>Importa el .ics en Google Calendar: Configuración → Importar. Cada evento lleva su fuente.</>}
      footAt={k[3] + 2500}
    />
  );
}

function Trucos({ t }: SceneProps) {
  const k = c("trucos");
  return (
    <FixScene
      t={t}
      acc="#ffcf7a"
      kicker="Triquiñuelas legales"
      title="Cuatro trucos de quien lo ha hecho muchas veces"
      cards={[
        { title: "Urgente, sólo el nombre", bad: "Pagar la vía urgente de todo por si acaso: +100 € en la constitución.", good: "20 € más en el nombre desbloquean el resto. Urgente en la constitución, sólo con fecha de cliente.", at: k[1] },
        { title: "El alquiler, antes de llegar", bad: "Llegar con un alquiler turístico de semanas y buscar piso después.", good: "Contrato de 12 meses a tu nombre desde la primera semana: es la prueba de vivienda permanente.", at: k[2] },
        { title: "Días con pruebas", bad: "«Ya me acordaré de los viajes.» Dentro de Schengen no hay sellos.", good: "Tarjetas de embarque en una carpeta y la pestaña Dias60 al día.", at: k[3] },
        { title: "Renovación por escrito", bad: "Comparar sólo el precio de alta.", good: "Pide el precio de renovación de domicilio y secretaría por escrito antes de pagar.", at: k[4] },
      ]}
    />
  );
}

function Espana({ t }: SceneProps) {
  const k = c("espana");
  return (
    <CardsScene
      t={t}
      c={k}
      acc={BAD}
      dark
      kicker="Cuándo NO te sirve"
      title="Cuatro señales para no hacerlo"
      cols={2}
      items={[
        { tag: "183", b: "Sigues siendo residente en España", s: "Más de 183 días aquí, tu centro de intereses económicos o tu familia en España (art. 9 LIRPF).", tone: BAD },
        { tag: "Art8", b: "Diriges la Ltd desde España", s: "Sede de dirección efectiva en España: la Ltd tributa aquí (art. 8 LIS).", tone: BAD },
        { tag: "TFI", b: "La Ltd no tiene medios propios", s: "Transparencia fiscal internacional: sus rentas se te imputan (art. 100 LIS).", tone: BAD },
        { tag: "CRS", b: "Crees que nadie se entera", s: "Chipre intercambia información automáticamente (CRS). No está en la lista española de jurisdicciones no cooperativas.", tone: BAD },
      ]}
      at={[k[1], k[1] + 2200, k[2], k[3]]}
      foot={<>Fuentes: boe.es (Ley 35/2006, Ley 27/2014, Orden HFP/115/2023 consolidada a 27-06-2026) · OCDE (CRS). Consulta a un asesor fiscal colegiado de los dos países.</>}
      footAt={k[3] + 1500}
    />
  );
}

function Asesoria({ t }: SceneProps) {
  const k = c("asesoria");
  return (
    <DocScene
      t={t}
      file="prompts-chipre-ltd.md → 20 preguntas"
      heading="Preguntas para tus dos asesores"
      blocks={[
        { h: "1 · Salida de España", p: "¿Cuándo dejo de ser residente fiscal en España y qué presento? ¿Qué pasa si paso 120 días aquí?", at: k[2], tag: "la primera", tone: BAD },
        { h: "2 · Regla de los 60 días", p: "¿Cómo pruebo cada condición? ¿Qué cuenta como día en Chipre?", at: k[1] },
        { h: "3 · Convenio España–Chipre", p: "Si los dos países me consideran residente, ¿cómo se desempata?", at: k[1] + 900 },
        { h: "4 · Sede de dirección y TFI", p: "¿Qué documento para que la Ltd no sea residente en España?", at: k[1] + 1800 },
        { h: "5 · Dividendos", p: "Non-dom, GeSY y SDC: ¿cuánto pago al repartir y cuándo?", at: k[1] + 2700 },
        { h: "8 · Coste", p: "¿Presupuesto anual cerrado por escrito con contabilidad, IVA y auditoría?", at: k[3], tag: "por escrito", tone: OK },
      ]}
      side={
        <>
          <SideCard t={t} at={k[1]} kicker="Ocho bloques">
            Salida de España · 60 días · convenio · dirección efectiva y TFI · dividendos · IVA · sustancia y auditoría · coste.
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Envíalo así" tone="#eef0ff" kc="#3b2fb0">
            A un asesor fiscal colegiado en España y a otro en Chipre, con tu perfil y la hoja, 48 h antes de la reunión.
          </SideCard>
        </>
      }
    />
  );
}

function Decision({ t }: SceneProps) {
  const k = c("decision");
  return (
    <SummaryScene
      t={t}
      acc={ACC}
      kicker="Resultado"
      title="Tu Ltd en Chipre, en una página"
      rows={[
        { k: "Salida de España", v: "15-01-2027 · revisada por asesor", at: k[1] },
        { k: "Ltd registrada", v: "Lledó Digital Ltd · HE1, HE2, HE3", at: k[1] + 1000 },
        { k: "TIC, IVA y VIES", v: "Solicitados · en el calendario", at: k[1] + 2000 },
        { k: "Días en Chipre", v: "95 (≥ 60) · España 120 (≤ 183)", at: k[2] },
        { k: "Vivienda y cuentas", v: "Alquiler 12 meses · Revolut + banco local", at: k[2] + 1500 },
        { k: "Neto tras impuestos", v: eur(WATERFALL.netNonDom, 2), at: k[3] },
      ]}
      big={{ k: "Coste año 1", v: eur(total(COSTS.year1)), at: k[3] }}
    />
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <CierreScene
      t={t}
      c={c("cierre")}
      next="Malta: Ltd y el sistema de devoluciones"
      items={[
        { n: "7", k: "Pestañas con fórmulas", v: "Costes, impuestos, cronograma, días y comparativa" },
        { n: "7", k: "Documentos modelo", v: "Apostillas, actas, domiciliación, banco, poder, pacto" },
        { n: "20", k: "Preguntas", v: "Para un asesor en España y otro en Chipre" },
      ]}
    />
  );
}

/** Envuelve cada escena: si tiene «Tu turno», lo pinta al final. */
export function withTurn(v: VideoScript, id: string, Comp: (p: SceneProps) => ReactNode) {
  const min = minutesOf(v, id);
  const k = cuesOf(v, id);
  const at = k[k.length - 1] ?? 0;
  const Wrapped = (p: SceneProps) => (
    <>
      {Comp(p)}
      {min !== undefined && <Turn t={p.t} at={at} min={min} />}
    </>
  );
  return Wrapped;
}

const RAW: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  capas: Capas,
  reforma: Reforma,
  nombre: Nombre,
  estatutos: Estatutos,
  apostillas: Apostillas,
  cronograma: Cronograma,
  tic: Tic,
  regla60: Regla60,
  nondom: NonDom,
  numeros: Numeros,
  ipbox: IpBox,
  sustancia: Sustancia,
  banca: Banca,
  obligaciones: Obligaciones,
  trucos: Trucos,
  espana: Espana,
  asesoria: Asesoria,
  decision: Decision,
  cierre: Cierre,
};

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = Object.fromEntries(Object.entries(RAW).map(([id, f]) => [id, withTurn(VIDEO, id, f)]));

// Spot se reexporta para quien use el kit desde malta-ltd.tsx.
export { Spot };
