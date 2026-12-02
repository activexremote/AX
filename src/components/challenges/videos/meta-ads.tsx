"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { AD_COPY, KORA as K, NAMES, URL_PARAMS } from "@/lib/challenges/videos/meta-ads";

// ══════════════════════════════════════════════════════════
//  Challenge 08 · Meta Ads (versión PRO) · las 21 escenas
//
//  El guion (tiempos y narración) está en lib/challenges/videos/meta-ads.ts:
//  los instantes de aquí van atados a esos subtítulos. Las cifras salen de
//  la hoja de ejemplo (KORA) para que pantalla, hoja y voz digan lo mismo.
//
//  Caso inventado: «Kora», preparación de entrevistas en inglés para
//  trabajos en remoto. Recreaciones con nuestro trazo: ni capturas ni
//  logotipos reales.
// ══════════════════════════════════════════════════════════

const FB = "#1877f2";
const FB_GREEN = "#42b72a";
const KORA_C = "#3b1f8f";
const KORA_ACC = "#ffcf5c";
const XL = "#107c41";
const PIXEL_ID = "4410927731180256";
const LANDING = "kora-ejemplo.netlify.app";

const eur = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;
const pct = (n: number, d = 2) => `${(n * 100).toFixed(d).replace(".", ",")} %`;

// ── La creatividad de Kora ───────────────────────────────
type Fmt = "4:5" | "9:16";
const ANGLES = [
  { head: "Tu entrevista en inglés,", acc: "sin nervios", tag: "Clase de prueba gratis · 20 min" },
  { head: "Ensaya tu entrevista", acc: "con una persona", tag: "▶ 0:18 · Simulacro real" },
  { head: "¿Entrevista", acc: "esta semana?", tag: "20 min gratis para prepararla" },
] as const;

function KoraAd({ w, fmt = "4:5", built = 1, angle = 0, unsafe, style }: { w: number; fmt?: Fmt; built?: number; angle?: number; unsafe?: boolean; style?: CSSProperties }) {
  const vh = fmt === "4:5" ? 375 : 533;
  const h = (w * vh) / 300;
  const s = w / 300;
  const a = ANGLES[angle] ?? ANGLES[0];
  const step = (i: number) => prog(built, i * 0.22, i * 0.22 + 0.3);
  const tall = fmt === "9:16";
  // En 9:16 el texto queda dentro de la zona segura (14 % arriba, 35 % abajo) salvo `unsafe`.
  const headTop = tall ? (unsafe ? 20 : 90) : 26;
  const tagBottom = tall ? (unsafe ? 40 : 200) : 22;
  const illY = tall ? 220 : 150;
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: 4 * s, background: `linear-gradient(160deg, ${KORA_C}, #5b2fd1)`, color: "#fff", flex: "none", ...style }}>
      <svg width={w} height={h} viewBox={`0 0 300 ${vh}`} style={{ position: "absolute", inset: 0, opacity: step(0) }} aria-hidden>
        <circle cx="250" cy="60" r="80" fill="#fff" opacity=".07" />
        <g transform={`translate(80 ${illY})`} opacity={step(2)}>
          <rect x="0" y="0" width="140" height="84" rx="8" fill="#fff" opacity=".95" />
          <rect x="-12" y="84" width="164" height="8" rx="4" fill="#ddd6ff" />
          <circle cx="44" cy="40" r="14" fill={KORA_ACC} />
          <path d="M28 70c3-10 9-14 16-14s13 4 16 14" fill={KORA_ACC} />
          <rect x="74" y="28" width="50" height="22" rx="11" fill="#5b2fd1" />
          <text x="99" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
            {angle === 2 ? "Lun" : "Hi!"}
          </text>
          {angle === 1 && <path d="M60 30l22 12-22 12z" fill="#fff" opacity=".9" />}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 20 * s, top: headTop * s, width: (tall ? 260 : 190) * s, fontSize: (tall ? 30 : 25) * s, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em", opacity: step(1), transform: `translateY(${(1 - step(1)) * 10 * s}px)` }}>
        {a.head} <span style={{ color: KORA_ACC }}>{a.acc}</span>
      </div>
      <div style={{ position: "absolute", left: 20 * s, bottom: tagBottom * s, padding: `${6 * s}px ${12 * s}px`, borderRadius: 999, background: KORA_ACC, color: KORA_C, fontWeight: 800, fontSize: 11 * s, whiteSpace: "nowrap", opacity: step(3) }}>{a.tag}</div>
      <div style={{ position: "absolute", right: 14 * s, top: 14 * s, fontSize: 10 * s, fontWeight: 800, letterSpacing: ".12em", opacity: step(3) * 0.9 }}>KORA</div>
    </div>
  );
}

/** Zonas seguras de reels: 14 % arriba, 35 % abajo, 6 % a los lados. */
function SafeZones({ w, o = 1 }: { w: number; o?: number }) {
  const h = (w * 16) / 9;
  const stripe = "repeating-linear-gradient(45deg, rgba(228,70,47,.45) 0 6px, rgba(228,70,47,.18) 6px 12px)";
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: o, pointerEvents: "none" }} aria-hidden>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.14, background: stripe }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.35, background: stripe }} />
      <div style={{ position: "absolute", left: 0, top: h * 0.14, bottom: h * 0.35, width: w * 0.06, background: stripe }} />
      <div style={{ position: "absolute", right: 0, top: h * 0.14, bottom: h * 0.35, width: w * 0.06, background: stripe }} />
      <span style={{ position: "absolute", left: 6, top: 4, fontSize: 10, fontWeight: 800, color: "#fff" }}>14 %</span>
      <span style={{ position: "absolute", left: 6, bottom: 4, fontSize: 10, fontWeight: 800, color: "#fff" }}>35 % · interfaz de reels</span>
    </div>
  );
}

// ── Un teléfono con un feed genérico ─────────────────────
function Phone({ x, y, scale = 1, children, style }: { x: number; y: number; scale?: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 600, padding: 12, borderRadius: 44, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.5), inset 0 0 0 2px #3a3555", transform: `scale(${scale})`, transformOrigin: "top left", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 34, background: "#fff", color: INK }}>{children}</div>
    </div>
  );
}

function FeedAd({ t, cta = AD_COPY.cta }: { t: number; cta?: string }) {
  return (
    <div style={{ fontSize: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 14px 6px", fontWeight: 800 }}>
        <span>Inicio</span>
        <span style={{ color: MUTED }}>···</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 12px 6px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: KORA_C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 11 }}>K</span>
        <span>
          <b>kora.ejemplo</b>
          <br />
          <small style={{ color: MUTED }}>Publicidad</small>
        </span>
      </div>
      <KoraAd w={276} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "#f3f2f8", gap: 8 }}>
        <b style={{ fontSize: 11.5 }}>{AD_COPY.headline}</b>
        <span style={{ padding: "5px 10px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700, whiteSpace: "nowrap", boxShadow: t % 3000 < 400 ? "0 0 0 3px rgba(24,119,242,.3)" : undefined }}>{cta}</span>
      </div>
      <p style={{ margin: 0, padding: "6px 12px", lineHeight: 1.35, fontSize: 11 }}>
        <b>kora.ejemplo</b> {AD_COPY.primary.slice(0, 92)}… <span style={{ color: MUTED }}>más</span>
      </p>
    </div>
  );
}

// ── Recreación del Administrador de anuncios ─────────────
function AdsShell({ children, tab = "Campañas", right }: { children: ReactNode; tab?: string; right?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #dadde1" }}>
        <Glyph k="ads" size={24} />
        <b>Administrador de anuncios</b>
        <span style={{ marginLeft: 16, padding: "4px 10px", borderRadius: 6, background: "#f0f2f5", fontSize: 12 }}>Kora (ejemplo) · EUR · Europe/Madrid</span>
        <span style={{ marginLeft: "auto" }}>{right}</span>
      </div>
      <div style={{ display: "flex", gap: 2, padding: "10px 16px 0" }}>
        {["Campañas", "Conjuntos de anuncios", "Anuncios"].map((x) => (
          <span key={x} style={{ padding: "9px 16px", borderRadius: "8px 8px 0 0", background: x === tab ? "#fff" : "transparent", fontWeight: x === tab ? 700 : 500, color: x === tab ? FB : "#606770" }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 92, bottom: 16, background: "#fff", borderRadius: "0 8px 8px 8px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Editor({ t, level, children, publish }: { t: number; level: 0 | 1 | 2; children: ReactNode; publish?: boolean }) {
  const tree = [NAMES.campaign, NAMES.adset, NAMES.ads[0]];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <aside style={{ width: 270, background: "#fff", borderRight: "1px solid #dadde1", padding: 12, flex: "none" }}>
        {tree.map((n, i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 8px", marginLeft: i * 12, borderRadius: 8, background: i === level ? "#e7f0ff" : undefined, fontWeight: i === level ? 700 : 500, opacity: i <= level ? 1 : 0.5, fontSize: 11.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: i === level ? FB : "#bcc0c4", flex: "none" }} />
            {n}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", padding: 16, overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", right: 16, bottom: 12, display: "flex", gap: 8 }}>
        <span style={{ padding: "8px 14px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>Cerrar</span>
        <span style={{ padding: "8px 16px", borderRadius: 6, background: publish ? FB_GREEN : FB, color: "#fff", fontWeight: 700, opacity: 0.6 + inn(t, 0, 400) * 0.4 }}>{publish ? "Publicar" : "Siguiente"}</span>
      </div>
    </div>
  );
}

function Section({ title, children, on, style }: { title: string; children: ReactNode; on?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ padding: 12, borderRadius: 8, background: "#fff", border: `1px solid ${on ? FB : "#dadde1"}`, boxShadow: on ? "0 0 0 3px rgba(24,119,242,.15)" : undefined, marginBottom: 10, ...style }}>
      <b style={{ fontSize: 14 }}>{title}</b>
      <div style={{ marginTop: 6 }}>{children}</div>
    </div>
  );
}

function Field({ k, v, w = 190 }: { k: string; v: ReactNode; w?: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `${w}px 1fr`, alignItems: "center", gap: 10, marginTop: 6 }}>
      <span style={{ color: "#606770" }}>{k}</span>
      <span style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ccd0d5", minHeight: 30, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{v}</span>
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span style={{ position: "relative", display: "inline-block", width: 34, height: 20, borderRadius: 10, background: on ? FB : "#bcc0c4", flex: "none" }}>
      <i style={{ position: "absolute", top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
    </span>
  );
}

// ── Administrador de eventos ─────────────────────────────
function EventsShell({ children, crumb }: { children: ReactNode; crumb: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #dadde1" }}>
        <Glyph k="events" size={24} />
        <b>Administrador de eventos</b>
        <small style={{ marginLeft: 12, color: "#606770" }}>{crumb}</small>
      </div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 62, bottom: 16 }}>{children}</div>
    </div>
  );
}

// ── Una hoja de cálculo (Excel / Sheets) ─────────────────
type SheetCell = ReactNode | { v: ReactNode; input?: boolean; calc?: boolean; hl?: boolean; bold?: boolean };

function Sheet({
  file,
  tabs,
  active,
  cols,
  rows,
  cellRef,
  formula,
  t,
  at = 0,
  every = 90,
  rowH = 30,
  font = 13,
}: {
  file: string;
  tabs: string[];
  active: string;
  cols: { h: string; w: number; align?: "left" | "right" }[];
  rows: SheetCell[][];
  cellRef: string;
  formula: string;
  t: number;
  at?: number;
  every?: number;
  rowH?: number;
  font?: number;
}) {
  const tpl = `36px ${cols.map((c) => `${c.w}px`).join(" ")}`;
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: INK, fontSize: font }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="xlsx" size={22} />
        <b style={{ fontSize: 13 }}>{file}</b>
        <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.85 }}>Inicio · Insertar · Fórmulas · Datos</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 10px", borderBottom: `1px solid ${LINE}`, fontSize: 12.5 }}>
        <span style={{ width: 54, padding: "3px 6px", border: `1px solid ${LINE}`, borderRadius: 4, textAlign: "center", fontWeight: 700 }}>{cellRef}</span>
        <i style={{ fontStyle: "italic", color: MUTED }}>fx</i>
        <span style={{ fontFamily: "ui-monospace, Menlo, monospace", color: "#1d5c3a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{formula}</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: tpl, background: "#f3f3f3", color: MUTED, fontSize: 11.5, height: 22 }}>
          <span />
          {cols.map((c, i) => (
            <span key={i} style={{ display: "grid", placeItems: "center", borderLeft: "1px solid #e2e2e2" }}>
              {String.fromCharCode(65 + i)}
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, fontWeight: 700, background: "#2c2370", color: "#fff", fontSize: font - 1 }}>
          <span style={{ display: "grid", placeItems: "center", background: "#f3f3f3", color: MUTED, fontSize: 11 }}>1</span>
          {cols.map((c, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", justifyContent: c.align === "right" ? "flex-end" : "flex-start", padding: "0 8px", whiteSpace: "nowrap", overflow: "hidden" }}>
              {c.h}
            </span>
          ))}
        </div>
        {rows.map((r, i) => {
          const p = inn(t, at + i * every, 260);
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: "1px solid #ececec", opacity: 0.25 + p * 0.75 }}>
              <span style={{ display: "grid", placeItems: "center", background: "#f3f3f3", color: MUTED, fontSize: 11 }}>{i + 2}</span>
              {r.map((cell, j) => {
                const c = cell && typeof cell === "object" && "v" in (cell as object) ? (cell as { v: ReactNode; input?: boolean; calc?: boolean; hl?: boolean; bold?: boolean }) : { v: cell as ReactNode };
                const bg = c.hl ? "#fff4dc" : c.input ? "#fff4c2" : c.calc ? "#eef0ff" : "#fff";
                return (
                  <span
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: cols[j]?.align === "right" ? "flex-end" : "flex-start",
                      padding: "0 8px",
                      borderLeft: "1px solid #ececec",
                      background: bg,
                      fontWeight: c.bold ? 800 : 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      boxShadow: c.hl ? `inset 0 0 0 2px ${XL}` : undefined,
                    }}
                  >
                    {c.v}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 2, padding: "0 8px", background: "#f3f3f3", borderTop: "1px solid #e2e2e2", fontSize: 12 }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "6px 12px", background: x === active ? "#fff" : "transparent", color: x === active ? XL : MUTED, fontWeight: x === active ? 800 : 500, borderBottom: x === active ? `3px solid ${XL}` : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

const TABS = ["Instrucciones", "Supuestos", "Presupuesto", "Nombres_UTM", "Seguimiento", "Anuncios", "Dashboard"];

/** Etiqueta pequeña de «caso de ejemplo». */
function Example({ style }: { style?: CSSProperties }) {
  return (
    <span style={{ position: "absolute", padding: "5px 10px", borderRadius: 999, background: "#fff4dc", color: "#8a5a00", fontSize: 12, fontWeight: 800, letterSpacing: ".04em", zIndex: 20, ...style }}>
      CASO DE EJEMPLO · CIFRAS ILUSTRATIVAS
    </span>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tu campaña de leads en Meta Ads, medida de punta a punta" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const leads = count(t, 11500, 15500, 0, K.d7.leads);
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={90} y={50} style={rise(inn(t, 0, 700), 50)}>
        <FeedAd t={t} />
      </Phone>
      <div style={{ ...panel, left: 440, top: 60, width: 780, padding: 0, overflow: "hidden", ...rise(inn(t, 600, 600), 20) }}>
        <div style={{ padding: "10px 16px", borderBottom: "1px solid #dadde1", display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="ads" size={22} />
          <b>Administrador de anuncios · Campañas</b>
        </div>
        <Grid
          cols={[
            { h: "Campaña", w: 250 },
            { h: "Entrega", w: 100 },
            { h: "Presupuesto", w: 110 },
            { h: "Finaliza", w: 90 },
            { h: "Resultados", w: 100, align: "right" },
            { h: "Coste/result.", w: 120, align: "right" },
          ]}
          rows={[[<b key="c">{NAMES.campaign}</b>, <Tag key="a" tone="ok">● Activa</Tag>, "15,00 € diario", "20/12/2026", <b key="r">{leads} leads</b>, t > 15500 ? <b key="k">{eur(K.d7.cpl)}</b> : "—"]]}
          t={t}
          at={900}
          rowH={44}
          font={13}
        />
      </div>
      <div style={{ ...panel, left: 440, top: 200, width: 380, padding: 16, ...rise(inn(t, 5000, 600), 20) }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="events" size={24} />
          <b>Píxel Kora · eventos</b>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>Activo</Tag>
        </div>
        {[
          { k: "PageView", src: "Navegador · Servidor", note: "1.204 eventos" },
          { k: "Lead", src: "Navegador · Servidor", note: "Deduplicado" },
        ].map((e, i) => (
          <div key={e.k} style={{ display: "grid", gridTemplateColumns: "90px 1fr auto", alignItems: "center", gap: 8, marginTop: 10, padding: "8px 10px", borderRadius: 8, background: i === 1 && t > 7000 ? "#fff4dc" : "#f7f6fb", fontSize: 13.5, ...rise(inn(t, 5600 + i * 600, 400), 8) }}>
            <b>{e.k}</b>
            <span style={{ color: MUTED, fontSize: 12 }}>{e.src}</span>
            <Tag tone={i === 1 ? "info" : "ok"}>{e.note}</Tag>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 840, top: 200, width: 380, padding: 0, overflow: "hidden", ...rise(inn(t, 11000, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: XL, color: "#fff" }}>
          <Glyph k="xlsx" size={20} />
          <b style={{ fontSize: 13 }}>Dashboard · día 7</b>
        </div>
        {[
          ["Gasto acumulado", eur(K.d7.spend)],
          ["Leads", String(leads)],
          ["CPL real", t > 15500 ? eur(K.d7.cpl) : "…"],
          ["CPL objetivo", eur(K.cplTarget)],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 14px", borderBottom: `1px solid ${LINE}`, background: i === 2 && t > 15500 ? "#e7f6f3" : "#fff", fontSize: 14 }}>
            <span>{k}</span>
            <b>{v}</b>
          </div>
        ))}
        <div style={{ padding: "10px 14px", fontWeight: 800, color: OK, opacity: inn(t, 16000, 400) }}>✓ Rentable al CPL objetivo: sigue</div>
      </div>
      <div style={{ ...panel, left: 440, top: 470, width: 780, padding: "14px 18px", display: "flex", gap: 18, alignItems: "center", ...rise(inn(t, 17000, 500), 12) }}>
        {[
          ["Tope de gasto", "210 €"],
          ["Fin", "14 días"],
          ["Freno", "regla activa"],
          ["Consentimiento", "RGPD"],
        ].map(([k, v]) => (
          <div key={k} style={{ flex: 1 }}>
            <small style={{ color: MUTED }}>{k}</small>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{v}</div>
          </div>
        ))}
      </div>
      {t > 17000 && <Example style={{ left: 440, top: 430, ...rise(inn(t, 17000, 400), 6) }} />}
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; price: string };
const COMPARE: { job: string; at: number; pick: Opt; alts: [Opt, Opt]; why: string }[] = [
  { job: "Campaña", at: 5000, pick: { k: "ads", name: "Ads Manager", price: "Sin cuota · pagas el anuncio" }, alts: [{ k: "birch", name: "Birch", price: "desde 49 $/mes" }, { k: "madgicx", name: "Madgicx", price: "desde 45 $/mes" }], why: "Reglas y columnas propias gratis" },
  { job: "Medición (API)", at: 12500, pick: { k: "stape", name: "Stape CAPIG", price: "10 $/píxel/mes" }, alts: [{ k: "events", name: "Gateway de Meta", price: "AWS ~40 $/mes" }, { k: "google", name: "GTM servidor", price: "servidor aparte" }], why: "Sin servidor que mantener" },
  { job: "Creatividades", at: 18500, pick: { k: "canva", name: "Canva", price: "Gratis · Pro 110 €/año" }, alts: [{ k: "figma", name: "Figma", price: "Starter gratis" }, { k: "express", name: "Adobe Express", price: "Gratis · Premium" }], why: "Formatos de Meta y Cambiar tamaño" },
  { job: "Investigación", at: 24000, pick: { k: "library", name: "Biblioteca de anuncios", price: "Gratis" }, alts: [{ k: "foreplay", name: "Foreplay", price: "desde 49 $/mes" }, { k: "atria", name: "Atria", price: "desde 19 $/mes" }], why: "Es la fuente de los datos" },
];

function Comparativa({ t }: SceneProps) {
  const cell = (o: Opt, chosen: boolean, on: boolean): ReactNode => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, background: chosen ? (on ? "#e7f6f3" : "#f4fbf9") : "#f7f6fb", border: `2px solid ${chosen && on ? OK : "transparent"}`, opacity: chosen || !on ? 1 : 0.75 }}>
      <Glyph k={o.k} size={30} />
      <span style={{ minWidth: 0 }}>
        <b style={{ display: "block", fontSize: 15 }}>{o.name}</b>
        <small style={{ color: MUTED, fontSize: 12 }}>{o.price}</small>
      </span>
      {chosen && <span style={{ marginLeft: "auto", width: 22, height: 22, borderRadius: "50%", background: OK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, flex: "none" }}>✓</span>}
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 38 }}>
        Tres opciones por trabajo · <em>elegimos una</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 110, width: 1160, padding: 16, ...rise(inn(t, 400, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "170px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 210px", gap: 10, padding: "0 4px 8px", color: MUTED, fontSize: 12.5, fontWeight: 700 }}>
          <span>Trabajo</span>
          <span>La elegida</span>
          <span>Alternativa 1</span>
          <span>Alternativa 2</span>
          <span>Por qué gana</span>
        </div>
        {COMPARE.map((r, i) => {
          const on = t >= r.at;
          const now = t >= r.at && (i === COMPARE.length - 1 || t < COMPARE[i + 1].at);
          return (
            <div key={r.job} style={{ display: "grid", gridTemplateColumns: "170px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 210px", gap: 10, alignItems: "center", padding: "14px 4px", borderTop: `1px solid ${LINE}`, background: now ? "#fbfaff" : undefined, ...rise(inn(t, 900 + i * 250, 400), 10) }}>
              <b style={{ fontSize: 16 }}>{r.job}</b>
              {cell(r.pick, true, on)}
              {cell(r.alts[0], false, on)}
              {cell(r.alts[1], false, on)}
              <span style={{ fontSize: 13.5, fontWeight: 700, color: on ? INK : "#bbb" }}>{on ? r.why : "…"}</span>
            </div>
          );
        })}
        <div style={{ marginTop: 8, fontSize: 12, color: MUTED }}>Precios publicados, comprobados el 2/12/2026. Enlaces de alta y descuentos en la ficha del challenge.</div>
      </div>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items: { k: GlyphKind; title: string; url: string; at: number; note: string }[] = [
    { k: "page", title: "Portfolio comercial + página + Instagram profesional", url: "business.facebook.com/overview", at: 4000, note: "La identidad que firma" },
    { k: "card", title: "Cuenta publicitaria · EUR · Europe/Madrid", url: "Configuración del negocio › Cuentas publicitarias", at: 9500, note: "No se cambia después" },
    { k: "ads", title: "Método de pago + límite de gasto de la cuenta", url: "Facturación y pagos › Límite de gasto: 210 €", at: 15500, note: "Segundo cinturón" },
    { k: "stape", title: "Stape (API de conversiones)", url: "stape.io/sign-up", at: 20500, note: "7 días de prueba" },
    { k: "canva", title: "Canva", url: "canva.com/es_es/precios", at: 21500, note: "Gratis · Pro 30 días" },
    { k: "library", title: "Biblioteca de anuncios (España, activos)", url: "facebook.com/ads/library/?country=ES…", at: 22500, note: "Sin cuenta" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 760, padding: 22, ...rise(inn(t, 0, 600), 24) }}>
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", color: "#5b4bf5" }}>ENLACES Y CUENTAS · ÁBRELOS EN PESTAÑAS</span>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <div key={it.title} style={{ display: "grid", gridTemplateColumns: "28px 34px 1fr auto", alignItems: "center", gap: 12, padding: "9px 12px", borderRadius: 12, border: `1px solid ${done ? "#bfe7dd" : LINE}`, background: done ? "#f1fbf8" : "#fff", ...rise(inn(t, 400 + i * 220, 400), 10) }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, display: "grid", placeItems: "center", background: done ? OK : "#fff", border: `2px solid ${done ? OK : "#cfcbe3"}`, color: "#fff", fontWeight: 800, fontSize: 13 }}>{done ? "✓" : ""}</span>
                <Glyph k={it.k} size={32} />
                <span style={{ minWidth: 0 }}>
                  <b style={{ display: "block", fontSize: 15 }}>{it.title}</b>
                  <small style={{ fontFamily: "ui-monospace, Menlo, monospace", color: FB, fontSize: 12 }}>{it.url}</small>
                </span>
                <Tag tone={i === 1 ? "warn" : "mute"}>{it.note}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <AppWindow x={850} y={70} w={380} h={420} url="business.facebook.com · Cuentas publicitarias" style={rise(inn(t, 9500, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, padding: 16, background: "#fff", color: "#1c2b33", fontSize: 13 }}>
          <b style={{ fontSize: 15 }}>Crear una cuenta publicitaria</b>
          <Field k="Nombre" w={110} v={typed("Kora (ejemplo)", t, 10200, 14)} />
          <Field k="Zona horaria" w={110} v={t > 11800 ? <b>(GMT+01:00) Madrid</b> : "—"} />
          <Field k="Moneda" w={110} v={t > 12600 ? <b>Euro (EUR)</b> : "—"} />
          <div style={{ marginTop: 10, padding: 10, borderRadius: 8, background: "#fff4dc", color: "#5a3b00", fontSize: 12.5, opacity: inn(t, 13200, 400) }}>Moneda y zona horaria no se pueden cambiar: tendrías que crear otra cuenta.</div>
          <div style={{ marginTop: 14, opacity: inn(t, 15500, 400) }}>
            <b style={{ fontSize: 14 }}>Límite de gasto de la cuenta</b>
            <Field k="Importe" w={110} v={<b>{typed("210,00 €", t, 16200, 10)}</b>} />
            <small style={{ display: "block", marginTop: 6, color: MUTED }}>Al llegar al límite, todos los anuncios se paran.</small>
          </div>
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [800, [600, 600]],
          [3600, [420, 150]],
          [9200, [420, 210]],
          [10000, [1020, 210]],
          [11600, [1080, 252]],
          [12400, [1080, 292]],
          [16000, [1080, 420]],
          [20200, [420, 330]],
          [22800, [420, 440]],
        ]}
        clicks={[4000, 10000, 11800, 12600, 16100, 20500, 21500, 22500]}
      />
    </div>
  );
}

// ── 05 · Biblioteca de anuncios ───────────────────────────
const LIB = [
  { who: "Coach Lumen (ficticio)", since: "4 jun 2026", days: 181, n: 6, fmt: "Vídeo", hook: "3 frases que te salvan en una entrevista en inglés", offer: "Guía gratis" },
  { who: "Ensayo Inglés (ficticio)", since: "18 sept 2026", days: 75, n: 3, fmt: "Imagen", hook: "¿Entrevista con una empresa de EE. UU.?", offer: "Clase 15 min" },
  { who: "Viva Talk (ficticio)", since: "21 nov 2026", days: 11, n: 1, fmt: "Carrusel", hook: "Inglés para profesionales: 40 % dto.", offer: "Descuento" },
];

function Biblioteca({ t }: SceneProps) {
  const q = typed("entrevista en inglés", t, 5200, 16);
  const sorted = t > 12500;
  const order = sorted ? [0, 1, 2] : [2, 0, 1];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={t > 17000 ? 700 : 1160} h={600} url="facebook.com/ads/library" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #dadde1" }}>
            <Glyph k="library" size={24} />
            <b>Biblioteca de anuncios</b>
          </div>
          <div style={{ display: "flex", gap: 8, padding: "12px 16px", alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ padding: "7px 12px", borderRadius: 8, background: "#fff", border: `1px solid ${t > 4500 && t < 7000 ? FB : "#ccd0d5"}` }}>
              País: <b>{t > 4800 ? "España" : "Todos"}</b>
            </span>
            <span style={{ padding: "7px 12px", borderRadius: 8, background: "#fff", border: "1px solid #ccd0d5" }}>
              Categoría: <b>Todos los anuncios</b>
            </span>
            <span style={{ flex: 1, minWidth: 200, padding: "7px 12px", borderRadius: 8, background: "#fff", border: `2px solid ${t > 5200 && t < 9000 ? FB : "#ccd0d5"}` }}>
              {q || <span style={{ color: "#8a8d91" }}>Buscar por palabra clave o anunciante</span>}
              {t > 5200 && t < 7500 && <Caret t={t} color={FB} />}
            </span>
            <span style={{ padding: "7px 12px", borderRadius: 999, background: t > 10200 ? "#e7f0ff" : "#fff", border: `1px solid ${t > 10200 ? FB : "#ccd0d5"}`, color: t > 10200 ? FB : undefined, fontWeight: 700 }}>Estado: Activos</span>
          </div>
          <div style={{ padding: "0 16px", color: "#606770", opacity: inn(t, 8500, 400) }}>~{t > 10200 ? 140 : 310} resultados · ordenados por {sorted ? "más antiguos primero" : "relevancia"}</div>
          <div style={{ display: "grid", gridTemplateColumns: t > 17000 ? "1fr 1fr" : "1fr 1fr 1fr", gap: 12, padding: 16 }}>
            {order.slice(0, t > 17000 ? 2 : 3).map((idx, i) => {
              const a = LIB[idx];
              const best = sorted && idx === 0;
              return (
                <div key={a.who} style={{ background: "#fff", borderRadius: 10, padding: 12, border: `2px solid ${best ? KORA_ACC : "#dadde1"}`, opacity: inn(t, 8800 + i * 250, 400) }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Tag tone="ok">● Activo</Tag>
                    <small style={{ color: "#606770" }}>ID 8812…{idx}4</small>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12.5, color: "#1c2b33", background: best && t > 13500 ? "#fff4dc" : undefined, borderRadius: 4 }}>
                    Empezó a circular el <b>{a.since}</b>
                  </div>
                  <small style={{ color: "#606770" }}>{a.n > 1 ? `${a.n} anuncios usan este contenido` : "1 anuncio"}</small>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                    <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#d8d4ee", flex: "none" }} />
                    <b style={{ fontSize: 12.5 }}>{a.who}</b>
                  </div>
                  <p style={{ margin: "6px 0", fontSize: 12.5, lineHeight: 1.35, minHeight: 34 }}>{a.hook}</p>
                  <div style={{ height: t > 17000 ? 150 : 170, borderRadius: 6, background: `linear-gradient(135deg, ${["#c9e3ff", "#ffe1c9", "#e0d6ff"][idx]}, #fff)`, display: "grid", placeItems: "center", color: "#606770", fontWeight: 700 }}>{a.fmt}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, fontSize: 12 }}>
                    <span style={{ color: "#606770" }}>Facebook · Instagram · {a.offer}</span>
                    <span style={{ padding: "4px 8px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>Ver detalles del anuncio</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AppWindow>
      {t > 17000 && (
        <div style={{ ...panel, left: 775, top: 90, width: 450, padding: 0, overflow: "hidden", ...rise(inn(t, 17000, 500), 20) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: XL, color: "#fff" }}>
            <Glyph k="xlsx" size={20} />
            <b style={{ fontSize: 13 }}>Investigación · 10 anuncios</b>
          </div>
          <Grid
            cols={[
              { h: "Anunciante", w: 116 },
              { h: "Días", w: 50, align: "right" },
              { h: "Formato", w: 72 },
              { h: "Gancho", w: 186 },
            ]}
            rows={LIB.map((a) => [a.who.replace(" (ficticio)", ""), String(a.days), a.fmt, a.hook])}
            t={t}
            at={17600}
            every={500}
            rowH={40}
            font={12}
            hl={t > 19500 ? [0] : []}
          />
          <div style={{ padding: "10px 12px", fontSize: 12.5, color: MUTED }}>Más de 30 días activo y varias versiones = señal de que le funciona. Copia el ángulo, nunca el anuncio.</div>
        </div>
      )}
      <Example style={{ left: 80, top: 590 }} />
      <Cursor
        t={t}
        path={[
          [1000, [700, 500]],
          [4300, [150, 120]],
          [5000, [600, 120]],
          [9800, [1080, 120]],
          [12000, [400, 300]],
          [14000, [200, 245]],
        ]}
        clicks={[4500, 5100, 10200]}
        hidden={t > 16800}
      />
      <Turn t={t} at={23000} min={5} />
    </div>
  );
}

// ── 06 · Los números ──────────────────────────────────────
function Numeros({ t }: SceneProps) {
  const sup = t < 15500;
  const v = (s: string, at: number) => (t > at ? s : "");
  const supRows: SheetCell[][] = [
    ["Precio del pack «Entrevista lista»", { v: v("149,00 €", 5000), input: true, hl: t > 5000 && t < 7500 }, "Tu precio de venta"],
    ["Margen bruto", { v: v("70,00 %", 7500), input: true, hl: t > 7500 && t < 10000 }, "Precio − coste directo"],
    ["Asistencia a la clase de prueba", { v: v("60,00 %", 10500), input: true, hl: t > 10500 && t < 12500 }, "Mídelo en tu calendario"],
    ["Cierre tras la clase", { v: v("30,00 %", 12500), input: true, hl: t > 12500 && t < 15500 }, "De cada 10 que asisten"],
    ["Colchón de seguridad", { v: "30,00 %", input: true }, "Prudente al empezar"],
    ["Presupuesto diario de prueba", { v: "15,00 €", input: true }, "Lo que puedes perder aprendiendo"],
    ["Días de prueba", { v: "14", input: true }, "Mínimo 7"],
    ["Conversiones/semana (aprendizaje)", { v: "50", input: true }, "Referencia de Meta"],
  ];
  const n = (to: number, at: number) => (t < at ? "" : eur(count(t, at, at + 1200, 0, Math.round(to * 100)) / 100));
  const preRows: SheetCell[][] = [
    ["Valor de un cliente (margen)", { v: n(104.3, 15800), calc: true }, "Precio × margen"],
    ["De lead a cliente", { v: "18,00 %", calc: true }, "Asistencia × cierre"],
    ["CPL máximo rentable", { v: n(K.cplMax, 16400), calc: true, bold: true, hl: t > 16400 && t < 19000 }, "Lo máximo sin perder dinero"],
    ["CPL objetivo", { v: n(K.cplTarget, 19000), calc: true, bold: true, hl: t > 19000 && t < 22000 }, "El número que vigilas"],
    ["Tope de gasto de la prueba", { v: eur(K.cap), calc: true }, "Diario × días"],
    ["Leads esperados al CPL objetivo", { v: "16,0", calc: true }, "Tope ÷ CPL objetivo"],
    ["Clientes esperados", { v: "2,9", calc: true }, "Leads × de lead a cliente"],
    ["Ingresos esperados", { v: "428,61 €", calc: true }, "Clientes × precio"],
    ["ROAS esperado", { v: "2,04x", calc: true }, "Ingresos ÷ gasto"],
    ["Diario para salir de aprendizaje", { v: n(K.learningDaily, 22000), calc: true, hl: t > 22000 }, "50 × CPL objetivo ÷ 7"],
    ["¿Sale de aprendizaje?", { v: t > 23500 ? <b style={{ color: BAD }}>No: aprendizaje limitado</b> : "", calc: true, hl: t > 23500 }, "Normal con poco presupuesto"],
  ];
  const ref = sup ? (t < 7500 ? "B4" : t < 10500 ? "B5" : t < 12500 ? "B6" : "B7") : t < 19000 ? "B6" : t < 22000 ? "B7" : "B13";
  const formula = sup
    ? ref === "B4"
      ? "149"
      : ref === "B5"
        ? "0,7"
        : ref === "B6"
          ? "0,6"
          : "0,3"
    : ref === "B6"
      ? "=B4*B5"
      : ref === "B7"
        ? "=B6*(1-Supuestos!$B$8)"
        : "=Supuestos!$B$11*B7/7";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="kora-plan-medios-meta-ads.xlsx" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          file="kora-plan-medios-meta-ads.xlsx"
          tabs={TABS}
          active={sup ? "Supuestos" : "Presupuesto"}
          cols={[
            { h: sup ? "Supuesto" : "Cálculo", w: 330 },
            { h: sup ? "Valor" : "Resultado", w: 220, align: "right" },
            { h: "Nota", w: 420 },
          ]}
          rows={sup ? supRows : preRows}
          cellRef={ref}
          formula={formula}
          t={t}
          at={sup ? 800 : 15500}
          rowH={sup ? 38 : 33}
          font={14}
        />
      </AppWindow>
      <Rule t={t} at={16500} until={21800} label="La fórmula" style={{ right: 80, left: "auto", top: 230, bottom: "auto", width: 340 }}>
        Precio × margen × asistencia × cierre = 18,77 €. Con un 30 % de colchón: 13,14 €.
      </Rule>
      <Rule t={t} at={23500} until={27200} label="Qué haces" style={{ right: 80, left: "auto", top: 230, bottom: "auto", width: 340 }}>
        1 campaña · 1 conjunto · 3 anuncios. No repartas 15 € en varios conjuntos.
      </Rule>
      <Example style={{ left: 900, top: 113 }} />
      <Turn t={t} at={27000} min={5} />
    </div>
  );
}

// ── 07 · El píxel ─────────────────────────────────────────
function Pixel({ t }: SceneProps) {
  const step = t < 5000 ? 0 : t < 9500 ? 1 : t < 15000 ? 2 : t < 20500 ? 3 : 4;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={step < 4 ? "business.facebook.com/events_manager2" : "business.facebook.com/settings · Dominios"} style={rise(inn(t, 0, 600), 30)}>
        <EventsShell crumb={["Orígenes de datos", "Conectar orígenes de datos › Web", "Configurar · Píxel Kora", "Píxel Kora › Configuración", "Configuración del negocio › Seguridad de la marca › Dominios"][step]}>
          {step === 0 && (
            <div style={{ height: "100%", display: "grid", placeItems: "center", background: "#fff", borderRadius: 8, position: "relative" }}>
              <div style={{ textAlign: "center" }}>
                <b style={{ fontSize: 20 }}>Conecta tu web para medir lo que pasa en ella</b>
                <div style={{ marginTop: 14 }}>
                  <span style={{ padding: "10px 18px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>＋ Conectar orígenes de datos</span>
                </div>
              </div>
              {t > 2200 && (
                <div style={{ ...panel, left: 290, top: 90, width: 500, padding: 22, ...pop(inn(t, 2200, 400)) }}>
                  <b style={{ fontSize: 16 }}>Conectar un nuevo origen de datos</b>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
                    {["Web", "App", "Sin conexión", "Mensajes"].map((o) => (
                      <span key={o} style={{ padding: "14px 12px", borderRadius: 8, border: `2px solid ${o === "Web" && t > 3400 ? FB : "#dadde1"}`, fontWeight: 700, background: o === "Web" && t > 3400 ? "#e7f0ff" : "#fff" }}>
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {step === 1 && (
            <div style={{ background: "#fff", borderRadius: 8, padding: 24, height: "100%" }}>
              <b style={{ fontSize: 17 }}>Conectar tu sitio web</b>
              <div style={{ marginTop: 16, maxWidth: 520 }}>
                <small style={{ color: "#606770" }}>Nombre del conjunto de datos</small>
                <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 6, border: `2px solid ${FB}`, fontSize: 15 }}>
                  {typed("Píxel Kora", t, 5600, 12)}
                  <Caret t={t} color={FB} />
                </div>
                <small style={{ display: "block", marginTop: 14, color: "#606770" }}>URL del sitio web (opcional)</small>
                <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 6, border: "1px solid #ccd0d5", fontSize: 15 }}>{typed(`https://${LANDING}`, t, 7000, 26)}</div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, height: "100%" }}>
              <div style={{ background: "#fff", borderRadius: 8, padding: 18 }}>
                <b>¿Cómo quieres conectar tu sitio web?</b>
                {["Configurar el píxel y la API de conversiones", "Configurar solo el píxel de Meta"].map((o, i) => (
                  <div key={o} style={{ marginTop: 10, padding: 12, borderRadius: 8, border: `2px solid ${i === 0 && t > 10600 ? FB : "#dadde1"}`, background: i === 0 && t > 10600 ? "#e7f0ff" : "#fff", fontWeight: 600 }}>
                    {o}
                    {i === 0 && <Tag tone="info" style={{ marginLeft: 8 }}>Recomendado</Tag>}
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 8, padding: 18, opacity: inn(t, 12000, 400) }}>
                <b>Método de instalación</b>
                {["Usar una integración de socio", "Instalar el código manualmente"].map((o, i) => (
                  <div key={o} style={{ marginTop: 10, padding: 12, borderRadius: 8, border: `2px solid ${i === 1 && t > 13200 ? FB : "#dadde1"}`, background: i === 1 && t > 13200 ? "#e7f0ff" : "#fff", fontWeight: 600 }}>
                    {o}
                  </div>
                ))}
                <small style={{ display: "block", marginTop: 12, color: "#606770" }}>Usamos nuestra plantilla: carga el código base solo con consentimiento.</small>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ background: "#fff", borderRadius: 8, padding: 20, height: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Glyph k="events" size={30} />
                <b style={{ fontSize: 18 }}>Píxel Kora</b>
                <Tag tone="warn">Sin actividad todavía</Tag>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 10, marginTop: 18, fontSize: 14 }}>
                <span style={{ color: "#606770" }}>Identificador del conjunto de datos</span>
                <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <b style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 17, padding: "4px 8px", borderRadius: 6, background: t > 16000 ? "#fff4dc" : "#f7f6fb" }}>{PIXEL_ID}</b>
                  <span style={{ padding: "5px 10px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700, fontSize: 12 }}>⧉ Copiar</span>
                </span>
                <span style={{ color: "#606770" }}>Sitio web</span>
                <span>{LANDING}</span>
                <span style={{ color: "#606770" }}>Coincidencia avanzada automática</span>
                <span>Activada</span>
              </div>
              <div style={{ marginTop: 22, padding: 14, borderRadius: 8, background: "#1c1e21", color: "#ddd", opacity: inn(t, 17600, 400) }}>
                <small style={{ color: "#9a9aa2" }}>script.js · plantilla de landing</small>
                <CodeLines lines={[`const PIXEL_ID = "${PIXEL_ID}"; // CAMBIA`]} t={t} at={18000} hl={[0]} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14, opacity: inn(t, 19000, 400) }}>
                {[
                  ["PageView", "Lo manda el código base al cargar la página (solo tras «Aceptar»)."],
                  ["Lead · Cliente potencial", "Lo manda script.js cuando el formulario se envía bien, con eventID."],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: 12, borderRadius: 8, border: "1px solid #dadde1" }}>
                    <b>{k}</b>
                    <div style={{ color: "#606770", marginTop: 4, lineHeight: 1.4 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div style={{ display: "flex", gap: 14, height: "100%" }}>
              <div style={{ width: 230, background: "#fff", borderRadius: 8, padding: 12, display: "grid", alignContent: "start", gap: 6, fontSize: 13 }}>
                <small style={{ color: "#606770", fontWeight: 700 }}>SEGURIDAD DE LA MARCA</small>
                {["Dominios", "Bloquear listas", "Configuración de eventos"].map((x, i) => (
                  <span key={x} style={{ padding: "8px 10px", borderRadius: 6, background: i === 0 ? "#e7f0ff" : undefined, fontWeight: i === 0 ? 700 : 500 }}>
                    {x}
                  </span>
                ))}
              </div>
              <div style={{ flex: 1, background: "#fff", borderRadius: 8, padding: 18 }}>
                <b style={{ fontSize: 16 }}>{LANDING}</b>
                <Tag tone={t > 24500 ? "ok" : "warn"} style={{ marginLeft: 10 }}>
                  {t > 24500 ? "● Verificado" : "● No verificado"}
                </Tag>
                <div style={{ marginTop: 14, color: "#606770" }}>Método: Etiqueta meta en el &lt;head&gt; (ya está en index.html, solo pegas el código)</div>
                <div style={{ marginTop: 10, padding: 12, borderRadius: 8, background: "#1c1e21" }}>
                  <CodeLines lines={['<meta name="facebook-domain-verification"', '      content="k3v9r0x2ejemplo7q1" />']} t={t} at={21200} every={300} hl={[1]} />
                </div>
                <span style={{ display: "inline-block", marginTop: 12, padding: "8px 14px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>Verificar dominio</span>
              </div>
            </div>
          )}
        </EventsShell>
      </AppWindow>
      <Toast t={t} at={16200} until={18000} x={540} y={560}>
        ✓ ID copiado
      </Toast>
      <Keys t={t} at={18000} label="⌘ V" x={900} y={560} />
      <Cursor
        t={t}
        path={[
          [600, [800, 500]],
          [1900, [640, 370]],
          [3000, [420, 260]],
          [5300, [400, 210]],
          [10200, [360, 205]],
          [13000, [880, 265]],
          [15600, [785, 225]],
          [20800, [380, 175]],
          [24000, [406, 300]],
        ]}
        clicks={[2000, 3400, 10600, 13200, 15900, 21000, 24300]}
      />
    </div>
  );
}

// ── 08 · Consentimiento y evento Lead ─────────────────────
const SCRIPT_A = [
  `const PIXEL_ID = "${PIXEL_ID}"; // CAMBIA`,
  'const KEY = "kora-consent";',
  "",
  "function loadPixel() {",
  "  if (window.fbq) return;",
  "  /* código base oficial del píxel */",
  "  fbq('init', PIXEL_ID);",
  "  fbq('track', 'PageView');",
  "}",
  'if (getConsent() === "yes") loadPixel();',
];
const SCRIPT_B = [
  "form.addEventListener('submit', async (e) => {",
  "  e.preventDefault();",
  "  const eventId = crypto.randomUUID();",
  "  form.event_id.value = eventId;",
  "  const r = await fetch(form.action, { … });",
  "  if (!r.ok) throw new Error(r.status);",
  "  // solo si el envío ha ido bien:",
  "  fbq('track', 'Lead', { content_name: 'clase-prueba-20min' },",
  "      { eventID: eventId });",
  "});",
];

function Consentimiento({ t }: SceneProps) {
  const second = t > 17000;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={30} w={760} h={600} url="kora-landing/script.js" dark style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#1e1e2a", color: "#d8d8e0" }}>
          <aside style={{ width: 170, padding: 12, borderRight: "1px solid #2e2e3c", fontSize: 13, display: "grid", alignContent: "start", gap: 6 }}>
            <small style={{ color: "#8b8ba0", letterSpacing: ".08em" }}>KORA-LANDING</small>
            {["index.html", "styles.css", "script.js", "LEEME.txt"].map((f, i) => (
              <span key={f} style={{ padding: "6px 8px", borderRadius: 6, background: f === "script.js" && t > 2500 ? "#2f2f45" : undefined, color: f === "script.js" ? "#fff" : "#a9a9bd", ...rise(inn(t, 600 + i * 300, 300), 6) }}>
                {f}
              </span>
            ))}
          </aside>
          <div style={{ flex: 1, padding: 18, fontSize: 15.5 }}>
            {!second ? (
              <CodeLines lines={SCRIPT_A.map((l, i) => (i === 0 ? (t > 5000 ? l : 'const PIXEL_ID = "000000000000000"; // CAMBIA') : l))} t={t} at={2600} every={160} hl={t > 5000 && t < 11000 ? [0] : t > 8000 ? [9] : []} />
            ) : (
              <CodeLines lines={SCRIPT_B} t={t} at={17200} every={170} hl={t > 22500 ? [2, 8] : [5, 6, 7, 8]} />
            )}
          </div>
        </div>
      </AppWindow>
      <AppWindow x={840} y={60} w={390} h={540} url={LANDING} style={rise(inn(t, 8000, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: 20, background: "#faf8ff", color: INK }}>
          <b style={{ fontSize: 12, letterSpacing: ".14em", color: KORA_C }}>KORA</b>
          <h3 style={{ margin: "12px 0 8px", fontSize: 25, lineHeight: 1.08, letterSpacing: "-0.02em" }}>Tu entrevista en inglés, sin quedarte en blanco</h3>
          <p style={{ margin: 0, color: MUTED, fontSize: 13 }}>Primera clase gratis, 20 minutos, por videollamada.</p>
          <span style={{ display: "inline-block", marginTop: 14, padding: "10px 16px", borderRadius: 999, background: KORA_C, color: "#fff", fontWeight: 800, fontSize: 13 }}>Reservar mi clase gratis</span>
          <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 20px 50px rgba(0,0,0,.2)", fontSize: 12.5, border: t > 11500 && t < 17000 ? `2px solid ${KORA_ACC}` : "2px solid transparent", opacity: inn(t, 9000, 400) }}>
            Usamos cookies de marketing (píxel de Meta) para medir qué anuncios funcionan. Solo se activan si aceptas.
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              {["Rechazar", "Aceptar"].map((b) => (
                <span key={b} style={{ flex: 1, padding: "9px 0", textAlign: "center", borderRadius: 999, border: `2px solid ${INK}`, fontWeight: 800 }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={11800} until={16800} label="RGPD" style={{ left: 860, top: 320, bottom: "auto", width: 350 }}>
        Aceptar y Rechazar con el mismo peso. Sin aceptar, el píxel no se carga.
      </Rule>
      {t > 22500 && (
        <div style={{ ...panel, left: 120, top: 470, width: 620, padding: "14px 18px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 14, ...rise(inn(t, 22500, 400), 10) }}>
          <span style={{ color: MUTED }}>eventID</span> <b>9f1c2a7e-4b8d-4e1a-a3c6-2d5f0e7b91aa</b>
          <div style={{ fontFamily: "inherit", color: MUTED, fontSize: 12.5, marginTop: 6 }}>El mismo id viaja en el formulario (event_id) y en el píxel.</div>
        </div>
      )}
      <Keys t={t} at={5000} label="⌘ V" x={430} y={560} />
    </div>
  );
}

// ── 09 · API de conversiones con Stape ────────────────────
function Capi({ t }: SceneProps) {
  const connected = t > 15500;
  const merge = prog(t, 19500, 22500);
  const blocked = t < 6500;
  const node = (x: number, y: number, k: GlyphKind, label: string, sub: string, o = 1) => (
    <div style={{ position: "absolute", left: x, top: y, width: 150, padding: 10, borderRadius: 14, background: "#fff", color: INK, textAlign: "center", boxShadow: "0 14px 40px rgba(0,0,0,.3)", opacity: o }}>
      <div style={{ display: "grid", placeItems: "center" }}>
        <Glyph k={k} size={34} />
      </div>
      <b style={{ display: "block", fontSize: 13.5, marginTop: 4 }}>{label}</b>
      <small style={{ color: MUTED, fontSize: 11.5 }}>{sub}</small>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <svg style={{ position: "absolute", inset: 0 }} width="1280" height="720" aria-hidden>
        <path d="M200 190 C 330 120, 380 120, 470 160" stroke={blocked ? "#e4462f" : "rgba(255,255,255,.5)"} strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} />
        <path d="M200 260 C 260 330, 260 380, 200 420" stroke={t > 6500 ? "#7cc4ff" : "rgba(255,255,255,.15)"} strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} />
        <path d="M200 470 C 330 520, 420 330, 470 240" stroke={connected ? "#7cc4ff" : "rgba(255,255,255,.15)"} strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} />
      </svg>
      {node(60, 160, "code", "Navegador", "Píxel (con consentimiento)")}
      {node(60, 410, "stape", "Stape · CAPIG", "Servidor en la UE", inn(t, 6500, 500))}
      {node(470, 150, "events", "Meta", "Conjunto de datos Píxel Kora")}
      {blocked && (
        <div style={{ position: "absolute", left: 270, top: 90, padding: "6px 10px", borderRadius: 8, background: "#e4462f", color: "#fff", fontWeight: 800, fontSize: 13, ...pop(inn(t, 1200, 400)) }}>✕ Bloqueador · límites del navegador</div>
      )}
      <div style={{ position: "absolute", left: 235, top: 300, width: 360, ...rise(inn(t, 19000, 400), 10) }}>
        {(merge < 1 ? ["Navegador", "Servidor"] : ["Navegador + servidor"]).map((s, i) => (
          <div key={s} style={{ padding: "8px 12px", marginTop: 6, borderRadius: 8, background: "#fff", color: INK, fontSize: 13, whiteSpace: "nowrap", transform: `translateY(${merge < 1 ? (i === 0 ? merge * 20 : -merge * 20) : 0}px)` }}>
            <b>Lead</b> · {s} · <span style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>event_id 9f1c2a7e…</span>
          </div>
        ))}
        {merge >= 1 && <Tag tone="ok" style={{ marginTop: 10, fontSize: 13 }}>✓ 1 Lead · deduplicado</Tag>}
      </div>
      {t > 24000 && (
        <div style={{ position: "absolute", left: 60, top: 560, width: 470, padding: "12px 16px", borderRadius: 14, background: "#ffb547", color: INK, fontWeight: 700, fontSize: 15, ...rise(inn(t, 24000, 400), 8) }}>
          Rechaza las cookies → el píxel no se carga → Stape no recibe nada.
        </div>
      )}
      <AppWindow x={640} y={40} w={590} h={560} url={connected && t < 19000 ? "business.facebook.com · Autorizar" : "app.stape.io · Gateways"} style={rise(inn(t, 6500, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f6f8fb", color: INK, fontSize: 13, padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="stape" size={26} />
            <b style={{ fontSize: 16 }}>Create gateway</b>
          </div>
          <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
            {["Server GTM container", "Meta Conversions API Gateway", "Snapchat CAPI Gateway"].map((o, i) => (
              <div key={o} style={{ padding: "11px 12px", borderRadius: 8, background: "#fff", border: `2px solid ${i === 1 && t > 8200 ? "#0a7cc2" : "#dfe4ea"}`, fontWeight: i === 1 ? 800 : 500 }}>
                {o}
                {i === 1 && <span style={{ float: "right", color: "#0a7cc2", fontSize: 12 }}>10 $/píxel/mes</span>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, opacity: inn(t, 9200, 400) }}>
            <Field k="Nombre" w={150} v={typed("Kora CAPIG", t, 9600, 12)} />
            <Field k="Ubicación del servidor" w={150} v={t > 11200 ? <b>EU · Fráncfort</b> : "—"} />
          </div>
          <span style={{ display: "inline-block", marginTop: 14, padding: "9px 16px", borderRadius: 8, background: connected ? OK : "#0a7cc2", color: "#fff", fontWeight: 800 }}>{connected ? "✓ Connected to Meta" : "Connect to Meta"}</span>
          {t > 16500 && (
            <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: "#fff", border: "1px solid #dfe4ea", ...rise(inn(t, 16500, 400), 8) }}>
              <b>Kora CAPIG</b> <Tag tone="ok" style={{ marginLeft: 6 }}>● Running</Tag>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 6, marginTop: 10 }}>
                <span style={{ color: MUTED }}>Píxel conectado</span>
                <span>Píxel Kora · {PIXEL_ID}</span>
                <span style={{ color: MUTED }}>Plan</span>
                <span>Pay as you go · 7 días de prueba</span>
                <span style={{ color: MUTED }}>Eventos hoy</span>
                <span>{t > 20000 ? "PageView 212 · Lead 2" : "—"}</span>
              </div>
            </div>
          )}
          {t > 13500 && t < 19000 && (
            <div style={{ ...panel, left: 40, right: 40, top: 230, padding: 18, ...pop(inn(t, 13500, 400)) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Glyph k="events" size={24} />
                <b>Administrador de eventos</b>
              </div>
              <p style={{ fontSize: 13, color: "#3d3950", lineHeight: 1.45 }}>Stape quiere configurar la API de conversiones para el conjunto de datos <b>Píxel Kora</b> en la cuenta Kora (ejemplo).</p>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <span style={{ padding: "8px 14px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>Cancelar</span>
                <span style={{ padding: "8px 14px", borderRadius: 6, background: t > 15200 ? OK : FB, color: "#fff", fontWeight: 700 }}>Permitir</span>
              </div>
            </div>
          )}
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [6800, [1000, 500]],
          [8000, [900, 168]],
          [10800, [1000, 272]],
          [13000, [760, 320]],
          [14600, [1110, 400]],
          [17000, [1000, 520]],
        ]}
        clicks={[8200, 11000, 13200, 15200]}
        hidden={t > 18500}
      />
    </div>
  );
}

// ── 10 · Probar eventos ───────────────────────────────────
function ProbarEventos({ t }: SceneProps) {
  const pv = t > 6400;
  const lead = t > 11200;
  const accepted = t > 5600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={720} h={600} url="business.facebook.com/events_manager2 · Probar eventos" style={rise(inn(t, 0, 600), 30)}>
        <EventsShell crumb="Píxel Kora › Probar eventos">
          <div style={{ background: "#fff", borderRadius: 8, padding: 16, height: "100%" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
              {["Navegador", "Servidor"].map((x, i) => (
                <span key={x} style={{ padding: "6px 12px", borderRadius: 999, background: i === 0 ? "#e7f0ff" : "#f0f2f5", color: i === 0 ? FB : "#606770", fontWeight: 700, fontSize: 12 }}>
                  {x}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ flex: 1, padding: "8px 10px", borderRadius: 6, border: "1px solid #ccd0d5" }}>https://{LANDING}</span>
              <span style={{ padding: "8px 12px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>Abrir sitio web</span>
            </div>
            <small style={{ display: "block", marginTop: 14, color: "#606770" }}>Eventos recibidos</small>
            {[
              { k: "PageView", on: pv, at: 6400, note: "" },
              { k: "Lead", on: lead, at: 11200, note: "Deduplicado" },
            ].map((e) => (
              <div key={e.k} style={{ marginTop: 8, padding: "12px 14px", borderRadius: 8, border: "1px solid #dadde1", display: "grid", gridTemplateColumns: "100px 1fr auto", alignItems: "center", gap: 8, background: e.on && t < e.at + 2500 ? "#fff4dc" : "#fff", opacity: e.on ? 1 : 0.4 }}>
                <b>{e.k}</b>
                <span style={{ display: "flex", gap: 6 }}>
                  <Tag tone={e.on ? "ok" : "mute"}>Navegador ✓</Tag>
                  <Tag tone={e.on && t > e.at + 900 ? "ok" : "mute"}>Servidor {e.on && t > e.at + 900 ? "✓" : "…"}</Tag>
                </span>
                {e.note && e.on && t > e.at + 1600 ? <Tag tone="info">{e.note}</Tag> : <span />}
              </div>
            ))}
            {lead && t > 12600 && t < 15500 && (
              <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#f7f6fb", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, ...rise(inn(t, 12600, 400), 8) }}>
                event_id: 9f1c2a7e-4b8d-4e1a-a3c6-2d5f0e7b91aa
                <br />
                content_name: clase-prueba-20min
                <br />
                origen: navegador + servidor (Stape) → 1 evento
              </div>
            )}
            {t > 15500 && (
              <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#fdecea", color: "#5a2420", lineHeight: 1.45, ...rise(inn(t, 15500, 400), 8) }}>
                <b>¿No llega?</b> 1) PIXEL_ID correcto en script.js. 2) Has pulsado «Aceptar» en el banner. 3) Has vuelto a subir la carpeta. 4) Pixel Helper sin errores.
              </div>
            )}
          </div>
        </EventsShell>
      </AppWindow>
      <AppWindow x={800} y={60} w={430} h={540} url={LANDING} style={rise(inn(t, 3000, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: 22, background: "#faf8ff", color: INK }}>
          <b style={{ fontSize: 12, letterSpacing: ".14em", color: KORA_C }}>KORA</b>
          <h3 style={{ margin: "10px 0 6px", fontSize: 24, lineHeight: 1.1 }}>Reserva tu clase de prueba</h3>
          <div style={{ marginTop: 12, display: "grid", gap: 9, fontSize: 14 }}>
            <div style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>{typed("Alex", t, 7600, 10) || <span style={{ color: "#aaa" }}>Nombre</span>}</div>
            <div style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>{typed("alex@correo.test", t, 8300, 22) || <span style={{ color: "#aaa" }}>Email</span>}</div>
            <div style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>{typed("Product Designer", t, 9200, 22) || <span style={{ color: "#aaa" }}>Puesto al que aspiras</span>}</div>
            <label style={{ display: "flex", gap: 8, fontSize: 12, alignItems: "flex-start" }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${KORA_C}`, background: t > 10200 ? KORA_C : "#fff", flex: "none" }} />
              He leído la política de privacidad y acepto que Kora me escriba.
            </label>
            <span style={{ padding: "11px", borderRadius: 999, background: lead ? OK : KORA_C, color: "#fff", fontWeight: 800, textAlign: "center" }}>{lead ? "¡Hecho! Te escribimos hoy" : "Reservar mi clase gratis"}</span>
          </div>
          {!accepted && (
            <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, padding: 12, borderRadius: 14, background: "#fff", boxShadow: "0 20px 50px rgba(0,0,0,.2)", fontSize: 12, opacity: inn(t, 3600, 300) }}>
              Usamos cookies de marketing (píxel de Meta)…
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {["Rechazar", "Aceptar"].map((b) => (
                  <span key={b} style={{ flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 999, border: `2px solid ${INK}`, fontWeight: 800 }}>
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [1200, [500, 300]],
          [2600, [640, 205]],
          [4800, [1110, 555]],
          [7200, [1000, 205]],
          [8000, [1000, 248]],
          [9000, [1000, 292]],
          [10000, [835, 335]],
          [10800, [1010, 375]],
        ]}
        clicks={[2800, 5300, 7400, 8100, 9100, 10200, 11000]}
      />
      <Turn t={t} at={20500} min={9} />
    </div>
  );
}

// ── 11 · Canva ────────────────────────────────────────────
function CanvaScene({ t }: SceneProps) {
  const built = prog(t, 6500, 16500);
  const resized = t > 18500;
  const zones = inn(t, 22500, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={resized ? "canva.com/design · Historia 1080 × 1920" : "canva.com/design · 1080 × 1350 px"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#ebecf0", color: INK }}>
          <nav style={{ width: 70, background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 16, padding: "14px 0", justifyItems: "center", fontSize: 10.5, color: MUTED }}>
            {["Diseño", "Elementos", "Texto", "Marca", "Subidos"].map((x, i) => (
              <span key={x} style={{ display: "grid", justifyItems: "center", gap: 4, color: (i === 2 && t > 11000 && t < 14000) || (i === 1 && t > 14000 && t < 17000) || (i === 3 && t > 6500 && t < 11000) ? "#7d2ae8" : MUTED }}>
                <i style={{ width: 22, height: 22, borderRadius: 6, background: "#f1f0f6" }} />
                {x}
              </span>
            ))}
          </nav>
          <aside style={{ width: 260, background: "#fff", borderRight: `1px solid ${LINE}`, padding: 14, fontSize: 13 }}>
            {t < 6500 ? (
              <>
                <b>Crear un diseño</b>
                <div style={{ marginTop: 10, padding: 10, borderRadius: 8, background: "#f4f4f7" }}>
                  Tamaño personalizado
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    <span style={{ flex: 1, padding: "6px 8px", borderRadius: 6, background: "#fff", border: "1px solid #ddd" }}>{typed("1080", t, 1800, 10) || "Ancho"}</span>
                    <span style={{ flex: 1, padding: "6px 8px", borderRadius: 6, background: "#fff", border: "1px solid #ddd" }}>{typed("1350", t, 2800, 10) || "Alto"}</span>
                    <span style={{ padding: "6px 6px", color: MUTED }}>px</span>
                  </div>
                </div>
                <small style={{ display: "block", marginTop: 10, color: MUTED }}>4:5 ocupa un 25 % más de pantalla que el 1:1 en el feed del móvil.</small>
              </>
            ) : (
              <>
                <b>Kit de marca · Kora</b>
                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  {[KORA_C, "#5b2fd1", KORA_ACC, "#ffffff"].map((c) => (
                    <i key={c} style={{ width: 30, height: 30, borderRadius: 6, background: c, border: "1px solid #ddd" }} />
                  ))}
                </div>
                <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
                  {["Título · 64 pt · ExtraBold", "Etiqueta · 26 pt", "Logo pequeño · esquina"].map((x, i) => (
                    <span key={x} style={{ padding: "9px 10px", borderRadius: 8, background: "#f4f4f7", fontWeight: i === 0 ? 800 : 500, opacity: inn(t, 7000 + i * 400, 300) }}>
                      {x}
                    </span>
                  ))}
                </div>
                {t > 17000 && (
                  <div style={{ marginTop: 14, padding: 12, borderRadius: 10, border: "2px solid #7d2ae8", ...pop(inn(t, 17000, 400)) }}>
                    <b>Cambiar tamaño</b> <Tag tone="info">Pro</Tag>
                    {["Publicación de Instagram (4:5)", "Historia de Instagram 1080 × 1920"].map((x, i) => (
                      <div key={x} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                        <span style={{ width: 16, height: 16, borderRadius: 4, border: "2px solid #7d2ae8", background: i === 1 && t > 17800 ? "#7d2ae8" : "#fff" }} />
                        {x}
                      </div>
                    ))}
                    <span style={{ display: "inline-block", marginTop: 10, padding: "6px 12px", borderRadius: 6, background: "#7d2ae8", color: "#fff", fontWeight: 700 }}>Copiar y cambiar tamaño</span>
                  </div>
                )}
              </>
            )}
          </aside>
          <div style={{ flex: 1, display: "grid", placeItems: "center", position: "relative" }}>
            {!resized ? (
              <div style={{ position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,.15)", opacity: t > 3600 ? 1 : 0.3 }}>
                <KoraAd w={380} built={built} />
                {t > 11000 && t < 14000 && <div style={{ position: "absolute", left: 18, top: 28, width: 260, height: 96, border: "2px solid #7d2ae8", borderRadius: 3 }} />}
              </div>
            ) : (
              <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
                <KoraAd w={230} style={{ boxShadow: "0 10px 30px rgba(0,0,0,.15)", opacity: 0.6 }} />
                <div style={{ position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}>
                  <KoraAd w={260} fmt="9:16" built={prog(t, 18500, 21000)} />
                  <SafeZones w={260} o={zones} />
                </div>
              </div>
            )}
            <span style={{ position: "absolute", top: 12, right: 14, padding: "7px 14px", borderRadius: 8, background: "#7d2ae8", color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Compartir · Descargar PNG</span>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={6800} until={11000} label="Ángulo 1" style={{ left: 80, bottom: 110 }}>
        Miedo a quedarse en blanco. Una idea por anuncio.
      </Rule>
      <Rule t={t} at={11500} until={16800} label="La jerarquía" style={{ left: 80, bottom: 110 }}>
        Titular arriba · persona en el centro · oferta en etiqueta.
      </Rule>
      <Cursor
        t={t}
        path={[
          [800, [400, 400]],
          [1600, [215, 200]],
          [2600, [300, 200]],
          [6800, [100, 230]],
          [11200, [600, 200]],
          [17400, [215, 520]],
          [17800, [215, 520]],
          [18300, [300, 580]],
        ]}
        clicks={[1700, 2700, 3600, 11200, 17800, 18300]}
        hidden={t > 20000}
      />
    </div>
  );
}

// ── 12 · Brief creativo y matriz ──────────────────────────
function Matriz({ t }: SceneProps) {
  const rows = [
    { name: NAMES.ads[0], hook: "¿Te quedas en blanco cuando la entrevista pasa al inglés?", fmt: "Imagen 4:5 + 9:16", cta: "Registrarte", at: 5000 },
    { name: NAMES.ads[1], hook: "Así suena una entrevista real con una empresa remota", fmt: "Vídeo 9:16 · 18 s", cta: "Reservar", at: 7200 },
    { name: NAMES.ads[2], hook: "¿Entrevista esta semana? 20 minutos gratis", fmt: "Imagen 4:5 + 9:16", cta: "Más información", at: 9400 },
  ];
  const checks = ["Sin atributos personales («Sabemos que suspendiste…»)", "Sin promesas garantizadas ni cifras sin prueba", "La landing cumple lo que promete el anuncio", "Categoría especial: no aplica (formación)"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="kora-brief-creativo-matriz.docx" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#e9ebf0", display: "flex", justifyContent: "center", padding: "18px 0", overflow: "hidden" }}>
          <div style={{ width: 1000, background: "#fff", padding: "22px 30px", color: INK, boxShadow: "0 4px 20px rgba(0,0,0,.1)", fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k="word" size={26} />
              <b style={{ fontSize: 20, color: "#2c2370" }}>4. Matriz de pruebas (3 ángulos × 2 formatos)</b>
            </div>
            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "300px 1fr 150px 120px", border: `1px solid ${LINE}`, borderRadius: 6, overflow: "hidden" }}>
              {["Nombre del anuncio", "Gancho", "Formato", "Botón"].map((h) => (
                <b key={h} style={{ padding: "8px 10px", background: "#2c2370", color: "#fff", fontSize: 12.5 }}>
                  {h}
                </b>
              ))}
              {rows.map((r) => {
                const on = t >= r.at;
                const nameOn = t > 11500 + rows.indexOf(r) * 600;
                return [
                  <span key={`${r.name}n`} style={{ padding: "10px", borderTop: `1px solid ${LINE}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.5, background: nameOn && t < 17000 ? "#eef0ff" : "#fff", color: nameOn ? INK : "#bbb" }}>
                    {nameOn ? r.name : "=Nombres_UTM!F…"}
                  </span>,
                  <span key={`${r.name}h`} style={{ padding: "10px", borderTop: `1px solid ${LINE}`, opacity: on ? 1 : 0.2, background: on && t < r.at + 2200 ? "#fff4dc" : "#fff" }}>
                    {r.hook}
                  </span>,
                  <span key={`${r.name}f`} style={{ padding: "10px", borderTop: `1px solid ${LINE}`, opacity: on ? 1 : 0.2 }}>
                    {r.fmt}
                  </span>,
                  <span key={`${r.name}c`} style={{ padding: "10px", borderTop: `1px solid ${LINE}`, opacity: on ? 1 : 0.2 }}>
                    {r.cta}
                  </span>,
                ];
              })}
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ ...pop(inn(t, 5400 + i * 2200, 400)) }}>
                  <KoraAd w={168} angle={i} />
                </div>
              ))}
              <div style={{ flex: 1, marginLeft: 10, opacity: inn(t, 17000, 400) }}>
                <b style={{ fontSize: 15, color: "#2c2370" }}>5. Revisión de políticas antes de subir</b>
                {checks.map((c, i) => {
                  const done = t > 17600 + i * 700;
                  return (
                    <div key={c} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 7 }}>
                      <span style={{ width: 18, height: 18, borderRadius: 5, background: done ? OK : "#fff", border: `2px solid ${done ? OK : "#cfcbe3"}`, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800, flex: "none" }}>{done ? "✓" : ""}</span>
                      {c}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Turn t={t} at={21000} min={9} />
    </div>
  );
}

// ── 13 · La campaña ───────────────────────────────────────
function Campana({ t }: SceneProps) {
  const objs = ["Reconocimiento", "Tráfico", "Interacción", "Clientes potenciales", "Promoción de la app", "Ventas"];
  const pick = t > 2600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com" style={rise(inn(t, 0, 600), 30)}>
        {t < 9800 ? (
          <AdsShell right={<span style={{ padding: "7px 16px", borderRadius: 6, background: FB_GREEN, color: "#fff", fontWeight: 700 }}>＋ Crear</span>}>
            <div style={{ padding: 30, color: "#606770", textAlign: "center" }}>Todavía no tienes campañas.</div>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.3)", display: "grid", placeItems: "center", opacity: inn(t, 900, 300) }}>
              <div style={{ ...panel, position: "relative", width: 700, padding: 22, ...pop(inn(t, 900, 400)) }}>
                {t < 5000 ? (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <b style={{ fontSize: 17 }}>Elige un objetivo de campaña</b>
                      <div style={{ marginTop: 10, display: "grid", gap: 4 }}>
                        {objs.map((o) => {
                          const sel = o === "Clientes potenciales" && pick;
                          return (
                            <div key={o} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, background: sel ? "#e7f0ff" : undefined, fontWeight: sel ? 700 : 500 }}>
                              <span style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${sel ? FB : "#bcc0c4"}`, boxShadow: sel ? `inset 0 0 0 3px #fff, inset 0 0 0 8px ${FB}` : undefined }} />
                              {o}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div style={{ padding: 14, borderRadius: 10, background: "#f7f8fa", opacity: pick ? 1 : 0.3 }}>
                      <b>Clientes potenciales</b>
                      <p style={{ fontSize: 13, color: "#606770", lineHeight: 1.45 }}>Consigue contactos: formularios instantáneos, mensajes, llamadas o registros en tu sitio web.</p>
                      <small style={{ color: "#606770" }}>Encaja con: el formulario de tu landing.</small>
                    </div>
                  </div>
                ) : (
                  <div>
                    <b style={{ fontSize: 17 }}>Configuración de la campaña</b>
                    {[
                      { k: "Campaña Advantage+ de clientes potenciales", d: "Presupuesto, público y ubicaciones automáticos. Recomendado con poco presupuesto." },
                      { k: "Campaña de clientes potenciales manual", d: "Tú decides cada ajuste." },
                    ].map((o, i) => {
                      const sel = i === 0 && t > 6000;
                      return (
                        <div key={o.k} style={{ marginTop: 10, padding: 12, borderRadius: 8, border: `2px solid ${sel ? FB : "#dadde1"}`, background: sel ? "#e7f0ff" : "#fff" }}>
                          <b>{o.k}</b>
                          <div style={{ color: "#606770", fontSize: 12.5, marginTop: 3 }}>{o.d}</div>
                        </div>
                      );
                    })}
                    <div style={{ textAlign: "right", marginTop: 12 }}>
                      <span style={{ padding: "8px 16px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>Continuar</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </AdsShell>
        ) : (
          <Editor t={t} level={0}>
            <Section title="Nombre de la campaña" on={t < 15000}>
              <Field
                k="Nombre"
                v={
                  <b style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5 }}>
                    {typed(NAMES.campaign, t, 10600, 20)}
                    {t < 13000 && <Caret t={t} color={FB} />}
                  </b>
                }
              />
            </Section>
            <Section title="Categorías especiales de anuncios" on={t > 15000 && t < 19800}>
              <div style={{ color: "#606770" }}>Declara si tus anuncios tratan de crédito, empleo, vivienda o temas sociales, electorales o políticos.</div>
              <Field k="Categorías" v={<span style={{ color: "#606770" }}>Ninguna (Kora vende formación)</span>} />
            </Section>
            <Section title="Presupuesto de la campaña Advantage+" on={t > 19800}>
              <Field k="Presupuesto" v={<span>Diario · <b>{typed("15,00 €", t, 20600, 8)}</b></span>} />
              <Field k="Estrategia de puja" v="Volumen más alto" />
            </Section>
            <Section title="Configuración Advantage+">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Toggle on />
                <span>Activada: público, ubicaciones y presupuesto los optimiza Meta.</span>
              </div>
            </Section>
          </Editor>
        )}
      </AppWindow>
      <Toast t={t} at={11000} until={13500} x={820} y={560}>
        ⧉ Copiado de Nombres_UTM!F4
      </Toast>
      <Cursor
        t={t}
        path={[
          [300, [700, 500]],
          [800, [1150, 75]],
          [2200, [440, 268]],
          [5600, [560, 268]],
          [8200, [920, 470]],
          [10200, [700, 160]],
          [15400, [700, 280]],
          [20200, [700, 380]],
        ]}
        clicks={[900, 2600, 6000, 8400, 10400, 20500]}
      />
    </div>
  );
}

// ── 14 · El conjunto de anuncios ──────────────────────────
function Conjunto({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [10000, 0],
    [11000, 190],
    [15500, 190],
    [16500, 380],
    [21000, 380],
    [22000, 470],
  ]);
  const age = [Math.round(track(t, [[17000, 18], [18500, 25]])), Math.round(track(t, [[17000, 65], [18500, 45]]))];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com · Editar conjunto de anuncios">
        <Editor t={t} level={1}>
          <div style={{ transform: `translateY(${-scroll}px)`, maxWidth: 600 }}>
            <Section title="Conversión" on={t < 10500}>
              <Field k="Ubicación de la conversión" v={t > 1600 ? <b>Sitio web</b> : "—"} />
              <Field k="Objetivo de rendimiento" v="Maximizar el número de conversiones" />
              <Field k="Conjunto de datos" v={t > 5600 ? <b>Píxel Kora · {PIXEL_ID}</b> : "—"} />
              <Field k="Evento de conversión" v={t > 7600 ? <b>Cliente potencial</b> : "—"} />
            </Section>
            <Section title="Presupuesto y calendario" on={t > 10500 && t < 16000}>
              <Field k="Presupuesto" v="Presupuesto de campaña: 15,00 € diario" />
              <Field k="Fecha de inicio" v="7 dic 2026 · 00:00" />
              <Field k="Fecha de finalización" v={t > 12200 ? <b>20 dic 2026 · 23:59</b> : "Sin fecha de finalización"} />
              <div style={{ marginTop: 8, color: "#0b7a6b", fontWeight: 700, opacity: inn(t, 13500, 400) }}>Gasto máximo: 210 € (15 € × 14 días)</div>
            </Section>
            <Section title="Público · Advantage+" on={t > 16000 && t < 21500}>
              <Field k="Ubicaciones" v={<b>España</b>} />
              <Field k="Edad mínima" v="18" />
              <Field k="Sugerencia de público" v={<b>{age[0]} – {age[1]} · Todos los géneros</b>} />
              <div style={{ marginTop: 8, color: "#606770" }}>Meta puede ir más allá de la sugerencia si encuentra leads más baratos.</div>
            </Section>
            <Section title="Ubicaciones" on={t > 21500 && t < 24500}>
              <Field k="Ubicaciones Advantage+" v={<b>Activadas (recomendado)</b>} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {["Feed", "Stories", "Reels", "Explorar"].map((p, i) => (
                  <Tag key={p} tone="info" style={pop(inn(t, 22000 + i * 250, 300))}>
                    {p}
                  </Tag>
                ))}
              </div>
            </Section>
            <Section title="Transparencia de la UE (DSA)" on={t > 24500}>
              <Field k="Beneficiario" v={typed("Kora Formación S.L. (ejemplo)", t, 25000, 26)} />
              <Field k="Pagador" v={t > 26800 ? "El mismo que el beneficiario" : ""} />
            </Section>
          </div>
        </Editor>
      </AppWindow>
      <div style={{ ...panel, left: 960, top: 110, width: 230, padding: 16, ...rise(inn(t, 16500, 500), 12) }}>
        <small style={{ color: "#606770" }}>Tamaño estimado del público</small>
        <div style={{ height: 10, borderRadius: 5, marginTop: 10, background: "linear-gradient(90deg,#e4462f,#ffb547,#42b72a)", position: "relative" }}>
          <i style={{ position: "absolute", top: -4, left: `${track(t, [[17000, 40], [18800, 72]])}%`, width: 4, height: 18, background: INK, borderRadius: 2 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#606770", marginTop: 4 }}>
          <span>Específico</span>
          <span>Amplio</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 13 }}>
          <b>14,2 M – 16,7 M</b> personas
        </div>
      </div>
      <div style={{ ...panel, left: 960, top: 290, width: 230, padding: 16, ...rise(inn(t, 13000, 500), 12) }}>
        <small style={{ color: "#606770" }}>Resultados diarios estimados</small>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>1 – 3</div>
        <small style={{ color: "#606770" }}>clientes potenciales · estimación de Meta, no garantía</small>
      </div>
      <div style={{ ...panel, left: 960, top: 440, width: 230, padding: 16, ...rise(inn(t, 8000, 500), 12) }}>
        <small style={{ color: "#606770" }}>Evento seleccionado</small>
        <div style={{ fontSize: 16, fontWeight: 800, marginTop: 4 }}>Cliente potencial</div>
        <Tag tone="ok" style={{ marginTop: 6 }}>● Activo · 2 eventos en 24 h</Tag>
        <small style={{ display: "block", marginTop: 6, color: "#606770" }}>Los de tu prueba en «Probar eventos».</small>
      </div>
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [1400, [700, 140]],
          [5200, [700, 215]],
          [7200, [700, 250]],
          [11800, [700, 210]],
          [17200, [700, 220]],
          [24800, [745, 330]],
        ]}
        clicks={[1600, 5600, 7600, 12200, 18000, 25000]}
      />
    </div>
  );
}

// ── 15 · El anuncio ───────────────────────────────────────
function Anuncio({ t }: SceneProps) {
  const prim = typed(AD_COPY.primary, t, 10400, 34);
  const url = typed(`https://${LANDING}`, t, 17000, 26);
  const params = typed(URL_PARAMS, t, 18600, 40);
  const scroll = track(t, [
    [0, 0],
    [9800, 0],
    [10600, 150],
    [16200, 150],
    [17000, 330],
    [23000, 330],
    [24000, 500],
  ]);
  const enh = ["Mejoras visuales (brillo y contraste)", "Expandir imagen", "Añadir música", "Mejoras de texto", "Superposiciones de texto"];
  const offAt = (i: number) => 24600 + i * 700;
  const reel = t > 7200 && t < 10000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com · Editar anuncio">
        <Editor t={t} level={2} publish>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ flex: 1, minWidth: 0, transform: `translateY(${-scroll}px)` }}>
              <Section title="Identidad" on={t < 4500}>
                <Field k="Página de Facebook" w={150} v={<b>Kora (ejemplo)</b>} />
                <Field k="Cuenta de Instagram" w={150} v={<b>@kora.ejemplo</b>} />
              </Section>
              <Section title="Contenido multimedia" on={t > 4500 && t < 10000}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={pop(inn(t, 5200, 400))}>
                    <KoraAd w={60} />
                  </div>
                  <div style={pop(inn(t, 6400, 400))}>
                    <KoraAd w={42} fmt="9:16" />
                  </div>
                  <small style={{ color: "#606770" }}>4:5 · feed &nbsp;|&nbsp; 9:16 · stories y reels</small>
                </div>
              </Section>
              <Section title="Texto principal · 1 de 3" on={t > 10000 && t < 16500}>
                <div style={{ minHeight: 40, padding: "6px 10px", borderRadius: 6, border: "1px solid #ccd0d5", lineHeight: 1.35, fontSize: 12.5 }}>
                  {prim}
                  {t > 10400 && !typingDone(AD_COPY.primary, t, 10400, 34) && <Caret t={t} color={FB} />}
                </div>
                <small style={{ color: "#606770" }}>{prim.length} caracteres · lo importante, en los primeros 125</small>
                <div style={{ marginTop: 6, color: FB, fontWeight: 700, opacity: inn(t, 14500, 300) }}>＋ Añadir opción de texto (2 variaciones más)</div>
                <Field k="Titular" w={110} v={t > 13500 ? AD_COPY.headline : ""} />
                <Field k="Botón" w={110} v={t > 14200 ? <b>{AD_COPY.cta}</b> : "Más información"} />
              </Section>
              <Section title="Destino" on={t > 16500 && t < 23500}>
                <Field k="URL del sitio web" w={140} v={url} />
                <div style={{ marginTop: 6 }}>
                  <span style={{ color: "#606770" }}>Parámetros de URL</span>
                  <div style={{ marginTop: 4, padding: "6px 10px", borderRadius: 6, border: `1px solid ${t > 18600 && t < 23500 ? FB : "#ccd0d5"}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11, lineHeight: 1.4, wordBreak: "break-all", minHeight: 44 }}>{params}</div>
                </div>
              </Section>
              <Section title="Mejoras creativas de Advantage+" on={t > 23500}>
                {enh.map((e, i) => (
                  <div key={e} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                    <Toggle on={i === 0 ? true : t < offAt(i)} />
                    <span>{e}</span>
                  </div>
                ))}
              </Section>
            </div>
            <div style={{ width: 230, flex: "none" }}>
              <small style={{ color: "#606770" }}>Vista previa · {reel ? "Reels" : "Feed de Instagram"}</small>
              <div style={{ marginTop: 6, borderRadius: 12, overflow: "hidden", background: "#fff", border: "1px solid #dadde1" }}>
                {reel ? (
                  <div style={{ position: "relative", display: "grid", placeItems: "center", background: "#111" }}>
                    <KoraAd w={228} fmt="9:16" style={{ transform: "scale(.82)", margin: "-36px 0" }} />
                  </div>
                ) : (
                  <div style={{ fontSize: 10.5 }}>
                    <div style={{ padding: "7px 9px" }}>
                      <b>kora.ejemplo</b> · <span style={{ color: MUTED }}>Publicidad</span>
                    </div>
                    <KoraAd w={228} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f3f2f8", gap: 6 }}>
                      <b>{t > 13500 ? AD_COPY.headline : "Titular"}</b>
                      <span style={{ padding: "3px 7px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700, whiteSpace: "nowrap" }}>{t > 14200 ? AD_COPY.cta : "Más información"}</span>
                    </div>
                    <div style={{ padding: "6px 9px", lineHeight: 1.3 }}>{prim.slice(0, 80) || "…"}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Editor>
      </AppWindow>
      <Rule t={t} at={19500} until={23300} label="Dinámicos" style={{ left: 80, bottom: 110 }}>
        {"{{campaign.name}} · {{adset.name}} · {{ad.name}}"} los rellena Meta.
      </Rule>
    </div>
  );
}

// ── 16 · Publicar ─────────────────────────────────────────
function Publicar({ t }: SceneProps) {
  const status = t < 5000 ? "Borrador" : t < 10500 ? "En revisión" : "Activo";
  const tone = status === "Activo" ? "ok" : status === "En revisión" ? "warn" : "mute";
  const dup = (i: number) => t > 1200 + i * 1400;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com · Anuncios">
        <AdsShell tab="Anuncios" right={t < 5000 ? <span style={{ padding: "7px 16px", borderRadius: 6, background: FB_GREEN, color: "#fff", fontWeight: 700 }}>Publicar</span> : undefined}>
          <Grid
            cols={[
              { h: "Anuncio", w: 330 },
              { h: "Entrega", w: 170 },
              { h: "Conjunto", w: 250 },
              { h: "Importe gastado", w: 140, align: "right" },
              { h: "Resultados", w: 110, align: "right" },
            ]}
            rows={NAMES.ads
              .filter((_, i) => i === 0 || dup(i))
              .map((n) => [
                <b key="n" style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.5 }}>{n}</b>,
                <Tag key="s" tone={tone}>● {status}{status === "Activo" && t > 11500 ? " · Aprendizaje" : ""}</Tag>,
                <span key="c" style={{ fontSize: 11.5 }}>{NAMES.adset}</span>,
                status === "Activo" ? eur(track(t, [[11000, 0], [16000, 1.84]])) : "0,00 €",
                "—",
              ])}
            t={t}
            at={-1000}
            rowH={50}
            font={13}
          />
          {t > 1200 && t < 5000 && (
            <div style={{ margin: 16, padding: 12, borderRadius: 10, background: "#f7f8fa", ...rise(inn(t, 1200, 300), 6) }}>
              <b>Duplicar</b> → cambia el contenido multimedia, el texto y el nombre (columna F de Nombres_UTM).
            </div>
          )}
          {t > 5000 && t < 10500 && (
            <div style={{ margin: 16, padding: 14, borderRadius: 10, background: "#fff8e6", fontSize: 14, ...rise(inn(t, 5200, 400), 8) }}>
              <b>Tus anuncios se están revisando.</b> Meta comprueba que cumplen sus normas de publicidad. La mayoría se revisa en menos de 24 horas.
            </div>
          )}
          {t > 11500 && (
            <div style={{ margin: 16, display: "flex", gap: 12, ...rise(inn(t, 11500, 500), 10) }}>
              {[
                ["Presupuesto", "15 € al día"],
                ["Finaliza", "20/12/2026"],
                ["Gasto máximo", "210 €"],
                ["Entrega", "Aprendizaje"],
              ].map(([k, v]) => (
                <div key={k} style={{ flex: 1, padding: 14, borderRadius: 10, background: "#f1fbf8", border: "1px solid #bfe7dd" }}>
                  <small style={{ color: "#0b7a6b", fontWeight: 700 }}>{k}</small>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{v}</div>
                </div>
              ))}
            </div>
          )}
        </AdsShell>
      </AppWindow>
      <Toast t={t} at={5000} until={7000} x={500} y={560} tone="ok">
        ✓ Publicado · 3 anuncios
      </Toast>
      <Rule t={t} at={12500} until={16300} label="No toques" style={{ right: 80, left: "auto", bottom: 120, width: 380 }}>
        Presupuesto, público o evento: cada cambio grande reinicia el aprendizaje.
      </Rule>
      <Turn t={t} at={16500} min={10} />
    </div>
  );
}

// ── 17 · Reglas automatizadas ─────────────────────────────
function Reglas({ t }: SceneProps) {
  const rows: [string, ReactNode, number][] = [
    ["Aplicar regla a", "Todos los anuncios activos", 4500],
    ["Acción", <b key="a">Desactivar anuncios</b>, 6000],
    ["Condición 1", <span key="c1">Importe gastado <b>≥ {typed("26,28 €", t, 8000, 10)}</b></span>, 7500],
    ["Condición 2", <span key="c2">Resultados <b>= 0</b></span>, 9500],
    ["Intervalo de tiempo", "Tiempo máximo", 11500],
    ["Programación", "Continuamente", 12500],
    ["Notificación", "En Facebook y por correo electrónico", 13500],
    ["Nombre de la regla", <b key="n">Freno · gasto sin leads</b>, 14500],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={600} url="adsmanager.facebook.com · Reglas" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13.5, padding: 18 }}>
          <div style={{ ...panel, position: "relative", padding: 20 }}>
            <b style={{ fontSize: 18 }}>Crear regla</b>
            <div style={{ display: "grid", gap: 4, marginTop: 10 }}>
              {rows.map(([k, v, at]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 10, alignItems: "center", padding: "8px 10px", borderRadius: 8, background: t > at && t < at + 1800 ? "#e7f0ff" : "#fff", border: "1px solid #e4e6eb", opacity: 0.35 + inn(t, at, 400) * 0.65 }}>
                  <span style={{ color: "#606770" }}>{k}</span>
                  <span>{t > at ? v : "—"}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
              <span style={{ padding: "8px 14px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>Cancelar</span>
              <span style={{ padding: "8px 16px", borderRadius: 6, background: t > 16000 ? OK : FB, color: "#fff", fontWeight: 700 }}>{t > 16000 ? "✓ Creada" : "Crear"}</span>
            </div>
          </div>
          {t > 16500 && (
            <div style={{ ...panel, position: "relative", marginTop: 12, padding: "12px 16px", display: "grid", gridTemplateColumns: "1fr auto auto", gap: 14, alignItems: "center", ...rise(inn(t, 16500, 400), 8) }}>
              <b>Freno · gasto sin leads</b>
              <Tag tone="ok">● Activa</Tag>
              <small style={{ color: MUTED }}>Se aplica a 3 anuncios · revisión continua</small>
            </div>
          )}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 70, width: 330, padding: 18, ...rise(inn(t, 8500, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>DE DÓNDE SALE 26,28 €</small>
        <div style={{ fontSize: 15, marginTop: 8, lineHeight: 1.5 }}>
          2 × CPL objetivo
          <br />= 2 × {eur(K.cplTarget)}
          <br />= <b>26,28 €</b>
        </div>
        <small style={{ color: MUTED }}>Hoja Presupuesto, fila 16.</small>
      </div>
      {t > 17500 && (
        <div style={{ ...panel, left: 890, top: 290, width: 330, padding: 16, display: "flex", gap: 12, alignItems: "flex-start", ...rise(inn(t, 17500, 500), 14) }}>
          <Glyph k="ads" size={30} />
          <span>
            <b>Freno · gasto sin leads</b>
            <br />
            <small style={{ color: MUTED }}>Día 6 · 03:12 · desactivó 1 anuncio: KORA_OFERTA-DIRECTA_IMG (27,00 €, 0 resultados)</small>
          </span>
        </div>
      )}
      <Example style={{ left: 890, top: 450 }} />
    </div>
  );
}

// ── 18 · La lectura del día 7 ─────────────────────────────
const AD_ROWS = [
  { n: NAMES.ads[0], spend: 48, imp: 6900, clicks: 138, visits: 117, leads: 7 },
  { n: NAMES.ads[1], spend: 30, imp: 4300, clicks: 71, visits: 59, leads: 2 },
  { n: NAMES.ads[2], spend: 27, imp: 3000, clicks: 27, visits: 22, leads: 0 },
];
const DIAG = ["Ganador: mantener y escalar +20 %", "Revisa la landing: el mensaje no casa", "Cambia la creatividad: el gancho no engancha"];

function Metricas({ t }: SceneProps) {
  const inSheet = t > 6500;
  const cpm = (r: (typeof AD_ROWS)[number]) => eur((r.spend / r.imp) * 1000);
  const ctr = (r: (typeof AD_ROWS)[number]) => pct(r.clicks / r.imp);
  const conv = (r: (typeof AD_ROWS)[number]) => pct(r.leads / r.visits);
  const cpl = (r: (typeof AD_ROWS)[number]) => (r.leads ? eur(r.spend / r.leads) : "—");
  const diagAt = [11000, 16000, 22000];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={inSheet ? "kora-plan-medios-meta-ads.xlsx · Anuncios" : "adsmanager.facebook.com · Anuncios · Columnas: Leads · lectura diaria"} style={rise(inn(t, 0, 600), 30)}>
        {!inSheet ? (
          <AdsShell tab="Anuncios" right={<span style={{ padding: "6px 12px", borderRadius: 6, background: "#f0f2f5", fontWeight: 700 }}>Columnas: Leads · lectura diaria ▾</span>}>
            <Grid
              cols={[
                { h: "Anuncio", w: 290 },
                { h: "Importe gastado", w: 110, align: "right" },
                { h: "CPM", w: 80, align: "right" },
                { h: "CTR (enlace)", w: 100, align: "right" },
                { h: "CPC (enlace)", w: 100, align: "right" },
                { h: "Visitas a la pág.", w: 110, align: "right" },
                { h: "Clientes pot.", w: 100, align: "right" },
                { h: "Coste por CP", w: 110, align: "right" },
              ]}
              rows={AD_ROWS.map((r) => [<b key="n" style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11 }}>{r.n}</b>, eur(r.spend), cpm(r), ctr(r), eur(r.spend / r.clicks), String(r.visits), String(r.leads), cpl(r)])}
              t={t}
              at={800}
              every={300}
              rowH={46}
              font={12.5}
            />
            <div style={{ display: "grid", gridTemplateColumns: "290px 110px 80px 100px 100px 110px 100px 110px", fontSize: 12.5, fontWeight: 800, background: "#f7f8fa", height: 40, alignItems: "center", opacity: inn(t, 2000, 400) }}>
              <span style={{ padding: "0 10px" }}>Total · 3 anuncios</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{eur(K.d7.spend)}</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{eur(K.d7.cpm)}</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{pct(K.d7.ctr)}</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>0,44 €</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{K.d7.visits}</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{K.d7.leads}</span>
              <span style={{ textAlign: "right", padding: "0 10px" }}>{eur(K.d7.cpl)}</span>
            </div>
            <div style={{ display: "flex", gap: 10, margin: 16, opacity: inn(t, 2800, 400) }}>
              {["¿Gastó 2× CPL (26,28 €)?", "CTR del enlace ≥ 1 %", "Leads > 0", "Conv. landing ≥ 5 %", `CPL ≤ ${eur(K.cplTarget)}`].map((x, i) => (
                <div key={x} style={{ flex: 1, padding: "10px 12px", borderRadius: 10, background: "#f7f8fa", border: "1px solid #e4e6eb", ...rise(inn(t, 3000 + i * 300, 300), 6) }}>
                  <small style={{ color: FB, fontWeight: 800 }}>PASO {i + 1}</small>
                  <div style={{ fontWeight: 700, marginTop: 2 }}>{x}</div>
                </div>
              ))}
            </div>
          </AdsShell>
        ) : (
          <Sheet
            file="kora-plan-medios-meta-ads.xlsx"
            tabs={TABS}
            active="Anuncios"
            cols={[
              { h: "Anuncio", w: 300 },
              { h: "Gasto", w: 80, align: "right" },
              { h: "CTR enlace", w: 90, align: "right" },
              { h: "Conv. landing", w: 105, align: "right" },
              { h: "CPL", w: 80, align: "right" },
              { h: "Diagnóstico", w: 360 },
            ]}
            rows={AD_ROWS.map((r, i) => [
              { v: r.n, calc: true },
              { v: eur(r.spend), input: true },
              { v: ctr(r), calc: true, hl: i === 2 && t > 22000 },
              { v: conv(r), calc: true, hl: i === 1 && t > 16000 && t < 22000 },
              { v: cpl(r), calc: true, hl: i === 0 && t > 11000 && t < 16000 },
              { v: t > diagAt[i] ? <b style={{ color: i === 0 ? OK : i === 1 ? "#8a5a00" : BAD }}>{DIAG[i]}</b> : "", calc: true },
            ])}
            cellRef={t < 16000 ? "F2" : t < 22000 ? "F3" : "F4"}
            formula={'=IF(B2<Presupuesto!$B$16,"Esperar…",IF(C2<Supuestos!$B$12,"Cambia la creatividad…",IF(F2=0,"Pausar…",IF(D2<Supuestos!$B$13,"Revisa la landing…",…))))'}
            t={t}
            at={6800}
            every={300}
            rowH={44}
            font={13}
          />
        )}
      </AppWindow>
      {t > 11000 && (
        <div style={{ position: "absolute", left: 120, top: 400, display: "flex", gap: 14 }}>
          {[0, 1, 2].map((i) =>
            t > diagAt[i] ? (
              <div key={i} style={{ ...panel, position: "relative", width: 320, padding: 14, borderTop: `5px solid ${i === 0 ? OK : i === 1 ? WARN : BAD}`, ...pop(inn(t, diagAt[i], 400)) }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <KoraAd w={54} angle={i} />
                  <span>
                    <b style={{ fontSize: 14 }}>{["Miedo al bloqueo", "Simulacro real", "Oferta directa"][i]}</b>
                    <br />
                    <small style={{ color: MUTED }}>{[`7 leads · CPL ${eur(48 / 7)}`, `CTR ${ctr(AD_ROWS[1])} · conv. ${conv(AD_ROWS[1])}`, `CTR ${ctr(AD_ROWS[2])} · 0 leads`][i]}</small>
                  </span>
                </div>
              </div>
            ) : null,
          )}
        </div>
      )}
      <Example style={{ left: 120, top: 540 }} />
      <Turn t={t} at={26500} min={4} />
    </div>
  );
}

// ── 19 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          3 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        {
          at: 3500,
          title: "Leads contados dos veces",
          fix: "El mismo eventID en píxel y servidor",
          bad: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <Tag tone="bad">Lead · Navegador · 9</Tag>
              <Tag tone="bad">Lead · Servidor · 9</Tag>
              <small style={{ color: BAD, fontWeight: 700 }}>Meta cuenta 18 leads</small>
            </div>
          ),
          good: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <Tag tone="ok">Lead · 9 · deduplicado</Tag>
              <small style={{ color: OK, fontWeight: 700 }}>eventID: 9f1c2a7e…</small>
            </div>
          ),
        },
        {
          at: 9500,
          title: "Tocar la campaña cada día",
          fix: "Lecturas el día 3 y el día 7",
          bad: (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {["D1", "D2", "D3", "D4", "D5"].map((d) => (
                <Tag key={d} tone="bad">
                  {d} · editado
                </Tag>
              ))}
              <small style={{ color: BAD, fontWeight: 700 }}>Aprendizaje reiniciado ×5</small>
            </div>
          ),
          good: (
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {["D1", "D2", "D3", "D4", "D5", "D6", "D7"].map((d) => (
                <Tag key={d} tone={d === "D3" || d === "D7" ? "ok" : "mute"}>
                  {d}
                </Tag>
              ))}
            </div>
          ),
        },
        {
          at: 15000,
          title: "Texto tapado en reels",
          fix: "Dentro de la zona segura",
          bad: (
            <div style={{ position: "relative", margin: "0 auto" }}>
              <KoraAd w={76} fmt="9:16" unsafe />
              <SafeZones w={76} />
            </div>
          ),
          good: (
            <div style={{ position: "relative", margin: "0 auto" }}>
              <KoraAd w={76} fmt="9:16" />
              <SafeZones w={76} o={0.6} />
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 20 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 2500, k: "Campaña activa", v: "15 € al día · fin el 20/12 · tope 210 €" },
    { at: 7500, k: "Medición", v: "Lead deduplicado · píxel solo con consentimiento" },
    { at: 12500, k: "Freno y hoja", v: "Regla «gasto sin leads» · Seguimiento con el día 1" },
    { at: 17500, k: "Lecturas", v: "Día 3 y día 7 en el calendario" },
  ];
  const story = t > 7500 && t < 12500;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={130} y={56}>
        {story ? (
          <div style={{ position: "absolute", inset: 0, background: "#111", display: "grid", placeItems: "center" }}>
            <KoraAd w={276} fmt="9:16" />
          </div>
        ) : (
          <FeedAd t={t} />
        )}
      </Phone>
      <div style={{ ...panel, left: 520, top: 70, width: 640, padding: 24 }}>
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", color: "#5b4bf5" }}>COMPROBACIÓN FINAL</span>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {checks.map((c) => {
            const done = t > c.at + 900;
            return (
              <div key={c.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 14, border: `1px solid ${done ? "#bfe7dd" : LINE}`, background: done ? "#f1fbf8" : "#fff", ...rise(inn(t, c.at, 500), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, display: "grid", placeItems: "center", background: done ? OK : "#fff", border: `2px solid ${done ? OK : "#cfcbe3"}`, color: "#fff", fontWeight: 800, flex: "none" }}>{done ? "✓" : ""}</span>
                <span>
                  <b style={{ fontSize: 17 }}>{c.k}</b>
                  <br />
                  <small style={{ color: MUTED, fontSize: 13.5 }}>{c.v}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {t > 17800 && (
        <div style={{ ...panel, left: 520, top: 480, width: 640, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 17800, 500), 10) }}>
          <Glyph k="calendly" size={30} />
          <span>
            <b>Jueves 10 dic · 9:00 · Lectura día 3 · Kora</b>
            <br />
            <small style={{ color: MUTED }}>Ads Manager › Anuncios › Columnas «Leads · lectura diaria» → pestaña Anuncios</small>
          </span>
        </div>
      )}
      <Turn t={t} at={21500} min={3} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Campaña de leads activa, medida, con tope y freno"],
        ["Archivos", "Plan de medios, landing con RGPD, brief, playbook y prompts"],
        ["Checklist", "CPL, tope, consentimiento, API, dedup, UTM, DSA y freno"],
      ]}
      next="LinkedIn B2B: tus primeros 20 clientes potenciales"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  comparativa: Comparativa,
  cuentas: Cuentas,
  biblioteca: Biblioteca,
  numeros: Numeros,
  pixel: Pixel,
  consentimiento: Consentimiento,
  capi: Capi,
  "probar-eventos": ProbarEventos,
  canva: CanvaScene,
  matriz: Matriz,
  campana: Campana,
  conjunto: Conjunto,
  anuncio: Anuncio,
  publicar: Publicar,
  reglas: Reglas,
  metricas: Metricas,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};


// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Growth: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const WARN = "#ffb547";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

type GlyphKind =
  | "apollo"
  | "clay"
  | "sheets"
  | "hubspot"
  | "calendly"
  | "make"
  | "ads"
  | "events"
  | "canva"
  | "linkedin"
  | "navigator"
  | "chatgpt"
  | "beehiiv"
  | "mail"
  | "google"
  | "card"
  | "page"
  | "stape"
  | "library"
  | "birch"
  | "madgicx"
  | "figma"
  | "express"
  | "foreplay"
  | "atria"
  | "xlsx"
  | "word"
  | "code";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "apollo":
      return tile(
        "#1d1b3a",
        <>
          <circle cx="18" cy="18" r="9" fill="none" stroke="#ffd54a" strokeWidth="3" />
          <path d="M25 25l7 7" stroke="#ffd54a" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="18" cy="15.5" r="2.6" fill="#fff" />
          <path d="M13.6 22.4c1-2.3 2.6-3.3 4.4-3.3s3.4 1 4.4 3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "clay":
      return tile(
        "#fff1e2",
        <>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={8 + c * 8.4} y={9 + r * 8} width="7" height="6" rx="1.6" fill={c === 2 ? "#ff7a1a" : "#e8b98f"} />
            )),
          )}
        </>,
      );
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "hubspot":
      return tile(
        "#fff0ea",
        <>
          <rect x="8" y="10" width="24" height="20" rx="4" fill="#ff7a59" />
          <circle cx="16" cy="18" r="3.2" fill="#fff" />
          <path d="M11.5 26c1-2.6 2.6-3.6 4.5-3.6s3.5 1 4.5 3.6M23 16h6M23 20h6M23 24h4" stroke="#fff" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "calendly":
      return tile(
        "#e8f1ff",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#006bff" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#006bff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="24.5" r="3" fill="#006bff" />
        </>,
      );
    case "make":
      return tile(
        "#2a0d4d",
        <>
          <path d="M11 26L20 14L29 26" stroke="#c77dff" strokeWidth="2.4" fill="none" />
          <circle cx="11" cy="26" r="4" fill="#ff4fd8" />
          <circle cx="20" cy="14" r="4" fill="#a259ff" />
          <circle cx="29" cy="26" r="4" fill="#6d5dfc" />
        </>,
      );
    case "ads":
      return tile(
        "#e7f0ff",
        <>
          <path d="M9 22v-5l15-6v18l-15-6z" fill="#1877f2" />
          <rect x="10" y="22" width="5" height="8" rx="2" fill="#1877f2" />
          <path d="M28 15c2 1.4 2 8.6 0 10" stroke="#1877f2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "events":
      return tile(
        "#e7f0ff",
        <path d="M7 21h7l3-8 5 15 3-7h8" stroke="#1877f2" strokeWidth="2.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />,
      );
    case "canva":
      return tile(
        "#e3fbf8",
        <>
          <circle cx="20" cy="20" r="12" fill="#00c4cc" />
          <path d="M14 25c3-1 4-9 9-10 2.6-.5 3.6 1.4 2.8 3" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="25" r="2.2" fill="#7d2ae8" />
        </>,
      );
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill="#0a66c2" />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill="#0a66c2" />
          <circle cx="9" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
          <circle cx="31" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
        </>,
      );
    case "navigator":
      return tile(
        "#0b3b6f",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#8cc4ff" strokeWidth="2.2" />
          <path d="M20 11l3.4 9L20 29l-3.4-9z" fill="#fff" />
          <circle cx="20" cy="20" r="1.8" fill="#0b3b6f" />
        </>,
      );
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "beehiiv":
      return tile(
        "#fff6d6",
        <>
          <path d="M20 7l11 6.3v13.4L20 33 9 26.7V13.3z" fill="#ffcf33" />
          <path d="M13 17l7 5 7-5M13 17v9h14v-9" stroke="#2b2100" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={BAD} strokeWidth="2.4" />
        </>,
      );
    case "google":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
        </>,
      );
    case "card":
      return tile(
        "#f1effa",
        <>
          <rect x="7" y="12" width="26" height="17" rx="3" fill="#5b4bf5" />
          <path d="M7 17h26" stroke="#fff" strokeWidth="3" />
          <rect x="11" y="22" width="8" height="3" rx="1.5" fill="#fff" />
        </>,
      );
    case "stape":
      return tile(
        "#e9f7ff",
        <>
          <rect x="9" y="9" width="22" height="8" rx="2.5" fill="#0a7cc2" />
          <rect x="9" y="22" width="22" height="8" rx="2.5" fill="#0a7cc2" opacity=".6" />
          <circle cx="13" cy="13" r="1.6" fill="#fff" />
          <circle cx="13" cy="26" r="1.6" fill="#fff" />
          <path d="M24 13h4M24 26h4" stroke="#fff" strokeWidth="1.6" />
        </>,
      );
    case "library":
      return tile(
        "#e7f0ff",
        <>
          <rect x="8" y="9" width="7" height="22" rx="1.6" fill="#1877f2" />
          <rect x="17" y="9" width="7" height="22" rx="1.6" fill="#1877f2" opacity=".6" />
          <path d="M27 10l5 1.4-5.4 19.6-5-1.4z" fill="#1877f2" opacity=".85" />
        </>,
      );
    case "birch":
      return tile(
        "#eefbe9",
        <>
          <path d="M20 8v24" stroke="#2f7d32" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M20 16l-7-4M20 22l7-5M20 27l-6-3" stroke="#2f7d32" strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "madgicx":
      return tile("#f0ebff", <path d="M9 29V13l6 8 5-10 5 10 6-8v16" stroke="#6b3df5" strokeWidth="2.6" fill="none" strokeLinejoin="round" />);
    case "figma":
      return tile(
        "#f5f5f7",
        <>
          <circle cx="16" cy="12" r="4" fill="#f24e1e" />
          <circle cx="24" cy="12" r="4" fill="#ff7262" />
          <circle cx="16" cy="20" r="4" fill="#a259ff" />
          <circle cx="24" cy="20" r="4" fill="#1abcfe" />
          <circle cx="16" cy="28" r="4" fill="#0acf83" />
        </>,
      );
    case "express":
      return tile("#ffecec", <path d="M12 30L20 9l8 21M15 23h10" stroke="#e1251b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    case "foreplay":
      return tile(
        "#1b1b1f",
        <>
          <rect x="9" y="10" width="10" height="9" rx="2" fill="#fff" />
          <rect x="21" y="10" width="10" height="9" rx="2" fill="#7c7cff" />
          <rect x="9" y="21" width="10" height="9" rx="2" fill="#7c7cff" />
          <rect x="21" y="21" width="10" height="9" rx="2" fill="#fff" />
        </>,
      );
    case "atria":
      return tile(
        "#fff3e6",
        <>
          <path d="M20 8l11 22H9z" fill="none" stroke="#ff7a00" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="20" cy="23" r="3" fill="#ff7a00" />
        </>,
      );
    case "xlsx":
      return tile(
        "#e6f4ea",
        <>
          <rect x="9" y="8" width="22" height="24" rx="3" fill="#107c41" />
          <path d="M14 15l6 9M20 15l-6 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 15h5M23 20h5M23 25h5" stroke="#bfe6cd" strokeWidth="1.6" />
        </>,
      );
    case "word":
      return tile(
        "#e8f0fb",
        <>
          <rect x="9" y="8" width="22" height="24" rx="3" fill="#185abd" />
          <path d="M13 15l2.5 10 2.5-7 2.5 7 2.5-10" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "code":
      return tile("#1e1e2a", <path d="M15 14l-6 6 6 6M25 14l6 6-6 6M22 11l-4 18" stroke="#9ec5ff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    case "page":
      return tile(
        "#e7f0ff",
        <>
          <path d="M12 8v25" stroke="#1877f2" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 9h16l-3.5 5 3.5 5H12z" fill="#1877f2" />
        </>,
      );
  }
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ring = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#gr-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="gr-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffc2b3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Growth
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 54 : 64 }}>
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

type ToolCard = { k: GlyphKind; name: string; role: string; at: number; plan?: string; paid?: boolean };

/** Las herramientas del challenge, en fila y unidas por el flujo. */
function ToolsRow({ t, heading, tools }: { t: number; heading: ReactNode; tools: ToolCard[] }) {
  const gap = tools.length > 3 ? 140 : 200;
  const total = tools.length * 160 + (tools.length - 1) * gap;
  const x0 = (1280 - total) / 2;
  const flow = prog(t, tools[0].at + 400, tools[tools.length - 1].at + 1200);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d={`M${x0 + 80} 380 L${x0 + total - 80} 380`}
          stroke="rgba(255,180,160,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x, i) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x0 + i * (160 + gap), ...pop(inn(t, x.at, 600)) }}>
          <Glyph k={x.k} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small style={x.paid ? { background: "#fff4dc", color: "#8a5a00" } : undefined}>{x.plan ?? "Plan gratuito"}</small>
        </div>
      ))}
    </div>
  );
}

type Account = { k: GlyphKind; title: string; detail: string; at: number };

/** La lista de cuentas que hay que tener abiertas, marcándose una a una. */
function AccountsCard({ t, kicker, title, items, note }: { t: number; kicker: string; title: string; items: Account[]; note?: { at: number; text: ReactNode } }) {
  const path: [number, readonly [number, number]][] = [[1200, [900, 640]]];
  items.forEach((it, i) => {
    path.push([it.at - 300, [392, 268 + i * 88]]);
    path.push([it.at + 500, [392, 268 + i * 88]]);
  });
  path.push([items[items.length - 1].at + 1800, [700, 620]]);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ ...rise(inn(t, 0, 600), 30), top: items.length > 3 ? 70 : 120 }}>
        <span className="axr-vs__card-kicker">{kicker}</span>
        <h3>{title}</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph k={it.k} size={34} />
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      {note && (
        <div className="axr-vs__rule" style={{ left: 1010, top: 250, bottom: "auto", width: 240, ...pop(inn(t, note.at, 500)) }}>
          {note.text}
        </div>
      )}
      <Cursor t={t} path={path.map(([k, v]) => [k, [v[0], v[1] - (items.length > 3 ? 50 : 0)]] as const)} clicks={items.map((it) => it.at)} />
    </div>
  );
}

/** La píldora de «Tu turno». */
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** La nota amarilla con una regla corta. */
function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

/** Un bloc con filas que se teclean (brief, ICP, promesa…). */
function NoteCard({ t, title, sub, rows, starts, cps = 46, color = "#5b4bf5", keyWidth = 260, style }: { t: number; title: string; sub: string; rows: string; starts: number[]; cps?: number; color?: string; keyWidth?: number; style?: CSSProperties }) {
  const lines = rows.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  return (
    <div className="axr-vs__note" style={{ ...rise(inn(t, 0, 600), 30), ...style }}>
      <div className="axr-vs__note-head">
        <span>{title}</span>
        <small>{sub}</small>
      </div>
      {lines.map((l, i) => {
        const at = starts[i] ?? 0;
        const txt = typed(l.v, t, at, cps);
        const active = t >= at && !typingDone(l.v, t, at, cps);
        return (
          <div key={l.k} className={`axr-vs__note-row${t >= at ? " is-on" : ""}`} style={{ gridTemplateColumns: `${keyWidth}px 1fr`, fontSize: 17, padding: "10px 0" }}>
            <b>{l.k}</b>
            <span>
              {txt}
              {active && <Caret t={t} color={color} />}
            </span>
          </div>
        );
      })}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los tres errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards, turn }: { t: number; heading: ReactNode; cards: ErrCard[]; turn?: { at: number; min: number } }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      {turn && <Turn t={t} at={turn.at} min={turn.min} />}
    </div>
  );
}

/** El cierre: lo que te llevas, el siguiente challenge y el lema. */
function Closing({ t, items, next }: { t: number; items: [string, string][]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map(([k, v], i) => (
          <div key={k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffb4a0" }}>0{i + 1}</span>
            <b>{k}</b>
            <small>{v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 15000 + i * 600, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16800, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

/** Tarjeta flotante con icono, título y un tic verde. */
function Badge({ t, at, x, y, k, title, sub }: { t: number; at: number; x: number; y: number; k: GlyphKind; title: string; sub: string }) {
  return (
    <div className="axr-vs__badge" style={{ left: x, top: y, ...pop(inn(t, at, 520)) }}>
      <Glyph k={k} size={30} />
      <span>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      <i>✓</i>
    </div>
  );
}

/** Etiqueta de color (estado, verificación, puntuación…). */
function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

type GridCol = { h: ReactNode; w: number; align?: "left" | "right" | "center" };

/** Una tabla (hoja, CRM, lista de prospectos) cuyas filas entran una a una. */
function Grid({
  cols,
  rows,
  t,
  at = 0,
  every = 110,
  hl,
  rowH = 34,
  font = 12.5,
  head = "#f7f6fb",
  numbers,
  style,
  rowStyle,
}: {
  cols: GridCol[];
  rows: ReactNode[][];
  t: number;
  at?: number;
  every?: number;
  hl?: number[];
  rowH?: number;
  font?: number;
  head?: string;
  numbers?: boolean;
  style?: CSSProperties;
  rowStyle?: (i: number) => CSSProperties | undefined;
}) {
  const tpl = `${numbers ? "34px " : ""}${cols.map((c) => `${c.w}px`).join(" ")}`;
  const cell = (align?: string): CSSProperties => ({
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
    justifyContent: align === "right" ? "flex-end" : align === "center" ? "center" : "flex-start",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
    borderRight: `1px solid ${LINE}`,
    minWidth: 0,
  });
  return (
    <div style={{ fontSize: font, color: INK, ...style }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: head, fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
        {numbers && <span style={cell("center")} />}
        {cols.map((c, i) => (
          <span key={i} style={cell(c.align)}>
            {c.h}
          </span>
        ))}
      </div>
      {rows.map((r, i) => {
        const p = inn(t, at + i * every, 300);
        if (p <= 0) return null;
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: tpl,
              height: rowH,
              borderBottom: `1px solid ${LINE}`,
              background: hl?.includes(i) ? "#fff4dc" : "#fff",
              opacity: p,
              transform: `translateY(${(1 - p) * 8}px)`,
              ...rowStyle?.(i),
            }}
          >
            {numbers && <span style={{ ...cell("center"), color: "#9a96ad", background: "#faf9fd" }}>{i + 2}</span>}
            {r.map((v, j) => (
              <span key={j} style={cell(cols[j]?.align)}>
                {v}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
