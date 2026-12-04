"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BULLET_AFTER, BULLET_BEFORE, CV_AFTER, CV_BEFORE_PLAIN, FILE_NAME, KEYWORDS } from "@/lib/challenges/videos/cv-ats";

// ══════════════════════════════════════════════════════════
//  Challenge 24 · CV que supera el ATS: de 40 a 85+ puntos de coincidencia
//  Versión PRO · 25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/cv-ats.ts: los instantes de aquí van atados a esos
//  subtítulos.
//
//  Caso INVENTADO: Dani Ortega y la oferta de Quillo (empresa inventada).
//  La oferta, los CV de antes y después y las 24 palabras clave son los
//  mismos que en el kit (scripts/challenges/cv-ats/build.py). Las pantallas
//  de Jobscan son una recreación con cifras ILUSTRATIVAS (41 % → 86 %), y así
//  se rotula en pantalla.
// ══════════════════════════════════════════════════════════

const JS = "#12a374";
const JS_DARK = "#0d3b2e";
const M_FG = "#4a3bd6";
const N_FG = "#8a5a00";
const DANI = { ini: "DO", col: "#7c4dff" };

// Qué palabras clave tiene cada CV (mismo cálculo que coverage() en build.py).
const afterText = [CV_AFTER.title, CV_AFTER.summary, ...CV_AFTER.skills.map((s) => s.join(": ")), ...CV_AFTER.jobs.flatMap((j) => [j[0], ...j[4]]), ...CV_AFTER.certs].join("\n").toLowerCase();
const timesIn = (txt: string, kw: string) => txt.split(kw.toLowerCase()).length - 1;
const KW = KEYWORDS.map(([k, lvl, w]) => ({ k, lvl, w, before: timesIn(CV_BEFORE_PLAIN.toLowerCase(), k), after: timesIn(afterText, k) }));

/** El medidor de Jobscan (recreación): un semicírculo con el porcentaje. */
function Gauge({ value, size = 220 }: { value: number; size?: number }) {
  const r = 80;
  const C = Math.PI * r;
  const col = value >= 75 ? JS : value >= 50 ? "#e08a00" : BAD;
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 200 124" aria-hidden>
      <path d="M20 110a80 80 0 0 1 160 0" fill="none" stroke="#e6ece9" strokeWidth="16" strokeLinecap="round" />
      <path d="M20 110a80 80 0 0 1 160 0" fill="none" stroke={col} strokeWidth="16" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - value / 100)} />
      <text x="100" y="100" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK}>
        {Math.round(value)}%
      </text>
      <text x="100" y="120" textAnchor="middle" fontSize="11" fill={MUTED}>
        Match Rate
      </text>
    </svg>
  );
}

function JobscanShell({ children, crumb = "Resume Scan" }: { children: ReactNode; crumb?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f8f7", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "9px 18px", background: "#fff", borderBottom: "1px solid #e3ebe8" }}>
        <Glyph k="jobscan" size={26} />
        <b style={{ color: JS_DARK }}>Jobscan</b>
        <span style={{ display: "flex", gap: 16, marginLeft: 20, color: "#55625e", fontSize: 12.5 }}>
          {["Dashboard", "Resume Scan", "LinkedIn", "Job Tracker"].map((x) => (
            <span key={x} style={{ fontWeight: x === crumb ? 800 : 500, color: x === crumb ? JS_DARK : undefined, borderBottom: x === crumb ? `2px solid ${JS}` : undefined }}>
              {x}
            </span>
          ))}
        </span>
        <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 6, background: "#e9f7f2", color: JS_DARK, fontSize: 12, fontWeight: 700 }}>Plan gratuito</span>
      </div>
      {children}
    </div>
  );
}

const HARD = ["lifecycle marketing", "CRM", "email marketing", "segmentation", "A/B testing", "retention", "SQL", "Braze", "GA4", "churn"];

function JobscanReport({ t, at, value, after }: { t: number; at: number; value: number; after?: boolean }) {
  const shown = count(t, at, at + 1800, 0, value);
  const has = (k: string) => (after ? KW.find((x) => x.k === k)!.after > 0 : KW.find((x) => x.k === k)!.before > 0);
  const search = [
    { k: "Título del puesto en el CV", ok: !!after },
    { k: "Email y teléfono", ok: !!after },
    { k: "Secciones estándar (Experience, Education)", ok: !!after },
    { k: "Formato de fechas", ok: !!after },
    { k: "Tipo y tamaño de archivo", ok: true },
  ];
  return (
    <div style={{ display: "flex", gap: 16, padding: 16, height: "calc(100% - 46px)", boxSizing: "border-box" }}>
      <div style={{ width: 280, background: "#fff", borderRadius: 12, padding: 16, textAlign: "center", ...rise(inn(t, at - 200, 400), 10) }}>
        <Gauge value={shown} />
        <div style={{ marginTop: 8, fontSize: 12.5, color: MUTED }}>Lifecycle Marketing Manager · Quillo</div>
        <div style={{ marginTop: 12, padding: "8px 10px", borderRadius: 8, background: "#f5f8f7", fontSize: 12.5, textAlign: "left" }}>
          Jobscan recomienda <b>75 % o más</b>.
        </div>
        <Tag tone="mute" style={{ marginTop: 12 }}>Cifras ilustrativas · caso inventado</Tag>
      </div>
      <div style={{ flex: 1, display: "grid", gap: 12, alignContent: "start" }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: "12px 16px", ...rise(inn(t, at + 400, 400), 10) }}>
          <b>Hard skills</b>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 20px", marginTop: 8 }}>
            {HARD.map((k, i) => {
              const ok = has(k);
              return (
                <span key={k} style={{ display: "flex", justifyContent: "space-between", padding: "4px 8px", borderRadius: 6, background: ok ? "#eef9f4" : "#fdf0ee", ...rise(inn(t, at + 600 + i * 120, 300), 6) }}>
                  {k}
                  <b style={{ color: ok ? JS : BAD }}>{ok ? "✓" : "✕"}</b>
                </span>
              );
            })}
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: "12px 16px", ...rise(inn(t, at + 1400, 400), 10) }}>
          <b>Searchability</b>
          <div style={{ display: "grid", gap: 4, marginTop: 8 }}>
            {search.map((s, i) => (
              <span key={s.k} style={{ display: "flex", gap: 8, ...rise(inn(t, at + 1600 + i * 150, 300), 6) }}>
                <b style={{ color: s.ok ? JS : "#e08a00" }}>{s.ok ? "✓" : "!"}</b> {s.k}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** El CV de antes: dos columnas, iconos, barras de nivel, contacto en el encabezado. */
function CvBefore({ t, marks }: { t: number; marks?: boolean }) {
  const dots = (n: number) => "●".repeat(n) + "○".repeat(5 - n);
  const mark = (at: number, label: string, style: CSSProperties) =>
    marks && t >= at ? (
      <span style={{ position: "absolute", padding: "3px 10px", borderRadius: 999, background: BAD, color: "#fff", fontWeight: 800, fontSize: 12, whiteSpace: "nowrap", zIndex: 3, ...pop(inn(t, at, 400)), ...style }}>{label}</span>
    ) : null;
  return (
    <div style={{ position: "relative", width: 520, height: 600, background: "#fff", borderRadius: 6, boxShadow: "0 20px 50px rgba(0,0,0,.25)", overflow: "visible", color: INK, fontSize: 11.5 }}>
      <div style={{ height: 70, background: "#2f2a4a", color: "#fff", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderRadius: "6px 6px 0 0", outline: marks && t >= 11000 ? `3px dashed ${BAD}` : undefined }}>
        <Avatar p={DANI} size={44} />
        <span>
          <b style={{ fontSize: 18, letterSpacing: ".04em" }}>DANI ORTEGA</b>
          <br />
          Especialista CRM
        </span>
        <span style={{ marginLeft: "auto", fontSize: 16, letterSpacing: 6 }}>☎ ✉ in</span>
      </div>
      {mark(11000, "Contacto en el encabezado", { left: 10, top: -14 })}
      <div style={{ display: "flex", height: 530 }}>
        <div style={{ flex: 1, padding: "16px 18px", outline: marks && t >= 11000 ? `3px dashed ${BAD}` : undefined, outlineOffset: -6 }}>
          <b style={{ color: "#6b46c1", letterSpacing: ".08em" }}>MI TRAYECTORIA</b>
          <div style={{ display: "grid", gridTemplateColumns: "70px 1fr", gap: "6px 10px", marginTop: 8, border: marks ? "1px solid #ddd" : undefined }}>
            <span style={{ color: MUTED }}>2020 – hoy</span>
            <span>
              <b>Tienda Albufera</b>
              <br />
              Responsable de las campañas de email y la newsletter. Gestión del CRM y de la segmentación de clientes.
            </span>
            <span style={{ color: MUTED }}>2018 – 2020</span>
            <span>
              <b>Agencia Marea</b>
              <br />
              Apoyo en campañas de email marketing para clientes.
            </span>
          </div>
          <b style={{ display: "block", color: "#6b46c1", letterSpacing: ".08em", marginTop: 16 }}>FORMACIÓN</b>
          <div style={{ marginTop: 6 }}>Grado en Publicidad y RR. PP. — Universitat de València</div>
        </div>
        <div style={{ width: 190, background: "#f3f0fb", padding: "16px 14px", outline: marks && t >= 5000 ? `3px dashed ${BAD}` : undefined, outlineOffset: -6 }}>
          <b style={{ color: "#6b46c1", letterSpacing: ".08em" }}>PERFIL</b>
          <p style={{ margin: "6px 0 12px" }}>Apasionada/o del marketing digital y de las personas, con ganas de nuevos retos.</p>
          <b style={{ color: "#6b46c1", letterSpacing: ".08em" }}>HABILIDADES</b>
          {[
            ["Email", 4],
            ["Klaviyo", 5],
            ["HubSpot", 3],
            ["Google Analytics", 2],
            ["Tests A/B", 2],
          ].map(([k, n]) => (
            <div key={k as string} style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span>{k}</span>
              <span style={{ color: "#6b46c1", letterSpacing: 1 }}>{dots(Number(n))}</span>
            </div>
          ))}
          <b style={{ display: "block", color: "#6b46c1", letterSpacing: ".08em", marginTop: 12 }}>IDIOMAS</b>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span>Inglés</span>
            <span style={{ color: "#6b46c1", letterSpacing: 1 }}>{dots(4)}</span>
          </div>
        </div>
      </div>
      {mark(5000, "Dos columnas", { left: 150, top: 420 })}
      {mark(6500, "Iconos en vez de palabras", { right: -10, top: 22 })}
      {mark(8000, "Barras de nivel", { right: 10, top: 300 })}
      {mark(12500, "Experiencia en una tabla", { left: 20, top: 120 })}
    </div>
  );
}

/** El CV de después, a una columna (cv-ejemplo-dani-ortega.docx). */
function CvAfter({ t, at = 0, hl = [] as string[], upto = 99 }: { t: number; at?: number; hl?: string[]; upto?: number }) {
  const mark = (txt: string) => {
    if (!hl.length) return txt;
    const parts: ReactNode[] = [];
    let rest = txt;
    let i = 0;
    while (rest.length) {
      let best = -1;
      let kw = "";
      for (const k of hl) {
        const p = rest.toLowerCase().indexOf(k.toLowerCase());
        if (p >= 0 && (best < 0 || p < best)) {
          best = p;
          kw = k;
        }
      }
      if (best < 0) {
        parts.push(rest);
        break;
      }
      parts.push(rest.slice(0, best));
      parts.push(
        <mark key={i++} style={{ background: "#ecebff", color: M_FG, fontWeight: 700, padding: "0 2px", borderRadius: 3 }}>
          {rest.slice(best, best + kw.length)}
        </mark>,
      );
      rest = rest.slice(best + kw.length);
    }
    return parts;
  };
  const sec = (s: string, n: number) => (n <= upto ? <div style={{ marginTop: 10, fontWeight: 800, fontSize: 12, letterSpacing: ".06em", borderBottom: "1px solid #9aa3b5", paddingBottom: 1, ...rise(inn(t, at + n * 250, 400), 6) }}>{s}</div> : null);
  return (
    <div style={{ fontSize: 11, lineHeight: 1.45, color: INK }}>
      <b style={{ fontSize: 20 }}>{CV_AFTER.name}</b>
      <div style={{ fontWeight: 700, fontSize: 12.5 }}>{mark(CV_AFTER.title)}</div>
      <div style={{ color: "#3d3950" }}>{CV_AFTER.contact}</div>
      {sec("SUMMARY", 1)}
      {upto >= 1 && <div>{mark(CV_AFTER.summary)}</div>}
      {sec("SKILLS", 2)}
      {upto >= 2 &&
        CV_AFTER.skills.map(([k, v]) => (
          <div key={k}>
            <b>{k}:</b> {mark(v)}
          </div>
        ))}
      {sec("EXPERIENCE", 3)}
      {upto >= 3 &&
        CV_AFTER.jobs.slice(0, 1).map(([ti, co, loc, dates, bl]) => (
          <div key={ti}>
            <b>{ti}</b> — {co}
            <div style={{ fontStyle: "italic", color: "#3d3950" }}>
              {loc} | {dates}
            </div>
            {bl.slice(0, 4).map((b) => (
              <div key={b} style={{ paddingLeft: 12, textIndent: -10 }}>
                • {mark(b)}
              </div>
            ))}
          </div>
        ))}
      {sec("EDUCATION", 4)}
      {upto >= 4 && <div>BA in Advertising and Public Relations — Universitat de València | 2018</div>}
      {sec("CERTIFICATIONS", 5)}
      {upto >= 5 && <div>{CV_AFTER.certs.join(" · ")}</div>}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="CV que supera el ATS: de 40 a 85+ puntos de coincidencia" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, title: string) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{title}</b>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head("#1a73e8", "docs", "CV · una columna")}
        <div style={{ padding: "8px 18px", transform: "scale(.82)", transformOrigin: "top left", width: "120%" }}>
          <CvAfter t={t} at={200} upto={3} />
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(BRAND, "ats", "Bullet: verbo + qué + métrica")}
        <div style={{ padding: 18, fontSize: 14, lineHeight: 1.5 }}>
          <div style={{ color: MUTED, textDecoration: t > 7000 ? "line-through" : undefined }}>{BULLET_BEFORE}</div>
          <div style={{ marginTop: 10, fontWeight: 600, ...rise(inn(t, 7200, 500), 8) }}>{BULLET_AFTER}</div>
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        {head(JS, "jobscan", "Jobscan · Match Rate")}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", padding: 10 }}>
          <div style={{ textAlign: "center" }}>
            <Gauge value={41} size={190} />
            <small style={{ color: MUTED }}>Antes</small>
          </div>
          <b style={{ fontSize: 30, color: MUTED }}>→</b>
          <div style={{ textAlign: "center" }}>
            <Gauge value={count(t, 12000, 14500, 41, 86)} size={190} />
            <small style={{ color: MUTED }}>Después</small>
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <Tag tone="mute">Cifras ilustrativas · caso inventado</Tag>
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        {head("#e08a00", "calendar", "Por cada oferta · 20 minutos")}
        <div style={{ display: "flex", gap: 8, padding: 20 }}>
          {[
            ["5 min", "Palabras clave", 1],
            ["10 min", "Titular, resumen y 3 bullets", 2],
            ["5 min", "Escáner, texto plano y PDF", 1],
          ].map(([a, b, f], i) => (
            <div key={a as string + i} style={{ flex: Number(f), padding: 12, borderRadius: 10, background: ["#ecebff", "#fff4dc", "#e7f6f3"][i], ...pop(inn(t, 16700 + i * 300, 400)) }}>
              <b style={{ fontSize: 18 }}>{a}</b>
              <div style={{ fontSize: 13 }}>{b}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 578, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 20, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Una puntuación alta no garantiza entrevistas.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsCompare
      t={t}
      jobs={[
        {
          job: "Medir la coincidencia con la oferta",
          at: 4500,
          pickAt: 9000,
          opts: [
            { k: "jobscan", name: "Jobscan", plan: "Informe gratis · Premium 49,95 $/mes" },
            { k: "rw", name: "Resume Worded", plan: "Gratis limitado · Pro 19 $/mes anual" },
            { k: "teal", name: "Teal", plan: "Gratis · Teal+ 29 $/mes" },
          ],
          reason: "Coincidencia palabra a palabra y avisos de formato en el mismo informe.",
        },
        {
          job: "Escribir y exportar el CV",
          at: 15000,
          pickAt: 16800,
          opts: [
            { k: "docs", name: "Google Docs", plan: "Gratis" },
            { k: "word", name: "Word para la web", plan: "Gratis con cuenta Microsoft" },
            { k: "libre", name: "LibreOffice Writer", plan: "Gratis · sin cuenta" },
          ],
          reason: "Abre la plantilla .docx, exporta PDF con texto real y guarda versiones.",
        },
        {
          job: "Adaptarlo a cada oferta con IA",
          at: 20500,
          pickAt: 22300,
          opts: [
            { k: "claude", name: "Claude (Proyectos)", plan: "Gratis · Pro 20 $/mes" },
            { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
            { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
          ],
          reason: "CV maestro en un Proyecto y la regla de no inventar cifras siempre activa.",
        },
      ]}
    />
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsList
      t={t}
      rows={[
        { k: "jobscan", name: "Jobscan", url: "app.jobscan.co/auth/signup", plan: "Gratis · escaneos limitados", at: 3500 },
        { k: "docs", name: "Google Docs", url: "accounts.google.com/signup", plan: "Gratis", at: 8000 },
        { k: "claude", name: "Claude", url: "claude.ai/login?plan=free", plan: "Gratis", at: 11500 },
        { k: "linkedin", name: "Tu oferta real", url: "la página de la oferta, abierta", plan: "Una sola", at: 13500 },
      ]}
      side={
        <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 4200, 500)) }}>
          <b style={{ fontSize: 16 }}>Escaneos gratis: úsalos bien</b>
          <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
            {[
              ["1.º", "CV actual · punto de partida"],
              ["Gratis", "Escáner del kit, cuantas veces quieras"],
              ["2.º", "CV nuevo · comprobación final"],
            ].map(([d, x], i) => (
              <div key={x} style={{ display: "flex", gap: 10, ...rise(inn(t, 4600 + i * 500, 400), 8) }}>
                <b style={{ width: 52, color: JS_DARK }}>{d}</b>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}

// ── 05 · Kit ──────────────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <KitGrid
      t={t}
      title={
        <>
          El kit: <em>6 archivos</em> que vas a usar hoy
        </>
      }
      files={[
        { ext: "DOCX", color: "#2b579a", file: "plantilla-cv-ats.docx", use: "Una columna, sin tablas, con estilos de título reales.", at: 3500 },
        { ext: "DOCX", color: "#2b579a", file: "cv-ejemplo-dani-ortega.docx", use: "El CV del ejemplo, ya reescrito para la oferta.", at: 5500 },
        { ext: "XLSX", color: "#188038", file: "escaner-palabras-clave.xlsx", use: "Escáner, constructor de bullets y checklist.", at: 8000 },
        { ext: "MD", color: "#3d3950", file: "checklist-ats.md", use: "30 comprobaciones y la prueba del texto plano.", at: 13000 },
        { ext: "MD", color: "#3d3950", file: "prompts-cv-ats.md", use: "5 prompts: palabras, bullets, resumen, adaptar y revisar.", at: 14500 },
        { ext: "CSV", color: "#e08a00", file: "banco-verbos-logros.csv", use: "60 verbos de acción con plantilla de logro.", at: 16000 },
      ]}
    />
  );
}

// ── 06 · Cómo lee un ATS ──────────────────────────────────
function ComoLeeAts({ t }: SceneProps) {
  const fields = [
    ["Nombre", "Dani Ortega"],
    ["Email", "dani.ortega@example.com"],
    ["Puesto", "CRM Marketing Specialist"],
    ["Fechas", "03/2020 – Present"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Qué hace de verdad un <em>ATS</em> con tu CV
      </h2>
      <div style={{ ...panel, left: 60, top: 170, width: 200, height: 250, padding: 16, ...rise(inn(t, 1500, 500), 16) }}>
        <FileIcon ext="PDF" color={BAD} size={50} />
        <b style={{ display: "block", marginTop: 8 }}>Tu CV</b>
        <small style={{ color: MUTED }}>Lo subes al portal de empleo</small>
      </div>
      <div style={{ position: "absolute", left: 270, top: 280, color: BRAND, fontSize: 30, fontWeight: 800, opacity: inn(t, 5000, 400) }}>→</div>
      <div style={{ ...panel, left: 310, top: 170, width: 330, height: 250, padding: 16, ...rise(inn(t, 5000, 500), 16), ...ring(t >= 5000 && t < 11000) }}>
        <b>1 · El parser</b>
        <small style={{ display: "block", color: MUTED }}>Reparte el texto en campos</small>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {fields.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 8, fontSize: 13, ...rise(inn(t, 6000 + i * 600, 300), 6) }}>
              <span style={{ width: 64, color: MUTED }}>{k}</span>
              <span style={{ flex: 1, padding: "3px 8px", borderRadius: 6, background: "#f1f0f6" }}>{typed(v, t, 6200 + i * 600, 40)}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 650, top: 280, color: BRAND, fontSize: 30, fontWeight: 800, opacity: inn(t, 11000, 400) }}>→</div>
      <div style={{ ...panel, left: 690, top: 170, width: 530, height: 250, padding: 16, ...rise(inn(t, 11000, 500), 16), ...ring(t >= 11000 && t < 17000) }}>
        <b>2 · Quien recluta busca y filtra</b>
        <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5 }}>
          ⌕ {typed('"lifecycle marketing" AND SQL AND "A/B testing"', t, 11600, 30)}
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 13 }}>
          {[
            ["Candidatura 112", true],
            ["Candidatura 087", true],
            ["Dani Ortega (CV antiguo)", false],
          ].map(([n, ok], i) => (
            <div key={String(n)} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: ok ? "#eef9f4" : "#fdf0ee", ...rise(inn(t, 13500 + i * 400, 300), 6) }}>
              <span>{n}</span>
              <b style={{ color: ok ? OK : BAD }}>{ok ? "aparece" : "no aparece: no tiene esas palabras"}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 450, width: 580, padding: 18, ...rise(inn(t, 17000, 500), 16), ...ring(t >= 17000 && t < 22000) }}>
        <b>Lo que descarta solo: las preguntas eliminatorias</b>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10, fontSize: 13.5 }}>
          <span style={{ flex: 1, padding: "8px 12px", borderRadius: 8, background: "#f1f0f6" }}>¿Tienes permiso para trabajar en la UE?</span>
          <Tag tone="bad">No → descarte automático</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 670, top: 450, width: 550, padding: 18, ...rise(inn(t, 22000, 500), 16) }}>
        <b>El mito</b>
        <div style={{ marginTop: 6, fontSize: 14, lineHeight: 1.45 }}>
          <s style={{ color: MUTED }}>«El ATS rechaza tu CV por puntuación»</s>. Ningún proveedor lo afirma; Greenhouse dice que su puntuación con IA no avanza ni rechaza a nadie.
        </div>
      </div>
    </div>
  );
}

// ── 07 · La oferta ────────────────────────────────────────
const AD_LINES: { txt: string; kw?: string[]; nice?: boolean; h?: boolean }[] = [
  { txt: "About the role", h: true },
  { txt: "You will own Quillo's lifecycle marketing across email, push notifications and in-app messaging for 1.2M users, from onboarding to retention and win-back.", kw: ["lifecycle marketing", "push notifications", "in-app", "onboarding", "retention"] },
  { txt: "What you'll do", h: true },
  { txt: "Design and run customer journeys in Braze: onboarding, activation, retention and churn prevention.", kw: ["customer journeys", "Braze", "churn"] },
  { txt: "Build segmentation with SQL and our CRM data; define audiences with Product and Data.", kw: ["segmentation", "SQL", "CRM"] },
  { txt: "Run A/B testing and experimentation on every journey and report results in GA4 and Looker Studio.", kw: ["A/B testing", "experimentation", "GA4"] },
  { txt: "What you bring (required)", h: true },
  { txt: "4+ years in lifecycle marketing, CRM or email marketing at a B2C app or e-commerce.", kw: ["email marketing"] },
  { txt: "Hands-on with an ESP / marketing automation platform (Braze, HubSpot, Klaviyo or similar).", kw: ["marketing automation", "HubSpot", "Klaviyo"] },
  { txt: "Solid SQL and analytics (GA4). Fluent English (C1); copywriting skills.", kw: ["English", "copywriting"] },
  { txt: "Nice to have", h: true },
  { txt: "Looker Studio, Amplitude, Figma.", nice: true },
];

function hlText(txt: string, kws: string[] | undefined, on: boolean, nice?: boolean): ReactNode {
  if (nice) return <span style={{ background: on ? "#fff4dc" : undefined, color: on ? N_FG : undefined, fontWeight: on ? 700 : 400 }}>{txt}</span>;
  if (!kws || !on) return txt;
  const out: ReactNode[] = [];
  let rest = txt;
  let i = 0;
  while (rest) {
    let best = -1;
    let kw = "";
    for (const k of kws) {
      const p = rest.indexOf(k);
      if (p >= 0 && (best < 0 || p < best)) {
        best = p;
        kw = k;
      }
    }
    if (best < 0) {
      out.push(rest);
      break;
    }
    out.push(rest.slice(0, best));
    out.push(
      <mark key={i++} style={{ background: "#ecebff", color: M_FG, fontWeight: 800, padding: "0 2px", borderRadius: 3 }}>
        {kw}
      </mark>,
    );
    rest = rest.slice(best + kw.length);
  }
  return out;
}

function OfertaReal({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={600} url="careers.quillo.example/jobs/lifecycle-marketing-manager" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "22px 34px", fontSize: 13.5, lineHeight: 1.55, overflow: "hidden" }}>
          <small style={{ color: MUTED }}>Quillo · Remote, EU (CET ± 2h) · Full-time · Oferta INVENTADA para el ejemplo</small>
          <h3 style={{ margin: "4px 0 12px", fontSize: 26, background: t >= 6000 && t < 12000 ? "#fff4dc" : undefined, display: "inline-block" }}>Lifecycle Marketing Manager</h3>
          {AD_LINES.map((l, i) =>
            l.h ? (
              <b key={i} style={{ display: "block", marginTop: 8 }}>
                {l.txt}
              </b>
            ) : (
              <div key={i} style={{ paddingLeft: 14, textIndent: -12 }}>
                • {hlText(l.txt, l.kw, t >= 12000, l.nice && t >= 18000)}
              </div>
            ),
          )}
          <span style={{ display: "inline-block", marginTop: 14, padding: "8px 18px", borderRadius: 6, background: "#1f2a44", color: "#fff", fontWeight: 700 }}>Apply for this job</span>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 80, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 6000, 500), 16) }}>
        <b>Lee como quien recluta</b>
        <div>1. El título exacto</div>
        <div>2. Lo que harás</div>
        <div>3. Lo que exigen</div>
        <div>4. Lo que valoran</div>
      </div>
      <div style={{ ...panel, left: 950, top: 270, width: 270, padding: 18, fontSize: 13.5, ...rise(inn(t, 12000, 500), 16) }}>
        <b style={{ color: M_FG }}>Imprescindibles</b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
          {["lifecycle marketing", "CRM", "segmentation", "A/B testing", "retention", "SQL"].map((k, i) => (
            <Tag key={k} tone="info" style={pop(inn(t, 12300 + i * 250, 300))}>
              {k}
            </Tag>
          ))}
        </div>
        <b style={{ display: "block", color: N_FG, marginTop: 12, opacity: inn(t, 18000, 300) }}>Nice to have</b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
          {["Looker Studio", "Amplitude", "Figma"].map((k, i) => (
            <Tag key={k} tone="warn" style={pop(inn(t, 18300 + i * 250, 300))}>
              {k}
            </Tag>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 08 · Palabras clave con Claude ────────────────────────
function PalabrasClave({ t }: SceneProps) {
  const sheet = t >= 16000;
  const tier = (l: string) => (l === "Título" ? "info" : l === "Imprescindible" ? "ok" : l === "Importante" ? "warn" : "mute");
  return (
    <div className="axr-vs axr-vs--soft">
      {!sheet ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/chat · CV" style={rise(inn(t, 0, 600), 30)}>
          <ClaudeShell project="CV" input={t < 2400 ? typed("Eres reclutador/a técnico para puestos en remoto. Te pego una oferta…", t, 300, 40) : <span style={{ color: "#9a958a" }}>Responde a Claude…</span>} focus={t < 2400}>
            {t >= 2400 && (
              <UserMsg style={rise(inn(t, 2400, 400), 8)}>
                <b>Prompt 1 · palabras clave</b> — Extrae las palabras clave tal como aparecen escritas… Título 3, Imprescindible 3, Importante 2, Extra 1… OFERTA: Lifecycle Marketing Manager — Quillo…
              </UserMsg>
            )}
            {t >= 4800 && (
              <div style={{ fontSize: 12.5, ...rise(inn(t, 4800, 400), 8) }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <Glyph k="claude" size={20} />
                  <span style={{ color: "#6b675e" }}>24 palabras clave, ordenadas por peso:</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                  {KW.slice(0, 18).map((k, i) => (
                    <span key={k.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 10px", borderRadius: 8, background: "#fff", border: "1px solid #e6e2d6", ...rise(inn(t, 5200 + i * 150, 250), 6) }}>
                      <b style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{k.k}</b>
                      <Tag tone={tier(k.lvl)} style={{ opacity: t >= 10500 ? 1 : 0.15 }}>
                        {k.lvl} · {k.w}
                      </Tag>
                    </span>
                  ))}
                </div>
                <div style={{ color: "#6b675e", marginTop: 6 }}>… y 6 más (Extra · 1)</div>
              </div>
            )}
          </ClaudeShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="escaner-palabras-clave.xlsx · Resultado" style={pop(inn(t, 16000, 500))}>
          <SheetShell file="escaner-palabras-clave.xlsx" tabs={["Instrucciones", "Resultado", "CV", "Bullets", "Checklist", "Oferta"]} active="Resultado" cell="B5" formula="Lifecycle Marketing Manager">
            <Grid
              t={t}
              at={16300}
              every={80}
              rowH={30}
              font={12.5}
              numbers
              firstRow={5}
              cols={[
                { h: "Palabra clave (como en la oferta)", w: 300 },
                { h: "Nivel", w: 150 },
                { h: "Peso", w: 70, align: "center" },
              ]}
              rows={KW.slice(0, 14).map((k) => [<b key="k">{k.k}</b>, <span key="l" style={{ background: INPUT_BG, padding: "2px 8px" }}>{k.lvl}</span>, <span key="w" style={{ background: INPUT_BG, padding: "2px 8px", fontWeight: 700 }}>{k.w}</span>])}
            />
          </SheetShell>
        </AppWindow>
      )}
      <Keys t={t} at={16200} label="⌘ V" x={640} y={600} />
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 09 · Jobscan: antes ───────────────────────────────────
function JobscanAntes({ t }: SceneProps) {
  const report = t >= 6000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.jobscan.co/scan" style={rise(inn(t, 0, 600), 30)}>
        <JobscanShell>
          {!report ? (
            <div style={{ display: "flex", gap: 16, padding: 18, height: 480 }}>
              {[
                ["Resume", "CV-Dani-Ortega.pdf · subido", CV_BEFORE_PLAIN],
                ["Job Description", "Pegada", AD_LINES.map((l) => l.txt).join("\n")],
              ].map(([h, s, body], i) => (
                <div key={h} style={{ flex: 1, background: "#fff", borderRadius: 12, padding: 14, display: "flex", flexDirection: "column" }}>
                  <b>{h}</b>
                  <small style={{ color: JS_DARK }}>{s}</small>
                  <pre style={{ flex: 1, margin: "8px 0 0", padding: 10, borderRadius: 8, background: "#f5f8f7", whiteSpace: "pre-wrap", fontSize: 10.5, overflow: "hidden", fontFamily: "inherit", opacity: inn(t, 800 + i * 900, 500) }}>{body}</pre>
                </div>
              ))}
            </div>
          ) : (
            <JobscanReport t={t} at={6500} value={41} />
          )}
          {!report && <span style={{ position: "absolute", left: "50%", bottom: 22, transform: "translateX(-50%)", padding: "10px 40px", borderRadius: 8, background: JS, color: "#fff", fontWeight: 800 }}>Scan</span>}
        </JobscanShell>
      </AppWindow>
      <Spot t={t} at={12000} until={17000} x={404} y={128} w={804} h={196} />
      <Spot t={t} at={17000} until={22000} x={404} y={338} w={804} h={170} />
      <Cursor t={t} path={[[3500, [800, 400]], [5200, [640, 590]]]} clicks={[5400]} />
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 10 · Lo que rompe el parser ───────────────────────────
function RompeParser({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 90, top: 60, ...rise(inn(t, 0, 600), 20) }}>
        <CvBefore t={t} marks />
      </div>
      <div style={{ ...panel, left: 690, top: 80, width: 520, padding: 22, ...rise(inn(t, 17000, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>support.greenhouse.io · Unsuccessful resume parse</small>
        <b style={{ display: "block", fontSize: 17, margin: "6px 0 10px" }}>Lo que hace fallar el análisis del CV</b>
        {["Tablas, encabezados y pies de página", "Contacto en el encabezado, el pie o un cuadro de texto", "Gráficos, fotos o WordArt", "CV subido como imagen", "Diseño a varias columnas"].map((x, i) => (
          <div key={x} style={{ display: "flex", gap: 8, fontSize: 14, marginTop: 5, ...rise(inn(t, 17400 + i * 350, 300), 6) }}>
            <b style={{ color: BAD }}>✕</b> {x}
          </div>
        ))}
      </div>
      {t >= 23000 && (
        <div style={{ ...panel, left: 690, top: 420, width: 520, padding: 22, textAlign: "center", ...pop(inn(t, 23000, 500)) }}>
          <div style={{ fontSize: 34, letterSpacing: 6, color: "#6b46c1" }}>●●●●○</div>
          <div style={{ fontSize: 15, marginTop: 6 }}>
            ¿Inglés «4 de 5»? Mejor: <b>English (C1, EF SET 2026)</b>
          </div>
        </div>
      )}
    </div>
  );
}

// ── 11 · La prueba del texto plano ────────────────────────
function TextoPlano({ t }: SceneProps) {
  const lines = CV_BEFORE_PLAIN.split("\n");
  const pasted = t >= 9000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, transform: "scale(.82)", transformOrigin: "top left", opacity: 1 - prog(t, 6000, 8000) * 0.6 }}>
        <CvBefore t={t} />
      </div>
      <AppWindow x={520} y={40} w={700} h={560} url="TextEdit · Sin título (texto normal)" style={{ ...rise(inn(t, 5000, 600), 30) }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 22px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, lineHeight: 1.7, color: INK, whiteSpace: "pre" }}>
          {pasted
            ? lines.map((l, i) => {
                const mixed = l.includes("      ") && t >= 9500;
                return (
                  <div key={i} style={{ opacity: inn(t, 9000 + i * 90, 200), background: mixed ? "#fdecea" : undefined }}>
                    {l}
                  </div>
                );
              })
            : <Caret t={t} />}
        </div>
      </AppWindow>
      <Keys t={t} at={1000} label="⌘ A" x={300} y={600} />
      <Keys t={t} at={2600} label="⌘ C" x={300} y={600} />
      <Keys t={t} at={6400} label="⇧ ⌘ T" x={870} y={620} />
      <Keys t={t} at={8400} label="⌘ V" x={870} y={620} />
      <Rule t={t} at={9800} until={22000} label="Lo que ve el parser" style={{ left: 560, bottom: 40, width: 620 }}>
        Columnas mezcladas línea a línea e iconos convertidos en cuadros vacíos.
      </Rule>
      <Turn t={t} at={14500} min={3} />
    </div>
  );
}

// ── 12 · Una columna ──────────────────────────────────────
function UnaColumna({ t }: SceneProps) {
  const nm = typed("DANI ORTEGA", t, 800, 14);
  const ti = typed("Lifecycle Marketing Manager · CRM & Email Marketing", t, 11200, 30);
  const ct = typed(CV_AFTER.contact, t, 5800, 45);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={600} url="docs.google.com · plantilla-cv-ats.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocShell file="plantilla-cv-ats.docx">
          <b style={{ fontSize: 22 }}>{nm || "NOMBRE APELLIDO"}</b>
          <div style={{ fontWeight: 700, background: t >= 11000 && t < 16500 ? "#fff4dc" : undefined }}>{ti || "[Título exacto del puesto de la oferta] · [Especialidad 1] & [Especialidad 2]"}</div>
          <div style={{ color: "#3d3950", background: t >= 5500 && t < 11000 ? "#e7f6f3" : undefined }}>{ct || "[Ciudad, País] (remote, [zona horaria]) · [email] · [teléfono] · linkedin.com/in/[tu-url]"}</div>
          {["SUMMARY", "SKILLS", "EXPERIENCE", "EDUCATION", "CERTIFICATIONS"].map((s, i) => (
            <div key={s} style={{ marginTop: 16, ...rise(inn(t, 16500 + i * 500, 400), 6) }}>
              <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: ".06em", borderBottom: "1px solid #9aa3b5" }}>
                {s} <small style={{ color: "#1a73e8", fontWeight: 600, letterSpacing: 0 }}>· Título 1</small>
              </div>
              <div style={{ color: MUTED }}>{["3–4 líneas con 4–6 palabras clave y un logro real", "Área: palabra, palabra, palabra", "Cargo — Empresa · Ciudad | MM/AAAA – Present + 3–5 bullets", "Título — Centro | Año", "Nombre exacto — Emisor, año"][i]}</div>
            </div>
          ))}
        </DocShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 70, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 5500, 500), 16), ...ring(t >= 5500 && t < 11000) }}>
        <b>Contacto en el cuerpo</b>
        <div>Escrito con palabras: ciudad y zona horaria, email, teléfono con prefijo, LinkedIn.</div>
      </div>
      <div style={{ ...panel, left: 950, top: 240, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 11000, 500), 16), ...ring(t >= 11000 && t < 16500) }}>
        <b>El título exacto</b>
        <div>El de la oferta, tal cual. Es lo primero que se busca.</div>
      </div>
      <div style={{ ...panel, left: 950, top: 410, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 16500, 500), 16), ...ring(t >= 16500) }}>
        <b>Estilos reales</b>
        <div>Formato › Estilos de párrafo › Título 1. Sin tablas ni columnas.</div>
      </div>
      <Turn t={t} at={22500} min={6} />
    </div>
  );
}

// ── 13 · Secciones y fechas ───────────────────────────────
function SeccionesFechas({ t }: SceneProps) {
  const pairs = [
    { at: 3500, bad: "Mi trayectoria", good: "EXPERIENCE" },
    { at: 5000, bad: "Lo que sé hacer", good: "SKILLS" },
    { at: 6500, bad: "Dónde aprendí", good: "EDUCATION" },
    { at: 9000, bad: "2020 – hoy", good: "03/2020 – Present" },
    { at: 10500, bad: "'18-'20", good: "09/2018 – 02/2020" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Secciones y fechas <em>estándar</em>
      </h2>
      {pairs.map((p, i) => {
        const fixed = t >= p.at + 1200;
        return (
          <div key={p.bad} style={{ ...panel, left: 200, top: 150 + i * 80, width: 880, height: 64, padding: "0 24px", display: "flex", alignItems: "center", gap: 20, ...rise(inn(t, 500 + i * 250, 400), 10), ...ring(t >= p.at && t < p.at + 1600) }}>
            <span style={{ flex: 1, fontSize: 18, color: fixed ? MUTED : INK, textDecoration: fixed ? "line-through" : undefined }}>{p.bad}</span>
            <b style={{ fontSize: 24, color: MUTED }}>→</b>
            <b style={{ flex: 1, fontSize: 18, color: OK, opacity: fixed ? 1 : 0.15 }}>{p.good}</b>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 290, top: 570, width: 700, padding: "12px 20px", borderRadius: 14, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 18, textAlign: "center", ...pop(inn(t, 14500, 500)) }}>Cada puesto con su fecha: la antigüedad se calcula bien.</div>
    </div>
  );
}

// ── 14 · La fórmula del bullet ────────────────────────────
function FormulaBullet({ t }: SceneProps) {
  const parts = [
    { k: "Verbo", c: "#7c4dff", txt: "Launched", ex: "Launched · Cut · Rebuilt · Ran", at: 4500 },
    { k: "Qué (con palabra clave)", c: "#1a73e8", txt: "9 lifecycle journeys in Klaviyo (welcome, onboarding, cart recovery, win-back),", ex: "9 lifecycle journeys in Klaviyo", at: 6000 },
    { k: "Métrica", c: OK, txt: "lifting email-attributed revenue from 14% to 22% of online sales", ex: "de 14 % a 22 % · ×2 · −9 puntos", at: 7500 },
    { k: "Cuándo / cómo", c: "#e08a00", txt: "in 12 months.", ex: "in 12 months · with SQL exports", at: 9000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        La fórmula de <em>cada bullet</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 150, width: 1160, display: "flex", gap: 10 }}>
        {parts.map((p) => (
          <div key={p.k} style={{ flex: 1, padding: "14px 16px", borderRadius: 14, background: t >= p.at ? "#fff" : "#f6f5fb", borderTop: `5px solid ${p.c}`, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, 600 + parts.indexOf(p) * 300, 400)), ...ring(t >= p.at && t < p.at + 1500) }}>
            <b style={{ color: p.c }}>{p.k}</b>
            <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.4, minHeight: 64, opacity: inn(t, p.at + 300, 400) }}>{p.ex}</div>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 300, width: 1160, padding: 24, ...rise(inn(t, 11000, 500), 16) }}>
        <small style={{ color: BAD, fontWeight: 800, letterSpacing: ".08em" }}>ANTES</small>
        <div style={{ fontSize: 20, marginTop: 4, color: t >= 16000 ? MUTED : INK, textDecoration: t >= 16000 ? "line-through" : undefined }}>{BULLET_BEFORE}</div>
      </div>
      <div style={{ ...panel, left: 60, top: 420, width: 1160, padding: 24, ...rise(inn(t, 16000, 500), 16) }}>
        <small style={{ color: OK, fontWeight: 800, letterSpacing: ".08em" }}>DESPUÉS</small>
        <div style={{ fontSize: 20, marginTop: 4, lineHeight: 1.5 }}>
          {parts.map((p, i) => (
            <span key={p.k} style={{ borderBottom: `3px solid ${p.c}`, marginRight: 6, opacity: inn(t, 16300 + i * 600, 400) }}>
              {p.txt}
            </span>
          ))}
        </div>
      </div>
      <Rule t={t} at={22000} until={26000} label="La regla" style={{ left: 380, top: 590, width: 520 }}>
        Las cifras, solo reales: te las preguntarán en la entrevista.
      </Rule>
    </div>
  );
}

// ── 15 · Reescribir bullets ───────────────────────────────
function ReescribeBullets({ t }: SceneProps) {
  const sheet = t >= 12000;
  const rows = [
    ["Launched", "9 lifecycle journeys in Klaviyo…", "Sí", "OK"],
    ["Cut", "90-day churn of first-time buyers from 61% to 52%…", "Sí", "OK"],
    ["Ran", "24 A/B tests on subject lines, timing and offers…", "Sí", "OK"],
    ["Rebuilt", "customer segmentation in HubSpot CRM…", "Sí", "OK"],
    ["Responsable de", "las campañas de email.", "No", "Empieza por un verbo de acción"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {!sheet ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/chat · CV" style={rise(inn(t, 0, 600), 30)}>
          <ClaudeShell project="CV" input={<span style={{ color: "#9a958a" }}>Responde a Claude…</span>}>
            <UserMsg style={rise(inn(t, 300, 400), 8)}>
              <b>Prompt 2 · bullets</b> — Reescribe estos bullets… Usa SOLO los datos que te doy. Si falta una cifra, escribe [CIFRA]… · «Gestión del CRM y de la segmentación de clientes.»
            </UserMsg>
            {t >= 2500 && (
              <div style={{ fontSize: 13, display: "grid", gap: 8, ...rise(inn(t, 2500, 400), 8) }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Glyph k="claude" size={20} />
                  <span style={{ color: "#6b675e" }}>Versión fuerte:</span>
                </div>
                <div style={{ padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #e6e2d6" }}>
                  Rebuilt customer segmentation in HubSpot CRM with SQL exports, moving from <mark style={{ background: t >= 5500 ? "#fbe9e1" : "#fff", color: "#a1452a", fontWeight: 800 }}>[CIFRA]</mark> to <mark style={{ background: t >= 5500 ? "#fbe9e1" : "#fff", color: "#a1452a", fontWeight: 800 }}>[CIFRA]</mark> behaviour-based segments.
                </div>
                {t >= 6500 && <div style={{ color: "#6b675e", ...rise(inn(t, 6500, 400), 6) }}>Pregunta: ¿cuántos segmentos teníais antes y cuántos después? No lo invento.</div>}
                {t >= 9000 && <UserMsg style={rise(inn(t, 9000, 400), 6)}>Antes 3, después 11.</UserMsg>}
              </div>
            )}
          </ClaudeShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="escaner-palabras-clave.xlsx · Bullets" style={pop(inn(t, 12000, 500))}>
          <SheetShell file="escaner-palabras-clave.xlsx" tabs={["Instrucciones", "Resultado", "CV", "Bullets", "Checklist", "Oferta"]} active="Bullets" cell="I10" formula={'=IF(F10="","",IF(OR(LEFT(B10,11)="Responsable",…),"Empieza por un verbo de acción",…))'}>
            <Grid
              t={t}
              at={12300}
              every={250}
              rowH={46}
              font={13}
              numbers
              firstRow={6}
              hl={t >= 15000 ? [4] : undefined}
              cols={[
                { h: "Verbo", w: 130 },
                { h: "Qué + métrica + cómo", w: 470 },
                { h: "¿Número?", w: 90, align: "center" },
                { h: "Revisión", w: 290 },
              ]}
              rows={rows.map(([v, q, n, r]) => [<b key="v">{v}</b>, q, <b key="n" style={{ color: n === "Sí" ? OK : BAD }}>{n}</b>, <Tag key="r" tone={r === "OK" ? "ok" : "bad"}>{r}</Tag>])}
            />
          </SheetShell>
        </AppWindow>
      )}
      <Rule t={t} at={18500} until={26000} label="Cuántos" style={{ left: 760, top: 470, width: 400 }}>
        5 bullets en el puesto actual, 2–3 en los anteriores.
      </Rule>
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

// ── 16 · Espejo de palabras clave ─────────────────────────
function Espejo({ t }: SceneProps) {
  const pairs = [
    { at: 5000, ad: "A/B testing", bad: "tests A/B", ok: "A/B testing" },
    { at: 7500, ad: "retention", bad: "retención", ok: "retention" },
    { at: 10500, ad: "SEO", bad: "SEO", ok: "Search Engine Optimization (SEO)" },
  ];
  const hidden = t >= 16500 && t < 22000;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Espejo de palabras clave, <em>sin relleno</em>
      </h2>
      {pairs.map((p, i) => {
        const fixed = t >= p.at + 1400;
        return (
          <div key={p.ad} style={{ ...panel, left: 60, top: 150 + i * 100, width: 700, height: 80, padding: "0 22px", display: "flex", alignItems: "center", gap: 16, ...rise(inn(t, 600 + i * 300, 400), 10), ...ring(t >= p.at && t < p.at + 2000) }}>
            <span style={{ width: 170 }}>
              <small style={{ color: MUTED }}>La oferta dice</small>
              <br />
              <b style={{ color: M_FG }}>{p.ad}</b>
            </span>
            <span style={{ flex: 1 }}>
              <small style={{ color: MUTED }}>Tu CV dice</small>
              <br />
              <b style={{ color: fixed ? OK : BAD }}>{fixed ? p.ok : p.bad}</b>
            </span>
            <Tag tone={fixed ? "ok" : "bad"}>{fixed ? "✓ coincide" : i === 2 ? "sin forma larga" : "✕ no coincide"}</Tag>
          </div>
        );
      })}
      <div style={{ ...panel, left: 790, top: 150, width: 430, height: 280, padding: 20, ...rise(inn(t, 13000, 500), 16) }}>
        <b>Dos veces, en sitios distintos</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14 }}>
          <span>
            <Tag tone="info">Skills</Tag> Testing &amp; data: <b>A/B testing</b>, experimentation…
          </span>
          <span>
            <Tag tone="info">Logro</Tag> Ran 24 <b>A/B tests</b>… rolled out 9 winners…
          </span>
        </div>
        <div style={{ marginTop: 14, fontSize: 13.5, color: MUTED }}>Ninguna palabra más de 5 veces: más suena a relleno.</div>
      </div>
      <div style={{ ...panel, left: 60, top: 470, width: 700, padding: "16px 22px", fontSize: 14, ...rise(inn(t, 16500, 500), 16), background: hidden ? "#1f4fd1" : "#fff", color: hidden ? "#fff" : INK }}>
        {hidden ? (
          <span>
            Fluent English (C1)… <span style={{ background: "#9db8ff", color: "#1f4fd1" }}>lifecycle marketing CRM Braze SQL retention churn A/B testing lifecycle…</span>
          </span>
        ) : (
          <span>Fluent English (C1)… </span>
        )}
        <div style={{ fontSize: 12.5, marginTop: 6, opacity: hidden ? 0.9 : 0.6 }}>Texto en blanco: aparece en cuanto alguien selecciona el texto. Descarte inmediato.</div>
      </div>
      <div style={{ ...panel, left: 790, top: 470, width: 430, padding: "16px 22px", fontSize: 14, ...pop(inn(t, 22000, 500)) }}>
        <b>Braze</b> <Tag tone="bad">no lo has usado</Tag>
        <div style={{ marginTop: 6 }}>No lo pongas. Si estás aprendiendo, dilo en la entrevista.</div>
      </div>
    </div>
  );
}

// ── 17 · Titular, resumen y Skills ────────────────────────
function ResumenTitular({ t }: SceneProps) {
  const hl = t >= 4500 ? ["lifecycle marketing", "customer journeys", "onboarding", "retention", "A/B testing", "segmentation", "SQL", "GA4", "marketing automation", "CRM", "email marketing", "push notifications", "churn", "Klaviyo", "HubSpot", "Looker Studio", "experimentation", "Lifecycle Marketing Manager"] : [];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={600} url="docs.google.com · CV-Dani-Ortega-Lifecycle" style={rise(inn(t, 0, 600), 30)}>
        <DocShell file="CV-Dani-Ortega-Lifecycle">
          <CvAfter t={t} at={0} hl={hl} upto={t >= 10000 ? 2 : 1} />
        </DocShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 80, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 300, 500), 16), ...ring(t < 10000) }}>
        <b>Summary</b>
        <div>3–4 líneas · 4–6 imprescindibles en frases naturales · un logro con cifra · idiomas.</div>
      </div>
      <div style={{ ...panel, left: 950, top: 260, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 10000, 500), 16), ...ring(t >= 10000) }}>
        <b>Skills agrupadas</b>
        <div>«Área: palabra, palabra». Sin barras ni estrellas.</div>
      </div>
      <Turn t={t} at={15000} min={4} />
    </div>
  );
}

// ── 18 · El escáner de la hoja ────────────────────────────
function EscanerHoja({ t }: SceneProps) {
  const after = t >= 5000;
  const cov = t < 16000 ? 20 : count(t, 16000, 18500, 20, 92);
  const aviso = (k: (typeof KW)[number]) => (k.after === 0 ? "Añádela" : k.after > 5 ? "Te pasas" : k.lvl === "Imprescindible" && k.after < 2 ? "Ponla también en un logro" : "OK");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="escaner-palabras-clave.xlsx · Resultado" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file="escaner-palabras-clave.xlsx" tabs={["Instrucciones", "Resultado", "CV", "Bullets", "Checklist", "Oferta"]} active="Resultado" cell="F5" formula='=IF(B5="",0,(LEN(CV!$A$3)-LEN(SUBSTITUTE(LOWER(CV!$A$3),LOWER(B5),"")))/LEN(B5))'>
          <div style={{ display: "flex", gap: 20, alignItems: "center", padding: "6px 14px" }}>
            <b style={{ color: BRAND }}>Cobertura ponderada:</b>
            <b style={{ fontSize: 26, color: cov >= 80 ? OK : BAD }}>{cov} %</b>
            <span style={{ color: MUTED }}>antes: 20 %</span>
          </div>
          {after && (
            <Grid
              t={t}
              at={5300}
              every={70}
              rowH={27}
              font={12}
              numbers
              firstRow={5}
              hl={t >= 16000 ? KW.map((k, i) => (k.after === 0 ? i : -1)).filter((i) => i >= 0) : undefined}
              cols={[
                { h: "Palabra clave", w: 270 },
                { h: "Nivel", w: 130 },
                { h: "Peso", w: 60, align: "center" },
                { h: "¿Aparece?", w: 100, align: "center" },
                { h: "Veces", w: 70, align: "center" },
                { h: "Aviso", w: 260 },
              ]}
              rows={KW.slice(0, 17).map((k) => [
                <b key="k">{k.k}</b>,
                k.lvl,
                k.w,
                <Tag key="a" tone={k.after ? "ok" : "bad"}>{k.after ? "Sí" : "Falta"}</Tag>,
                k.after,
                <span key="v" style={{ color: aviso(k) === "OK" ? OK : BAD, fontWeight: 700, opacity: t >= 11000 ? 1 : 0.2 }}>{aviso(k)}</span>,
              ])}
            />
          )}
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={18500} until={24000} label="Y está bien" style={{ left: 820, top: 470, width: 360 }}>
        Faltan Braze, in-app y stakeholders: Dani no los ha usado.
      </Rule>
    </div>
  );
}

// ── 19 · Jobscan: después ─────────────────────────────────
function JobscanDespues({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.jobscan.co/scan" style={rise(inn(t, 0, 600), 30)}>
        <JobscanShell>
          <JobscanReport t={t} at={3500} value={86} after />
        </JobscanShell>
      </AppWindow>
      <Rule t={t} at={16000} until={26000} label="No persigas el 100" style={{ left: 80, top: 470, width: 300 }}>
        Las sugerencias que no son verdad, se ignoran.
      </Rule>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 20 · Exportar ─────────────────────────────────────────
function Exportar({ t }: SceneProps) {
  const menu = t >= 600 && t < 5000;
  const form = t >= 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="docs.google.com · CV-Dani-Ortega-Lifecycle" style={rise(inn(t, 0, 600), 30)}>
        <DocShell file="CV-Dani-Ortega-Lifecycle">
          <CvAfter t={t} upto={3} />
        </DocShell>
        {menu && (
          <div style={{ position: "absolute", left: 50, top: 70, width: 300, background: "#fff", borderRadius: 8, boxShadow: "0 8px 30px rgba(0,0,0,.2)", padding: 8, fontSize: 13, color: INK, ...pop(inn(t, 600, 300)) }}>
            {["Nuevo", "Abrir", "Hacer una copia", "Descargar ›", "Historial de versiones ›"].map((x) => (
              <div key={x} style={{ padding: "7px 12px", borderRadius: 6, background: x.startsWith("Descargar") && t >= 1800 ? "#e8f0fe" : undefined }}>
                {x}
              </div>
            ))}
            {t >= 2200 && (
              <div style={{ position: "absolute", left: 296, top: 100, width: 250, background: "#fff", borderRadius: 8, boxShadow: "0 8px 30px rgba(0,0,0,.2)", padding: 8 }}>
                {["Microsoft Word (.docx)", "Documento PDF (.pdf)", "Texto sin formato (.txt)"].map((x) => (
                  <div key={x} style={{ padding: "7px 12px", borderRadius: 6, background: x.startsWith("Documento PDF") && t >= 3200 ? "#e8f0fe" : undefined }}>
                    {x}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 5000, 500), 16) }}>
        <b>PDF con texto real</b>
        <div>Greenhouse recomienda subir un PDF. Si la oferta pide Word, el .docx.</div>
      </div>
      <div style={{ ...panel, left: 850, top: 200, width: 370, padding: 18, ...rise(inn(t, 10000, 500), 16) }}>
        <b style={{ fontSize: 13.5 }}>Nombre del archivo</b>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
          <FileIcon ext="PDF" color={BAD} size={28} />
          <code style={{ fontSize: 11.5, wordBreak: "break-all" }}>{typed(FILE_NAME, t, 10400, 30)}</code>
        </div>
      </div>
      {form && (
        <AppWindow x={850} y={330} w={370} h={290} url="quillo.wd3.myworkdayjobs.example/apply" style={pop(inn(t, 15000, 500))}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 14, fontSize: 12.5, color: INK }}>
            <b>Mi experiencia · autocompletado con el CV</b>
            {[
              ["Cargo", "CRM Marketing Specialist"],
              ["Empresa", "Tienda Albufera"],
              ["Desde", "03/2020"],
              ["Hasta", "Actualmente"],
            ].map(([k, v], i) => (
              <div key={k} style={{ display: "flex", gap: 8, marginTop: 8, ...rise(inn(t, 15600 + i * 400, 300), 6) }}>
                <span style={{ width: 70, color: MUTED }}>{k}</span>
                <span style={{ flex: 1, padding: "4px 8px", borderRadius: 4, border: "1px solid #ccc" }}>{v}</span>
                <b style={{ color: OK }}>✓</b>
              </div>
            ))}
            <small style={{ display: "block", marginTop: 10, color: MUTED }}>Portal inventado para el ejemplo.</small>
          </div>
        </AppWindow>
      )}
      <Cursor t={t} path={[[300, [200, 140]], [1600, [200, 232]], [2800, [480, 265]], [3400, [480, 265]]]} clicks={[600, 1800, 3400]} hidden={t > 5000} />
      <Toast t={t} at={4000} until={9000} x={280} y={560} tone="ok">
        ✓ Descargado · PDF con texto seleccionable
      </Toast>
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "Dos columnas", fix: "Una columna", bad: <span style={{ color: MUTED, fontSize: 14 }}>Plantilla de diseño con barra lateral</span>, good: <span style={{ fontSize: 14 }}>De arriba abajo: el parser lee en orden</span> },
        { at: 8500, title: "Contacto arriba", fix: "En el cuerpo", bad: <span style={{ color: MUTED, fontSize: 20, letterSpacing: 6 }}>☎ ✉ in</span>, good: <span style={{ fontSize: 13 }}>dani.ortega@example.com · +34 600 000 000</span> },
        { at: 13500, title: "Bullets de tareas", fix: "Verbo + qué + métrica", bad: <span style={{ color: MUTED, fontSize: 14 }}>«Responsable de las campañas de email»</span>, good: <span style={{ fontSize: 13 }}>Launched 9 lifecycle journeys… 14% → 22%</span> },
        { at: 19000, title: "Palabras escondidas", fix: "Solo lo que demuestras", bad: <span style={{ color: MUTED, fontSize: 13 }}>CRM ×12 · texto en blanco</span>, good: <span style={{ fontSize: 14 }}>Cada palabra 1–2 veces, con contexto</span> },
      ]}
    />
  );
}

// ── 22 · Una versión por oferta ───────────────────────────
function PorOferta({ t }: SceneProps) {
  const steps = [
    { at: 5500, min: 5, c: "#7c4dff", txt: "Palabras clave de la oferta (prompt 1 → escáner)" },
    { at: 7500, min: 10, c: "#e08a00", txt: "Titular, resumen y los 3 bullets de arriba (prompt 4)" },
    { at: 12000, min: 5, c: OK, txt: "Escáner, texto plano y exportar a PDF" },
  ];
  const versions = ["2026-12-04 · Quillo · Lifecycle Marketing Manager", "2026-12-06 · Fernlight · CRM & Lifecycle Manager", "2026-12-09 · Pondra · Lifecycle Marketing Manager"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Un CV maestro, <em>20 minutos por oferta</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 170, width: 1160, display: "flex", gap: 12 }}>
        {steps.map((s) => (
          <div key={s.txt} style={{ ...panel, position: "relative", flex: s.min, padding: 20, borderTop: `6px solid ${s.c}`, ...pop(inn(t, 600 + steps.indexOf(s) * 300, 400)), ...ring(t >= s.at && t < s.at + 3000) }}>
            <b style={{ fontSize: 30, color: s.c }}>{s.min} min</b>
            <div style={{ fontSize: 15, marginTop: 6 }}>{s.txt}</div>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 240, top: 380, width: 800, padding: 22, ...rise(inn(t, 17000, 500), 16) }}>
        <b>Historial de versiones</b>
        {versions.map((v, i) => (
          <div key={v} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10, fontSize: 14, ...rise(inn(t, 17400 + i * 400, 300), 6) }}>
            <FileIcon ext="PDF" color={BAD} size={22} />
            {v}
          </div>
        ))}
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Empresas inventadas para el ejemplo.</small>
      </div>
    </div>
  );
}

// ── 23 · Límites honestos ─────────────────────────────────
function Limites({ t }: SceneProps) {
  const cards = [
    { at: 3000, h: "El Match Rate es de Jobscan", b: "No es la puntuación del ATS de la empresa. Jobscan lo aclara en su propia web." },
    { at: 8500, h: "86 no es una entrevista", b: "Es que, si buscan lo que sabes hacer, te encuentran." },
    { at: 14500, h: "Decide una persona", b: "Tus logros, tu experiencia y cómo lo cuentas." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Una advertencia <em>honesta</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.h} style={{ ...panel, left: 60 + i * 395, top: 190, width: 370, height: 300, padding: 26, ...pop(inn(t, c.at, 500)) }}>
          <span style={{ fontSize: 40, fontWeight: 800, color: "#ffb4a0" }}>0{i + 1}</span>
          <b style={{ display: "block", fontSize: 22, margin: "10px 0" }}>{c.h}</b>
          <div style={{ fontSize: 16, lineHeight: 1.5, color: "#3d3950" }}>{c.b}</div>
        </div>
      ))}
    </div>
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: { at: number; x: number; y: number; title: string; body: ReactNode; k: GlyphKind }[] = [
    { at: 0, x: 60, y: 110, title: "Texto plano", body: <span>Nombre, contacto, secciones y fechas, en orden. Sin símbolos.</span>, k: "docs" },
    { at: 4500, x: 660, y: 110, title: "Escáner del kit", body: <span><b style={{ fontSize: 34 }}>92 %</b> de cobertura ponderada · ninguna palabra más de 5 veces</span>, k: "sheets" },
    { at: 9000, x: 60, y: 350, title: "Jobscan", body: <span><b style={{ fontSize: 34 }}>86 %</b> · por encima del 75 % recomendado <Tag tone="mute">ilustrativo</Tag></span>, k: "jobscan" },
    { at: 13500, x: 660, y: 350, title: "PDF listo", body: <span style={{ wordBreak: "break-all" }}>{FILE_NAME}</span>, k: "ats" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Tu CV en una columna, adaptado a una oferta real y medido"],
        ["El kit", "Plantilla, ejemplo, escáner, checklist, prompts y verbos"],
        ["Checklist", "Formato, contacto, bullets, espejo sin relleno, medida y envío"],
      ]}
      next="LinkedIn que aparece en las búsquedas de los reclutadores"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "como-lee-ats": ComoLeeAts,
  "oferta-real": OfertaReal,
  "palabras-clave": PalabrasClave,
  "jobscan-antes": JobscanAntes,
  "rompe-parser": RompeParser,
  "texto-plano": TextoPlano,
  "una-columna": UnaColumna,
  "secciones-fechas": SeccionesFechas,
  "formula-bullet": FormulaBullet,
  "reescribe-bullets": ReescribeBullets,
  espejo: Espejo,
  "resumen-titular": ResumenTitular,
  "escaner-hoja": EscanerHoja,
  "jobscan-despues": JobscanDespues,
  exportar: Exportar,
  errores: Errores,
  "por-oferta": PorOferta,
  limites: Limites,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (línea Remote Professional)
//
//  Portada, herramientas, cuentas, kit, «Tu turno», errores, cierre y las
//  pantallas que se repiten (Claude, hoja de cálculo, documento, LinkedIn).
//  Viven aquí, y no en kit.tsx, para que cada vídeo se pueda tocar sin mover
//  los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const BRAND = "#5b4bf5";
const LI = "#0a66c2";
const CL = "#d97757";
const CL_BG = "#faf9f5";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

type GlyphKind =
  | "linkedin"
  | "claude"
  | "chatgpt"
  | "notebooklm"
  | "gemini"
  | "sheets"
  | "excel"
  | "libre"
  | "docs"
  | "word"
  | "skillshop"
  | "hubspot"
  | "coursera"
  | "kaggle"
  | "efset"
  | "cloud"
  | "calendar"
  | "jobscan"
  | "teal"
  | "rw"
  | "ats"
  | "google";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  const letter = (bg: string, fg: string, txt: string, fs = 17) =>
    tile(
      bg,
      <text x="20" y={20 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight="800" fill={fg} fontFamily="Inter, system-ui, sans-serif">
        {txt}
      </text>,
    );
  switch (k) {
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill={LI} />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill={LI} />
          <circle cx="9" cy="24" r="2.4" fill={LI} opacity=".55" />
          <circle cx="31" cy="24" r="2.4" fill={LI} opacity=".55" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke={CL} strokeWidth="3" strokeLinecap="round" />);
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "notebooklm":
      return tile(
        "#eef3ff",
        <>
          <rect x="10" y="9" width="20" height="23" rx="3" fill="none" stroke="#3b6fd8" strokeWidth="2.6" />
          <path d="M15 16h10M15 21h10M15 26h6" stroke="#3b6fd8" strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "excel":
      return letter("#e3f2ea", "#107c41", "X", 20);
    case "libre":
      return tile(
        "#eaf6ee",
        <>
          <path d="M11 8h13l6 6v18H11z" fill="#fff" stroke="#18a303" strokeWidth="2.2" />
          <path d="M14 20h12M14 24h12M14 28h8" stroke="#18a303" strokeWidth="2" />
        </>,
      );
    case "docs":
      return tile(
        "#e8f0fe",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#4285f4" />
          <path d="M14 15h12M14 20h12M14 25h8" stroke="#e8f0fe" strokeWidth="2" />
        </>,
      );
    case "word":
      return letter("#e7eefb", "#2b579a", "W", 19);
    case "skillshop":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="17" r="8" fill="none" stroke="#4285f4" strokeWidth="3" />
          <path d="M14 24l-3 9 9-4 9 4-3-9" fill="none" stroke="#fbbc04" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="20" cy="17" r="3" fill="#34a853" />
        </>,
      );
    case "hubspot":
      return tile(
        "#fff0ea",
        <>
          <circle cx="23" cy="22" r="6" fill="none" stroke="#ff7a59" strokeWidth="3" />
          <path d="M23 16V9M12 12l7 6M14 31l5-4" stroke="#ff7a59" strokeWidth="3" strokeLinecap="round" />
          <circle cx="23" cy="8" r="2.4" fill="#ff7a59" />
        </>,
      );
    case "coursera":
      return tile("#e8f0fe", <path d="M27 14a9 9 0 1 0 0 12" fill="none" stroke="#0056d2" strokeWidth="4.4" strokeLinecap="round" />);
    case "kaggle":
      return letter("#e6f7fd", "#20beff", "k", 24);
    case "efset":
      return letter("#e9f2ff", "#1167d8", "EF", 15);
    case "cloud":
      return tile("#fff", <path d="M12 28h17a6 6 0 0 0 0-12 8 8 0 0 0-15.4 2A5 5 0 0 0 12 28z" fill="none" stroke="#4285f4" strokeWidth="3" strokeLinejoin="round" />);
    case "calendar":
      return tile(
        "#e8f0fe",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="#fff" stroke="#4285f4" strokeWidth="2.4" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#4285f4" strokeWidth="2.4" strokeLinecap="round" />
          <text x="20" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#4285f4">30</text>
        </>,
      );
    case "jobscan":
      return tile(
        "#e9f7f2",
        <>
          <path d="M8 26a12 12 0 0 1 24 0" fill="none" stroke="#c9e9dd" strokeWidth="4" strokeLinecap="round" />
          <path d="M8 26a12 12 0 0 1 19-9.7" fill="none" stroke="#12a374" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 26l6-8" stroke="#0d3b2e" strokeWidth="2.4" strokeLinecap="round" />
        </>,
      );
    case "teal":
      return tile("#e6f6f5", <path d="M11 13h18M20 13v17" stroke="#0e8f87" strokeWidth="4.4" strokeLinecap="round" />);
    case "rw":
      return letter("#eef0ff", "#4a3bd6", "RW", 14);
    case "ats":
      return tile(
        "#f1effa",
        <>
          <rect x="8" y="9" width="24" height="22" rx="4" fill="none" stroke={BRAND} strokeWidth="2.4" />
          <path d="M12 16h10M12 21h16M12 26h12" stroke={BRAND} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="29" cy="15" r="3" fill="#ffb547" />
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
  }
}

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const r = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#gr-ring-pro)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gr-ring-pro" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffc2b3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 9 ? 46 : words.length > 7 ? 54 : 64 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 120, 520), 26), marginRight: "0.24em" }}>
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
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...(style?.top !== undefined ? { bottom: "auto", right: "auto" } : {}), ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards }: { t: number; heading: ReactNode; cards: ErrCard[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        const w = cards.length > 3 ? 272 : 340;
        const g = cards.length > 3 ? 22 : 40;
        const x0 = (1280 - cards.length * w - (cards.length - 1) * g) / 2;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: x0 + i * (w + g), width: w, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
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

/** Una tabla (hoja, matriz, informe) cuyas filas entran una a una. */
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
  firstRow = 2,
  style,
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
  firstRow?: number;
  style?: CSSProperties;
}) {
  const tpl = `${numbers ? "34px " : ""}${cols.map((c) => `${c.w}px`).join(" ")}`;
  const cell = (align?: string): CSSProperties => ({
    padding: "0 8px",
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, minHeight: rowH - 4, background: head, fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: hl?.includes(i) ? "#fff4dc" : "#fff", opacity: p, transform: `translateY(${(1 - p) * 8}px)` }}>
            {numbers && <span style={{ ...cell("center"), color: "#9a96ad", background: "#faf9fd" }}>{i + firstRow}</span>}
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

/** Coma decimal española (57,8). */
function dec(n: number, d = 1): string {
  return n.toFixed(d).replace(".", ",");
}

function FileIcon({ ext, color, size = 54 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden style={{ flex: "none" }}>
      <path d="M4 2h30l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d3e6" strokeWidth="2" />
      <path d="M34 2v12h12" fill="#eeedf5" stroke="#d6d3e6" strokeWidth="2" />
      <rect x="0" y="32" width="40" height="16" rx="3" fill={color} />
      <text x="20" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

type KitFile = { ext: string; color: string; file: string; use: string; at: number };

/** El kit de descargables: seis tarjetas que se iluminan cuando se nombran. */
function KitGrid({ t, files, title }: { t: number; files: KitFile[]; title: ReactNode }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        {title}
      </h2>
      {files.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 10, color: BRAND, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

type Opt = { k: GlyphKind; name: string; plan: string };
type Job = { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string };

/** La comparativa: tres trabajos, tres candidatas, la elegida en verde. */
function ToolsCompare({ t, jobs }: { t: number; jobs: Job[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {jobs.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 420, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: BRAND, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 20, margin: "4px 0 12px", lineHeight: 1.2 }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 400, 400), 10) }}>
                  <Glyph k={o.k} size={34} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 15 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓ Elegida</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
    </div>
  );
}

type Account = { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean };

/** «Abre estas pestañas»: cada fila se marca cuando el narrador la nombra. */
function AccountsList({ t, rows, side, cursorX = 600 }: { t: number; rows: Account[]; side?: ReactNode; cursorX?: number }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 500, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: BRAND, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas {rows.length} pestañas</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: LI }}>{r.url}</code>
                </span>
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      {side}
      <Cursor t={t} path={[[2600, [700, 640]], ...rows.map((r, i) => [r.at - 300, [cursorX, 235 + i * 85]] as const), [rows[rows.length - 1].at + 1500, [720, 610]]]} clicks={rows.map((r) => r.at)} />
    </div>
  );
}

// ── Claude con un proyecto ───────────────────────────────
function ClaudeShell({ project, crumb, children, input, focus }: { project?: string; crumb?: ReactNode; children: ReactNode; input: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: CL_BG, color: "#1f1e1d", fontSize: 14 }}>
      <aside style={{ width: 220, background: "#f0eee6", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13, borderRight: "1px solid #e6e2d6" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "8px 10px", borderRadius: 8, fontWeight: 600, color: CL }}>＋ Nuevo chat</span>
        <span style={{ padding: "6px 10px", color: "#555", background: project ? "#e6e2d6" : undefined, borderRadius: 8 }}>▣ Proyectos</span>
        <span style={{ padding: "6px 10px", color: "#555" }}>☰ Chats</span>
        <small style={{ color: "#8e8a80", marginTop: 8 }}>Recientes</small>
        {[78, 62, 70, 55, 66].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e2ddd0", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 22px", fontWeight: 600, display: "flex", alignItems: "center", gap: 8, color: "#55524a", fontSize: 13 }}>{crumb ?? (project ? <>Proyectos › <b style={{ color: "#1f1e1d" }}>{project}</b></> : null)}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 44px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 44px 18px", padding: "12px 16px", borderRadius: 16, background: "#fff", border: `1px solid ${focus ? "#c9c2b0" : "#e6e2d6"}`, boxShadow: "0 2px 10px rgba(0,0,0,.04)", minHeight: 52, maxHeight: 96, overflow: "hidden", fontSize: 13, color: "#55524a", display: "flex", alignItems: "flex-end", gap: 10 }}>
          <span style={{ flex: 1, minWidth: 0 }}>{input}</span>
          <span style={{ flex: "none", width: 30, height: 30, borderRadius: 9, background: CL, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>↑</span>
        </div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#ece8dd", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}

// ── Hoja de cálculo (Google Sheets) ──────────────────────
function SheetShell({ tabs, active, cell, formula, children, file }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode; file: string }) {
  const G = "#188038";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "#f9fbfd", borderBottom: `1px solid ${LINE}` }}>
        <Glyph k="sheets" size={24} />
        <span style={{ display: "grid" }}>
          <b style={{ fontSize: 14 }}>{file}</b>
          <span style={{ display: "flex", gap: 12, color: "#444", fontSize: 11.5 }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </span>
        </span>
        <span style={{ marginLeft: "auto", padding: "6px 16px", borderRadius: 999, background: "#c2e7ff", fontWeight: 700, fontSize: 12.5 }}>Compartir</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 12px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? G : MUTED, background: x === active ? "#e6f4ea" : undefined, borderBottom: x === active ? `3px solid ${G}` : undefined, whiteSpace: "nowrap" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Documento (Google Docs / Word) ───────────────────────
function DocShell({ file, kind = "docs", children, scroll = 0 }: { file: string; kind?: "docs" | "word"; children: ReactNode; scroll?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f1f3f4", color: INK, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: kind === "word" ? "#2b579a" : "#fff", color: kind === "word" ? "#fff" : INK, borderBottom: `1px solid ${LINE}` }}>
        <Glyph k={kind} size={24} />
        <span style={{ display: "grid" }}>
          <b style={{ fontSize: 14 }}>{file}</b>
          <span style={{ display: "flex", gap: 12, fontSize: 11.5, opacity: 0.8 }}>
            {(kind === "word" ? ["Archivo", "Inicio", "Insertar", "Diseño", "Disposición", "Revisar"] : ["Archivo", "Editar", "Ver", "Insertar", "Formato", "Herramientas"]).map((x) => (
              <span key={x}>{x}</span>
            ))}
          </span>
        </span>
      </div>
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 18 - scroll, width: 640, marginLeft: -320, minHeight: 900, background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.15)", padding: "40px 56px", fontSize: 12.5, lineHeight: 1.5 }}>{children}</div>
      </div>
    </div>
  );
}

// ── LinkedIn ─────────────────────────────────────────────
function LiTop({ active = "Empleos", search }: { active?: string; search?: ReactNode }) {
  return (
    <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc", fontSize: 12.5 }}>
      <Glyph k="linkedin" size={26} />
      <span style={{ width: 260, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", color: "#666", overflow: "hidden", whiteSpace: "nowrap" }}>{search ?? "⌕ Buscar"}</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 22, fontSize: 11.5, color: "#666" }}>
        {["Inicio", "Mi red", "Empleos", "Mensajes", "Notificaciones", "Yo"].map((x) => (
          <span key={x} style={{ display: "grid", justifyItems: "center", gap: 2, color: x === active ? "#191919" : undefined, fontWeight: x === active ? 700 : 400, borderBottom: x === active ? "2px solid #191919" : undefined }}>
            <i style={{ width: 18, height: 18, borderRadius: 5, background: x === active ? "#191919" : "#cfd8e3" }} />
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

/** Una píldora de filtro (LinkedIn, Jobscan…). */
function Pill({ on, children, style }: { on?: boolean; children: ReactNode; style?: CSSProperties }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "5px 12px", borderRadius: 999, border: `1px solid ${on ? "#01754f" : "#8c8c8c"}`, background: on ? "#01754f" : "#fff", color: on ? "#fff" : "#404040", fontWeight: 600, fontSize: 12.5, whiteSpace: "nowrap", ...style }}>{children}</span>;
}
