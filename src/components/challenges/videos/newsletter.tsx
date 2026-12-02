"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { PROMISE_EXAMPLE } from "@/lib/challenges/videos/newsletter";

// ══════════════════════════════════════════════════════════
//  Challenge 10 · Crea una newsletter profesional desde cero (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/newsletter.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Huso», newsletter semanal para quien trabaja en remoto.
//  Las cifras salen del modelo de crecimiento descargable (escenario base);
//  las empresas, newsletters y personas que aparecen también son inventadas.
//  Las pantallas recrean la distribución y los nombres de menú reales de
//  Beehiiv, Canva, Netlify, mail-tester y Claude con trazo propio.
// ══════════════════════════════════════════════════════════

const BH_INK = "#1b1b1f";
const HUSO = "#12324a";
const HUSO_ACC = "#ff8a5c";
const CODE_BG = "#1e1e2a";

const SUBJECT = "3 ofertas en remoto y un truco para tus husos";
const PREVIEW = "Y la herramienta que uso para no perder reuniones.";

const SECTIONS = [
  { h: "1 · La idea", b: "Escribe tus horas de solape en la firma del email. Quien te escribe desde otro huso sabe cuándo contestas, y tú dejas de mirar el móvil a medianoche." },
  { h: "2 · La herramienta", b: "Un conversor de husos dentro de tu calendario: propones tres horas y cada persona las ve en la suya." },
  { h: "3 · Tres ofertas", b: "Product Designer · Brezo Labs · UTC−1 a UTC+3 — Data Analyst · Cumbre Pay · 100 % remoto — Customer Success · Delta Norte · Europa" },
  { h: "4 · El recurso", b: "Una guía de dos páginas para pedir horario flexible sin que suene a favor." },
];

/** Escenario base del modelo descargable (semanas 1–13). */
const WEEKS: [number, number, number, number, number, number, number, number, number, string][] = [
  [1, 120, 63, 15, 0, 0, 198, 89, 10, "0,00 €"],
  [2, 198, 63, 15, 1, 1, 276, 124, 14, "0,00 €"],
  [3, 276, 63, 15, 1, 1, 354, 159, 18, "0,00 €"],
  [4, 354, 63, 15, 1, 1, 432, 194, 22, "0,00 €"],
  [5, 432, 63, 15, 2, 2, 510, 230, 26, "0,00 €"],
  [6, 510, 63, 15, 2, 2, 588, 265, 29, "0,00 €"],
  [7, 588, 63, 15, 2, 2, 666, 300, 33, "0,00 €"],
  [8, 666, 63, 15, 3, 3, 744, 335, 37, "0,00 €"],
  [9, 744, 63, 15, 3, 3, 822, 370, 41, "12,95 €"],
  [10, 822, 63, 15, 3, 3, 900, 405, 45, "14,18 €"],
  [11, 900, 63, 15, 4, 4, 978, 440, 49, "15,40 €"],
  [12, 978, 63, 15, 4, 4, 1056, 475, 53, "16,63 €"],
  [13, 1056, 63, 15, 4, 4, 1134, 510, 57, "17,85 €"],
];

// ── La cabecera de Huso ──────────────────────────────────
function HusoHeader({ w, built = 1, style }: { w: number; built?: number; style?: CSSProperties }) {
  const s = w / 600;
  const step = (i: number) => prog(built, i * 0.25, i * 0.25 + 0.35);
  return (
    <div style={{ position: "relative", width: w, height: w / 3, overflow: "hidden", background: HUSO, color: "#fff", borderRadius: 4 * s, flex: "none", ...style }}>
      <svg width={w} height={w / 3} viewBox="0 0 600 200" style={{ position: "absolute", inset: 0, opacity: step(0) }} aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${330 + i * 50} 0 C ${310 + i * 50} 70, ${360 + i * 50} 130, ${340 + i * 50} 200`} stroke="#fff" strokeOpacity=".09" strokeWidth="2" fill="none" />
        ))}
        <circle cx="520" cy="100" r="54" fill="none" stroke={HUSO_ACC} strokeWidth="4" opacity={step(2)} />
        <path d="M520 100 V68 M520 100 L544 112" stroke={HUSO_ACC} strokeWidth="4" strokeLinecap="round" opacity={step(2)} />
      </svg>
      <div style={{ position: "absolute", left: 34 * s, top: 38 * s, fontSize: 58 * s, fontWeight: 800, letterSpacing: "-0.04em", opacity: step(1), transform: `translateY(${(1 - step(1)) * 10 * s}px)` }}>Huso</div>
      <div style={{ position: "absolute", left: 36 * s, top: 112 * s, fontSize: 15 * s, color: "#cfe3f2", opacity: step(1) }}>Lo que te sirve esta semana si trabajas en remoto</div>
      <div style={{ position: "absolute", left: 36 * s, top: 150 * s, display: "flex", gap: 10 * s, fontSize: 10.5 * s, fontWeight: 700, letterSpacing: ".06em", opacity: step(3) }}>
        {["08:00 MAD", "02:00 MEX", "14:00 BKK"].map((x) => (
          <span key={x} style={{ padding: `${2 * s}px ${8 * s}px`, borderRadius: 999, background: "rgba(255,255,255,.12)" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Recreación de Beehiiv (interfaz en inglés, como la real) ──
const BEE_NAV = ["Dashboard", "Posts", "Audience", "Grow", "Monetize", "Website", "Settings"];
const BEE_SETTINGS = ["Publication", "Emails", "Domains", "Integrations", "Billing"];

function BeeShell({ section, sub, children }: { section: string; sub?: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fafaf7", color: BH_INK, fontSize: 13 }}>
      <aside style={{ width: 196, flex: "none", background: "#fff", borderRight: "1px solid #ebe9e1", padding: 14, display: "grid", alignContent: "start", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph k="beehiiv" size={26} />
          <b>Huso</b>
          <small style={{ marginLeft: "auto", color: MUTED }}>▾</small>
        </div>
        <span style={{ marginBottom: 8, padding: "8px 10px", borderRadius: 8, background: BH_INK, color: "#fff", fontWeight: 700, textAlign: "center" }}>✎ Start writing</span>
        {BEE_NAV.map((n) => (
          <span key={n} style={{ padding: "7px 10px", borderRadius: 8, background: n === section ? "#fff6d6" : undefined, fontWeight: n === section ? 700 : 500 }}>
            {n}
          </span>
        ))}
      </aside>
      {section === "Settings" && (
        <nav style={{ width: 150, flex: "none", borderRight: "1px solid #ebe9e1", padding: "18px 10px", display: "grid", alignContent: "start", gap: 3, background: "#fcfcfa" }}>
          <small style={{ color: MUTED, fontWeight: 700, padding: "0 8px 6px" }}>SETTINGS</small>
          {BEE_SETTINGS.map((n) => (
            <span key={n} style={{ padding: "7px 8px", borderRadius: 6, fontWeight: n === sub ? 700 : 500, background: n === sub ? "#f1efe6" : undefined }}>
              {n}
            </span>
          ))}
        </nav>
      )}
      <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: 22 }}>{children}</div>
    </div>
  );
}

function BField({ k, v, on, hint, style }: { k: string; v: ReactNode; on?: boolean; hint?: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ marginTop: 10, ...style }}>
      <small style={{ fontWeight: 700 }}>{k}</small>
      <div style={{ marginTop: 4, padding: "8px 12px", borderRadius: 8, border: `${on ? 2 : 1}px solid ${on ? BH_INK : "#dedbd0"}`, background: "#fff", minHeight: 36, display: "flex", alignItems: "center", gap: 6 }}>{v}</div>
      {hint && <small style={{ color: MUTED }}>{hint}</small>}
    </div>
  );
}

function Toggle({ on, label, style }: { on: boolean; label: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 10, background: "#fff", border: "1px solid #dedbd0", ...style }}>
      <i style={{ width: 38, height: 20, borderRadius: 10, background: on ? OK : "#cfcbe3", position: "relative", flex: "none", transition: "background .2s" }}>
        <i style={{ position: "absolute", top: 2, left: on ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
      </i>
      <span style={{ flex: 1 }}>{label}</span>
    </div>
  );
}

function Btn({ children, dark, style }: { children: ReactNode; dark?: boolean; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, fontWeight: 700, background: dark ? BH_INK : "#fff", color: dark ? "#fff" : BH_INK, border: dark ? 0 : "1px solid #dedbd0", whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

// ── El email abierto ─────────────────────────────────────
function IssueBody({ t, at = -99999, w = 520, compact }: { t: number; at?: number; w?: number; compact?: boolean }) {
  return (
    <div style={{ width: w, background: "#fff", color: INK, fontSize: compact ? 11.5 : 13.5, lineHeight: 1.45 }}>
      <HusoHeader w={w} />
      <div style={{ padding: compact ? "10px 14px" : "16px 22px" }}>
        <p style={{ margin: 0 }}>Hola:</p>
        <p style={{ margin: "6px 0 0" }}>Esta semana, un truco para que tus husos trabajen a tu favor, y tres ofertas que aceptan tu zona horaria.</p>
        {SECTIONS.map((s, i) => (
          <div key={s.h} style={{ marginTop: compact ? 8 : 12, ...rise(inn(t, at + i * 400, 400), 8) }}>
            <b style={{ color: HUSO }}>{s.h}</b>
            <div style={{ color: "#3d3950" }}>{s.b}</div>
          </div>
        ))}
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 8, background: "#fff1ea", color: HUSO, fontWeight: 700 }}>¿Te ha servido? Respóndeme y cuéntame qué quieres en el siguiente.</div>
        <small style={{ display: "block", marginTop: 10, color: "#9a96ad", fontSize: compact ? 9.5 : 11 }}>Lucía de Huso · Calle Ejemplo 1, 08001 Barcelona · Darse de baja</small>
      </div>
    </div>
  );
}

function Phone({ x, y, children, style, h = 590 }: { x: number; y: number; children: ReactNode; style?: CSSProperties; h?: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 290, height: h, padding: 12, borderRadius: 44, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.5), inset 0 0 0 2px #3a3555", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 34, background: "#fff", color: INK }}>{children}</div>
    </div>
  );
}

function InboxList({ t, at, items }: { t: number; at: number; items: { f: string; s: string; p: string; on?: boolean; when?: string }[] }) {
  return (
    <div style={{ fontSize: 12 }}>
      <div style={{ padding: "16px 14px 8px", fontWeight: 800, fontSize: 18 }}>Recibidos</div>
      {items.map((m, i) => (
        <div key={i} style={{ padding: "10px 14px", borderBottom: `1px solid ${LINE}`, background: m.on ? "#fffbea" : "#fff", ...(i === 0 ? rise(inn(t, at, 400), -14) : {}) }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <b>{m.f}</b>
            <small style={{ color: MUTED }}>{m.when ?? (i === 0 ? "ahora" : "ayer")}</small>
          </div>
          <div style={{ fontWeight: m.on ? 700 : 500 }}>{m.s}</div>
          <div style={{ color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.p}</div>
        </div>
      ))}
    </div>
  );
}

// ── Hoja de cálculo (Excel / Sheets) ─────────────────────
type SheetCell = ReactNode | { v: ReactNode; input?: boolean; bold?: boolean; right?: boolean; color?: string; bg?: string };

function Sheet({
  cols,
  rows,
  startRow,
  tabs,
  active,
  cellRef,
  formula,
  t,
  at = 0,
  every = 70,
  rowH = 30,
  hlRow,
  sel,
  letters: lettersIn,
}: {
  letters?: string[];
  cols: number[];
  rows: SheetCell[][];
  startRow: number;
  tabs: string[];
  active: string;
  cellRef: string;
  formula: ReactNode;
  t: number;
  at?: number;
  every?: number;
  rowH?: number;
  hlRow?: number;
  /** [fila, columna] seleccionadas, 0-index dentro de `rows`. */
  sel?: [number, number];
}) {
  const letters = lettersIn ?? "ABCDEFGHIJKLMN".split("");
  const tpl = `40px ${cols.map((w) => `${w}px`).join(" ")}`;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", gap: 18, padding: "7px 14px", background: "#1d6b40", color: "#e8f5ec", fontSize: 12, fontWeight: 600 }}>
        {["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos", "Revisar", "Vista"].map((m, i) => (
          <span key={m} style={{ opacity: i === 3 ? 1 : 0.85, borderBottom: i === 3 ? "2px solid #fff" : undefined }}>
            {m}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 10px", borderBottom: `1px solid ${LINE}`, fontFamily: "var(--axr-code, ui-monospace, monospace)" }}>
        <span style={{ width: 64, padding: "3px 8px", border: `1px solid ${LINE}`, borderRadius: 4, fontWeight: 700 }}>{cellRef}</span>
        <i style={{ fontStyle: "italic", color: MUTED }}>fx</i>
        <span style={{ flex: 1, padding: "3px 8px", border: `1px solid ${LINE}`, borderRadius: 4, minHeight: 22, color: "#1d4f8a" }}>{formula}</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: tpl, height: 22, background: "#f3f3f6", color: MUTED, fontSize: 11, borderBottom: `1px solid ${LINE}` }}>
          <span />
          {cols.map((_, i) => (
            <span key={i} style={{ display: "grid", placeItems: "center", borderLeft: `1px solid ${LINE}`, background: sel && sel[1] === i ? "#dbe9df" : undefined }}>
              {letters[i]}
            </span>
          ))}
        </div>
        {rows.map((r, i) => {
          const p = inn(t, at + i * every, 260);
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: hlRow === i ? "#fff4dc" : "#fff", opacity: p }}>
              <span style={{ display: "grid", placeItems: "center", background: sel && sel[0] === i ? "#dbe9df" : "#f7f7f9", color: "#9a96ad", fontSize: 11 }}>{startRow + i}</span>
              {r.map((c, j) => {
                const cell = c !== null && typeof c === "object" && "v" in (c as object) ? (c as { v: ReactNode; input?: boolean; bold?: boolean; right?: boolean; color?: string; bg?: string }) : { v: c as ReactNode };
                const isSel = sel && sel[0] === i && sel[1] === j;
                return (
                  <span
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: cell.right ? "flex-end" : "flex-start",
                      padding: "0 8px",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      borderLeft: `1px solid ${LINE}`,
                      background: cell.bg ?? (cell.input ? "#fff4cc" : undefined),
                      fontWeight: cell.bold ? 700 : 400,
                      color: cell.color,
                      boxShadow: isSel ? "inset 0 0 0 2px #1d6b40" : undefined,
                    }}
                  >
                    {cell.v}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f3f3f6", borderTop: `1px solid ${LINE}`, fontSize: 12 }}>
        {tabs.map((tb) => (
          <span key={tb} style={{ display: "grid", placeItems: "center", padding: "0 12px", background: tb === active ? "#fff" : undefined, color: tb === active ? "#1d6b40" : MUTED, fontWeight: tb === active ? 700 : 500, borderBottom: tb === active ? "3px solid #1d6b40" : undefined }}>
            {tb}
          </span>
        ))}
      </div>
    </div>
  );
}

const XLS_TABS = ["Instrucciones", "Supuestos", "Escenarios", "Cálculo", "Dashboard", "Métricas por número"];

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Crea una newsletter profesional desde cero" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const open = t > 4800;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={110} y={50} style={rise(inn(t, 0, 700), 50)}>
        {!open ? (
          <InboxList
            t={t}
            at={1200}
            items={[
              { f: "Lucía de Huso", s: SUBJECT, p: PREVIEW, on: true, when: "8:00" },
              { f: "Equipo", s: "Notas del lunes", p: "Te dejo el resumen de…" },
              { f: "Facturas", s: "Tu factura de noviembre", p: "Adjuntamos…" },
            ]}
          />
        ) : (
          <div style={{ transform: `translateY(${-track(t, [[6000, 0], [9500, 170]])}px)` }}>
            <IssueBody t={t} w={266} compact />
          </div>
        )}
      </Phone>
      <div style={{ position: "absolute", left: 460, top: 60, ...rise(inn(t, 5500, 600), 20) }}>
        <HusoHeader w={360} />
      </div>
      <div style={{ ...panel, left: 460, top: 200, width: 360, padding: 16, ...rise(inn(t, 6500, 600), 16) }}>
        <small style={{ color: MUTED }}>Formato fijo · martes 8:00 (Madrid)</small>
        <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
          {SECTIONS.map((s, i) => (
            <span key={s.h} style={{ padding: "6px 10px", borderRadius: 8, background: "#f4f7fa", fontWeight: 700, color: HUSO, ...rise(inn(t, 6800 + i * 350, 300), 6) }}>
              {s.h}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 60, width: 330, padding: 18, ...rise(inn(t, 10500, 600), 20) }}>
        <small style={{ color: MUTED }}>huso-newsletter.netlify.app</small>
        <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>Cinco minutos cada martes</b>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <span style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: "1px solid #ddd", color: "#999", fontSize: 13 }}>tu@email.com</span>
          <span style={{ padding: "8px 12px", borderRadius: 8, background: HUSO_ACC, color: BH_INK, fontWeight: 800, fontSize: 13 }}>Suscribirme</span>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED, fontSize: 11, lineHeight: 1.35 }}>Te enviaremos un correo para confirmar (doble confirmación). Baja con un clic. Responsable, finalidad y derechos: política de privacidad.</small>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <Tag tone="ok">Double opt-in</Tag>
          <Tag tone="info">RGPD · LSSI</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 300, width: 330, padding: 16, ...rise(inn(t, 12500, 600), 16) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="beehiiv" size={28} />
          <span>
            <b>Número 1 · Scheduled</b>
            <br />
            <small style={{ color: MUTED }}>mar. 15 dic. · 08:00 Europe/Madrid</small>
          </span>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>
            ✓
          </Tag>
        </div>
      </div>
      <div style={{ position: "absolute", left: 460, top: 420, width: 730, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {[
          { k: "1.134", s: "suscriptores en la semana 13", n: "modelo · escenario base", at: 15500 },
          { k: "9,6/10", s: "nota de entrega en mail-tester", n: "SPF · DKIM · sin listas negras", at: 16500 },
          { k: "5", s: "archivos descargables", n: "xlsx · docx · zip · csv · md", at: 17500 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "14px 16px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ display: "block", fontSize: 30, letterSpacing: "-0.03em" }}>{x.k}</b>
            <span style={{ fontSize: 13.5 }}>{x.s}</span>
            <small style={{ display: "block", color: "#b9b2ff", fontSize: 11.5, marginTop: 2 }}>{x.n}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 03 · Comparativa de plataformas ──────────────────────
function Comparativa({ t }: SceneProps) {
  const rows: [string, string, string, string][] = [
    ["Plan gratuito", "Hasta 10.000 suscriptores", "No (autoalojado: gratis)", "Hasta 2.500 suscriptores"],
    ["De pago desde", "39 USD/mes · Creator", "18 USD/mes · Starter (anual)", "49 USD/mes · Lite (anual)"],
    ["Crecimiento integrado", "Recomendaciones", "—", "Recomendaciones + referidos"],
    ["Web y SEO", "Páginas y web básica", "Excelente (CMS)", "Web de publicación + IA"],
    ["Automatizaciones", "Su punto fuerte", "Básicas", "En Lite y en la prueba"],
    ["Prueba", "14 días, sin tarjeta", "—", "14 días de Pro, sin tarjeta"],
    ["Ideal para", "Vender productos y cursos", "Medios con suscripción", "Newsletter que quiere crecer"],
  ];
  const cols = [
    { name: "Kit", k: "kit" as GlyphKind, at: 4500 },
    { name: "Ghost", k: "ghost" as GlyphKind, at: 10000 },
    { name: "Beehiiv", k: "beehiiv" as GlyphKind, at: 15500 },
  ];
  const chosen = t > 22000;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40, fontSize: 38 }}>
        La plataforma: <em>3 candidatas, 1 elegida</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 120, width: 1120, borderRadius: 18, overflow: "hidden", background: "#fff", color: INK, boxShadow: "0 30px 80px rgba(0,0,0,.4)", ...rise(inn(t, 600, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "250px 290px 290px 290px", background: "#f7f6fb", borderBottom: `1px solid ${LINE}` }}>
          <span style={{ padding: 14, color: MUTED, fontWeight: 700, fontSize: 13 }}>Comprobado el 2 dic. 2026</span>
          {cols.map((c) => (
            <span key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, borderLeft: `1px solid ${LINE}`, opacity: 0.25 + inn(t, c.at, 500) * 0.75, background: chosen && c.name === "Beehiiv" ? "#fff6d6" : undefined }}>
              <Glyph k={c.k} size={30} />
              <b style={{ fontSize: 18 }}>{c.name}</b>
              {chosen && c.name === "Beehiiv" && (
                <Tag tone="ok" style={{ marginLeft: "auto", ...pop(inn(t, 22000, 500)) }}>
                  ✓ Elegida
                </Tag>
              )}
            </span>
          ))}
        </div>
        {rows.map((r, i) => (
          <div key={r[0]} style={{ display: "grid", gridTemplateColumns: "250px 290px 290px 290px", borderBottom: `1px solid ${LINE}`, fontSize: 14 }}>
            <span style={{ padding: "11px 14px", fontWeight: 700 }}>{r[0]}</span>
            {[1, 2, 3].map((j) => (
              <span
                key={j}
                style={{
                  padding: "11px 14px",
                  borderLeft: `1px solid ${LINE}`,
                  opacity: inn(t, cols[j - 1].at + 300 + i * 160, 300),
                  background: chosen && j === 3 ? "#fffbea" : undefined,
                  fontWeight: chosen && j === 3 ? 700 : 400,
                }}
              >
                {r[j]}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Rule t={t} at={23000} until={28000} label="Por qué Beehiiv" style={{ left: 820, top: 500, bottom: "auto", width: 380, maxWidth: 380 }}>
        Recomendaciones gratis + referidos en la prueba: los dos motores de crecimiento, sin pagar.
      </Rule>
    </div>
  );
}

// ── 04 · El resto del stack ──────────────────────────────
function Stack({ t }: SceneProps) {
  const files = ["modelo.xlsx", "playbook.docx", "pagina.zip", "calendario.csv", "prompt.md"];
  return (
    <>
      <ToolsRow
        t={t}
        heading={
          <>
            4 herramientas · <em>0 € para empezar</em>
          </>
        }
        tools={[
          { k: "beehiiv", name: "Beehiiv", role: "Escribir, captar y enviar", at: 600, plan: "Free + prueba Pro" },
          { k: "canva", name: "Canva", role: "La cabecera", at: 3500 },
          { k: "netlify", name: "Netlify Drop", role: "Tu página de suscripción", at: 6500 },
          { k: "mailtester", name: "mail-tester", role: "La prueba de entrega", at: 11000, plan: "Gratis · sin registro" },
        ]}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 510, display: "flex", justifyContent: "center", gap: 10, zIndex: 3 }}>
        <span style={{ alignSelf: "center", color: "#b9b2ff", fontWeight: 700, fontSize: 13, letterSpacing: ".08em", opacity: inn(t, 13500, 400) }}>Y TUS DESCARGABLES</span>
        {files.map((f, i) => (
          <span key={f} style={{ padding: "7px 12px", borderRadius: 10, background: "#fff", color: INK, fontWeight: 700, fontSize: 13, ...pop(inn(t, 13800 + i * 250, 400)) }}>
            {f}
          </span>
        ))}
      </div>
    </>
  );
}

// ── 05 · Enlaces y cuentas ───────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsCard
      t={t}
      kicker="Preparación · enlaces y cuentas"
      title="Abre estas cuatro pestañas"
      items={[
        { k: "beehiiv", title: "app.beehiiv.com/signup", detail: "Plan Free (hasta 2.500) + prueba de Pro 14 días, sin tarjeta", at: 3500 },
        { k: "canva", title: "canva.com/signup", detail: "Gratis · entra con tu cuenta de Google", at: 9500 },
        { k: "netlify", title: "app.netlify.com/drop", detail: "Primera subida sin cuenta · luego, gratis con dominio y SSL", at: 12500 },
        { k: "mailtester", title: "mail-tester.com", detail: "Sin registro · pruebas gratis cada día", at: 16500 },
      ]}
      note={{ at: 18500, text: <>Todos los enlaces, con su plan y precio comprobados, están en la ficha del challenge.</> }}
    />
  );
}

// ── 06 · La promesa ───────────────────────────────────────
function Promesa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi promesa" sub="5 líneas · 3 minutos" rows={PROMISE_EXAMPLE} starts={[4000, 6200, 8500, 12000, 16000]} color={HUSO} keyWidth={210} style={{ left: 60, top: 100, width: 820 }} />
      <div style={{ ...panel, left: 920, top: 100, width: 300, padding: 22, ...rise(inn(t, 1500, 600), 20) }}>
        <small style={{ color: HUSO_ACC, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ margin: "10px 0 8px" }}>
          <HusoHeader w={256} />
        </div>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>Newsletter semanal para quien trabaja en remoto desde cualquier país.</p>
        <div style={{ marginTop: 12, display: "grid", gap: 6, fontSize: 12.5 }}>
          {[
            ["Descripción en Beehiiv", 4000],
            ["Titular de la página", 8500],
            ["Secciones de la plantilla", 12000],
          ].map(([x, at]) => (
            <span key={x as string} style={{ display: "flex", gap: 6, alignItems: "center", opacity: inn(t, (at as number) + 1500, 400) }}>
              <Tag tone="info">→</Tag> {x}
            </span>
          ))}
        </div>
      </div>
      <Rule t={t} at={12500} until={19500} label="El atajo" style={{ left: 920, top: 450, bottom: "auto", width: 300 }}>
        Formato fijo: cada martes sólo rellenas cuatro huecos.
      </Rule>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 07 · El modelo de crecimiento ────────────────────────
function Modelo({ t }: SceneProps) {
  const calc = t >= 17000;
  const typing = t > 6200 && t < 9000;
  const b5 = t < 6200 ? "600" : typed("350", t, 6400, 6) || "";
  const sup: SheetCell[][] = [
    [{ v: "Supuestos del modelo · celdas amarillas = entradas", bold: true, color: HUSO }, "", ""],
    [{ v: "Supuesto", bold: true, bg: HUSO, color: "#fff" }, { v: "Valor", bold: true, bg: HUSO, color: "#fff" }, { v: "De dónde sale", bold: true, bg: HUSO, color: "#fff" }],
    ["Suscriptores iniciales (con permiso)", { v: "120", input: true, right: true, bold: true }, "Contactos que han aceptado recibirla"],
    ["Visitas semanales a la página", { v: <>{b5}{typing && <Caret t={t} color="#1d6b40" />}</>, input: true, right: true, bold: true }, "Analytics o Website › Analytics"],
    ["Conversión de la página", { v: "18,0 %", input: true, right: true, bold: true }, "Altas / visitas (15–35 % es bueno)"],
    ["Altas semanales por Recomendaciones", { v: "15", input: true, right: true, bold: true }, "Grow › Recommendations"],
    ["Referidos semanales (% de la lista)", { v: "0,40 %", input: true, right: true, bold: true }, "Grow › Referral Program"],
    ["Bajas por envío", { v: "0,40 %", input: true, right: true, bold: true }, "> 0,5 % sostenido: revisa la promesa"],
    ["Tasa de apertura estimada", { v: "45,0 %", input: true, right: true, bold: true }, "Inflada por Apple MPP"],
    ["Clics únicos sobre enviados (CTR)", { v: "5,0 %", input: true, right: true, bold: true }, "Sana: 3–8 %"],
    ["CPM de patrocinio (€ / 1.000 aperturas)", { v: "35,00 €", input: true, right: true, bold: true }, "Orientativo para nichos profesionales"],
    ["Límite del plan Free", { v: "2.500", input: true, right: true, bold: true }, "beehiiv.com/pricing · 2 dic. 2026"],
  ];
  const calcRows: SheetCell[][] = WEEKS.map((w) => [
    { v: w[0], right: true },
    { v: es(w[1]), right: true },
    { v: w[2], right: true },
    { v: w[3], right: true },
    { v: w[4], right: true },
    { v: w[5], right: true },
    { v: es(w[6]), right: true, bold: true, color: HUSO },
    { v: w[7], right: true },
    { v: w[8], right: true },
    { v: w[9], right: true },
  ]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={24} w={1180} h={590} url="huso-modelo-crecimiento-y-metricas.xlsx" style={rise(inn(t, 0, 600), 30)}>
        {!calc ? (
          <Sheet
            t={t}
            at={600}
            every={60}
            cols={[400, 130, 470]}
            startRow={1}
            rows={[sup[0], ["", "", ""], ...sup.slice(1)]}
            tabs={XLS_TABS}
            active="Supuestos"
            cellRef={t > 5600 && t < 10800 ? "B5" : t >= 10800 ? "B4" : "A1"}
            formula={t > 5600 && t < 10800 ? b5 : t >= 10800 ? "120" : "Supuestos del modelo · celdas amarillas = entradas"}
            sel={t > 5600 && t < 10800 ? [4, 1] : t >= 10800 ? [3, 1] : undefined}
            rowH={34}
          />
        ) : (
          <Sheet
            t={t}
            at={17200}
            every={110}
            cols={[64, 86, 76, 96, 86, 66, 92, 96, 64, 104]}
            startRow={4}
            rows={[
              ["Semana", "Inicio", "Página", "Recomend.", "Referidos", "Bajas", "Final", "Aperturas", "Clics", "Patrocinio"].map((h) => ({ v: h, bold: true, bg: HUSO, color: "#fff" })),
              ...calcRows,
            ]}
            tabs={XLS_TABS}
            active="Cálculo"
            cellRef={t > 21500 ? "G17" : "C5"}
            formula={t > 21500 ? "=B17+C17+D17+E17-F17" : "=ROUND(Escenarios!$E$6*Escenarios!$E$7,0)"}
            hlRow={t > 22000 ? 13 : undefined}
            sel={t > 21500 ? [13, 6] : [1, 2]}
            rowH={29}
          />
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [4200, [900, 600]],
          [5600, [540, 268]],
          [10200, [540, 268]],
          [11000, [540, 234]],
          [16000, [540, 234]],
          [17000, [470, 598]],
          [20500, [470, 598]],
          [21500, [640, 548]],
        ]}
        clicks={[5600, 11000, 17000, 21500]}
        hidden={t > 26000}
      />
      <Spot t={t} at={11200} until={16500} x={50} y={200} w={1180} h={34} r={4} />
      <Keys t={t} at={8400} label="Intro" x={700} y={400} />
      {calc && (
        <div style={{ ...panel, left: 975, top: 150, width: 245, padding: 16, zIndex: 32, ...pop(inn(t, 22500, 500)) }}>
          <small style={{ color: HUSO_ACC, fontWeight: 800, letterSpacing: ".08em" }}>ESCENARIO BASE · EJEMPLO</small>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 8, marginTop: 6 }}>
            <b style={{ fontSize: 44, letterSpacing: "-0.03em", color: HUSO }}>{es(count(t, 22500, 24000, 0, 1134))}</b>
            <span style={{ color: MUTED }}>en la semana 13</span>
          </div>
          <div style={{ fontSize: 13, color: "#3d3950", lineHeight: 1.5 }}>
            Semana 26: <b>2.148</b> · Pasa de 1.000 en la <b>semana 12</b>
            <br />
            Plan Lite: <b>no hace falta</b> en 26 semanas
          </div>
        </div>
      )}
      <Turn t={t} at={26500} min={4} />
    </div>
  );
}

// ── 08 · Alta en Beehiiv ─────────────────────────────────
function BeehiivAlta({ t }: SceneProps) {
  const trial = t > 14200;
  const accepted = t > 16200;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={580} url="app.beehiiv.com/onboarding/publication" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fafaf7", color: BH_INK, display: "flex" }}>
          <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
            <div style={{ width: 520, padding: 28, borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.08)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Glyph k="beehiiv" size={34} />
                <span>
                  <small style={{ color: MUTED }}>Paso 2 de 4</small>
                  <b style={{ display: "block", fontSize: 20 }}>Create your publication</b>
                </span>
              </div>
              <BField k="Publication name" on={t > 3000 && t < 8000} v={<>{typed("Huso", t, 3600, 8)}{t > 3000 && t < 8000 && <Caret t={t} />}</>} />
              <BField
                k="Web URL"
                v={
                  <>
                    <b style={{ opacity: inn(t, 4800, 400) }}>huso</b>
                    <span style={{ color: MUTED }}>.beehiiv.com</span>
                    {t > 5400 && <Tag tone="ok" style={{ marginLeft: "auto" }}>Disponible</Tag>}
                  </>
                }
              />
              <BField
                k="Description"
                on={t > 8000 && t < 14000}
                v={<span style={{ lineHeight: 1.4 }}>{typed("Cinco minutos cada martes que te ahorran horas si trabajas en remoto.", t, 8600, 22)}{t > 8000 && t < 14000 && <Caret t={t} />}</span>}
                hint="Sale en tu web, en Recommendations y en Google"
              />
              <BField k="Category" v={t > 12500 ? "Business · Careers" : <span style={{ color: "#aaa" }}>Select…</span>} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
                <Btn dark>Continue →</Btn>
              </div>
            </div>
          </div>
          <aside style={{ width: 360, borderLeft: "1px solid #ebe9e1", background: "#fff", padding: 22 }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>VISTA PREVIA DE TU WEB</small>
            <div style={{ marginTop: 10, borderRadius: 12, border: `1px solid ${LINE}`, overflow: "hidden" }}>
              <HusoHeader w={314} built={prog(t, 4000, 9000)} />
              <div style={{ padding: 12, fontSize: 12.5, minHeight: 80 }}>
                <b>{t > 3600 ? typed("Huso", t, 3600, 8) : "Tu publicación"}</b>
                <p style={{ margin: "4px 0 0", color: MUTED }}>{typed("Cinco minutos cada martes que te ahorran horas si trabajas en remoto.", t, 8600, 22)}</p>
              </div>
            </div>
          </aside>
        </div>
        {trial && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(20,18,30,.45)", display: "grid", placeItems: "center", opacity: inn(t, 14200, 300) * (1 - prog(t, 17200, 17600)) }}>
            <div style={{ width: 460, padding: 26, borderRadius: 18, background: "#fff", color: BH_INK, ...pop(inn(t, 14300, 500)) }}>
              <Tag tone="warn">Pro · 14 days</Tag>
              <b style={{ display: "block", fontSize: 22, marginTop: 10 }}>Try every Pro feature free</b>
              <p style={{ color: MUTED, margin: "6px 0 14px" }}>No credit card required. When the trial ends you stay on the Free plan.</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                <li>Referral Program (3 milestones in trial)</li>
                <li>Email automations and segments</li>
                <li>Webhooks and Send API</li>
              </ul>
              <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                <Btn dark style={{ boxShadow: t > 15800 && t < 16400 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>Start free trial</Btn>
                <Btn>Maybe later</Btn>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [2400, [700, 500]],
          [3200, [520, 228]],
          [7800, [520, 228]],
          [8300, [520, 360]],
          [12000, [520, 360]],
          [12400, [520, 440]],
          [15200, [520, 440]],
          [16000, [516, 488]],
          [17000, [640, 560]],
        ]}
        clicks={[3200, 8300, 12400, 16000]}
        hidden={t > 17500}
      />
      <Toast t={t} at={17400} until={21800} x={470} y={548} tone="ok">
        ✓ Prueba de Pro activa · 14 días · sin tarjeta
      </Toast>
      <Rule t={t} at={18500} until={22000} label="Si no pagas" style={{ left: 880, top: 420, bottom: "auto", width: 300 }}>
        Vuelves al plan Free (hasta 2.500 suscriptores) sin perder nada.
      </Rule>
    </div>
  );
}

// ── 09 · Settings › Emails ───────────────────────────────
function BeehiivEmails({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={1200} h={590} url="app.beehiiv.com/settings/publication/emails" style={rise(inn(t, 0, 600), 30)}>
        <BeeShell section="Settings" sub="Emails">
          <div style={{ display: "flex", alignItems: "center" }}>
            <b style={{ fontSize: 20 }}>Emails</b>
            <Btn dark style={{ marginLeft: "auto", boxShadow: t > 19800 && t < 20600 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>
              Save
            </Btn>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 290px", gap: 18, marginTop: 10 }}>
            <div>
              <div style={{ padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1" }}>
                <b>Email Sending Details</b>
                <Toggle on={false} label={<small>Use Post's Author Name as Sender Name</small>} style={{ marginTop: 10, padding: "8px 12px" }} />
                <BField k="Sender name" on={t > 4000 && t < 10000} v={<>{t < 4500 ? <s style={{ color: "#aaa" }}>Huso Newsletter</s> : typed("Lucía de Huso", t, 4700, 14)}{t > 4000 && t < 10000 && <Caret t={t} />}</>} />
                <BField
                  k="Reply-to email"
                  on={t > 10000 && t < 15000}
                  v={
                    <>
                      {typed("hola@huso.email", t, 10500, 14)}
                      {t > 10000 && t < 13000 && <Caret t={t} />}
                      {t > 13000 && <Tag tone="ok" style={{ marginLeft: "auto" }}>✓ Verified</Tag>}
                    </>
                  }
                  hint="Te pedirán verificarlo con un código por email"
                />
              </div>
              <div style={{ marginTop: 12, padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1", opacity: 0.4 + inn(t, 14800, 400) * 0.6 }}>
                <b>Email Footer Details</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 10 }}>
                  <BField k="Street" on={t > 15000 && t < 17200} v={typed("Calle Ejemplo 1", t, 15400, 16)} />
                  <BField k="City" v={typed("Barcelona", t, 16600, 16)} />
                  <BField k="Postal code" v={typed("08001", t, 17400, 12)} />
                  <BField k="Country" v={t > 18000 ? "Spain" : ""} />
                </div>
              </div>
            </div>
            <div>
              <small style={{ color: MUTED, fontWeight: 700 }}>ASÍ LO VE QUIEN LO RECIBE</small>
              <div style={{ marginTop: 8, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1", overflow: "hidden" }}>
                {[
                  { f: t > 5600 ? "Lucía de Huso" : "Huso Newsletter", s: SUBJECT, on: true },
                  { f: "Banco", s: "Tu extracto de noviembre" },
                  { f: "Equipo", s: "Notas del lunes" },
                ].map((m, i) => (
                  <div key={i} style={{ padding: "10px 12px", borderBottom: `1px solid ${LINE}`, background: m.on ? "#fffbea" : undefined, fontSize: 12 }}>
                    <b style={{ color: m.on && t > 5600 ? OK : undefined }}>{m.f}</b>
                    <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.s}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: "#fff6d6", fontSize: 12, lineHeight: 1.45, opacity: inn(t, 18400, 400) }}>
                Pie: <b>Lucía de Huso · Calle Ejemplo 1, 08001 Barcelona, Spain · Unsubscribe</b>
              </div>
            </div>
          </div>
        </BeeShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [3000, [800, 520]],
          [4200, [640, 236]],
          [9800, [640, 236]],
          [10300, [640, 306]],
          [14600, [640, 306]],
          [15200, [460, 452]],
          [19400, [460, 452]],
          [20000, [906, 76]],
        ]}
        clicks={[4200, 10300, 15200, 20000]}
        hidden={t > 22500}
      />
      <Toast t={t} at={20500} until={23600} x={500} y={548} tone="ok">
        ✓ Settings saved
      </Toast>
    </div>
  );
}

// ── 10 · Preset Emails: doble confirmación ───────────────
function BeehiivOptin({ t }: SceneProps) {
  const editor = t > 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={1200} h={590} url={editor ? "app.beehiiv.com/settings/emails/welcome/edit" : "app.beehiiv.com/settings/publication/emails#preset"}>
        <BeeShell section="Settings" sub="Emails">
          {!editor ? (
            <>
              <b style={{ fontSize: 20 }}>Preset Emails</b>
              <div style={{ display: "grid", gap: 10, marginTop: 12, maxWidth: 560 }}>
                <Toggle
                  on={t > 4200}
                  label={
                    <>
                      <b>Double Opt-in Email</b>
                      <br />
                      <small style={{ color: MUTED }}>New subscribers must confirm before they receive posts</small>
                    </>
                  }
                />
                <Toggle
                  on={t > 10200}
                  label={
                    <>
                      <b>Smart Nudge</b>
                      <br />
                      <small style={{ color: MUTED }}>One reminder after 48 h to unconfirmed subscribers</small>
                    </>
                  }
                />
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: 10, background: "#fff", border: "1px solid #dedbd0" }}>
                  <span style={{ flex: 1 }}>
                    <b>Welcome Email</b>
                    <br />
                    <small style={{ color: MUTED }}>Sent when a subscriber confirms</small>
                  </span>
                  <Btn style={{ boxShadow: t > 14400 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>View Welcome Email</Btn>
                </div>
              </div>
              <div style={{ position: "absolute", right: 24, top: 60, width: 310, ...rise(inn(t, 5200, 500), 14) }}>
                <small style={{ color: MUTED, fontWeight: 700 }}>EL FLUJO DEL SUSCRIPTOR</small>
                <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
                  {[
                    { s: "Se suscribe en tu página", tag: <Tag tone="mute">Pending</Tag>, at: 5600 },
                    { s: "Recibe «Confirma tu suscripción»", tag: <Tag tone="warn">Email</Tag>, at: 6600 },
                    { s: "Si no confirma en 48 h: Smart Nudge", tag: <Tag tone="warn">1 recordatorio</Tag>, at: 10800 },
                    { s: "Confirma → recibe la bienvenida", tag: <Tag tone="ok">Active</Tag>, at: 7600 },
                  ].map((x) => (
                    <div key={x.s} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 10, background: "#fff", border: "1px solid #ebe9e1", fontSize: 12.5, ...rise(inn(t, x.at, 400), 8) }}>
                      <span style={{ flex: 1 }}>{x.s}</span>
                      {x.tag}
                    </div>
                  ))}
                </div>
                <small style={{ display: "block", marginTop: 10, color: OK, fontWeight: 700, opacity: inn(t, 8400, 400) }}>Beehiiv guarda fecha y origen: tu prueba de consentimiento.</small>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <small style={{ color: MUTED }}>←</small>
                <b style={{ fontSize: 18 }}>Welcome Email</b>
                <div style={{ display: "flex", gap: 4, marginLeft: 20 }}>
                  {["Details", "Write", "Style"].map((x) => (
                    <span key={x} style={{ padding: "5px 12px", borderRadius: 6, background: x === "Write" ? "#fff6d6" : undefined, fontWeight: x === "Write" ? 700 : 500 }}>
                      {x}
                    </span>
                  ))}
                </div>
                <Btn dark style={{ marginLeft: "auto" }}>Save</Btn>
              </div>
              <BField k="Subject" v="Ya estás dentro. Esto es lo que llega cada martes" style={{ maxWidth: 680 }} />
              <div style={{ marginTop: 10, padding: 16, borderRadius: 10, background: "#fff", border: "1px solid #dedbd0", fontSize: 14, lineHeight: 1.55, maxWidth: 680 }}>
                <p style={{ margin: 0 }}>Hola:</p>
                <p style={{ margin: "6px 0" }}>Gracias por suscribirte a Huso. Cada martes a las 8:00 te llega: una idea, una herramienta, tres ofertas y un recurso.</p>
                <p style={{ margin: "6px 0", background: t > 17500 ? "#fff6d6" : undefined, borderRadius: 6, padding: t > 17500 ? "4px 6px" : 0 }}>
                  {typed("Una cosa: respóndeme a este email con una línea contándome a qué te dedicas. Así sé qué contarte, y tu correo aprende que mis emails no son spam.", t, 15600, 46)}
                </p>
                <p style={{ margin: 0 }}>Hasta el martes, Lucía</p>
              </div>
            </>
          )}
        </BeeShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [1800, [800, 520]],
          [3800, [432, 152]],
          [9600, [432, 152]],
          [10100, [432, 222]],
          [13800, [432, 222]],
          [14600, [690, 292]],
        ]}
        clicks={[4000, 10100, 14600]}
        hidden={t > 15200}
      />
      <Rule t={t} at={20000} until={26000} label="La ley (España)" style={{ left: 820, top: 420, bottom: "auto", width: 380, maxWidth: 380 }}>
        LSSI art. 21: consentimiento previo y expreso para emails comerciales. Nada de importar tu agenda.
      </Rule>
      <Turn t={t} at={23000} min={8} />
    </div>
  );
}

// ── 11 · La cabecera en Canva ─────────────────────────────
function CanvaCabecera({ t }: SceneProps) {
  const dialog = t < 4600;
  const built = prog(t, 5200, 14000);
  const exportMenu = t > 14800 && t < 17200;
  const exported = t > 17000;
  const V = "#7d2ae8";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={580} url="canva.com/design · Huso cabecera · 1200 × 400 px" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#ebecf0", color: INK }}>
          <nav style={{ width: 70, background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 16, padding: "14px 0", justifyItems: "center", fontSize: 10.5, color: MUTED }}>
            {["Diseño", "Elementos", "Texto", "Marca", "Subidos"].map((x, i) => (
              <span key={x} style={{ display: "grid", justifyItems: "center", gap: 4, color: (i === 2 && t > 5000 && t < 10500) || (i === 3 && t > 10500 && t < 15000) ? V : MUTED }}>
                <i style={{ width: 22, height: 22, borderRadius: 6, background: "#f1f0f6" }} />
                {x}
              </span>
            ))}
          </nav>
          <aside style={{ width: 240, background: "#fff", borderRight: `1px solid ${LINE}`, padding: 14 }}>
            <b style={{ fontSize: 13 }}>{t < 10500 ? "Texto" : "Kit de marca · Huso"}</b>
            {t < 10500 ? (
              <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                {["Añadir un título", "Añadir un subtítulo", "Añadir texto"].map((x, i) => (
                  <span key={x} style={{ padding: "10px 12px", borderRadius: 8, background: "#f4f4f7", fontWeight: i === 0 ? 800 : 500, fontSize: i === 0 ? 15 : 13 }}>
                    {x}
                  </span>
                ))}
                <small style={{ color: MUTED, marginTop: 6 }}>Título: 58 pt · Inter ExtraBold. A 600 px de ancho sigue leyéndose.</small>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                {[HUSO, HUSO_ACC, "#cfe3f2", "#ffffff", BH_INK].map((c) => (
                  <i key={c} style={{ width: 34, height: 34, borderRadius: "50%", background: c, border: "1px solid #ddd", boxShadow: c === HUSO_ACC && t > 11500 ? `0 0 0 3px ${V}` : undefined }} />
                ))}
                <small style={{ color: MUTED, marginTop: 6 }}>#12324A · #FF8A5C · #CFE3F2</small>
              </div>
            )}
          </aside>
          <div style={{ flex: 1, display: "grid", placeItems: "center", position: "relative" }}>
            <div style={{ boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}>
              <HusoHeader w={720} built={built} />
            </div>
            <small style={{ position: "absolute", bottom: 20, color: MUTED }}>1200 × 400 px · se verá a 600 px de ancho en el email</small>
            <span style={{ position: "absolute", top: 12, right: 14, padding: "7px 14px", borderRadius: 8, background: V, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Compartir</span>
            {exportMenu && (
              <div style={{ position: "absolute", top: 46, right: 14, width: 260, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.2)", fontSize: 13, ...rise(inn(t, 14800, 300), -8) }}>
                <b>Descargar</b>
                <BField k="Tipo de archivo" v={<>PNG <Tag tone="info" style={{ marginLeft: "auto" }}>Recomendado</Tag></>} />
                <BField k="Tamaño" v="× 1 · 1200 × 400 px" />
                <span style={{ display: "block", marginTop: 12, padding: "9px", borderRadius: 8, background: V, color: "#fff", fontWeight: 700, textAlign: "center" }}>Descargar</span>
              </div>
            )}
          </div>
        </div>
        {dialog && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(20,18,30,.35)", display: "grid", placeItems: "center", opacity: 1 - prog(t, 4200, 4600) }}>
            <div style={{ width: 360, padding: 20, borderRadius: 14, background: "#fff", ...pop(inn(t, 300, 500)) }}>
              <b>Tamaño personalizado</b>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 60px", gap: 8, alignItems: "end" }}>
                <BField k="Ancho" on={t > 1000 && t < 2400} v={typed("1200", t, 1200, 8)} />
                <BField k="Alto" on={t > 2400} v={typed("400", t, 2600, 8)} />
                <BField k="" v="px" />
              </div>
              <span style={{ display: "block", marginTop: 14, padding: "9px", borderRadius: 8, background: V, color: "#fff", fontWeight: 700, textAlign: "center" }}>Crear nuevo diseño</span>
            </div>
          </div>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [800, [900, 560]],
          [3500, [640, 386]],
          [5000, [92, 208]],
          [9500, [92, 208]],
          [10500, [92, 258]],
          [11400, [240, 186]],
          [14200, [240, 186]],
          [14700, [1148, 72]],
          [16200, [1100, 296]],
        ]}
        clicks={[3600, 5000, 10500, 11400, 14700, 16300]}
        hidden={t > 17200}
      />
      {exported && (
        <div style={{ position: "absolute", left: 470, top: 540, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.25)", zIndex: 30, ...rise(inn(t, 17000, 400), 10) }}>
          <span style={{ width: 34, height: 26, borderRadius: 4, background: HUSO }} />
          <span>
            <b style={{ fontSize: 13 }}>huso-cabecera.png</b>
            <br />
            <small style={{ color: MUTED }}>1200 × 400 · 86 KB · lista para Beehiiv y la página</small>
          </span>
        </div>
      )}
    </div>
  );
}

// ── 12 · Página de suscripción (ZIP + Netlify Drop) ──────
const EMBED_URL = "https://embeds.beehiiv.com/6f1c2a90-huso-ejemplo";

function PaginaSuscripcion({ t }: SceneProps) {
  const stage = t < 9500 ? 0 : t < 15000 ? 1 : t < 20000 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      {stage === 0 && (
        <AppWindow x={40} y={26} w={1200} h={590} url="app.beehiiv.com/grow/subscribe_forms">
          <BeeShell section="Grow">
            <b style={{ fontSize: 20 }}>Subscribe Forms</b>
            <div style={{ marginTop: 12, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1", maxWidth: 720 }}>
              {[
                ["Huso · web", "Embed", "Active"],
                ["Huso · popup", "Popup", "Draft"],
              ].map((r, i) => (
                <div key={r[0]} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderBottom: i === 0 ? "1px solid #ebe9e1" : undefined }}>
                  <b style={{ flex: 1 }}>{r[0]}</b>
                  <Tag tone="mute">{r[1]}</Tag>
                  <Tag tone={r[2] === "Active" ? "ok" : "warn"}>{r[2]}</Tag>
                  {i === 0 && <Btn style={{ boxShadow: t > 3600 && t < 4600 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>Get embed code</Btn>}
                </div>
              ))}
            </div>
            {t > 4400 && (
              <div style={{ marginTop: 16, maxWidth: 820, padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1", ...rise(inn(t, 4400, 400), 10) }}>
                <b>Embed code</b>
                <small style={{ display: "block", color: MUTED }}>Paste this code on your site</small>
                <pre style={{ marginTop: 10, padding: 12, borderRadius: 8, background: CODE_BG, color: "#d5d3e6", fontSize: 12.5, whiteSpace: "pre-wrap", fontFamily: "var(--axr-code, ui-monospace, monospace)" }}>
                  {'<iframe src="'}
                  <span style={{ background: t > 6200 ? "#5b4bf5" : undefined, color: t > 6200 ? "#fff" : "#ffd38a" }}>{EMBED_URL}</span>
                  {'" data-test-id="beehiiv-embed" width="100%" height="320" frameborder="0" scrolling="no"></iframe>'}
                </pre>
              </div>
            )}
          </BeeShell>
        </AppWindow>
      )}
      {stage === 1 && (
        <AppWindow x={40} y={26} w={1200} h={590} url="huso-pagina-suscripcion / index.html" dark>
          <div style={{ position: "absolute", inset: 0, display: "flex", background: CODE_BG }}>
            <aside style={{ width: 230, background: "#181822", padding: 14, color: "#a9a7bd", fontSize: 13, display: "grid", alignContent: "start", gap: 6 }}>
              <small style={{ fontWeight: 700, letterSpacing: ".08em" }}>HUSO-PAGINA-SUSCRIPCION</small>
              {["index.html", "styles.css", "script.js", "privacidad.html", "aviso-legal.html", "LEEME.txt"].map((f) => (
                <span key={f} style={{ padding: "4px 8px", borderRadius: 6, background: f === "index.html" ? "#2b2b3a" : undefined, color: f === "index.html" ? "#fff" : undefined }}>
                  {f}
                </span>
              ))}
            </aside>
            <div style={{ flex: 1, padding: "16px 20px", fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13, lineHeight: 1.7, color: "#d5d3e6" }}>
              {[
                ["41", <span key="a" style={{ color: "#6a9955" }}>{"<!-- OPCIÓN A (recomendada): el formulario incrustado de Beehiiv."}</span>],
                ["42", <span key="b" style={{ color: "#6a9955" }}>{"     Beehiiv > Grow > Subscribe Forms > Get embed code."}</span>],
                ["43", <span key="c" style={{ color: "#6a9955" }}>{"     Copia SOLO la URL del src y pégala en data-embed -->"}</span>],
                [
                  "44",
                  <span key="d">
                    {'<div class="embed" data-embed="'}
                    <span style={{ color: "#ffd38a" }}>{typed(EMBED_URL, t, 10600, 40)}</span>
                    {t > 10400 && !typingDone(EMBED_URL, t, 10600, 40) && <Caret t={t} color="#fff" />}
                    {'" data-height="320"></div>'}
                  </span>,
                ],
                ["45", ""],
                ["46", <span key="e" style={{ color: "#6a9955" }}>{"<!-- Consentimiento informado (RGPD / LSSI). Revísalo con tu asesoría -->"}</span>],
                ["47", <span key="f">{'<p class="consent">Al suscribirte aceptas recibir la newsletter semanal Huso…'}</span>],
                ["48", <span key="g">{"  Responsable: "}<span style={{ color: "#ff9d7a" }}>{"<!-- CAMBIA -->"}</span>{" [Nombre o razón social]…"}</span>],
              ].map(([n, l], i) => (
                <div key={i} style={{ display: "flex", gap: 16, background: i === 3 && t > 10400 ? "rgba(255,211,138,.08)" : undefined }}>
                  <span style={{ width: 24, color: "#5c5a70", textAlign: "right" }}>{n}</span>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </AppWindow>
      )}
      {stage === 2 && (
        <AppWindow x={140} y={26} w={1000} h={590} url="localhost · index.html (vista previa)">
          <div style={{ position: "absolute", inset: 0, background: "#f4f7fa", color: "#1d2a35", padding: "26px 60px", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <b style={{ fontSize: 24, color: HUSO, letterSpacing: "-0.04em" }}>Huso</b>
              <span style={{ padding: "7px 13px", borderRadius: 999, background: HUSO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Suscribirme</span>
            </div>
            <p style={{ color: HUSO_ACC, fontWeight: 700, margin: "22px 0 6px" }}>Para quien trabaja en remoto desde cualquier país</p>
            <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.04em", color: HUSO, maxWidth: 560 }}>Cinco minutos cada martes que te ahorran horas</h1>
            <div style={{ marginTop: 18, padding: 18, borderRadius: 14, background: "#fff", boxShadow: "0 18px 50px rgba(18,50,74,.12)", maxWidth: 620 }}>
              <div style={{ padding: 12, borderRadius: 10, border: "1px dashed #c9d3dd", display: "flex", gap: 8 }}>
                <span style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: "1px solid #ccc", color: "#999" }}>Enter your email</span>
                <span style={{ padding: "10px 16px", borderRadius: 8, background: HUSO, color: "#fff", fontWeight: 700 }}>Subscribe</span>
              </div>
              <small style={{ display: "block", color: MUTED, marginTop: 4 }}>↑ formulario incrustado de Beehiiv (iframe)</small>
              <p style={{ margin: "10px 0 0", fontSize: 12, color: "#5a6b7a", lineHeight: 1.5, padding: 8, borderRadius: 8, background: t > 15800 ? "#fff6d6" : undefined, boxShadow: t > 15800 ? `inset 0 0 0 2px ${HUSO_ACC}` : undefined }}>
                Al suscribirte aceptas recibir la newsletter semanal Huso por email. Te enviaremos un correo para confirmar la suscripción (doble confirmación). Puedes darte de baja con un clic en cualquier envío. Responsable: [Nombre]. Finalidad: enviarte la newsletter. Base legal: tu consentimiento. Destinatario: beehiiv, Inc. (EE. UU.). Más información en la <u>política de privacidad</u>.
              </p>
            </div>
          </div>
          <div style={{ position: "absolute", right: 24, top: 90, width: 230, display: "grid", gap: 8 }}>
            {["Quién (responsable)", "Para qué (finalidad)", "Con qué base (consentimiento)", "A quién se cede (beehiiv)", "Cómo darse de baja"].map((x, i) => (
              <span key={x} style={{ padding: "8px 10px", borderRadius: 10, background: "#fff", boxShadow: "0 8px 20px rgba(0,0,0,.08)", fontSize: 12.5, fontWeight: 700, ...rise(inn(t, 16000 + i * 500, 300), 8) }}>
                ✓ {x}
              </span>
            ))}
          </div>
        </AppWindow>
      )}
      {stage === 3 && (
        <AppWindow x={140} y={26} w={1000} h={590} url="app.netlify.com/drop">
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, display: "grid", placeItems: "center" }}>
            <div style={{ width: 640, textAlign: "center" }}>
              <Glyph k="netlify" size={44} />
              <b style={{ display: "block", fontSize: 24, margin: "8px 0 14px" }}>{t < 22000 ? "Deploy a new site" : "Your site is live"}</b>
              {t < 22000 ? (
                <div style={{ padding: "50px 20px", borderRadius: 16, border: `3px dashed ${t > 20800 ? "#00a2a5" : "#c9d3dd"}`, background: t > 20800 ? "#e8f8f8" : "#fafbfc", color: MUTED }}>
                  Drag and drop your site output folder here
                  <br />
                  <small>Or, browse to upload</small>
                  {t > 21200 && (
                    <div style={{ margin: "14px auto 0", width: 340, height: 8, borderRadius: 4, background: "#e3e8ec", overflow: "hidden" }}>
                      <i style={{ display: "block", height: "100%", width: `${prog(t, 21200, 22000) * 100}%`, background: "#00a2a5" }} />
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ padding: 22, borderRadius: 16, background: "#e8f8f8", border: "1px solid #b5e6e6", ...pop(inn(t, 22000, 500)) }}>
                  <Tag tone="ok">Published · HTTPS</Tag>
                  <div style={{ fontSize: 20, fontWeight: 800, marginTop: 10, color: "#00757a" }}>huso-newsletter.netlify.app</div>
                  <small style={{ color: MUTED }}>Site configuration › Domain management para tu dominio propio</small>
                </div>
              )}
            </div>
          </div>
        </AppWindow>
      )}
      {stage === 3 && t < 21000 && (
        <div style={{ position: "absolute", left: track(t, [[20000, 1000], [20900, 610]]), top: track(t, [[20000, 640], [20900, 330]]), display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 12px 30px rgba(0,0,0,.25)", zIndex: 30, fontWeight: 700, fontSize: 13 }}>
          <span style={{ width: 22, height: 16, borderRadius: 3, background: "#f4c430" }} /> huso-pagina-suscripcion
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [2200, [800, 560]],
          [3800, [866, 162]],
          [5600, [866, 162]],
          [6200, [430, 290]],
          [7200, [700, 290]],
          [9400, [700, 290]],
        ]}
        clicks={[3900, 6200]}
        hidden={t > 9400}
      />
      <Keys t={t} at={7600} label="⌘ C" x={640} y={420} />
      <Keys t={t} at={10300} label="⌘ V" x={640} y={420} />
      <Turn t={t} at={24500} min={7} />
    </div>
  );
}

// ── 13 · La plantilla en el editor ───────────────────────
function Plantilla({ t }: SceneProps) {
  const menu = t > 4300 && t < 9300;
  const blocks = [
    { at: 9600, el: <HusoHeader key="h" w={520} /> },
    ...SECTIONS.map((s, i) => ({
      at: 10600 + i * 700,
      el: (
        <div key={s.h} style={{ padding: "6px 0", borderBottom: `1px dashed ${LINE}` }}>
          <b style={{ color: HUSO, fontSize: 15 }}>{s.h}</b>
          <div style={{ color: "#aaa", fontSize: 12.5 }}>[{i === 2 ? "Puesto · Empresa · Zona horaria — enlace (×3)" : "Escribe aquí…"}]</div>
        </div>
      ),
    })),
    {
      at: 14600,
      el: (
        <span key="cta" style={{ display: "inline-block", marginTop: 8, padding: "10px 16px", borderRadius: 8, background: HUSO_ACC, color: BH_INK, fontWeight: 800 }}>
          Respóndeme: ¿qué quieres en el siguiente?
        </span>
      ),
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={26} w={1160} h={590} url="app.beehiiv.com/posts/new/edit">
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: BH_INK, fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 18px", borderBottom: "1px solid #ebe9e1" }}>
            <Glyph k="beehiiv" size={22} />
            <b>Huso · plantilla semanal</b>
            <small style={{ color: MUTED }}>Draft · saved</small>
            <div style={{ display: "flex", gap: 2, marginLeft: 30 }}>
              {["Compose", "Audience", "Email", "Web", "Review"].map((x) => (
                <span key={x} style={{ padding: "5px 11px", borderRadius: 6, background: x === "Compose" ? "#fff6d6" : undefined, fontWeight: x === "Compose" ? 700 : 500 }}>
                  {x}
                </span>
              ))}
            </div>
            <span style={{ marginLeft: "auto", position: "relative" }}>
              <Btn style={{ boxShadow: t > 18800 && t < 19600 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>⋯</Btn>
              {t > 19200 && t < 22500 && (
                <span style={{ position: "absolute", right: 0, top: 38, width: 200, padding: 8, borderRadius: 10, background: "#fff", boxShadow: "0 12px 30px rgba(0,0,0,.18)", display: "grid", gap: 2, zIndex: 3 }}>
                  {["Duplicate", "Save as template", "Delete"].map((x) => (
                    <span key={x} style={{ padding: "6px 8px", borderRadius: 6, background: x === "Save as template" ? "#fff6d6" : undefined, fontWeight: x === "Save as template" ? 700 : 500 }}>
                      {x}
                    </span>
                  ))}
                </span>
              )}
            </span>
          </div>
          <div style={{ flex: 1, position: "relative", padding: "18px 0 0 240px", overflow: "hidden" }}>
            <div style={{ width: 560 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#c7c4bd" }}>Title</div>
              <div style={{ color: "#c7c4bd", marginBottom: 10 }}>Subtitle</div>
              <div style={{ display: "grid", gap: 6, transform: `translateY(${-track(t, [[12500, 0], [15500, 120]])}px)` }}>
                {blocks.map((b, i) => (t >= b.at ? <div key={i} style={rise(inn(t, b.at, 400), 8)}>{b.el}</div> : null))}
                <div style={{ color: "#777", fontFamily: "var(--axr-code, ui-monospace, monospace)" }}>
                  {t > 4000 && t < 9300 ? "/" : ""}
                  {t > 3600 && t < 9300 && <Caret t={t} />}
                </div>
              </div>
            </div>
            {menu && (
              <div style={{ position: "absolute", left: 250, top: 120, width: 260, padding: 8, borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.18)", display: "grid", gap: 2, ...rise(inn(t, 4300, 300), -8) }}>
                {["Image", "Heading", "Paragraph", "Button", "Divider", "Bulleted list", "Quote", "Poll"].map((x, i) => (
                  <span key={x} style={{ display: "flex", gap: 8, padding: "6px 8px", borderRadius: 6, background: i === Math.min(7, Math.floor(prog(t, 5000, 8400) * 5)) ? "#fff6d6" : undefined }}>
                    <i style={{ width: 18, height: 18, borderRadius: 4, background: "#f1efe6" }} />
                    {x}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </AppWindow>
      <Keys t={t} at={4000} label="/" x={640} y={470} />
      <Toast t={t} at={21000} until={24000} x={460} y={550} tone="ok">
        ✓ Template saved · «Huso · número semanal»
      </Toast>
    </div>
  );
}

// ── 14 · El primer número con Claude ─────────────────────
function PrimerNumero({ t }: SceneProps) {
  const subjects: [string, number, number][] = [
    [SUBJECT, 45, 9],
    ["Tus horas de solape, en la firma del email", 42, 8],
    ["Trabaja en remoto sin contestar a medianoche", 44, 8],
    ["El truco de la firma que te devuelve las noches", 47, 7],
    ["3 ofertas que aceptan tu zona horaria", 37, 7],
  ];
  const notes = "TEMA: Husos horarios · LA IDEA: horas de solape en la firma · HERRAMIENTA: conversor de husos · OFERTAS: [pego 3 con enlace] · CTA: Respóndeme";
  const chosen = t > 13500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={1200} h={590} url="claude.ai/project/editor-de-huso">
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#262420", fontSize: 13 }}>
          <aside style={{ width: 290, borderRight: "1px solid #e8e5dc", padding: 16, background: "#f4f2ea" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Glyph k="claude" size={26} />
              <b>Editor de Huso</b>
            </div>
            <small style={{ display: "block", marginTop: 14, color: MUTED, fontWeight: 700 }}>INSTRUCCIONES DEL PROYECTO</small>
            <div style={{ marginTop: 6, padding: 10, borderRadius: 8, background: "#fff", border: "1px solid #e8e5dc", fontSize: 11.5, lineHeight: 1.45, color: "#4a463d", ...rise(inn(t, 600, 400), 8) }}>
              Eres la editora jefa de Huso, una newsletter semanal en español de España… FORMATO FIJO: 1 · La idea · 2 · La herramienta · 3 · Tres ofertas · 4 · El recurso… Si falta un dato, escribe [DATO PENDIENTE]. No inventes empresas ni ofertas…
            </div>
            <small style={{ display: "block", marginTop: 14, color: MUTED, fontWeight: 700 }}>ARCHIVOS</small>
            {["prompt-editor-newsletter.md", "huso-calendario-editorial-12-semanas.csv"].map((f, i) => (
              <div key={f} style={{ marginTop: 6, padding: "7px 10px", borderRadius: 8, background: "#fff", border: "1px solid #e8e5dc", fontSize: 11.5, ...rise(inn(t, 1400 + i * 400, 400), 8) }}>
                {f}
              </div>
            ))}
          </aside>
          <div style={{ flex: 1, padding: "18px 26px", overflow: "hidden" }}>
            <div style={{ marginLeft: "auto", maxWidth: 640, padding: "10px 14px", borderRadius: 14, background: "#ece9df", lineHeight: 1.5, ...rise(inn(t, 4500, 400), 8) }}>
              Escribe el número 1. {typed(notes, t, 5000, 38)}
            </div>
            <div style={{ marginTop: 14, maxWidth: 820, opacity: inn(t, 10300, 400) }}>
              <b>1 · Asuntos (caracteres · nota)</b>
              <div style={{ marginTop: 6, borderRadius: 10, border: "1px solid #e8e5dc", background: "#fff", overflow: "hidden" }}>
                {subjects.map(([s, n, sc], i) => (
                  <div key={s} style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 110px", padding: "7px 12px", borderBottom: i < 4 ? "1px solid #f0ede4" : undefined, background: chosen && i === 0 ? "#fff4dc" : undefined, ...rise(inn(t, 10500 + i * 300, 300), 6) }}>
                    <span>{s}</span>
                    <span style={{ color: MUTED }}>{n} car.</span>
                    <b>{sc}/10</b>
                    {i === 0 ? <Tag tone="ok">Recomendado</Tag> : <span />}
                  </div>
                ))}
              </div>
              <b style={{ display: "block", marginTop: 12, opacity: inn(t, 16500, 400) }}>2 · Vista previa</b>
              <div style={{ marginTop: 4, padding: "8px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e8e5dc", opacity: inn(t, 16800, 400) }}>
                {typed(PREVIEW, t, 17000, 30)} <small style={{ color: MUTED }}>({PREVIEW.length} car.) · completa el asunto, no lo repite</small>
              </div>
              <b style={{ display: "block", marginTop: 12, opacity: inn(t, 20800, 400) }}>3 · Número completo</b>
              <div style={{ marginTop: 4, padding: "8px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e8e5dc", lineHeight: 1.5, opacity: inn(t, 21000, 400) }}>
                <b style={{ color: HUSO }}>3 · Tres ofertas</b> — Product Designer · Brezo Labs · UTC−1 a UTC+3 —{" "}
                <span style={{ padding: "1px 6px", borderRadius: 4, background: t > 22000 ? "#fdecea" : "#f4f2ea", color: t > 22000 ? BAD : undefined, fontWeight: 700 }}>[DATO PENDIENTE: enlace]</span>
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={22200} until={28000} label="Regla" style={{ left: 880, top: 440, bottom: "auto", width: 320 }}>
        La IA no inventa ofertas ni enlaces: cada [DATO PENDIENTE] lo buscas tú.
      </Rule>
      <Turn t={t} at={25000} min={9} />
    </div>
  );
}

// ── 15 · Prueba de entrega y programación ────────────────
function Envio({ t }: SceneProps) {
  const stage = t < 15000 ? 0 : t < 19000 ? 1 : 2;
  const score = t > 9500;
  return (
    <div className="axr-vs axr-vs--soft">
      {stage === 0 && (
        <AppWindow x={60} y={26} w={1160} h={590} url="www.mail-tester.com">
          <div style={{ position: "absolute", inset: 0, background: "#f6f8fa", color: INK, padding: "26px 40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k="mailtester" size={34} />
              <b style={{ fontSize: 20 }}>mail-tester</b>
              <small style={{ color: MUTED }}>Comprueba si tu email es spam</small>
            </div>
            {!score ? (
              <div style={{ marginTop: 40, textAlign: "center" }}>
                <p style={{ fontSize: 17, margin: 0 }}>Primero, envía tu email a esta dirección:</p>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 14, padding: "12px 18px", borderRadius: 10, background: "#fff", border: "2px solid #2e7d32", fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 18 }}>
                  test-x8k2q9@srv1.mail-tester.com
                  <Btn style={{ boxShadow: t > 3600 && t < 4400 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>Copiar</Btn>
                </div>
                <div style={{ margin: "26px auto 0", width: 520, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, textAlign: "left", ...rise(inn(t, 5200, 400), 10) }}>
                  <small style={{ color: MUTED, fontWeight: 700 }}>EN BEEHIIV · POST › SEND TEST EMAIL</small>
                  <BField k="Send to" v={typed("test-x8k2q9@srv1.mail-tester.com", t, 5800, 30)} />
                  <Btn dark style={{ marginTop: 10 }}>Send test</Btn>
                </div>
                <span style={{ display: "inline-block", marginTop: 22, padding: "12px 22px", borderRadius: 10, background: "#2e7d32", color: "#fff", fontWeight: 800, opacity: inn(t, 8000, 300), boxShadow: t > 8800 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>Después, comprueba tu nota</span>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 30, marginTop: 24 }}>
                <div style={{ textAlign: "center", ...pop(inn(t, 9500, 600)) }}>
                  <div style={{ width: 220, height: 220, margin: "0 auto", borderRadius: "50%", display: "grid", placeItems: "center", background: `conic-gradient(#2e7d32 ${prog(t, 9600, 11000) * 346}deg, #e3e8ec 0)` }}>
                    <div style={{ width: 176, height: 176, borderRadius: "50%", background: "#f6f8fa", display: "grid", placeItems: "center" }}>
                      <b style={{ fontSize: 50, letterSpacing: "-0.04em", color: "#2e7d32" }}>{(count(t, 9600, 11000, 0, 96) / 10).toFixed(1).replace(".", ",")}</b>
                      <small style={{ marginTop: -40, color: MUTED }}>sobre 10</small>
                    </div>
                  </div>
                  <p style={{ fontWeight: 700 }}>Puedes enviarlo</p>
                </div>
                <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
                  {[
                    ["Firma SPF y DKIM válidas · DMARC alineado", "ok", "0"],
                    ["No apareces en listas negras (23 consultadas)", "ok", "0"],
                    ["Filtro SpamAssassin", "ok", "−0,1"],
                    ["Enlaces: dominios con buena reputación", "ok", "0"],
                    ["Cabecera List-Unsubscribe (baja en un clic)", "ok", "0"],
                    ["Imagen sin texto alternativo (la cabecera)", "warn", "−0,3"],
                  ].map(([x, tone, pts], i) => (
                    <div key={x} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, ...rise(inn(t, 10400 + i * 350, 300), 8) }}>
                      <Tag tone={tone as "ok" | "warn"}>{tone === "ok" ? "✓" : "!"}</Tag>
                      <span style={{ flex: 1 }}>{x}</span>
                      <b style={{ color: tone === "ok" ? MUTED : "#8a5a00" }}>{pts}</b>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </AppWindow>
      )}
      {stage === 1 && (
        <div className="axr-vs axr-vs--dark">
          <Phone x={495} y={40}>
            <div style={{ transform: `translateY(${-track(t, [[15500, 0], [18500, 190]])}px)` }}>
              <div style={{ padding: "12px 14px", borderBottom: `1px solid ${LINE}`, fontSize: 11.5 }}>
                <b>Lucía de Huso</b> <small style={{ color: MUTED }}>· para mí</small>
                <div style={{ fontWeight: 700 }}>[TEST] {SUBJECT}</div>
              </div>
              <IssueBody t={t} w={266} compact />
            </div>
          </Phone>
          {[
            { x: 160, y: 140, txt: "Cabecera legible a 600 px", at: 15600 },
            { x: 160, y: 260, txt: "Cada enlace abre", at: 16600 },
            { x: 830, y: 460, txt: "Pie con dirección y baja", at: 17800 },
          ].map((c) => (
            <div key={c.txt} style={{ position: "absolute", left: c.x, top: c.y, padding: "10px 14px", borderRadius: 12, background: "#fff", color: INK, fontWeight: 700, boxShadow: "0 16px 40px rgba(0,0,0,.3)", ...pop(inn(t, c.at, 400)) }}>
              ✓ {c.txt}
            </div>
          ))}
        </div>
      )}
      {stage === 2 && (
        <AppWindow x={60} y={26} w={1160} h={590} url="app.beehiiv.com/posts/huso-1/review">
          <BeeShell section="Posts">
            <b style={{ fontSize: 20 }}>Review & publish</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 18, marginTop: 12 }}>
              <div style={{ padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #ebe9e1", display: "grid", gap: 6 }}>
                {[
                  ["Subject line", SUBJECT],
                  ["Preview text", PREVIEW],
                  ["Sender", "Lucía de Huso <hola@huso.email>"],
                  ["Audience", "All subscribers · email + web"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 8, padding: "6px 0", borderBottom: `1px solid ${LINE}` }}>
                    <small style={{ color: MUTED, fontWeight: 700 }}>{k}</small>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: 16, borderRadius: 12, background: "#fff", border: "2px solid #1b1b1f", ...rise(inn(t, 19300, 400), 10) }}>
                <b>Schedule</b>
                <BField k="Date" v="Tuesday, 15 Dec 2026" />
                <BField k="Time" on={t > 20200 && t < 21600} v={typed("08:00", t, 20400, 8)} />
                <BField k="Time zone" v="(GMT+01:00) Europe/Madrid" />
                <Btn dark style={{ marginTop: 12, boxShadow: t > 21800 && t < 22600 ? `0 0 0 4px ${HUSO_ACC}66` : undefined }}>
                  Schedule
                </Btn>
              </div>
            </div>
          </BeeShell>
        </AppWindow>
      )}
      <Cursor
        t={t}
        path={[
          [2200, [800, 560]],
          [3800, [868, 214]],
          [5400, [868, 214]],
          [7400, [600, 380]],
          [8800, [640, 470]],
          [9500, [640, 470]],
        ]}
        clicks={[3900, 7400, 8900]}
        hidden={t > 9600}
      />
      <Toast t={t} at={22600} until={25800} x={430} y={550} tone="ok">
        ✓ Scheduled · mar. 15 dic. · 08:00 Europe/Madrid
      </Toast>
      <Turn t={t} at={23000} min={5} />
    </div>
  );
}

// ── 16 · Entregabilidad: SPF, DKIM, DMARC ────────────────
function Entregabilidad({ t }: SceneProps) {
  const recs: { type: string; name: string; value: ReactNode; what: string; at: number }[] = [
    { type: "TXT", name: "@", value: "v=spf1 include:[el de tu plataforma] ~all", what: "SPF · quién puede enviar", at: 4200 },
    { type: "CNAME", name: "s1._domainkey", value: "s1.dkim.[plataforma]", what: "DKIM · firma de cada email", at: 9000 },
    {
      type: "TXT",
      name: "_dmarc",
      value: (
        <>
          v=DMARC1;{" "}
          <span style={{ padding: "0 4px", borderRadius: 4, background: t > 15000 ? "#fff4dc" : undefined, boxShadow: t > 15000 ? "inset 0 0 0 2px #ffb547" : undefined }}>{t > 18000 ? "p=quarantine" : "p=none"}</span>; rua=mailto:dmarc@huso.email
        </>
      ),
      what: "DMARC · política e informes",
      at: 11000,
    },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 36 }}>
        Tu dominio de envío: <em>3 registros DNS</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 110, width: 780, padding: 0, overflow: "hidden", ...rise(inn(t, 600, 500), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderBottom: `1px solid ${LINE}` }}>
          <Glyph k="dns" size={26} />
          <b>Panel DNS · huso.email</b>
          <Tag tone="mute" style={{ marginLeft: "auto" }}>valores de ejemplo: copia los de Beehiiv</Tag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "70px 140px 1fr", padding: "8px 16px", background: "#f7f6fb", fontSize: 12, color: MUTED, fontWeight: 700 }}>
          <span>Tipo</span>
          <span>Nombre</span>
          <span>Contenido</span>
        </div>
        {recs.map((r) => (
          <div key={r.name} style={{ padding: "10px 16px", borderTop: `1px solid ${LINE}`, ...rise(inn(t, r.at, 400), 8) }}>
            <div style={{ display: "grid", gridTemplateColumns: "70px 140px 1fr", alignItems: "center", fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13 }}>
              <span><Tag tone="info">{r.type}</Tag></span>
              <b>{r.name}</b>
              <span>{r.value}</span>
            </div>
            <small style={{ display: "block", marginTop: 4, marginLeft: 210, color: MUTED }}>{r.what}</small>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 395, width: 780, padding: "14px 18px", display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 15000, 500), 12) }}>
        {[
          ["Semana 0", "p=none + informes"],
          ["Semanas 1–4", "revisa los informes rua"],
          ["Semana 4", "p=quarantine"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
            <span style={{ padding: "8px 10px", borderRadius: 10, background: i === 2 && t > 18000 ? "#e7f6f3" : "#f4f3fb", flex: 1, opacity: inn(t, 15300 + i * 900, 300) }}>
              <b style={{ display: "block", fontSize: 13 }}>{k}</b>
              <small style={{ color: MUTED }}>{v}</small>
            </span>
            {i < 2 && <b style={{ color: MUTED }}>→</b>}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 870, top: 110, width: 350, padding: 20, ...rise(inn(t, 20500, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>GMAIL Y YAHOO · REMITENTES MASIVOS</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5 }}>
          {["SPF, DKIM y DMARC (mínimo p=none)", "Baja en un clic (RFC 8058)", "From alineado con tu dominio", "Quejas de spam < 0,3 %"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 20900 + i * 350, 300), 6) }}>
              <Tag tone="ok">✓</Tag> {x}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 14, opacity: inn(t, 22500, 400) }}>
          <small style={{ color: MUTED }}>Tasa de quejas (Postmaster Tools)</small>
          <div style={{ position: "relative", height: 12, borderRadius: 6, marginTop: 6, background: "linear-gradient(90deg,#0f9d8a 0 33%,#ffb547 33% 100%)" }}>
            <i style={{ position: "absolute", left: "33%", top: -4, width: 2, height: 20, background: INK }} />
            <i style={{ position: "absolute", right: 0, top: -4, width: 2, height: 20, background: BAD }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: MUTED, marginTop: 4 }}>
            <span>0 %</span>
            <span>0,1 % objetivo</span>
            <span style={{ color: BAD, fontWeight: 700 }}>0,3 % límite</span>
          </div>
        </div>
      </div>
      <Rule t={t} at={4000} until={14500} label="Plan Free" style={{ left: 870, top: 110, bottom: "auto", width: 330 }}>
        Con el plan Free envías desde Beehiiv, ya autenticado. Esto se hace al conectar tu dominio (Lite).
      </Rule>
    </div>
  );
}

// ── 17 · Motores de crecimiento ──────────────────────────
function Crecimiento({ t }: SceneProps) {
  const card = (left: number, at: number, children: ReactNode) => (
    <div style={{ ...panel, left, top: 110, width: 360, height: 330, padding: 18, overflow: "hidden", ...rise(inn(t, at, 500), 20) }}>{children}</div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 36 }}>
        Tres motores de <em>crecimiento</em>
      </h2>
      {card(
        60,
        3000,
        <>
          <small style={{ color: MUTED, fontWeight: 700 }}>GROW › RECOMMENDATIONS · FREE</small>
          <b style={{ display: "block", fontSize: 18, margin: "4px 0 10px" }}>Recomendaciones</b>
          {[
            ["Zona Async", "Productividad remota"],
            ["Freelance Norte", "Clientes y facturación"],
            ["Mapa Nómada", "Viajar trabajando"],
          ].map(([n, d], i) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 3600 + i * 400, 300), 6) }}>
              <i style={{ width: 30, height: 30, borderRadius: 8, background: ["#d9ecf7", "#fde4d8", "#e4f3e8"][i] }} />
              <span style={{ flex: 1 }}>
                <b style={{ fontSize: 13.5 }}>{n}</b>
                <br />
                <small style={{ color: MUTED }}>{d}</small>
              </span>
              <Tag tone={t > 4600 + i * 400 ? "ok" : "mute"}>{t > 4600 + i * 400 ? "Recommended" : "Recommend"}</Tag>
            </div>
          ))}
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Newsletters de ejemplo (inventadas)</small>
        </>,
      )}
      {card(
        460,
        9000,
        <>
          <small style={{ color: MUTED, fontWeight: 700 }}>GROW › REFERRAL PROGRAM · LITE / PRUEBA</small>
          <b style={{ display: "block", fontSize: 18, margin: "4px 0 10px" }}>Referidos</b>
          {[
            [3, "Plantilla de solape horario"],
            [10, "Sesión de 20 min con Lucía"],
            [25, "Mención en el número"],
          ].map(([n, r], i) => (
            <div key={r as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 9600 + i * 600, 300), 6) }}>
              <b style={{ width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", background: "#fff6d6", fontSize: 18 }}>{n}</b>
              <span style={{ flex: 1, fontSize: 13.5 }}>{r}</span>
            </div>
          ))}
          <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#f4f7fa", fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 11.5, opacity: inn(t, 12000, 400) }}>huso.beehiiv.com/subscribe?ref=Lu2K9x</div>
        </>,
      )}
      {card(
        860,
        15500,
        <>
          <small style={{ color: MUTED, fontWeight: 700 }}>LINKEDIN · PROMPT 4 DEL EDITOR</small>
          <b style={{ display: "block", fontSize: 18, margin: "4px 0 10px" }}>Contenido reutilizado</b>
          <div style={{ padding: 12, borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12.5, lineHeight: 1.45 }}>
            <b>Lucía · Editora de Huso</b>
            <p style={{ margin: "6px 0" }}>{typed("Pon tus horas de solape en la firma del email. Llevo un mes haciéndolo y ya no contesto a medianoche…", t, 16000, 40)}</p>
            <span style={{ color: "#0a66c2", opacity: inn(t, 18500, 300) }}>Cada martes envío una idea así en Huso → huso-newsletter.netlify.app/?utm_source=linkedin</span>
          </div>
        </>,
      )}
      <div style={{ ...panel, left: 60, top: 460, width: 1160, padding: 0, overflow: "hidden", ...rise(inn(t, 21000, 500), 16) }}>
        <Grid
          cols={[
            { h: "fecha_envio", w: 130 },
            { h: "tema", w: 190 },
            { h: "asunto_borrador", w: 430 },
            { h: "cta_unica", w: 260 },
            { h: "estado", w: 150 },
          ]}
          rows={[
            ["2026-12-15", "Husos horarios", SUBJECT, "Respóndeme", <Tag key="a" tone="ok">Programado</Tag>],
            ["2026-12-22", "Negociar flexibilidad", "Cómo pedir horario flexible sin que suene a favor", "Comparte con alguien", <Tag key="b" tone="mute">Idea</Tag>],
          ]}
          t={t}
          at={21300}
          rowH={34}
          font={12.5}
        />
      </div>
    </div>
  );
}

// ── 18 · Métricas por número ─────────────────────────────
function Metricas({ t }: SceneProps) {
  const data: [number, string, number, string, string, string, string, string][] = [
    [1, SUBJECT, 312, "54,8 %", "8,3 %", "0,32 %", "0,00 %", "OK"],
    [2, "Cómo pedir horario flexible sin que suene a favor", 368, "53,3 %", "8,4 %", "0,27 %", "0,00 %", "OK"],
    [3, "La plantilla de solape horario que uso con 4 países", 421, "50,8 %", "6,9 %", "0,24 %", "0,00 %", "OK"],
    [4, "Enero: 5 empresas que contratan en remoto desde España", 497, "50,5 %", "8,9 %", "0,40 %", "0,00 %", "OK"],
    [5, "Facturar a un cliente de otro país: lo que nadie te cuenta", 566, "47,3 %", "6,2 %", "0,35 %", "0,00 %", "OK"],
    [6, "Newsletter número 6", 630, "37,0 %", "1,9 %", "1,43 %", "0,32 %", "ROJO · para y revisa la captación"],
  ];
  const rows: SheetCell[][] = data.map((r) => [
    { v: r[0], right: true },
    { v: r[1], input: true },
    { v: r[2], right: true, input: true },
    { v: r[3], right: true, color: t > 4000 && t < 9500 ? "#8a5a00" : undefined, bg: t > 4000 && t < 9500 ? "#fff4dc" : undefined },
    { v: r[4], right: true, bold: t > 9500 && t < 14500, bg: t > 9500 && t < 14500 ? "#e7f6f3" : undefined },
    { v: r[5], right: true },
    { v: r[6], right: true },
    {
      v: r[7],
      bold: true,
      color: r[7] === "OK" ? "#0b7a6b" : "#b3261e",
      bg: r[7] === "OK" ? "#ddf3ee" : "#fddcd8",
    },
  ]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={1200} h={590} url="huso-modelo-crecimiento-y-metricas.xlsx · Métricas por número">
        <Sheet
          t={t}
          at={600}
          every={220}
          cols={[50, 420, 90, 100, 80, 90, 90, 230]}
          startRow={4}
          rows={[["Nº", "Asunto", "Enviados", "Apertura", "CTR", "Bajas %", "Quejas %", "Semáforo"].map((h) => ({ v: h, bold: true, bg: HUSO, color: "#fff" })), ...rows]}
          tabs={XLS_TABS}
          active="Métricas por número"
          letters={["A", "C", "D", "I", "J", "L", "M", "N"]}
          cellRef={t > 14500 ? "N10" : t > 9500 ? "J5" : "I5"}
          formula={
            t > 14500
              ? '=IF(D10="","",IF(M10>=0.003,"ROJO · para y revisa la captación",IF(OR(M10>=0.001,L10>0.005),"ÁMBAR…","OK")))'
              : t > 9500
                ? '=IF(D5>0,F5/D5,"")'
                : '=IF(D5>0,E5/D5,"")'
          }
          hlRow={t > 14500 ? 6 : undefined}
          rowH={36}
        />
      </AppWindow>
      <Rule t={t} at={4200} until={9300} label="Apertura" style={{ left: 820, top: 420, bottom: "auto", width: 380, maxWidth: 380 }}>
        Inflada por la protección de privacidad de Mail de Apple. Sólo para compararte contigo.
      </Rule>
      <Rule t={t} at={9700} until={14300} label="CTR sano" style={{ left: 820, top: 420, bottom: "auto", width: 380, maxWidth: 380 }}>
        Entre el 3 % y el 8 % de clics únicos sobre enviados.
      </Rule>
      <div style={{ ...panel, left: 760, top: 400, width: 440, padding: 18, ...pop(inn(t, 15500, 500)) }}>
        <small style={{ color: BAD, fontWeight: 800, letterSpacing: ".08em" }}>NÚMERO 6 · DIAGNÓSTICO</small>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 13.5 }}>
          <span>Asunto genérico → apertura −10 puntos, CTR 1,9 %</span>
          <span>9 bajas (1,43 %) y 2 quejas (0,32 %) → por encima del límite</span>
          <b style={{ color: HUSO, opacity: inn(t, 20000, 400) }}>Para: revisa de dónde vinieron las últimas altas.</b>
        </div>
      </div>
    </div>
  );
}

// ── 19 · Errores típicos ─────────────────────────────────
function Errores({ t }: SceneProps) {
  const mini = (children: ReactNode) => <div style={{ width: "100%", fontSize: 14, lineHeight: 1.4 }}>{children}</div>;
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          3 errores típicos, <em>con su arreglo</em>
        </>
      }
      cards={[
        {
          at: 3500,
          title: "Importar tu agenda",
          fix: "Doble confirmación",
          bad: mini(
            <>
              <b>Import subscribers</b>
              <br />
              contactos-linkedin.csv · 1.240 filas
              <br />
              <span style={{ color: BAD }}>Sin consentimiento expreso</span>
            </>,
          ),
          good: mini(
            <>
              <b>Página propia + Double Opt-in</b>
              <br />
              Altas que han dicho sí dos veces
              <br />
              <span style={{ color: OK }}>LSSI art. 21 cumplido</span>
            </>,
          ),
        },
        {
          at: 10000,
          title: "Asunto genérico",
          fix: "El beneficio en < 50",
          bad: mini(<b style={{ fontSize: 18 }}>«Newsletter número 6»</b>),
          good: mini(
            <>
              <b style={{ fontSize: 16 }}>«{SUBJECT}»</b>
              <br />
              <small style={{ color: MUTED }}>45 caracteres</small>
            </>,
          ),
        },
        {
          at: 16500,
          title: "Remitente sin persona",
          fix: "Persona + marca",
          bad: mini(
            <>
              <b>De: noreply@huso.email</b>
              <br />
              Reply-to: <span style={{ color: BAD }}>sin configurar</span>
            </>,
          ),
          good: mini(
            <>
              <b>De: Lucía de Huso</b>
              <br />
              Reply-to: hola@huso.email <span style={{ color: OK }}>✓</span>
            </>,
          ),
        },
      ]}
    />
  );
}

// ── 20 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const active = t > 10000;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={70} y={50}>
        {t < 4500 ? (
          <div style={{ padding: 16, textAlign: "center" }}>
            <small style={{ color: MUTED }}>huso-newsletter.netlify.app/?utm_source=prueba</small>
            <b style={{ display: "block", fontSize: 22, color: HUSO, margin: "14px 0 10px", letterSpacing: "-0.03em" }}>Cinco minutos cada martes</b>
            <div style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #ccc", textAlign: "left", fontSize: 13 }}>{typed("alex.prueba@correo.test", t, 700, 16) || <span style={{ color: "#aaa" }}>Enter your email</span>}</div>
            <span style={{ display: "block", marginTop: 10, padding: "10px", borderRadius: 8, background: t > 2800 ? OK : HUSO, color: "#fff", fontWeight: 800 }}>{t > 2800 ? "✓ Revisa tu correo" : "Subscribe"}</span>
          </div>
        ) : (
          <InboxList
            t={t}
            at={t > 14000 ? 14000 : 4600}
            items={
              t > 14000
                ? [
                    { f: "Lucía de Huso", s: "Ya estás dentro. Esto es lo que llega cada martes", p: "Gracias por suscribirte a Huso…", on: true },
                    { f: "Lucía de Huso", s: "Confirma tu suscripción a Huso", p: "Pulsa el botón para empezar…", when: "hace 1 min" },
                  ]
                : [{ f: "Lucía de Huso", s: "Confirma tu suscripción a Huso", p: "Pulsa el botón para empezar…", on: true }]
            }
          />
        )}
        {t > 6400 && t < 9000 && (
          <div style={{ position: "absolute", left: 18, right: 18, top: 190, padding: 16, borderRadius: 14, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", textAlign: "center", ...pop(inn(t, 6400, 400)) }}>
            <b style={{ display: "block", marginBottom: 10 }}>Confirma tu suscripción a Huso</b>
            <span style={{ display: "inline-block", padding: "10px 16px", borderRadius: 8, background: HUSO, color: "#fff", fontWeight: 800, boxShadow: t > 8000 ? `0 0 0 4px ${HUSO_ACC}88` : undefined }}>Confirm subscription</span>
          </div>
        )}
      </Phone>
      <div style={{ ...panel, left: 420, top: 60, width: 800, padding: 0, overflow: "hidden", ...rise(inn(t, 4500, 600), 20) }}>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${LINE}`, display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="beehiiv" size={22} />
          <b>Audience · Subscribers</b>
          <Tag tone={active ? "ok" : "warn"} style={{ marginLeft: "auto" }}>
            {active ? "1 active" : "1 pending"}
          </Tag>
        </div>
        <Grid
          cols={[
            { h: "Email", w: 230 },
            { h: "Status", w: 130 },
            { h: "UTM source", w: 120 },
            { h: "Acquisition", w: 180 },
            { h: "Created", w: 138 },
          ]}
          rows={[["alex.prueba@correo.test", active ? <Tag key="s" tone="ok">Active</Tag> : <Tag key="s" tone="warn">Pending</Tag>, <b key="u" style={{ color: active ? OK : undefined }}>prueba</b>, "Embed · Huso · web", "Hoy, 10:42"]]}
          t={t}
          at={5000}
          rowH={46}
          font={13.5}
        />
      </div>
      <div style={{ ...panel, left: 420, top: 220, width: 800, padding: 18, display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 14500, 600), 20) }}>
        <HusoHeader w={180} />
        <span style={{ flex: 1 }}>
          <b style={{ fontSize: 18 }}>Número 1 · Scheduled</b>
          <br />
          <span style={{ color: MUTED }}>martes, 15 dic. 2026 · 08:00 Europe/Madrid</span>
          <br />
          <small style={{ color: MUTED }}>{SUBJECT}</small>
        </span>
        <Tag tone="ok">✓ Listo</Tag>
      </div>
      <div style={{ position: "absolute", left: 420, top: 360, width: 800, display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["Formulario", "Doble confirmación", "Bienvenida", "UTM guardado", "Baja en un clic", "Programado"].map((x, i) => (
          <span key={x} style={{ padding: "8px 12px", borderRadius: 999, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", color: "#fff", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", ...pop(inn(t, 15500 + i * 300, 400)) }}>
            ✓ {x}
          </span>
        ))}
      </div>
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Newsletter en Beehiiv, página propia y número 1 programado"],
        ["5 descargables", "Modelo xlsx, playbook docx, página zip, calendario csv y prompt"],
        ["Checklist PRO", "Remitente, consentimiento, entrega, programación y métricas"],
      ]}
      next="Construye tu primer agente de IA para tu negocio"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  comparativa: Comparativa,
  stack: Stack,
  cuentas: Cuentas,
  promesa: Promesa,
  modelo: Modelo,
  "beehiiv-alta": BeehiivAlta,
  "beehiiv-emails": BeehiivEmails,
  "beehiiv-optin": BeehiivOptin,
  "canva-cabecera": CanvaCabecera,
  "pagina-suscripcion": PaginaSuscripcion,
  plantilla: Plantilla,
  "primer-numero": PrimerNumero,
  envio: Envio,
  entregabilidad: Entregabilidad,
  crecimiento: Crecimiento,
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
  | "kit"
  | "ghost"
  | "netlify"
  | "mailtester"
  | "claude"
  | "dns";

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
    case "page":
      return tile(
        "#e7f0ff",
        <>
          <path d="M12 8v25" stroke="#1877f2" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 9h16l-3.5 5 3.5 5H12z" fill="#1877f2" />
        </>,
      );
    case "kit":
      return tile(
        "#fff0ee",
        <>
          <rect x="9" y="11" width="22" height="18" rx="4" fill="#fb6970" />
          <path d="M14 17l6 4.5 6-4.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>,
      );
    case "ghost":
      return tile(
        "#15171a",
        <>
          <path d="M12 30V18a8 8 0 0 1 16 0v12l-2.7-2-2.6 2-2.7-2-2.6 2-2.7-2z" fill="#fff" />
          <circle cx="17" cy="18" r="1.6" fill="#15171a" />
          <circle cx="23" cy="18" r="1.6" fill="#15171a" />
        </>,
      );
    case "netlify":
      return tile(
        "#e6f7f7",
        <>
          <path d="M20 7l13 13-13 13L7 20z" fill="none" stroke="#00a2a5" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M14 20h12M20 14v12" stroke="#00a2a5" strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "mailtester":
      return tile(
        "#e9f5ea",
        <>
          <rect x="7" y="11" width="22" height="16" rx="3" fill="#fff" stroke="#2e7d32" strokeWidth="2" />
          <path d="M8 13l10 7 10-7" fill="none" stroke="#2e7d32" strokeWidth="2" />
          <circle cx="29" cy="27" r="6" fill="#2e7d32" />
          <path d="M26.5 27l1.8 1.8 3.2-3.4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>,
      );
    case "claude":
      return tile(
        "#f6efe6",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5a4 4 0 0 1-4-4z" fill="#c96a48" />
          <path d="M14 15h12M14 19.5h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "dns":
      return tile(
        "#ecebff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#5b4bf5" strokeWidth="2.2" />
          <path d="M9 20h22M20 9c-4 4-4 18 0 22M20 9c4 4 4 18 0 22" stroke="#5b4bf5" strokeWidth="2" fill="none" />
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
