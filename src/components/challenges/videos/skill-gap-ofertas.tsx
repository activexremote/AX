"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { PROMPT_PROYECTO, SITE_SEARCH } from "@/lib/challenges/videos/skill-gap-ofertas";

// ══════════════════════════════════════════════════════════
//  Challenge 23 · Lee 30 ofertas con IA y descubre las 5 skills que te faltan
//  Versión PRO · 25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/skill-gap-ofertas.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso INVENTADO: Dani Ortega (CRM en un e-commerce de Valencia) y 30
//  ofertas de empresas también inventadas. Mismos datos que la hoja del kit
//  (scripts/challenges/skill-gap-ofertas/build.py): la matriz, los recuentos
//  M/N, los niveles y el top 5 coinciden cifra a cifra.
// ══════════════════════════════════════════════════════════

type Skill = { s: string; label: string; m: number; n: number; req: number; me: number; ev: string };

// Mismo orden y mismas cifras que SKILLS en build.py.
const SK: Skill[] = [
  { s: "Inglés", label: "Inglés profesional (C1)", m: 28, n: 2, req: 3, me: 2, ev: "B2 sin certificar; reuniones con proveedores" },
  { s: "GA4", label: "GA4 / analítica web", m: 24, n: 4, req: 3, me: 1, ev: "Miro informes que monta otra persona" },
  { s: "Email", label: "Email y automatización", m: 21, n: 5, req: 3, me: 2, ev: "Flujos de bienvenida y carrito en Klaviyo" },
  { s: "A/B", label: "Experimentación / A/B testing", m: 16, n: 8, req: 2, me: 0, ev: "Nunca he diseñado un test con hipótesis" },
  { s: "SQL", label: "SQL", m: 13, n: 9, req: 2, me: 0, ev: "No he escrito una consulta" },
  { s: "CRM", label: "CRM (HubSpot / Salesforce)", m: 12, n: 7, req: 2, me: 2, ev: "Segmentos y propiedades en HubSpot" },
  { s: "Copy", label: "Copywriting en inglés", m: 11, n: 4, req: 2, me: 2, ev: "Newsletters en inglés para UK" },
  { s: "Meta", label: "Paid social (Meta Ads)", m: 9, n: 8, req: 2, me: 2, ev: "Retargeting con agencia" },
  { s: "Looker", label: "Dashboards (Looker Studio)", m: 8, n: 10, req: 2, me: 0, ev: "Uso los de otros; no he creado ninguno" },
  { s: "SEO", label: "SEO", m: 6, n: 9, req: 2, me: 2, ev: "Fichas de producto y blog" },
  { s: "Amplit.", label: "Analítica de producto", m: 4, n: 9, req: 1, me: 0, ev: "Sin experiencia" },
  { s: "No-code", label: "Automatización no-code", m: 2, n: 10, req: 1, me: 1, ev: "Un Zap de formularios a la hoja" },
  { s: "Python", label: "Python", m: 1, n: 5, req: 1, me: 0, ev: "Sin experiencia" },
  { s: "Figma", label: "Figma", m: 0, n: 6, req: 1, me: 1, ev: "Retoco plantillas de email" },
];
const imp = (k: Skill) => Math.round(((2 * k.m + k.n) / 60) * 1000) / 10;
const brecha = (k: Skill) => Math.max(0, k.req - k.me);
const gap = (k: Skill) => Math.round(((imp(k) * brecha(k)) / 3) * 10) / 10;
const RANKED = [...SK].sort((a, b) => gap(b) - gap(a));
const TOP5 = RANKED.slice(0, 5);

// Las 12 primeras filas de la matriz del kit (pestaña Ofertas), columna a columna.
const ROWS: [string, string, string][] = [
  ["Quillo", "Lifecycle Marketing Manager", "MMMMMN..NN.N.."],
  ["Fernlight", "CRM & Lifecycle Manager", "MNMN.NM.N.M.N."],
  ["Braidwave", "Lifecycle Marketing Lead", "MMNM..N......."],
  ["Tilio Health", "Retention Marketing Manager", "MMNNNMMM..NNN."],
  ["Vantly", "Lifecycle Marketing Manager", "MMM.MM.N.N.M.."],
  ["Orbitline", "Email & Lifecycle Specialist", "MMMNNMMNM....."],
  ["Kestrel Pay", "Lifecycle Marketing Manager", "MN.M.M.M.M...N"],
  ["Lumacart", "CRM Marketing Manager", "MMM.M...NM...N"],
  ["Fieldnote", "Growth Marketing Manager", "MMMM.M...M.NN."],
  ["Pondra", "Lifecycle Marketing Manager", "MMMMN.M.N.MNM."],
  ["Glimra", "Retention & CRM Lead", "MMM.MN.NMN...."],
  ["Saltbox Apps", "Lifecycle Marketing Manager", "M.MMNMMM.....N"],
];

const DANI = { ini: "DO", col: "#7c4dff" };
const M_BG = "#c9c3ff";
const M_FG = "#4a3bd6";
const N_BG = "#ffe3b3";
const N_FG = "#8a5a00";
const TABS = ["Instrucciones", "Ofertas", "Frecuencia", "Mi nivel", "Gap", "Plan 30 días", "Certificaciones"];
const FILE = "analisis-skill-gap.xlsx";

function MN({ v, on = true }: { v: string; on?: boolean }) {
  if (v !== "M" && v !== "N") return <span />;
  return (
    <b style={{ display: "grid", placeItems: "center", width: "100%", height: "100%", background: on ? (v === "M" ? M_BG : N_BG) : INPUT_BG, color: on ? (v === "M" ? M_FG : N_FG) : INK, fontWeight: 800 }}>{v}</b>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Lee 30 ofertas con IA y descubre las 5 skills que te faltan" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, title: string, right?: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{title}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head(BRAND, "sheets", "Matriz · 30 ofertas × 14 skills", <>{count(t, 300, 4000, 0, 30)} ofertas</>)}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(30, 1fr)", gap: 3, padding: 16 }}>
          {Array.from({ length: 14 * 30 }, (_, i) => {
            const sk = SK[Math.floor(i / 30)];
            const c = i % 30;
            const v = c < sk.m ? "M" : c < sk.m + sk.n ? "N" : "";
            const p = inn(t, 300 + c * 90, 300);
            return <i key={i} style={{ display: "block", height: 10, borderRadius: 2, background: v === "M" ? "#7c6cf5" : v === "N" ? "#ffb547" : "#eceaf4", opacity: 0.25 + p * 0.75 }} />;
          })}
        </div>
        <div style={{ display: "flex", gap: 14, padding: "0 16px", fontSize: 12.5, color: MUTED }}>
          <span><b style={{ color: "#7c6cf5" }}>■</b> exige (M)</span>
          <span><b style={{ color: "#ffb547" }}>■</b> valora (N)</span>
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head("#188038", "sheets", "Frecuencia · importancia 0–100")}
        <div style={{ display: "grid", gap: 7, padding: "14px 18px" }}>
          {SK.slice(0, 6).map((k, i) => (
            <div key={k.s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
              <span style={{ width: 70, fontWeight: 700 }}>{k.s}</span>
              <i style={{ display: "block", height: 16, borderRadius: 4, background: "#7c6cf5", width: `${imp(k) * 3.6 * inn(t, 5800 + i * 220, 600)}px` }} />
              <b>{dec(imp(k))}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        {head(OK, "sheets", "Tu top 5 de gap")}
        <div style={{ display: "grid", gap: 6, padding: "12px 18px" }}>
          {TOP5.map((k, i) => (
            <div key={k.s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, ...rise(inn(t, 11300 + i * 300, 400), 8) }}>
              <b style={{ width: 22, color: OK }}>{i + 1}</b>
              <span style={{ flex: 1 }}>{k.label}</span>
              <Tag tone="ok">{dec(gap(k))}</Tag>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        {head("#1a73e8", "calendar", "Plan · 30 días × 45 min", <>7 dic. → 5 ene.</>)}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 6, padding: 16 }}>
          {Array.from({ length: 30 }, (_, i) => {
            const c = i < 7 ? "#7c6cf5" : i < 14 ? "#e08a00" : i < 21 ? "#1a73e8" : i < 28 ? "#0f9d8a" : "#9a96ad";
            return <span key={i} style={{ height: 30, borderRadius: 6, background: c, color: "#fff", fontSize: 11, fontWeight: 800, display: "grid", placeItems: "center", ...pop(inn(t, 16600 + i * 60, 300)) }}>{i + 1}</span>;
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 578, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Una credencial gratuita y una prueba de trabajo por skill.</div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsCompare
      t={t}
      jobs={[
        {
          job: "Leer y contar 30 ofertas",
          at: 4500,
          pickAt: 9000,
          opts: [
            { k: "claude", name: "Claude (Proyectos)", plan: "Gratis · Pro 20 $/mes" },
            { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
            { k: "notebooklm", name: "NotebookLM", plan: "Gratis · 50 fuentes/cuaderno" },
          ],
          reason: "Instrucciones y ofertas en un Proyecto; respeta el formato de la matriz y recuenta.",
        },
        {
          job: "Puntuar el gap y seguir el plan",
          at: 15000,
          pickAt: 16800,
          opts: [
            { k: "sheets", name: "Google Sheets", plan: "Gratis" },
            { k: "excel", name: "Excel para la web", plan: "Gratis con cuenta Microsoft" },
            { k: "libre", name: "LibreOffice Calc", plan: "Gratis · código abierto" },
          ],
          reason: "Abre el .xlsx con sus fórmulas y el pegado por tabuladores reparte la matriz solo.",
        },
        {
          job: "Certificarte sin pagar",
          at: 20500,
          pickAt: 22300,
          opts: [
            { k: "skillshop", name: "Google Skillshop", plan: "Gratis · GA4 y Google Ads" },
            { k: "hubspot", name: "HubSpot Academy", plan: "Gratis · inbound y software" },
            { k: "coursera", name: "Coursera", plan: "Ayuda económica por curso" },
          ],
          reason: "La credencial de la skill n.º 1 (GA4), emitida por Google y sin coste.",
        },
      ]}
    />
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsList
      t={t}
      rows={[
        { k: "linkedin", name: "LinkedIn Empleos", url: "linkedin.com/jobs", plan: "Gratis", at: 3500 },
        { k: "claude", name: "Claude", url: "claude.ai/login?plan=free", plan: "Gratis", at: 7000 },
        { k: "sheets", name: "Google Sheets", url: "accounts.google.com/signup", plan: "Gratis", at: 11500 },
        { k: "skillshop", name: "Google Skillshop", url: "skillshop.withgoogle.com", plan: "Gratis", at: 15000 },
      ]}
      side={
        <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 7600, 500)) }}>
          <b style={{ fontSize: 16 }}>Coste del challenge</b>
          <div style={{ fontSize: 54, fontWeight: 800, color: OK, lineHeight: 1.1, marginTop: 8 }}>0 €</div>
          <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Todo se hace con planes gratuitos. Claude Pro solo si analizas muchas ofertas cada semana.</p>
        </div>
      }
    />
  );
}

// ── 05 · El kit de descargables ───────────────────────────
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
        { ext: "XLSX", color: "#188038", file: "analisis-skill-gap.xlsx", use: "Matriz, frecuencia, nivel, gap, plan y certificaciones. 7 pestañas.", at: 3500 },
        { ext: "MD", color: "#3d3950", file: "prompts-skill-gap.md", use: "Instrucciones del proyecto y 5 prompts.", at: 8500 },
        { ext: "DOCX", color: "#2b579a", file: "plantilla-30-ofertas.docx", use: "Dónde buscar, filtros y 30 separadores.", at: 10500 },
        { ext: "DOCX", color: "#2b579a", file: "plan-30-dias.docx", use: "El plan del ejemplo y cómo enseñarlo.", at: 13500 },
        { ext: "CSV", color: "#e08a00", file: "certificaciones-gratis.csv", use: "14 credenciales gratuitas con su enlace.", at: 15000 },
        { ext: "ICS", color: "#1a73e8", file: "plan-30-dias.ics", use: "30 sesiones para importar al calendario.", at: 16500 },
      ]}
    />
  );
}

// ── 06 · Por qué 30 ofertas ───────────────────────────────
function PorQue30({ t }: SceneProps) {
  const sql = SK[4];
  const many = t >= 5500;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Una oferta es una opinión. <em>Treinta son un mercado.</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 160, width: 380, height: 380, padding: 22, ...rise(inn(t, 400, 500), 16), opacity: many ? 0.6 : 1 }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>OFERTA 1 · Quillo</small>
        <b style={{ display: "block", fontSize: 19, margin: "4px 0 12px" }}>Lifecycle Marketing Manager</b>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: "#3d3950" }}>
          <b>What you bring</b>
          <div>• 4+ years in lifecycle or CRM marketing</div>
          <div>• Hands-on with GA4 and A/B testing</div>
          <div style={{ background: t > 1800 ? "#fff4dc" : undefined, fontWeight: t > 1800 ? 800 : 400 }}>• Strong SQL skills (required)</div>
          <div>• Fluent English (C1)</div>
          <b style={{ display: "block", marginTop: 8 }}>Nice to have</b>
          <div>• Looker Studio, Figma</div>
        </div>
      </div>
      <div style={{ ...panel, left: 470, top: 160, width: 750, height: 380, padding: 22, ...rise(inn(t, 5300, 500), 16) }}>
        <b style={{ fontSize: 17 }}>SQL en las 30 ofertas</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10, marginTop: 18 }}>
          {Array.from({ length: 30 }, (_, i) => {
            const v = i < sql.m ? "M" : i < sql.m + sql.n ? "N" : "";
            const p = inn(t, 5800 + i * 70, 300);
            return (
              <span key={i} style={{ height: 44, borderRadius: 10, display: "grid", placeItems: "center", fontWeight: 800, background: v === "M" ? M_BG : v === "N" ? N_BG : "#f1f0f6", color: v === "M" ? M_FG : v === "N" ? N_FG : "#bbb", ...pop(p) }}>
                {v || "·"}
              </span>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 22, fontSize: 15 }}>
          <span style={rise(inn(t, 8500, 400), 8)}>
            <b style={{ fontSize: 30, color: M_FG }}>{count(t, 8500, 9800, 0, 13)}</b> la exigen
          </span>
          <span style={rise(inn(t, 9000, 400), 8)}>
            <b style={{ fontSize: 30, color: N_FG }}>{count(t, 9000, 10200, 0, 9)}</b> la valoran
          </span>
          <span style={rise(inn(t, 9500, 400), 8)}>
            <b style={{ fontSize: 30, color: MUTED }}>8</b> no la mencionan
          </span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 16, ...rise(inn(t, 11000, 500), 10) }}>
          <span style={{ flex: 1, padding: "10px 14px", borderRadius: 12, background: "#f1effe", fontSize: 14 }}>
            <b style={{ color: M_FG }}>M · exige</b> → descarta si no lo tienes
          </span>
          <span style={{ flex: 1, padding: "10px 14px", borderRadius: 12, background: "#fff7e8", fontSize: 14 }}>
            <b style={{ color: N_FG }}>N · valora</b> → desempata entre finalistas
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 380, top: 560, width: 520, padding: "14px 18px", display: "flex", gap: 14, alignItems: "center", ...pop(inn(t, 17000, 500)) }}>
        <Avatar p={DANI} size={44} />
        <span style={{ fontSize: 14, lineHeight: 1.4 }}>
          <small style={{ color: BRAND, fontWeight: 800, letterSpacing: ".08em" }}>CASO DE EJEMPLO (INVENTADO)</small>
          <br />
          <b>Dani Ortega</b> · 6 años en CRM · apunta a Lifecycle Marketing Manager, remoto Europa
        </span>
      </div>
    </div>
  );
}

// ── 07 · Buscar las ofertas ───────────────────────────────
const JOBS_LIST = [
  ["Quillo", "Lifecycle Marketing Manager", "Unión Europea (En remoto)", "Hace 3 días"],
  ["Fernlight", "CRM & Lifecycle Manager", "EMEA (En remoto)", "Hace 1 semana"],
  ["Braidwave", "Lifecycle Marketing Lead", "España (En remoto)", "Hace 2 semanas"],
  ["Tilio Health", "Retention Marketing Manager", "Europa (En remoto)", "Hace 5 días"],
  ["Vantly", "Lifecycle Marketing Manager", "Unión Europea (En remoto)", "Hace 3 semanas"],
];

function BuscarOfertas({ t }: SceneProps) {
  const q = typed("lifecycle marketing manager", t, 600, 22);
  const remote = t >= 5800;
  const month = t >= 7800;
  const urlBase = "linkedin.com/jobs/search/?keywords=lifecycle%20marketing%20manager";
  const extra = typed("&f_WT=2&f_TPR=r2592000", t, 10600, 9);
  const google = t >= 16500;
  const count0 = remote ? (month ? "312" : "1.260") : "8.940";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={t < 10500 ? (q ? `${urlBase}${remote ? "&f_WT=2" : ""}` : "linkedin.com/jobs") : `${urlBase}${extra}`} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f4f2ee", color: "#191919", fontSize: 13 }}>
          <LiTop search={<>{q || "⌕ Cargo, aptitud o empresa"}{t < 5000 && q ? <Caret t={t} /> : null}</>} />
          <div style={{ display: "flex", gap: 8, padding: "10px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
            <Pill on>Empleos</Pill>
            <Pill on={month}>Fecha de publicación{month ? ": último mes" : " ▾"}</Pill>
            <Pill>Nivel de experiencia ▾</Pill>
            <Pill on={remote}>{remote ? "En remoto" : "Presencial/remoto ▾"}</Pill>
            <Pill>Solicitud sencilla</Pill>
            <span style={{ marginLeft: "auto", color: "#666", alignSelf: "center" }}>📍 Unión Europea</span>
          </div>
          <div style={{ display: "flex", height: 470 }}>
            <div style={{ width: 420, background: "#fff", borderRight: "1px solid #e0dfdc", overflow: "hidden" }}>
              <div style={{ padding: "10px 16px", background: "#0a66c2", color: "#fff" }}>
                <b>{q ? "Lifecycle Marketing Manager en Unión Europea" : "Empleos recomendados"}</b>
                <br />
                <small>{q ? `${count0} resultados` : ""}</small>
              </div>
              {JOBS_LIST.map(([co, ti, loc, when], i) => (
                <div key={co} style={{ display: "flex", gap: 10, padding: "10px 16px", borderBottom: "1px solid #eee", background: i === 0 ? "#edf3f8" : "#fff", ...rise(inn(t, 1800 + i * 200, 400), 8) }}>
                  <span style={{ width: 40, height: 40, borderRadius: 6, background: ["#7c4dff", "#00897b", "#e65100", "#3949ab", "#c2185b"][i], color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{co[0]}</span>
                  <span style={{ lineHeight: 1.35 }}>
                    <b style={{ color: LI }}>{ti}</b>
                    <br />
                    {co}
                    <br />
                    <small style={{ color: "#666" }}>{loc}</small> <small style={{ color: "#01754f", fontWeight: 700 }}>{when}</small>
                  </span>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, padding: "16px 22px", background: "#fff", overflow: "hidden" }}>
              <small style={{ color: MUTED }}>Quillo · Unión Europea · En remoto · Jornada completa</small>
              <b style={{ display: "block", fontSize: 20, margin: "4px 0 10px" }}>Lifecycle Marketing Manager</b>
              <div style={{ lineHeight: 1.6, color: "#333" }}>
                <b>About the role</b>
                <p style={{ margin: "2px 0 8px" }}>Own our lifecycle programme across email, push and in-app for 1.2M users…</p>
                <b>What you bring</b>
                <div>• 4+ years in lifecycle or CRM marketing (required)</div>
                <div>• Hands-on with GA4 and A/B testing</div>
                <div>• Strong SQL skills · Fluent English (C1)</div>
                <b style={{ display: "block", marginTop: 8 }}>Nice to have</b>
                <div>• Looker Studio, Amplitude, Figma</div>
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Spot t={t} at={5600} until={9800} x={522} y={128} w={420} h={30} r={16} />
      {t >= 10500 && t < 16500 && (
        <div style={{ ...panel, left: 700, top: 100, width: 500, padding: "16px 20px", ...pop(inn(t, 10500, 500)) }}>
          <b style={{ fontSize: 15 }}>Dos parámetros en la URL</b>
          <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
            <span>
              <code style={{ background: "#ecebff", padding: "2px 6px", borderRadius: 6, color: M_FG, fontWeight: 800 }}>&f_WT=2</code> solo en remoto
            </span>
            <span>
              <code style={{ background: "#ecebff", padding: "2px 6px", borderRadius: 6, color: M_FG, fontWeight: 800 }}>&f_TPR=r2592000</code> últimos 30 días
            </span>
            <small style={{ color: MUTED }}>r604800 = 7 días · r86400 = 24 horas. Guárdala como marcador.</small>
          </div>
        </div>
      )}
      {google && (
        <AppWindow x={200} y={150} w={880} h={420} url="google.com/search" style={pop(inn(t, 16500, 500))}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", padding: "18px 28px", fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k="google" size={28} />
              <span style={{ flex: 1, padding: "9px 16px", borderRadius: 999, border: "1px solid #dfe1e5", fontSize: 12.5, overflow: "hidden", whiteSpace: "nowrap" }}>
                {typed(SITE_SEARCH, t, 16900, 60)}
              </span>
            </div>
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              {[
                ["boards.greenhouse.io › fernlight", "Lifecycle Marketing Manager — Fernlight", "Remote (EMEA) · You'll own onboarding, retention and win-back journeys…"],
                ["jobs.lever.co › braidwave", "Lifecycle Marketing Lead — Braidwave", "Remote, Europe · Experience with Braze or Customer.io…"],
                ["jobs.ashbyhq.com › pondra", "Lifecycle Marketing Manager — Pondra", "Remote (CET ± 2h) · SQL and experimentation required…"],
              ].map(([u, h, s], i) => (
                <div key={u} style={rise(inn(t, 18800 + i * 400, 400), 8)}>
                  <small style={{ color: "#4d5156" }}>{u}</small>
                  <div style={{ color: "#1a0dab", fontSize: 16 }}>{h}</div>
                  <div style={{ color: "#4d5156" }}>{s}</div>
                </div>
              ))}
            </div>
            <small style={{ display: "block", marginTop: 14, color: MUTED }}>Ofertas inventadas para el ejemplo.</small>
          </div>
        </AppWindow>
      )}
      <Cursor t={t} path={[[4800, [900, 400]], [5600, [732, 143]], [7400, [640, 143]], [9500, [700, 70]], [12000, [700, 70]]]} clicks={[5800, 7800]} />
      <Toast t={t} at={22500} until={28000} x={470} y={590} tone="ok">
        A mano, sin extensiones ni scraping
      </Toast>
      <Turn t={t} at={22500} min={5} />
    </div>
  );
}

// ── 08 · El documento de las 30 ofertas ───────────────────
function DocOfertas({ t }: SceneProps) {
  const n = Math.min(30, Math.max(1, Math.floor(prog(t, 15000, 20000) * 29) + 1));
  const sep = typed("=== OFERTA 1 ===", t, 4800, 18);
  const scroll = prog(t, 15000, 20000) * 60;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={600} url="docs.google.com · 30 ofertas · Lifecycle Marketing Manager" style={rise(inn(t, 0, 600), 30)}>
        <DocShell file="30 ofertas · Lifecycle Marketing Manager" scroll={scroll}>
          <b style={{ fontSize: 18 }}>30 ofertas · Lifecycle Marketing Manager · remoto Europa</b>
          <p style={{ color: MUTED, margin: "4px 0 14px" }}>Recogidas a mano del 4 de noviembre al 4 de diciembre de 2026 · LinkedIn, Greenhouse, Lever, Ashby</p>
          <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 800, color: BRAND, background: t >= 4500 && t < 9500 ? "#ecebff" : undefined }}>
            {sep}
            {t < 6000 && t > 4800 ? <Caret t={t} /> : null}
          </div>
          <div style={{ opacity: inn(t, 6200, 400) }}>
            <div>Puesto: Lifecycle Marketing Manager</div>
            <div>Empresa: Quillo</div>
            <div>Ubicación / zona horaria: Unión Europea, en remoto (CET ± 2 h)</div>
            <div>Enlace: linkedin.com/jobs/view/…</div>
            <div style={{ marginTop: 6 }}>About the role: Own our lifecycle programme across email, push and in-app…</div>
            <div style={{ background: t >= 9500 && t < 15000 ? "#f1effe" : undefined }}>
              <b>What you bring:</b> 4+ years in lifecycle or CRM marketing (required) · Hands-on with GA4 and A/B testing · Strong SQL skills · Fluent English (C1)
            </div>
            <div style={{ background: t >= 10500 && t < 15000 ? "#fff7e8" : undefined }}>
              <b>Nice to have:</b> Looker Studio, Amplitude, Figma
            </div>
          </div>
          <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 800, color: BRAND, marginTop: 14, opacity: inn(t, 12000, 400) }}>=== OFERTA 2 ===</div>
          <div style={{ opacity: inn(t, 12300, 400) }}>Puesto: CRM &amp; Lifecycle Manager · Empresa: Fernlight · EMEA, en remoto…</div>
          <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 800, color: BRAND, marginTop: 14, opacity: inn(t, 13500, 400) }}>=== OFERTA 3 ===</div>
          <div style={{ opacity: inn(t, 13800, 400) }}>Puesto: Lifecycle Marketing Lead · Empresa: Braidwave · España, en remoto…</div>
        </DocShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 90, width: 270, padding: 20, textAlign: "center", ...rise(inn(t, 1000, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Separadores</small>
        <div style={{ fontSize: 70, fontWeight: 800, color: n >= 30 ? OK : BRAND, lineHeight: 1.1 }}>{t < 15000 ? (t < 12000 ? 1 : t < 13500 ? 2 : 3) : n}</div>
        <small style={{ color: MUTED }}>de 30</small>
      </div>
      <div style={{ ...panel, left: 950, top: 290, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 9500, 500), 16) }}>
        <b>Pega la oferta entera</b>
        <div style={{ marginTop: 6 }}>
          <span style={{ color: M_FG, fontWeight: 800 }}>Requisitos</span> → serán las M
        </div>
        <div>
          <span style={{ color: N_FG, fontWeight: 800 }}>Nice to have</span> → serán las N
        </div>
        <small style={{ color: MUTED }}>Quita beneficios y texto legal si es muy largo.</small>
      </div>
    </div>
  );
}

// ── 09 · El proyecto de Claude ────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const modal = t < 5500;
  const lines = PROMPT_PROYECTO.split("\n");
  const name = typed("Skill gap", t, 1800, 10);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={modal ? "claude.ai/projects/create" : "claude.ai/project/skill-gap"} style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project={modal ? undefined : "Skill gap"} crumb={modal ? <>Proyectos</> : undefined} input={<span style={{ color: "#9a958a" }}>Empieza un chat en este proyecto…</span>}>
          {!modal && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 20, marginTop: 6 }}>
              <div>
                <b style={{ fontSize: 22 }}>Skill gap</b>
                <p style={{ margin: "4px 0 12px", color: "#6b675e" }}>30 ofertas de Lifecycle Marketing Manager · remoto Europa</p>
                <div style={{ display: "grid", gap: 8 }}>
                  {["Lee las 30 ofertas y saca la matriz M/N", "Mi nivel con evidencia", "Plan de 30 días"].map((x, i) => (
                    <div key={x} style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #e6e2d6", background: "#fff", opacity: t > 21500 ? 1 : 0.4, ...rise(inn(t, 21500 + i * 250, 400), 6) }}>
                      {x}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <div style={{ padding: 14, borderRadius: 12, border: `1px solid ${t >= 5500 && t < 16500 ? CL : "#e6e2d6"}`, background: "#fff", fontSize: 11.5, lineHeight: 1.45, height: 292, overflow: "hidden" }}>
                  <b style={{ fontSize: 13 }}>Instrucciones</b>
                  <div style={{ marginTop: 6 }}>
                    {lines.map((l, i) => {
                      const p = inn(t, 6000 + i * 280, 250);
                      if (p <= 0) return null;
                      const hl = l.startsWith("1.") && t >= 11500 && t < 16500;
                      return (
                        <div key={i} style={{ opacity: p, minHeight: 8, background: hl ? "#fbe9e1" : undefined, fontWeight: hl ? 700 : 400, color: hl ? "#a1452a" : undefined }}>
                          {l}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div style={{ padding: 14, borderRadius: 12, border: `1px solid ${t >= 16500 && t < 21500 ? CL : "#e6e2d6"}`, background: "#fff", fontSize: 12.5 }}>
                  <b style={{ fontSize: 13 }}>Conocimiento del proyecto</b>
                  {t >= 16800 ? (
                    <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8, ...pop(inn(t, 16800, 500)) }}>
                      <FileIcon ext="DOCX" color="#2b579a" size={30} />
                      <span>
                        <b>30-ofertas-lifecycle.docx</b>
                        <br />
                        <small style={{ color: "#6b675e" }}>30 ofertas · {t >= 18500 ? "listo" : "subiendo…"}</small>
                      </span>
                    </div>
                  ) : (
                    <div style={{ marginTop: 8, padding: 10, borderRadius: 8, border: "1px dashed #c9c2b0", color: "#9a958a", textAlign: "center" }}>＋ Añadir contenido</div>
                  )}
                </div>
              </div>
            </div>
          )}
        </ClaudeShell>
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(20,18,12,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ width: 520, padding: 24, borderRadius: 16, background: "#fff", ...pop(inn(t, 800, 400)) }}>
              <b style={{ fontSize: 20 }}>Crear un proyecto personal</b>
              <div style={{ marginTop: 14, fontSize: 13, color: "#6b675e" }}>¿En qué estás trabajando?</div>
              <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 10, border: `1px solid ${CL}`, fontSize: 15 }}>
                {name}
                {t < 3200 ? <Caret t={t} /> : null}
              </div>
              <div style={{ marginTop: 12, fontSize: 13, color: "#6b675e" }}>¿Qué intentas conseguir?</div>
              <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 10, border: "1px solid #e6e2d6", fontSize: 13, minHeight: 40 }}>{typed("30 ofertas de Lifecycle Marketing Manager · remoto Europa", t, 3200, 30)}</div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 16 }}>
                <span style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #e6e2d6" }}>Cancelar</span>
                <span style={{ padding: "8px 14px", borderRadius: 10, background: "#1f1e1d", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={11500} until={16400} label="Regla 1" style={{ left: 120, bottom: 130 }}>
        Si no está en el texto de las ofertas, no existe.
      </Rule>
      <Cursor t={t} path={[[3600, [700, 400]], [5000, [790, 462]], [16000, [960, 470]], [16800, [960, 520]]]} clicks={[5200, 16700]} />
    </div>
  );
}

// ── 10 · La extracción ────────────────────────────────────
function ClaudeExtrae({ t }: SceneProps) {
  const sent = t >= 2600;
  const head = ["#", "Empresa", ...SK.map((k) => k.s)];
  const tsv = ROWS.slice(0, 7).map((r, i) => [String(i + 1), r[0], ...r[2].split("").map((c) => (c === "." ? "" : c))]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/chat · Skill gap" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project="Skill gap" input={sent ? <span style={{ color: "#9a958a" }}>Responde a Claude…</span> : <span>{typed("Te adjunto 30 ofertas del mismo puesto, separadas por «=== OFERTA n ===». 1. Lee cada oferta entera…", t, 300, 50)}</span>} focus={!sent}>
          {sent && (
            <UserMsg style={rise(inn(t, 2600, 400), 8)}>
              <b>Prompt 1 · extraer la matriz</b> — Te adjunto 30 ofertas… Marca como M (exige) lo que aparece como requisito: «required», «must», «X+ years of». Marca como N (valora): «nice to have», «bonus», «preferred»…
            </UserMsg>
          )}
          {t >= 4200 && (
            <div style={{ display: "grid", gap: 8, fontSize: 12.5, ...rise(inn(t, 4200, 400), 8) }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Glyph k="claude" size={20} />
                <span style={{ color: "#6b675e" }}>He leído las 30 ofertas. Este es el resultado:</span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", opacity: inn(t, 6000, 400) }}>
                {[
                  ["M", "required · must · you have · 4+ years of"],
                  ["N", "nice to have · bonus · a plus · preferred"],
                ].map(([k, v]) => (
                  <span key={k} style={{ padding: "6px 10px", borderRadius: 8, background: k === "M" ? M_BG : N_BG, color: k === "M" ? M_FG : N_FG, fontWeight: 700 }}>
                    {k} = {v}
                  </span>
                ))}
              </div>
              <div style={{ borderRadius: 10, background: "#1f1e1d", color: "#f0eee6", padding: "10px 12px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.5, opacity: inn(t, 11800, 400), ...(t >= 12000 && t < 18000 ? { boxShadow: `0 0 0 3px ${CL}` } : {}) }}>
                <div style={{ color: "#bdb7a8", marginBottom: 4 }}>B) Matriz · separada por tabuladores</div>
                <div style={{ display: "grid", gridTemplateColumns: `24px 96px repeat(${SK.length}, 1fr)`, gap: 2 }}>
                  {head.map((h) => (
                    <span key={h} style={{ color: "#e9b48f", overflow: "hidden", whiteSpace: "nowrap" }}>
                      {h}
                    </span>
                  ))}
                  {tsv.map((r, i) =>
                    r.map((c, j) => (
                      <span key={`${i}-${j}`} style={{ opacity: inn(t, 12400 + i * 300, 200), color: c === "M" ? "#b8b0ff" : c === "N" ? "#ffcf7a" : undefined, overflow: "hidden", whiteSpace: "nowrap" }}>
                        {c || "·"}
                      </span>
                    )),
                  )}
                </div>
                <div style={{ color: "#bdb7a8", marginTop: 4 }}>… 23 filas más (hasta la oferta 30)</div>
              </div>
              {t >= 17800 && (
                <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff", border: `1px solid ${t < 23000 ? OK : "#e6e2d6"}`, ...rise(inn(t, 17800, 400), 8) }}>
                  <b>D) Comprobación</b> · recuento de la matriz:{" "}
                  {SK.slice(0, 5).map((k) => (
                    <span key={k.s} style={{ marginRight: 10 }}>
                      {k.s} <b style={{ color: M_FG }}>M {k.m}</b> <b style={{ color: N_FG }}>N {k.n}</b> <span style={{ color: OK }}>✓</span>
                    </span>
                  ))}
                  <span style={{ color: MUTED }}>… 14/14 cuadran</span>
                </div>
              )}
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Keys t={t} at={2300} label="↵" x={640} y={560} />
      <Turn t={t} at={23000} min={6} />
    </div>
  );
}

// ── 11 · El diccionario de sinónimos ─────────────────────
function Sinonimos({ t }: SceneProps) {
  const groups = [
    { at: 4500, to: "GA4 / analítica web", from: ["Google Analytics 4", "GA4", "web analytics", "Google Analytics"], n: 28, split: [9, 8, 6, 5] },
    { at: 9000, to: "Email y automatización", from: ["HubSpot", "Braze", "Klaviyo", "Customer.io"], n: 26, split: [8, 7, 6, 5] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El diccionario de <em>sinónimos</em>
      </h2>
      {groups.map((g, gi) => {
        const merge = prog(t, g.at + 1800, g.at + 3200);
        return (
          <div key={g.to} style={{ ...panel, left: 60, top: 160 + gi * 200, width: 760, height: 175, padding: 20, ...rise(inn(t, g.at - 300, 500), 16), opacity: t < g.at - 300 ? 0.15 : 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, height: "100%" }}>
              <div style={{ display: "grid", gap: 6, width: 260 }}>
                {g.from.map((f, i) => (
                  <span key={f} style={{ padding: "5px 12px", borderRadius: 999, background: "#f1f0f6", fontWeight: 600, fontSize: 13.5, transform: `translateX(${merge * 120}px) scale(${1 - merge * 0.3})`, opacity: 1 - merge * 0.8, ...rise(inn(t, g.at + i * 200, 300), 6) }}>
                    «{f}»
                  </span>
                ))}
              </div>
              <span style={{ fontSize: 30, color: MUTED }}>→</span>
              <div style={{ flex: 1, padding: "16px 18px", borderRadius: 14, background: merge > 0.5 ? "#f1effe" : "#fff", border: `2px solid ${merge > 0.5 ? BRAND : LINE}` }}>
                <b style={{ fontSize: 18, color: M_FG }}>{g.to}</b>
                <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>{merge > 0.5 ? `${g.n} de 30 ofertas` : "…"}</div>
              </div>
            </div>
          </div>
        );
      })}
      <div style={{ ...panel, left: 850, top: 160, width: 370, height: 375, padding: 20, ...rise(inn(t, 13800, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Ofertas que piden GA4</b>
        <div style={{ marginTop: 14, fontSize: 13, color: MUTED }}>Sin normalizar: cuatro nombres</div>
        {groups[0].split.map((v, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
            <i style={{ display: "block", height: 14, borderRadius: 4, background: "#cfcbe3", width: v * 9 * inn(t, 14200 + i * 150, 400) }} />
            <small>{v}</small>
          </div>
        ))}
        <div style={{ marginTop: 18, fontSize: 13, color: MUTED }}>Normalizado: una skill</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
          <i style={{ display: "block", height: 22, borderRadius: 5, background: "#7c6cf5", width: 28 * 9 * inn(t, 16000, 700) }} />
          <b>28</b>
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 13.5, lineHeight: 1.45 }}>Separados, ninguno pasa de 9 y GA4 parece secundaria. Juntos, es la segunda skill del mercado.</p>
      </div>
    </div>
  );
}

// ── 12 · Pegar la matriz en la hoja ───────────────────────
function HojaMatriz({ t }: SceneProps) {
  const pasted = t >= 5200;
  const colored = t >= 10000;
  const hlCols = t >= 15500 && t < 20500 ? [0, 1, 2] : t >= 20500 ? [13] : [];
  const cols: GridCol[] = [
    { h: "#", w: 30, align: "center" },
    { h: "Empresa", w: 108 },
    ...SK.map((k, j) => ({ h: <span style={{ color: hlCols.includes(j) ? BRAND : undefined, fontWeight: hlCols.includes(j) ? 800 : 700 }}>{k.s}</span>, w: 66, align: "center" as const })),
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={`${FILE} · Ofertas`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Ofertas" cell={pasted ? "A4" : "A4"} formula={pasted ? "#" : ""}>
          <div style={{ padding: "8px 12px", fontWeight: 800, color: BRAND, fontSize: 14 }}>Matriz de requisitos · pega aquí la salida del prompt 1 (A4)</div>
          {pasted ? (
            <Grid
              t={t}
              at={5300}
              every={60}
              rowH={33}
              font={12}
              numbers
              firstRow={5}
              cols={cols}
              rows={ROWS.map((r, i) => [
                i + 1,
                <b key="c">{r[0]}</b>,
                ...r[2].split("").map((c, j) => (
                  <span key={j} style={{ width: "100%", height: "100%", display: "block", outline: hlCols.includes(j) ? `2px solid ${BRAND}` : undefined, outlineOffset: -2 }}>
                    <MN v={c} on={colored} />
                  </span>
                )),
              ])}
            />
          ) : (
            <div style={{ margin: 12, width: 160, height: 30, border: `2px solid #1a73e8` }} />
          )}
        </SheetShell>
      </AppWindow>
      <Keys t={t} at={5000} label="⌘ V" x={640} y={330} />
      <Rule t={t} at={10200} until={15300} label="Formato" style={{ left: 400, top: 645, width: 480 }}>
        M en violeta, N en naranja: se colorean solas.
      </Rule>
      {t >= 15500 && t < 20500 && (
        <div style={{ ...panel, left: 400, top: 645, width: 480, padding: "12px 18px", fontSize: 14, textAlign: "center", ...pop(inn(t, 15700, 500)) }}>
          <b>Inglés 28 · GA4 24 · Email 21</b> de 30 la <b style={{ color: M_FG }}>exigen</b>.
        </div>
      )}
      {t >= 20500 && (
        <div style={{ ...panel, left: 400, top: 645, width: 480, padding: "12px 18px", fontSize: 14, textAlign: "center", ...pop(inn(t, 20700, 500)) }}>
          <b>Figma:</b> 0 la exigen, 6 la <b style={{ color: N_FG }}>valoran</b>. Nadie te descarta por ella.
        </div>
      )}
    </div>
  );
}

// ── 13 · Frecuencias ──────────────────────────────────────
const FX_IMP = "=IF($D$3=0,0,ROUND((2*C6+D6)/(2*$D$3)*100,1))";

function Frecuencias({ t }: SceneProps) {
  const ga = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={`${FILE} · Frecuencia`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Frecuencia" cell={t < 5000 ? "C6" : "F6"} formula={t < 5000 ? '=COUNTIF(INDEX(Ofertas!$D$5:$Q$34,0,2),"M")' : FX_IMP}>
          <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "8px 14px", fontSize: 13 }}>
            <b style={{ color: BRAND, fontSize: 14 }}>Frecuencia de cada skill</b>
            <span style={{ color: MUTED }}>Nº de ofertas analizadas:</span>
            <b style={{ padding: "2px 10px", background: CALC_BG }}>30</b>
          </div>
          <Grid
            t={t}
            at={300}
            every={90}
            rowH={30}
            font={12.5}
            numbers
            firstRow={5}
            hl={ga ? [1] : undefined}
            cols={[
              { h: "Skill", w: 260 },
              { h: "Exigen (M)", w: 96, align: "right" },
              { h: "Valoran (N)", w: 96, align: "right" },
              { h: "% que la exige", w: 110, align: "right" },
              { h: "Importancia (0–100)", w: 300 },
            ]}
            rows={SK.map((k) => [
              <b key="s">{k.label}</b>,
              <b key="m" style={{ color: M_FG }}>{k.m}</b>,
              <b key="n" style={{ color: N_FG }}>{k.n}</b>,
              `${Math.round((k.m / 30) * 100)} %`,
              <span key="i" style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                <i style={{ display: "block", height: 12, borderRadius: 3, background: "#7c6cf5", width: imp(k) * 2.2 * inn(t, 5200, 900) }} />
                <b>{dec(imp(k))}</b>
              </span>,
            ])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 120, width: 340, padding: 18, ...rise(inn(t, 9500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Importancia</b>
        <div style={{ margin: "10px 0", fontSize: 18, fontWeight: 800, textAlign: "center" }}>
          (2 × <span style={{ color: M_FG }}>M</span> + <span style={{ color: N_FG }}>N</span>) / (2 × 30) × 100
        </div>
        {ga && (
          <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff4dc", fontSize: 15, ...pop(inn(t, 15500, 500)) }}>
            GA4: (2 × 24 + 4) / 60 × 100 = <b>86,7</b>
          </div>
        )}
      </div>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 14 · Autoevaluación ───────────────────────────────────
function Autoevaluacion({ t }: SceneProps) {
  const rub = [
    ["0", "No la he usado"],
    ["1", "Curso o tutorial"],
    ["2", "Trabajo real con resultado"],
    ["3", "Dominio con prueba pública"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={600} url={`${FILE} · Mi nivel`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS.slice(0, 5)} active="Mi nivel" cell="D6" formula="1">
          <Grid
            t={t}
            at={300}
            every={90}
            rowH={33}
            font={12}
            numbers
            firstRow={5}
            hl={t >= 17000 ? [1] : undefined}
            cols={[
              { h: "Skill", w: 190 },
              { h: "Piden", w: 56, align: "center" },
              { h: "Yo", w: 46, align: "center" },
              { h: "Evidencia (qué puedo enseñar)", w: 440 },
            ]}
            rows={SK.slice(0, 14).map((k) => [
              <b key="s">{k.label}</b>,
              <span key="r" style={{ background: INPUT_BG, padding: "2px 10px", fontWeight: 700 }}>{k.req}</span>,
              <span key="m" style={{ background: INPUT_BG, padding: "2px 10px", fontWeight: 800, color: k.me < k.req ? BAD : OK }}>{k.me}</span>,
              <span key="e" style={{ color: "#3d3950" }}>{k.ev}</span>,
            ])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 60, width: 330, padding: 18, ...rise(inn(t, 5000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Rúbrica 0–3</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {rub.map(([n, x], i) => (
            <div key={n} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 5200 + i * 1200, 400), 8) }}>
              <b style={{ width: 30, height: 30, borderRadius: 8, background: ["#f1f0f6", "#fff4dc", "#e7f6f3", "#ecebff"][i], display: "grid", placeItems: "center" }}>{n}</b>
              {x}
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={12000} until={26000} label="La regla" style={{ left: 890, top: 300, width: 330 }}>
        Sin evidencia, bajas un punto.
      </Rule>
      {t >= 17000 && (
        <div style={{ ...panel, left: 890, top: 430, width: 330, padding: 16, fontSize: 13, lineHeight: 1.45, background: CL_BG, ...pop(inn(t, 17000, 500)) }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
            <Glyph k="claude" size={20} />
            <b>Prompt 2 · GA4</b>
          </div>
          Nivel <b>1</b>. Tu CV dice: <i>«Miro informes que monta otra persona»</i>. Para subir a 2: un informe propio con datos reales.
        </div>
      )}
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 15 · La puntuación de gap ─────────────────────────────
function GapScore({ t }: SceneProps) {
  const fx = t < 4000 ? "=Frecuencia!F5" : t < 9000 ? "=MAX(0,'Mi nivel'!C6-'Mi nivel'!D6)" : "=ROUND(C6*D6/3,1)";
  const cell = t < 4000 ? "C6" : t < 9000 ? "D6" : "E6";
  const low = t >= 20000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={600} url={`${FILE} · Gap`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS.slice(0, 6)} active="Gap" cell={cell} formula={fx}>
          <Grid
            t={t}
            at={300}
            every={80}
            rowH={33}
            font={12}
            numbers
            firstRow={5}
            hl={low ? [12, 13] : t >= 14500 ? [1] : undefined}
            cols={[
              { h: "Skill", w: 250 },
              { h: "Importancia", w: 100, align: "right" },
              { h: "Brecha", w: 80, align: "center" },
              { h: "Puntuación", w: 210 },
              { h: "Puesto", w: 70, align: "center" },
            ]}
            rows={SK.map((k) => {
              const rank = RANKED.indexOf(k) + 1;
              return [
                <b key="s">{k.label}</b>,
                dec(imp(k)),
                <b key="b" style={{ color: brecha(k) ? BAD : OK, opacity: t >= 4000 ? 1 : 0.2 }}>{brecha(k)}</b>,
                <span key="g" style={{ display: "flex", alignItems: "center", gap: 6, width: "100%", opacity: t >= 9000 ? 1 : 0.2 }}>
                  <i style={{ display: "block", height: 11, borderRadius: 3, background: OK, width: gap(k) * 2.4 * inn(t, 9400, 900) }} />
                  <b>{dec(gap(k))}</b>
                </span>,
                <span key="r" style={{ opacity: t >= 9000 ? 1 : 0.2, fontWeight: rank <= 5 ? 800 : 400, color: rank <= 5 ? OK : MUTED }}>{rank}</span>,
              ];
            })}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 80, width: 330, padding: 18, ...rise(inn(t, 4000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Dos fórmulas</b>
        <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6 }}>
          <div>
            <b>Brecha</b> = piden − tú <small style={{ color: MUTED }}>(mín. 0)</small>
          </div>
          <div style={{ opacity: inn(t, 9000, 400) }}>
            <b>Puntuación</b> = importancia × brecha / 3
          </div>
        </div>
      </div>
      {t >= 14500 && (
        <div style={{ ...panel, left: 890, top: 260, width: 330, padding: 18, textAlign: "center", ...pop(inn(t, 14500, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>GA4</small>
          <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>86,7 × 2 / 3</div>
          <div style={{ fontSize: 56, fontWeight: 800, color: OK, lineHeight: 1.1 }}>{dec(count(t, 15000, 17000, 0, 578) / 10)}</div>
        </div>
      )}
      <Rule t={t} at={20000} until={26000} label="Bien hecho" style={{ left: 890, top: 470, width: 330 }}>
        Python y Figma: no las sabes, pero casi nadie las exige. Puntúan poco.
      </Rule>
    </div>
  );
}

// ── 16 · El top 5 ─────────────────────────────────────────
function Top5({ t }: SceneProps) {
  const out = [RANKED[6], SK[12]];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Tu <em>top 5</em> de gap
      </h2>
      <div style={{ ...panel, left: 140, top: 150, width: 640, height: 420, padding: 26 }}>
        {TOP5.map((k, i) => (
          <div key={k.s} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, ...rise(inn(t, 400 + i * 250, 500), 14), opacity: t < 3500 + i * 900 ? 0.35 : 1 }}>
            <b style={{ width: 36, height: 36, borderRadius: 10, background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 18 }}>{i + 1}</b>
            <span style={{ width: 250, fontSize: 17, fontWeight: 700 }}>{k.label}</span>
            <i style={{ display: "block", height: 22, borderRadius: 6, background: "linear-gradient(90deg,#0f9d8a,#5bd6c4)", width: gap(k) * 4.4 * inn(t, 3700 + i * 900, 700) }} />
            <b style={{ fontSize: 18 }}>{dec(gap(k))}</b>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 820, top: 150, width: 320, padding: 20, ...rise(inn(t, 9000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Se quedan fuera</b>
        {out.map((k, i) => (
          <div key={k.s} style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 14, color: MUTED, ...rise(inn(t, 9300 + i * 400, 400), 8) }}>
            <span style={{ textDecoration: "line-through" }}>{k.label}</span>
            <b>{dec(gap(k))}</b>
          </div>
        ))}
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Las exigen 4 y 1 ofertas de 30.</small>
      </div>
      <div style={{ ...panel, left: 820, top: 350, width: 320, padding: 20, ...rise(inn(t, 14500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Se refuerzan entre sí</b>
        <svg width="280" height="120" viewBox="0 0 280 120" style={{ marginTop: 6 }} aria-hidden>
          {[
            [40, 60, "GA4"],
            [140, 25, "SQL"],
            [240, 60, "Looker"],
            [140, 100, "A/B"],
          ].map(([x, y, l], i) => (
            <g key={String(l)} style={{ opacity: inn(t, 14800 + i * 300, 400) }}>
              <circle cx={Number(x)} cy={Number(y)} r="18" fill="#e7f6f3" stroke={OK} strokeWidth="2" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={INK}>
                {l}
              </text>
            </g>
          ))}
          <path d="M58 54L122 30M158 30L222 54M58 66L122 96M158 96L222 66" stroke={OK} strokeWidth="2" strokeDasharray="4 4" style={{ opacity: inn(t, 16000, 600) }} />
        </svg>
      </div>
    </div>
  );
}

// ── 17 · Las credenciales gratuitas ───────────────────────
function Certificaciones({ t }: SceneProps) {
  const cards: { at: number; k: GlyphKind; skill: string; cred: string; who: string; tag: ReactNode }[] = [
    { at: 4000, k: "skillshop", skill: "GA4", cred: "Certificación de Google Analytics", who: "Google Skillshop", tag: <Tag tone="ok">Gratis · 1 año</Tag> },
    { at: 8500, k: "kaggle", skill: "SQL", cred: "Intro to SQL (certificado)", who: "Kaggle Learn", tag: <Tag tone="ok">Gratis</Tag> },
    { at: 11500, k: "cloud", skill: "Looker Studio", cred: "Looker Studio Pro Essentials", who: "Cloud Skills Boost", tag: <Tag tone="ok">Sin coste · insignia</Tag> },
    { at: 15000, k: "efset", skill: "Inglés C1", cred: "EF SET 50 · nivel CEFR", who: "EF SET", tag: <Tag tone="ok">Gratis · botón LinkedIn</Tag> },
    { at: 20000, k: "coursera", skill: "A/B testing", cred: "Curso de A/B testing", who: "Coursera", tag: <Tag tone="warn">Ayuda económica · pídela el día 1</Tag> },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Una credencial <em>gratuita</em> por skill
      </h2>
      {cards.map((c, i) => {
        const on = t >= c.at && t < (cards[i + 1]?.at ?? 99999);
        return (
          <div key={c.skill} style={{ ...panel, left: 60 + (i % 3) * 395, top: 160 + Math.floor(i / 3) * 210, width: 370, height: 185, padding: 20, ...pop(inn(t, c.at, 500)), ...ring(on) }}>
            <small style={{ color: OK, fontWeight: 800, letterSpacing: ".08em" }}>#{TOP5.findIndex((k) => k.label.startsWith(c.skill.split(" ")[0]) || (c.skill === "Looker Studio" && k.s === "Looker")) + 1} · {c.skill.toUpperCase()}</small>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 10 }}>
              <Glyph k={c.k} size={42} />
              <span>
                <b style={{ fontSize: 16 }}>{c.cred}</b>
                <br />
                <small style={{ color: MUTED }}>{c.who}</small>
              </span>
            </div>
            <div style={{ marginTop: 14 }}>{c.tag}</div>
          </div>
        );
      })}
      <div style={{ ...panel, left: 850, top: 370, width: 370, height: 185, padding: 18, fontSize: 13.5, lineHeight: 1.45, background: "#fff7e8", ...pop(inn(t, 21000, 500)) }}>
        <b>Coursera, desde agosto de 2025</b>
        <div style={{ marginTop: 6 }}>La auditoría gratuita se sustituyó por una vista previa del primer módulo. El curso y el certificado, con ayuda económica: se pide curso a curso y puede tardar unas dos semanas.</div>
      </div>
      <Turn t={t} at={24500} min={4} />
    </div>
  );
}

// ── 18 · El plan de 30 días ───────────────────────────────
function Plan30({ t }: SceneProps) {
  const blocks = [
    { from: 0, to: 7, c: "#7c6cf5", l: "GA4" },
    { from: 7, to: 14, c: "#e08a00", l: "SQL" },
    { from: 14, to: 21, c: "#1a73e8", l: "Looker Studio" },
    { from: 21, to: 28, c: "#0f9d8a", l: "A/B testing" },
    { from: 28, to: 30, c: "#9a96ad", l: "Revisión" },
  ];
  const start = new Date(Date.UTC(2026, 11, 7));
  const imp0 = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 760, height: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="calendar" size={30} />
          <b style={{ fontSize: 20 }}>Plan de 30 días · 45 min a las 19:00</b>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginTop: 18 }}>
          {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
            <small key={d} style={{ textAlign: "center", color: MUTED, fontWeight: 700 }}>
              {d}
            </small>
          ))}
          {Array.from({ length: 35 }, (_, i) => {
            if (i >= 30) return <span key={i} />;
            const b = blocks.find((x) => i >= x.from && i < x.to)!;
            const day = new Date(start.getTime() + i * 86400000);
            const p = inn(t, 500 + i * 50, 300);
            const exam = i === 26 && t >= 10500;
            const lit = t >= 4500 + i * 80;
            return (
              <div key={i} style={{ height: 62, borderRadius: 10, padding: "6px 8px", background: lit ? b.c : "#f1f0f6", color: lit ? "#fff" : "#6c6880", ...pop(p), boxShadow: exam ? "0 0 0 3px #ffb547" : undefined, position: "relative" }}>
                <b style={{ fontSize: 13 }}>{day.getUTCDate()}</b>
                <small style={{ display: "block", fontSize: 10.5, opacity: 0.9 }}>Día {i + 1}</small>
                {exam && <small style={{ position: "absolute", right: 6, top: 6, fontWeight: 800 }}>EF SET</small>}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 14, flexWrap: "wrap", fontSize: 13 }}>
          {blocks.map((b) => (
            <span key={b.l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <i style={{ width: 12, height: 12, borderRadius: 3, background: b.c }} />
              {b.l}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 40, width: 370, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 10500, 500), 16) }}>
        <b>Un bloque, una prueba</b>
        <div>Día 7: examen de Google Analytics</div>
        <div>Día 13: 5 consultas de retención</div>
        <div>Día 20: panel de Looker Studio</div>
        <div>Día 25: brief de un A/B test</div>
        <div>Día 27: EF SET 50 · Día 28: CV y LinkedIn</div>
      </div>
      {imp0 && (
        <AppWindow x={850} y={250} w={370} h={300} url="calendar.google.com/settings/export" style={pop(inn(t, 16000, 500))}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 18, fontSize: 13, color: INK }}>
            <b style={{ fontSize: 15 }}>Importar</b>
            <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 8, border: "1px solid #dadce0", display: "flex", gap: 8, alignItems: "center" }}>
              <FileIcon ext="ICS" color="#1a73e8" size={24} />
              {t >= 17500 ? "plan-30-dias.ics" : "Seleccionar archivo del ordenador"}
            </div>
            <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 8, border: "1px solid #dadce0" }}>Añadir al calendario: <b>Plan skill gap</b></div>
            <span style={{ display: "inline-block", marginTop: 14, padding: "8px 18px", borderRadius: 6, background: "#1a73e8", color: "#fff", fontWeight: 700 }}>Importar</span>
          </div>
        </AppWindow>
      )}
      <Toast t={t} at={19500} until={28000} x={870} y={570} tone="ok">
        ✓ Se han importado 30 de 30 eventos
      </Toast>
      <Cursor t={t} path={[[16500, [1000, 600]], [17200, [1030, 345]], [18600, [905, 470]]]} clicks={[17300, 19000]} />
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 19 · La prueba de trabajo ─────────────────────────────
function PruebaTrabajo({ t }: SceneProps) {
  const card = (x: number, at: number): CSSProperties => ({ ...panel, left: x, top: 190, width: 360, height: 350, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 20), ...ring(t >= at && t < at + 5500) });
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Un caso de datos, <em>tres pruebas de trabajo</em>
      </h2>
      <div style={card(60, 1200)}>
        <div style={{ padding: "10px 14px", background: "#f9ab00", color: INK, fontWeight: 800 }}>GA4 · cuenta de demostración</div>
        <div style={{ padding: 14, fontSize: 13 }}>
          <b>Google Merchandise Store</b>
          <svg width="330" height="130" viewBox="0 0 330 130" aria-hidden style={{ marginTop: 8 }}>
            {[60, 82, 70, 96, 88, 110, 104].map((h, i) => (
              <rect key={i} x={10 + i * 45} y={125 - h * inn(t, 5600 + i * 120, 500)} width="30" height={h * inn(t, 5600 + i * 120, 500)} rx="4" fill="#f9ab00" opacity={0.5 + i * 0.07} />
            ))}
          </svg>
          <div style={{ color: MUTED, marginTop: 6 }}>Informe: 3 hallazgos y la acción de CRM que harías</div>
        </div>
      </div>
      <div style={card(460, 11000)}>
        <div style={{ padding: "10px 14px", background: "#4285f4", color: "#fff", fontWeight: 800 }}>SQL · BigQuery (dataset público)</div>
        <pre style={{ margin: 0, padding: 14, fontSize: 11.5, lineHeight: 1.5, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "pre-wrap", color: INK }}>
          {typed(
            "SELECT user_pseudo_id,\n  COUNT(DISTINCT ecommerce.transaction_id) AS pedidos\nFROM `bigquery-public-data\n  .ga4_obfuscated_sample_ecommerce\n  .events_*`\nWHERE event_name = 'purchase'\nGROUP BY user_pseudo_id\nHAVING pedidos > 1",
            t,
            11500,
            45,
          )}
        </pre>
      </div>
      <div style={card(860, 16500)}>
        <div style={{ padding: "10px 14px", background: "#1a73e8", color: "#fff", fontWeight: 800 }}>Looker Studio · panel</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: 14 }}>
          {[
            ["Compradores", "cohorte"],
            ["Repiten", "a 30 días"],
          ].map(([a, b], i) => (
            <div key={a} style={{ padding: 10, borderRadius: 8, background: "#e8f0fe", ...pop(inn(t, 17000 + i * 300, 400)) }}>
              <small style={{ color: MUTED }}>{b}</small>
              <b style={{ display: "block", fontSize: 15 }}>{a}</b>
            </div>
          ))}
          <svg width="310" height="120" viewBox="0 0 310 120" style={{ gridColumn: "1 / span 2" }} aria-hidden>
            <path d="M0 100 C60 80 90 90 140 60 S240 30 310 20" fill="none" stroke="#1a73e8" strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - inn(t, 17600, 1500)} />
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 420, top: 360, color: "#ffb547", fontSize: 30, fontWeight: 800, opacity: inn(t, 11000, 400) }}>→</div>
      <div style={{ position: "absolute", left: 820, top: 360, color: "#ffb547", fontSize: 30, fontWeight: 800, opacity: inn(t, 16500, 400) }}>→</div>
      <div style={{ position: "absolute", left: 290, top: 590, width: 700, padding: "10px 20px", borderRadius: 14, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 19500, 500)) }}>Una sola historia para la entrevista</div>
    </div>
  );
}

// ── 20 · LinkedIn: licencias y certificaciones ────────────
function LinkedinCert({ t }: SceneProps) {
  const field = (label: string, value: string, at: number, cps = 26, hl?: boolean) => (
    <div style={{ marginTop: 10 }}>
      <small style={{ color: "#666" }}>{label}</small>
      <div style={{ padding: "7px 10px", borderRadius: 4, border: `1px solid ${hl ? LI : "#8c8c8c"}`, minHeight: 32, fontSize: 13.5, boxShadow: hl ? `0 0 0 1px ${LI}` : undefined }}>
        {typed(value, t, at, cps)}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/in/dani-ortega/edit/forms/certification/new" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f4f2ee" }}>
          <LiTop active="Yo" />
          <div style={{ position: "absolute", inset: "46px 0 0", background: "rgba(0,0,0,.45)" }} />
          <div style={{ position: "absolute", left: 300, top: 60, width: 560, height: 500, background: "#fff", borderRadius: 10, padding: "16px 22px", color: "#191919", overflow: "hidden", ...pop(inn(t, 600, 400)) }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b style={{ fontSize: 18 }}>Añadir licencia o certificación</b>
              <span>✕</span>
            </div>
            <small style={{ color: "#666" }}>Ver perfil › Añadir sección › Recomendado › Añadir licencias y certificaciones</small>
            {field("Nombre*", "Google Analytics Certification", 5600, 24, t >= 5500 && t < 7800)}
            {field("Organización emisora*", "Google", 7800, 12, t >= 7800 && t < 10000)}
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}>{field("Fecha de expedición", "diciembre 2026", 8600, 20)}</div>
              <div style={{ flex: 1 }}>{field("Fecha de caducidad", "diciembre 2027", 9200, 20)}</div>
            </div>
            {field("ID de la credencial", "1234-5678-ABCD (ejemplo)", 10000, 24)}
            {field("URL de la credencial", "https://… (el enlace de verificación del certificado)", 11200, 26, t >= 11000 && t < 15000)}
            <div style={{ marginTop: 10 }}>
              <small style={{ color: "#666" }}>Aptitudes</small>
              <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                {["Google Analytics 4", "Web Analytics", "Lifecycle Marketing"].map((s, i) => (
                  <span key={s} style={{ padding: "4px 10px", borderRadius: 999, background: "#01754f", color: "#fff", fontWeight: 600, fontSize: 12.5, ...pop(inn(t, 15200 + i * 500, 300)) }}>
                    {s} ✕
                  </span>
                ))}
              </div>
            </div>
            <span style={{ position: "absolute", right: 22, bottom: 16, padding: "6px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Guardar</span>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={11000} until={15000} label="Verificable" style={{ left: 945, top: 380, width: 250 }}>
        Con URL, quien te lee lo comprueba en un clic.
      </Rule>
      <Rule t={t} at={15500} until={24000} label="Búsquedas" style={{ left: 945, top: 380, width: 250 }}>
        Las aptitudes asociadas cuentan cuando un reclutador filtra por ellas.
      </Rule>
      <Cursor t={t} path={[[4800, [700, 560]], [5400, [640, 200]], [7600, [640, 262]], [10900, [640, 448]], [15000, [500, 510]]]} clicks={[5500, 7700, 11000]} />
    </div>
  );
}

// ── 21 · El CV ────────────────────────────────────────────
function CvSkills({ t }: SceneProps) {
  const exp = t >= 5000;
  const prog0 = t >= 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={600} url="CV-Dani-Ortega-Lifecycle.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocShell file="CV-Dani-Ortega-Lifecycle.docx" kind="word">
          <b style={{ fontSize: 20 }}>DANI ORTEGA</b>
          <div style={{ color: MUTED }}>Lifecycle Marketing Manager · Valencia, Spain (remote, CET) · dani.ortega@example.com</div>
          <div style={{ marginTop: 14, fontWeight: 800, color: "#2b579a", borderBottom: "1px solid #ccd", paddingBottom: 2 }}>EXPERIENCE</div>
          <b>CRM Marketing Specialist — Tienda Albufera (e-commerce) · 2020 – Present</b>
          <div>• Built welcome and cart-recovery flows in Klaviyo for 180k subscribers.</div>
          <div style={{ background: exp ? "#e7f6f3" : undefined, fontWeight: exp ? 700 : 400, padding: "1px 4px", ...rise(inn(t, 5200, 500), 6) }}>
            • Built a GA4 + Looker Studio lifecycle dashboard (public demo data) tracking repeat purchase by cohort; 5 SQL queries in BigQuery.
          </div>
          <div style={{ marginTop: 14, fontWeight: 800, color: "#2b579a", borderBottom: "1px solid #ccd", paddingBottom: 2, background: t < 5000 ? "#fff4dc" : undefined }}>CERTIFICATIONS</div>
          <div style={rise(inn(t, 1200, 400), 6)}>Google Analytics Certification — Google, 2026</div>
          <div style={rise(inn(t, 1800, 400), 6)}>Intro to SQL — Kaggle Learn, 2026</div>
          <div style={rise(inn(t, 2400, 400), 6)}>English C1 — EF SET, 2026</div>
          <div style={{ background: prog0 ? "#fff4dc" : undefined, padding: "1px 4px", ...rise(inn(t, 10600, 400), 6) }}>A/B Testing (Coursera) — in progress, expected Jan 2027</div>
        </DocShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 80, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 300, 500), 16) }}>
        <b>Certifications</b>
        <div>Nombre exacto — Emisor, año. Sin logotipos: el ATS no los lee.</div>
      </div>
      <div style={{ ...panel, left: 950, top: 250, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 5000, 500), 16), ...ring(t >= 5000 && t < 10500) }}>
        <b>Lo que más pesa</b>
        <div>La skill dentro de un logro: verbo + qué + alcance. Sin inventar cifras.</div>
      </div>
      <div style={{ ...panel, left: 950, top: 430, width: 270, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 10500, 500), 16), ...ring(t >= 10500 && t < 16000) }}>
        <b>¿Aún no la tienes?</b>
        <div>«in progress, expected …». Nunca la des por hecha.</div>
      </div>
      <Turn t={t} at={16000} min={3} />
    </div>
  );
}

// ── 22 · Errores ──────────────────────────────────────────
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
        { at: 3500, title: "5 ofertas", fix: "30, del último mes", bad: <b style={{ fontSize: 42, color: BAD }}>5</b>, good: <div style={{ textAlign: "center" }}><b style={{ fontSize: 42, color: OK }}>30</b><div style={{ fontSize: 13, color: MUTED }}>mismo puesto · 3 fuentes</div></div> },
        { at: 8500, title: "M = N", fix: "M pesa el doble", bad: <span style={{ color: MUTED, fontSize: 14 }}>Figma (6 ofertas) «tan importante» como SQL</span>, good: <span style={{ fontSize: 14 }}>Importancia = (2 × M + N) / 60 · SQL 58,3 · Figma 10,0</span> },
        { at: 13500, title: "Coleccionar certificados", fix: "Cada uno con su prueba", bad: <span style={{ color: MUTED, fontSize: 14 }}>11 certificados, ningún proyecto</span>, good: <span style={{ fontSize: 14 }}>GA4 + informe · SQL + consultas · Looker + panel</span> },
        { at: 19000, title: "Enlaces de la IA", fix: "Solo los del catálogo", bad: <span style={{ color: MUTED, fontSize: 14 }}>«Certificado gratis de Google en SQL» (no existe)</span>, good: <span style={{ fontSize: 14 }}>certificaciones-gratis.csv · comprobadas el 04/12/2026</span> },
      ]}
    />
  );
}

// ── 23 · Recalibrar cada 30 días ──────────────────────────
function Recalibra({ t }: SceneProps) {
  const rows = [
    { s: "GA4 / analítica web", a: 80, b: 80, d: "=" },
    { s: "Experimentación / A/B", a: 53, b: 60, d: "↑" },
    { s: "SQL", a: 43, b: 50, d: "↑" },
    { s: "Email y automatización", a: 70, b: 60, d: "↓" },
    { s: "Automatización con IA", a: 0, b: 30, d: "nueva" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Cada 30 días, <em>vuelve a medir</em>
      </h2>
      <div style={{ ...panel, left: 120, top: 160, width: 680, height: 420, padding: 24, ...rise(inn(t, 3000, 500), 16) }}>
        <div style={{ display: "flex", gap: 16, fontSize: 13, color: MUTED, marginBottom: 12 }}>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#cfcbe3" }} /> % que la exige · hace 30 días (30 ofertas)</span>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#7c6cf5" }} /> hoy (10 nuevas)</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.s} style={{ marginBottom: 14, ...rise(inn(t, 5000 + i * 500, 400), 8) }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <b>{r.s}</b>
              <Tag tone={r.d === "↑" ? "ok" : r.d === "↓" ? "bad" : r.d === "nueva" ? "info" : "mute"}>{r.d}</Tag>
            </div>
            <i style={{ display: "block", height: 8, borderRadius: 3, background: "#cfcbe3", width: r.a * 5.6, marginTop: 4 }} />
            <i style={{ display: "block", height: 8, borderRadius: 3, background: "#7c6cf5", width: r.b * 5.6 * inn(t, 5400 + i * 500, 600), marginTop: 3 }} />
          </div>
        ))}
        <small style={{ color: MUTED }}>Datos de ejemplo, inventados.</small>
      </div>
      <div style={{ ...panel, left: 830, top: 160, width: 330, padding: 20, fontSize: 14, lineHeight: 1.5, ...rise(inn(t, 10000, 500), 16) }}>
        <b>Mi nivel, actualizado</b>
        <div style={{ marginTop: 8 }}>
          GA4 <b style={{ color: BAD }}>1</b> → <b style={{ color: OK }}>3</b> · certificado + informe
        </div>
        <div>
          SQL <b style={{ color: BAD }}>0</b> → <b style={{ color: OK }}>2</b> · 5 consultas
        </div>
      </div>
      <div style={{ ...panel, left: 830, top: 360, width: 330, padding: 20, fontSize: 14, lineHeight: 1.5, ...rise(inn(t, 15000, 500), 16) }}>
        <b>Siguiente top 5</b>
        <div style={{ marginTop: 6 }}>1 · A/B testing (sigue) · 2 · Automatización con IA (nueva) · 3 · Email…</div>
      </div>
    </div>
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: { at: number; x: number; y: number; title: string; body: ReactNode; k: GlyphKind }[] = [
    { at: 0, x: 60, y: 110, title: "Ofertas · matriz", body: <span><b style={{ fontSize: 34 }}>30</b> filas × <b style={{ fontSize: 34 }}>14</b> skills · recuento ✓</span>, k: "sheets" },
    { at: 4500, x: 660, y: 110, title: "Frecuencia y Mi nivel", body: <span>Importancia de 14 skills · 14 niveles con su evidencia</span>, k: "sheets" },
    { at: 9000, x: 60, y: 350, title: "Gap · top 5", body: <span>GA4 57,8 · A/B 44,5 · SQL 38,9 · Inglés 32,2 · Looker 28,9 · cada una con su credencial</span>, k: "skillshop" },
    { at: 13500, x: 660, y: 350, title: "Calendario", body: <span><b style={{ fontSize: 34 }}>30</b> sesiones · la primera, lunes 7 de diciembre a las 19:00</span>, k: "calendar" },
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
        ["Resultado", "Tus 5 skills prioritarias y un plan de 30 días en el calendario"],
        ["El kit", "Hoja, prompts, plantilla, plan, catálogo y calendario"],
        ["Checklist", "Muestra, matriz, nivel, gap, credenciales, pruebas y CV"],
      ]}
      next="CV que supera el ATS"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "por-que-30": PorQue30,
  "buscar-ofertas": BuscarOfertas,
  "doc-ofertas": DocOfertas,
  "claude-proyecto": ClaudeProyecto,
  "claude-extrae": ClaudeExtrae,
  sinonimos: Sinonimos,
  "hoja-matriz": HojaMatriz,
  frecuencias: Frecuencias,
  autoevaluacion: Autoevaluacion,
  "gap-score": GapScore,
  top5: Top5,
  certificaciones: Certificaciones,
  "plan-30": Plan30,
  "prueba-trabajo": PruebaTrabajo,
  "linkedin-cert": LinkedinCert,
  "cv-skills": CvSkills,
  errores: Errores,
  recalibra: Recalibra,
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
