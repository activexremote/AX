"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BLURB, BLURB_EN, BOOLEAN, FOLLOW, INVITE, JOB, M2, M3, PROJECT_INSTRUCTIONS } from "@/lib/challenges/videos/referencias-internas";

// ══════════════════════════════════════════════════════════
//  Challenge 30 · Consigue una referencia interna
//  Versión PRO · 24 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/referencias-internas.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: Dani Ortega y la fintech ficticia «Lumora». Las ocho
//  personas son las mismas, también inventadas, que las del mapa del kit
//  (scripts/challenges/referencias-internas/build.py).
// ══════════════════════════════════════════════════════════

const LI = "#0a66c2";
const LI_BG = "#f4f2ee";
const GH = "#0f7b6c";
const GH_BG = "#f6f8f7";
const HU = "#fa5320";
const CL = "#c96442";
const CL_BG = "#faf9f5";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";

type Person = { n: string; c: string; team: string; rol: string; con: string; via?: string; pub: boolean; m: number; why: string; ini: string; col: string };

// Mismo orden y mismos datos que la pestaña Personas del kit.
const PEOPLE: Person[] = [
  { n: "Marta Llobet", c: "Product Designer · Payments", team: "Mismo equipo", rol: "Par", con: "2.º con contacto", via: "Pau Gil", pub: true, m: 26, why: "Publicó un caso sobre el rediseño del checkout", ini: "ML", col: "#7c4dff" },
  { n: "Sofía Reis", c: "Senior Frontend Engineer · Payments", team: "Mismo equipo", rol: "Par", con: "Alumni", pub: false, m: 14, why: "Estudió en la UPV, como Dani", ini: "SR", col: "#00897b" },
  { n: "Hugo Marín", c: "Product Manager · Payments", team: "Mismo equipo", rol: "Par", con: "2.º", pub: true, m: 4, why: "Compartió la vacante en su perfil", ini: "HM", col: "#3949ab" },
  { n: "Irene Costa", c: "Product Designer · Growth", team: "Equipo cercano", rol: "Par", con: "1.º", pub: false, m: 9, why: "Trabajó con Dani en Kumo (ficticia)", ini: "IC", col: "#e65100" },
  { n: "Nico Albers", c: "Design Manager · Payments", team: "Mismo equipo", rol: "Manager", con: "3.º", pub: true, m: 30, why: "Decide la contratación: mejor tras el par", ini: "NA", col: "#5d4037" },
  { n: "Álex Duarte", c: "Data Analyst · Risk", team: "Otra área", rol: "Par", con: "Alumni", pub: true, m: 3, why: "Alumni UPV; publicó sobre fraude en pagos", ini: "AD", col: "#c2185b" },
  { n: "Laura Pinto", c: "Talent Partner · Design & Product", team: "Otra área", rol: "Recruiter", con: "2.º", pub: false, m: 18, why: "Lleva la vacante: no refiere", ini: "LP", col: "#00838f" },
  { n: "Tomás Ehrlich", c: "CEO y cofundador", team: "Otra área", rol: "Dirección", con: "3.º", pub: true, m: 60, why: "—", ini: "TE", col: "#455a64" },
];
const TEAM_W: Record<string, number> = { "Mismo equipo": 4, "Equipo cercano": 2, "Otra área": 1 };
const ROLE_W: Record<string, number> = { Par: 2, Manager: 1, Recruiter: 1, Dirección: 0 };
const CON_W: Record<string, number> = { "1.º": 3, "2.º con contacto": 2, Alumni: 2, "2.º": 1, "3.º": 0 };
const score = (p: Person) => TEAM_W[p.team] + ROLE_W[p.rol] + CON_W[p.con] + (p.pub ? 1 : 0) + (p.m >= 6 ? 1 : 0);
const prio = (s: number) => (s >= 8 ? "1 · Hoy" : s >= 6 ? "2 · Semana" : "3 · No todavía");
const MARTA = PEOPLE[0];
const SOFIA = PEOPLE[1];
const IRENE = PEOPLE[3];
const DANI = { n: "Dani Ortega", ini: "DO", col: "#1f4e79" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

// ── LinkedIn ─────────────────────────────────────────────
function LiTop({ search }: { search?: ReactNode }) {
  return (
    <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
      <Glyph k="linkedin" size={26} />
      <span style={{ flex: "0 1 480px", minWidth: 120, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12.5, color: "#333", whiteSpace: "nowrap", overflow: "hidden" }}>⌕ {search ?? <span style={{ color: "#888" }}>Buscar</span>}</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 22, fontSize: 11.5, color: "#666" }}>
        {["Inicio", "Mi red", "Empleos", "Mensajes", "Yo"].map((x) => (
          <span key={x} style={{ display: "grid", justifyItems: "center", gap: 2, whiteSpace: "nowrap" }}>
            <i style={{ width: 18, height: 18, borderRadius: 5, background: "#cfd8e3" }} />
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

function Pill({ on, children, style }: { on?: boolean; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ padding: "5px 12px", borderRadius: 999, border: `1px solid ${on ? "#01754f" : "#8c8c8c"}`, background: on ? "#01754f" : "#fff", color: on ? "#fff" : "#444", fontWeight: 600, fontSize: 12.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function PersonRow({ p, t, at, hl, extra }: { p: Person; t: number; at: number; hl?: boolean; extra?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 18px", borderBottom: "1px solid #eee", background: hl ? "#eef6ff" : "#fff", ...rise(inn(t, at, 400), 8) }}>
      <Avatar p={p} size={44} />
      <span style={{ flex: 1, minWidth: 0, lineHeight: 1.35 }}>
        <b style={{ color: "#191919", fontSize: 14 }}>{p.n}</b> <small style={{ color: "#666" }}>· {p.con.startsWith("1") ? "1.er" : p.con === "3.º" ? "3.er" : "2.º"}</small>
        <br />
        <span style={{ fontSize: 13 }}>{p.c} en Lumora</span>
        <br />
        <small style={{ color: "#666" }}>{extra ?? (p.via ? `${p.via} es un contacto en común` : "Remoto · Europa")}</small>
      </span>
      <span style={{ padding: "5px 14px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700, fontSize: 12.5 }}>{p.con.startsWith("1") ? "Enviar mensaje" : "Conectar"}</span>
    </div>
  );
}

// ── Greenhouse ───────────────────────────────────────────
function GhShell({ children, crumb }: { children: ReactNode; crumb: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: GH_BG, color: "#1c2b28", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 18px", height: 42, background: "#fff", borderBottom: "1px solid #dfe6e4" }}>
        <Glyph k="greenhouse" size={24} />
        <b style={{ color: GH }}>greenhouse</b>
        {["Panel", "Empleos", "Candidaturas", "Informes"].map((x) => (
          <span key={x} style={{ fontSize: 12.5, color: "#4b5b58" }}>{x}</span>
        ))}
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#4b5b58" }}>Lumora · {crumb}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 42, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function CandidateCard({ name, src, by, t, at, hl, note }: { name: string; src: string; by?: string; t: number; at: number; hl?: boolean; note?: string }) {
  return (
    <div style={{ background: "#fff", borderRadius: 10, border: `2px solid ${hl ? GH : "#dfe6e4"}`, padding: 18, ...rise(inn(t, at, 500), 16), boxShadow: hl ? "0 16px 40px rgba(15,123,108,.18)" : undefined }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar p={{ ini: name.split(" ").filter((x) => /^[A-ZÁÉÍÓÚ]/.test(x)).map((x) => x[0]).join("").slice(0, 2), col: hl ? DANI.col : "#9aa5a3" }} size={46} />
        <span style={{ flex: 1 }}>
          <b style={{ fontSize: 17 }}>{name}</b>
          <br />
          <small style={{ color: "#4b5b58" }}>{JOB.title} · Fase: Revisión de candidatura</small>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px 10px", marginTop: 14, fontSize: 13 }}>
        <span style={{ color: "#6b7a77" }}>Fuente</span>
        <b style={{ color: hl ? GH : "#1c2b28" }}>{src}</b>
        <span style={{ color: "#6b7a77" }}>Referido por</span>
        <span>{by ?? "—"}</span>
        <span style={{ color: "#6b7a77" }}>Notas</span>
        <span style={{ color: note ? "#1c2b28" : "#9aa5a3" }}>{note ?? "Sin notas"}</span>
      </div>
    </div>
  );
}

// ── Hunter ───────────────────────────────────────────────
function HunterShell({ children, tab }: { children: ReactNode; tab: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#222", fontSize: 13, display: "flex" }}>
      <aside style={{ width: 210, borderRight: "1px solid #eee", padding: "14px 12px", display: "grid", alignContent: "start", gap: 4, background: "#fcfbfa" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph k="hunter" size={26} />
          <b style={{ fontSize: 16 }}>hunter</b>
        </div>
        {["Domain Search", "Email Finder", "Email Verifier", "Leads", "Campaigns"].map((x) => (
          <span key={x} style={{ padding: "7px 10px", borderRadius: 6, background: x === tab ? "#fff0ea" : undefined, color: x === tab ? HU : "#444", fontWeight: x === tab ? 700 : 500 }}>
            {x}
          </span>
        ))}
        <div style={{ marginTop: 18, padding: 10, borderRadius: 8, background: "#f4f2f0", fontSize: 12 }}>
          <b>Free</b> · 50 créditos/mes
        </div>
      </aside>
      <div style={{ flex: 1, position: "relative", padding: "22px 30px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ── Claude ───────────────────────────────────────────────
function ClaudeShell({ children, project }: { children: ReactNode; project?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: CL_BG, color: "#29261b", fontSize: 14 }}>
      <aside style={{ width: 220, background: "#f3f1ea", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <b style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 16 }}>
          <Glyph k="claude" size={24} /> Claude
        </b>
        <span style={{ padding: "7px 10px", borderRadius: 8, marginTop: 6 }}>＋ Nuevo chat</span>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#e8e5da", fontWeight: 600 }}>▣ Proyectos</span>
        {project && <span style={{ padding: "6px 10px 6px 22px", color: CL, fontWeight: 700 }}>Referencias</span>}
        <small style={{ color: "#8a8574", marginTop: 8 }}>Recientes</small>
        {[76, 60, 68].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e2dfd3", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", minWidth: 0 }}>{children}</div>
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  const tabs = ["Instrucciones", "Supuestos", "Personas", "Secuencia", "Patrones", "Embudo"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>mapa-referencias.xlsx</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

const Y = (v: ReactNode) => <span style={{ background: INPUT_BG, display: "block", margin: "0 -10px", padding: "0 10px", lineHeight: "inherit" }}>{v}</span>;

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Consigue una referencia interna: el mensaje que abre la entrevista" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 20, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 6000)}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="greenhouse" size={30} />
          <b style={{ fontSize: 17 }}>La vacante</b>
          <Tag tone="info" style={{ marginLeft: "auto" }}>EJEMPLO</Tag>
        </div>
        <div style={{ marginTop: 16, fontSize: 22, fontWeight: 800 }}>{JOB.title}</div>
        <div style={{ color: MUTED, marginTop: 4 }}>Lumora · Remoto (Europa) · Fintech SaaS · ~300 personas</div>
        <div style={{ marginTop: 18, display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: MUTED }}>ID de la vacante</span>
          <code style={{ padding: "6px 12px", borderRadius: 8, background: "#e7f6f3", color: GH, fontWeight: 800, fontSize: 20, letterSpacing: ".06em" }}>{JOB.id}</code>
        </div>
        <code style={{ display: "block", marginTop: 12, fontSize: 12.5, color: MUTED }}>{JOB.url}</code>
      </div>
      <div style={box(660, 40, 5700, t >= 6000 && t < 11500)}>
        <b style={{ fontSize: 17 }}>Mapa de personas · Lumora</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {PEOPLE.slice(0, 5).map((p, i) => (
            <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 6200 + i * 300, 400), 8) }}>
              <Avatar p={p} size={28} />
              <span style={{ flex: 1, minWidth: 0, fontSize: 13 }}>
                <b>{p.n}</b> <span style={{ color: MUTED }}>· {p.c}</span>
              </span>
              <Tag tone={score(p) >= 8 ? "ok" : "warn"}>{score(p)} pts</Tag>
            </div>
          ))}
        </div>
      </div>
      <div style={box(60, 330, 11200, t >= 11500 && t < 17000)}>
        <b style={{ fontSize: 17 }}>Tres mensajes y el kit</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {[
            ["M1", "Invitación con motivo · 166/200", "ok"],
            ["M2", "Gracias + ID 4821337 + dos preguntas", "info"],
            ["M3", "Petición con salida fácil + kit", "warn"],
            ["KIT", "Puesto · ID · enlace · 3 líneas · CV.pdf", "mute"],
          ].map(([k, v, tone], i) => (
            <div key={k} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 11800 + i * 350, 400), 8) }}>
              <Tag tone={tone as "ok"} style={{ width: 44, justifyContent: "center" }}>{k}</Tag>
              {v}
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 330, 16700, t >= 17000)}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar p={MARTA} size={54} />
          <span>
            <b style={{ fontSize: 17 }}>{MARTA.n}</b>
            <br />
            <small style={{ color: MUTED }}>{MARTA.c} · Lumora</small>
          </span>
          <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: "#e0dfdc", color: "#555", fontWeight: 700, fontSize: 13 }}>⏱ Pendiente</span>
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, lineHeight: 1.5, padding: 12, borderRadius: 10, background: "#f4f2ee" }}>{INVITE}</p>
        <Tag tone="ok" style={{ marginTop: 12 }}>✓ Enviada hoy, a mano</Tag>
      </div>
    </div>
  );
}

// ── 03 · Por qué una referencia ───────────────────────────
function PorQue({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={590} url="app.greenhouse.io · Lumora · candidaturas" style={rise(inn(t, 0, 500), 20)}>
        <GhShell crumb="Vista de quien recluta">
          <div style={{ padding: "20px 28px" }}>
            <b style={{ fontSize: 18 }}>Candidaturas · {JOB.title}</b> <small style={{ color: "#6b7a77" }}>· 214 en revisión</small>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 18 }}>
              <CandidateCard name="Candidatura n.º 213" src="Página de empleo" t={t} at={5000} note={undefined} />
              <CandidateCard name={DANI.n} src="Referral" by={`${MARTA.n} · ${MARTA.c}`} t={t} at={10000} hl={t >= 10000} note={t >= 12500 ? "«Hablé con Dani: encaja con el foco de conversión del equipo.»" : undefined} />
            </div>
          </div>
        </GhShell>
      </AppWindow>
      <Spot t={t} at={10600} until={15000} x={676} y={258} w={480} h={46} />
      <Rule t={t} at={15500} until={22000} label="Caso de ejemplo" style={{ left: 380, bottom: 120 }}>
        Lumora, Dani y Marta son inventados. Greenhouse es el ATS real que usan muchas empresas.
      </Rule>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Encontrar a la persona",
    at: 4500,
    pickAt: 9000,
    opts: [
      { k: "linkedin", name: "LinkedIn (gratis)", plan: "Búsqueda, filtros y alumni" },
      { k: "premium", name: "Premium Career", plan: "Prueba · 5 InMails/mes" },
      { k: "theorg", name: "The Org", plan: "Organigramas públicos · gratis" },
    ],
    reason: "Empresa actual + 2.º grado + booleana + alumni: el par del equipo y el motivo.",
  },
  {
    job: "Email profesional",
    at: 14500,
    pickAt: 17500,
    opts: [
      { k: "hunter", name: "Hunter", plan: "Free · 50 créditos/mes" },
      { k: "snov", name: "Snov.io", plan: "Trial 50 créditos · 39 $/mes" },
      { k: "norbert", name: "Voila Norbert", plan: "50 gratis · 49 $/mes" },
    ],
    reason: "Patrón del dominio y verificación, uno a uno y gratis.",
  },
  {
    job: "Escribir mensajes y kit",
    at: 20500,
    pickAt: 22500,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis · 5 proyectos" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €" },
    ],
    reason: "Español natural y un Proyecto con CV, oferta y reglas.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 410, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 20, margin: "4px 0 12px" }}>{j.job}</b>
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

// ── 05 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "linkedin", name: "LinkedIn · búsqueda de personas", url: "linkedin.com/search/results/people", plan: "Gratis", at: 4000 },
    { k: "hunter", name: "Hunter · cuenta gratuita", url: "hunter.io/users/sign_up", plan: "50 créditos/mes", at: 8000 },
    { k: "claude", name: "Claude · Proyectos", url: "claude.ai/login", plan: "Gratis · hasta 5 proyectos", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 440, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 3 pestañas</h3>
        <div style={{ display: "grid", gap: 14 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={38} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: LI }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "18px 0 0", fontSize: 14, color: MUTED }}>Los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 9000, 500)) }}>
        <b style={{ fontSize: 16 }}>Créditos de Hunter</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["1", "por email encontrado"],
            ["0,5", "por verificación"],
            ["50", "gratis cada mes"],
          ].map(([d, x], i) => (
            <div key={x} style={{ display: "flex", gap: 10, ...rise(inn(t, 9500 + i * 500, 400), 8) }}>
              <b style={{ width: 40, color: HU }}>{d}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Para escribir uno a uno, sobra.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [3000, [700, 620]],
          [3800, [600, 235]],
          [7800, [600, 330]],
          [12800, [600, 425]],
          [15000, [700, 580]],
        ]}
        clicks={[4000, 8000, 13000]}
      />
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "mapa-referencias.xlsx", use: "Puntúa personas, calcula fechas y genera emails. 6 pestañas.", at: 4000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-referencias-internas.docx", use: "A quién, búsquedas, Hunter y RGPD, secuencia y programas.", at: 9500 },
  { ext: "MD", color: "#3d3950", file: "mensajes-referencia.md", use: "Todos los mensajes, en español e inglés.", at: 10700 },
  { ext: "MD", color: LI, file: "busquedas-linkedin-referencias.md", use: "Filtros y booleanas por perfil, y alumni.", at: 11900 },
  { ext: "MD", color: CL, file: "prompts-claude-referencias.md", use: "Instrucciones del proyecto y 6 prompts.", at: 13100 },
  { ext: "DOCX", color: GH, file: "kit-para-tu-referente.docx", use: "Una página para que te refieran en 2 minutos.", at: 14500 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>6 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2400;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 10, color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · La vacante y su ID ───────────────────────────────
function Vacante({ t }: SceneProps) {
  const url = "boards.greenhouse.io/lumora/jobs/";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={590} url={`${url}${JOB.id}`} style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#1c2b28", padding: "26px 34px", fontSize: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 34, height: 34, borderRadius: 9, background: "#111", color: "#7ef0c4", display: "grid", placeItems: "center", fontWeight: 900 }}>L</span>
            <b style={{ fontSize: 18 }}>Lumora</b>
            <Tag tone="info" style={{ marginLeft: "auto" }}>EMPRESA FICTICIA</Tag>
          </div>
          <h3 style={{ margin: "22px 0 4px", fontSize: 28, letterSpacing: "-0.02em", ...ring(t >= 5500 && t < 10500), borderRadius: 8 }}>{JOB.title}</h3>
          <div style={{ color: "#4b5b58" }}>Remote · Europe (CET ± 2) · Full-time</div>
          <div style={{ marginTop: 18, display: "grid", gap: 8, lineHeight: 1.5 }}>
            <b>What you&apos;ll do</b>
            {["Own the end-to-end payment and checkout experience.", "Run discovery with merchants and turn insights into flows.", "Partner with Risk and Data to reduce drop-off and fraud."].map((x, i) => (
              <span key={x} style={{ ...rise(inn(t, 1200 + i * 300, 400), 6) }}>• {x}</span>
            ))}
            <b style={{ marginTop: 8 }}>What we look for</b>
            {["5+ years in product design, ideally in fintech or B2B SaaS.", "Strong Figma, research and design-system skills."].map((x, i) => (
              <span key={x} style={{ ...rise(inn(t, 2200 + i * 300, 400), 6) }}>• {x}</span>
            ))}
          </div>
          <span style={{ position: "absolute", left: 34, bottom: 26, padding: "10px 22px", borderRadius: 6, background: GH, color: "#fff", fontWeight: 700 }}>Apply for this job</span>
        </div>
      </AppWindow>
      <Spot t={t} at={10500} until={16000} x={499} y={44} w={60} h={18} r={6} />
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 22, ...rise(inn(t, 10500, 500), 16) }}>
        <small style={{ color: GH, fontWeight: 800, letterSpacing: ".1em" }}>EL ID ESTÁ EN EL ENLACE</small>
        <div style={{ marginTop: 10, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13.5, wordBreak: "break-all" }}>
          <span style={{ color: MUTED }}>…/lumora/jobs/</span>
          <b style={{ color: GH, fontSize: 22, background: "#e7f6f3", padding: "0 6px", borderRadius: 6 }}>{typed(JOB.id, t, 11000, 6) || "·"}</b>
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 13 }}>
          {[
            ["Greenhouse", "el número final: /jobs/4821337"],
            ["Lever", "el código largo tras la empresa"],
            ["Workday", "suele empezar por R- o JR"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 10, ...rise(inn(t, 12500 + i * 500, 400), 8) }}>
              <b style={{ width: 92 }}>{k}</b>
              <span style={{ color: "#3d3950" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 380, width: 370, padding: 18, ...rise(inn(t, 16500, 500), 16) }}>
        <b style={{ fontSize: 14 }}>Supuestos · la vacante</b>
        <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "6px 8px", marginTop: 10, fontSize: 12.5 }}>
          {[
            ["Empresa", "Lumora"],
            ["Puesto", JOB.title],
            ["ID", JOB.id],
            ["Dominio", JOB.domain],
          ].map(([k, v]) => (
            <span key={k} style={{ display: "contents" }}>
              <span style={{ color: MUTED }}>{k}</span>
              <span style={{ background: INPUT_BG, padding: "2px 8px", borderRadius: 4, fontWeight: 700 }}>{v}</span>
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 08 · A quién se la pides ──────────────────────────────
function AQuien({ t }: SceneProps) {
  const ladder: { k: string; who: string; why: string; tone: "ok" | "warn" | "bad" | "mute" | "info"; at: number }[] = [
    { k: "1", who: "Par del mismo equipo", why: "Hace tu trabajo, habla con quien contrata", tone: "ok", at: 10000 },
    { k: "2", who: "1.er grado de otro equipo · alumni", why: "Te conoce o tenéis algo verdadero en común", tone: "ok", at: 20000 },
    { k: "3", who: "Manager del equipo", why: "Decide: mejor después del par", tone: "warn", at: 20600 },
    { k: "4", who: "Recruiter de la vacante", why: "No te refiere: te pone en el proceso", tone: "mute", at: 21200 },
    { k: "✕", who: "CEO y dirección", why: "Reenvía sin contexto", tone: "bad", at: 1000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿A quién se la pides? <em>A un par, no al CEO</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 640, padding: 22, ...rise(inn(t, 300, 500), 16) }}>
        {ladder.map((r) => {
          const on = t >= r.at;
          return (
            <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 10px", borderBottom: `1px solid ${LINE}`, opacity: on ? 1 : 0.18, background: r.k === "1" && t >= 10000 && t < 20000 ? "#effaf7" : undefined, borderRadius: 10 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: r.tone === "bad" ? "#fdecea" : r.tone === "ok" ? "#e7f6f3" : "#f1f0f6", color: r.tone === "bad" ? BAD : r.tone === "ok" ? OK : MUTED, display: "grid", placeItems: "center", fontWeight: 900 }}>{r.k}</span>
              <span style={{ flex: 1 }}>
                <b style={{ fontSize: 16, textDecoration: r.tone === "bad" && t > 5000 ? "line-through" : undefined }}>{r.who}</b>
                <br />
                <small style={{ color: MUTED, fontSize: 13 }}>{r.why}</small>
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ ...panel, left: 740, top: 150, width: 480, padding: 22, ...rise(inn(t, 5000, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>BANDEJA DEL CEO · HOY</small>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, color: MUTED, ...rise(inn(t, 5400 + i * 250, 300), 6) }}>
              <i style={{ width: 22, height: 22, borderRadius: "50%", background: "#e6e4ee" }} />
              <span style={{ flex: 1 }}>{["Inversores · Q4", "Hola, ¿tienes 5 min?", "Candidatura espontánea", "Partnership"][i]}</span>
              <span>{["9:02", "9:14", "9:31", "9:40"][i]}</span>
            </div>
          ))}
          <div style={{ fontSize: 13, marginTop: 4, color: BAD, fontWeight: 700, ...rise(inn(t, 6800, 400), 6) }}>→ Reenviado a recruiting, sin contexto</div>
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 400, width: 480, padding: 20, display: "flex", gap: 14, alignItems: "center", ...rise(inn(t, 15500, 500), 16) }}>
        <Avatar p={MARTA} size={52} />
        <span style={{ fontSize: 14, lineHeight: 1.45 }}>
          <b>Marta, en el Slack del equipo:</b>
          <br />
          «Nico, he hablado con Dani para la vacante de Payments. Te paso su perfil.»
        </span>
      </div>
    </div>
  );
}

// ── 09 · Búsqueda en LinkedIn ─────────────────────────────
function LinkedinBusqueda({ t }: SceneProps) {
  const f1 = t >= 4500;
  const f2 = t >= 6800;
  const q = t >= 9500 ? typed(BOOLEAN, t, 9800, 26) : "";
  const results = t < 4500 ? "Más de 1.000.000" : t < 6800 ? "312" : t < 15000 ? "180" : "12";
  const list = t >= 15000 ? [MARTA, PEOPLE[2], PEOPLE[4], PEOPLE[3], SOFIA] : [PEOPLE[6], PEOPLE[7], PEOPLE[5], PEOPLE[1], PEOPLE[2]];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/search/results/people" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919", fontSize: 13 }}>
          <LiTop
            search={
              q ? (
                <span>
                  {q}
                  {t < 15000 && <Caret t={t} color={LI} />}
                </span>
              ) : undefined
            }
          />
          <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "10px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
            <Pill on>Personas</Pill>
            <Pill on={f2}>{f2 ? "2.º" : "Conexiones ▾"}</Pill>
            <Pill on={f1}>{f1 ? "Empresa actual: Lumora" : "Empresa actual ▾"}</Pill>
            <Pill>Ubicaciones ▾</Pill>
            <Pill>Todos los filtros</Pill>
          </div>
          <div style={{ display: "flex", gap: 18, padding: "14px 18px" }}>
            <div style={{ flex: 1, background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", overflow: "hidden" }}>
              <div style={{ padding: "10px 18px", color: "#666", borderBottom: "1px solid #eee" }}>
                Aproximadamente <b style={{ color: t >= 15000 ? OK : "#191919", fontSize: 15 }}>{results}</b> resultados
              </div>
              {list.map((p, i) => (
                <PersonRow key={`${t >= 15000}-${p.n}`} p={p} t={t} at={t >= 15000 ? 15200 + i * 200 : 600 + i * 150} hl={t >= 20500 && i === 0} />
              ))}
            </div>
            <aside style={{ width: 300, display: "grid", gap: 10, alignContent: "start" }}>
              <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 14, ...rise(inn(t, 9500, 400), 10) }}>
                <b>Booleana en la barra</b>
                <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 12.5 }}>
                  <span>
                    <code style={{ color: LI }}>&quot;…&quot;</code> frase exacta
                  </span>
                  <span>
                    <code style={{ color: LI }}>OR</code> cualquiera de los cargos
                  </span>
                  <span>
                    <code style={{ color: LI }}>AND</code> y además «payments»
                  </span>
                  <span>
                    <code style={{ color: LI }}>NOT</code> quita lo que sobra
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={20500} until={26000} label="A mano" style={{ left: 920, bottom: 110, width: 280 }}>
        Abre los perfiles tú. Nada de extensiones que visiten o extraigan datos.
      </Rule>
      <Cursor
        t={t}
        path={[
          [3500, [500, 600]],
          [4300, [330, 146]],
          [6400, [200, 146]],
          [9200, [300, 82]],
          [19800, [700, 300]],
          [20400, [380, 250]],
        ]}
        clicks={[4500, 6800, 9500, 20600]}
      />
    </div>
  );
}

// ── 10 · Alumni y contactos en común ──────────────────────
function LinkedinAlumni({ t }: SceneProps) {
  const filtered = t >= 4800;
  const bars = [
    ["Empresa propia", 212],
    ["Consultoras", 140],
    ["Lumora", 4],
    ["Banca", 96],
  ] as const;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="linkedin.com/school/upv-ejemplo/people/?companyId=lumora" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919", fontSize: 13 }}>
          <LiTop />
          <div style={{ margin: "12px 18px 0", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "14px 18px" }}>
            <b style={{ fontSize: 17 }}>Universitat Politècnica de València</b> <small style={{ color: "#666" }}>(ejemplo)</small>
            <div style={{ display: "flex", gap: 18, marginTop: 10, color: "#666", fontWeight: 600 }}>
              {["Inicio", "Acerca de", "Publicaciones", "Empleos", "Alumnos"].map((x) => (
                <span key={x} style={{ color: x === "Alumnos" ? "#01754f" : undefined, borderBottom: x === "Alumnos" ? "2px solid #01754f" : undefined, paddingBottom: 4 }}>{x}</span>
              ))}
            </div>
          </div>
          <div style={{ margin: "10px 18px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "12px 18px" }}>
            <b>Dónde trabajan</b>
            <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
              {bars.map(([k, v]) => {
                const on = k === "Lumora" && filtered;
                return (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
                    <span style={{ width: 110, fontWeight: on ? 800 : 500, color: on ? "#01754f" : "#333" }}>{k}</span>
                    <span style={{ flex: 1, height: 10, borderRadius: 5, background: "#eef0f2" }}>
                      <i style={{ display: "block", height: 10, width: `${Math.max(4, (v / 212) * 100)}%`, borderRadius: 5, background: on ? "#01754f" : "#b9c6d3" }} />
                    </span>
                    <span style={{ width: 30, textAlign: "right" }}>{v}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ margin: "0 18px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", overflow: "hidden", opacity: filtered ? 1 : 0.2 }}>
            <div style={{ padding: "8px 18px", color: "#666", borderBottom: "1px solid #eee" }}>4 alumnos trabajan en Lumora</div>
            <PersonRow p={SOFIA} t={t} at={5400} hl={t >= 9500 && t < 15000} extra="UPV · Ingeniería Informática, 2016" />
            <PersonRow p={PEOPLE[5]} t={t} at={5700} extra="UPV · Estadística, 2021" />
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 20, ...rise(inn(t, 9500, 500), 16), ...ring(t >= 9500 && t < 15000) }}>
        <small style={{ color: OK, fontWeight: 800, letterSpacing: ".08em" }}>MOTIVO VERDADERO</small>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10 }}>
          <Avatar p={SOFIA} size={40} />
          <span style={{ fontSize: 14 }}>
            <b>Sofía Reis</b> · UPV, como Dani
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 230, width: 370, padding: 20, ...rise(inn(t, 15000, 500), 16), ...ring(t >= 15000) }}>
        <small style={{ color: LI, fontWeight: 800, letterSpacing: ".08em" }}>CONTACTO EN COMÚN</small>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12 }}>
          <Avatar p={DANI} size={36} />
          <i style={{ flex: 1, height: 2, background: "#cfd8e3" }} />
          <Avatar p={{ ini: "PG", col: "#8d6e63" }} size={36} />
          <i style={{ flex: 1, height: 2, background: "#cfd8e3" }} />
          <Avatar p={MARTA} size={36} />
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>
          Pau Gil conoce a Marta. Antes de mencionarle: <b>«Pau, ¿te importa que le diga a Marta que me hablaste de su equipo?»</b>
        </p>
      </div>
      <Cursor
        t={t}
        path={[
          [3600, [500, 600]],
          [4400, [150, 324]],
          [9000, [300, 420]],
          [9400, [260, 470]],
        ]}
        clicks={[4800, 9500]}
      />
    </div>
  );
}

// ── 11 · El mapa de referencias ───────────────────────────
const FX_PTS = '=SI(A5="";"";SI.ERROR(BUSCARV(C5;Supuestos!$E$5:$F$7;2;0);0)+SI.ERROR(BUSCARV(D5;Supuestos!$E$10:$F$13;2;0);0)+SI.ERROR(BUSCARV(E5;Supuestos!$E$16:$F$20;2;0);0)+SI(G5="Sí";Supuestos!$C$11;0)+SI(N(H5)>=Supuestos!$C$12;Supuestos!$C$13;0))';

function Mapa({ t }: SceneProps) {
  const showPts = t >= 10500;
  const hlRow = t >= 16000 ? 3 : t >= 10500 ? 0 : -1;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={560} url="mapa-referencias.xlsx · Personas" style={rise(inn(t, 0, 500), 20)}>
        <SheetShell active="Personas" cell={showPts ? "J5" : "C5"} formula={showPts ? FX_PTS : "Mismo equipo"}>
          <Grid
            t={t}
            at={600}
            every={260}
            rowH={40}
            font={12.5}
            numbers
            firstRow={5}
            hl={hlRow >= 0 ? [hlRow] : []}
            cols={[
              { h: "Nombre", w: 128 },
              { h: "Cargo", w: 214 },
              { h: "Equipo", w: 118 },
              { h: "Rol", w: 82 },
              { h: "Conexión", w: 142 },
              { h: "Publicó", w: 64, align: "center" },
              { h: "Meses", w: 58, align: "right" },
              { h: "Puntos", w: 66, align: "center" },
              { h: "Prioridad", w: 136 },
            ]}
            rows={PEOPLE.map((p, i) => {
              const s = score(p);
              const on = showPts && t >= 10500 + i * 180;
              return [
                <b key="n">{p.n}</b>,
                p.c,
                Y(p.team),
                Y(p.rol),
                Y(p.con),
                Y(p.pub ? "Sí" : "No"),
                Y(p.m),
                on ? <b key="s" style={{ fontSize: 15, color: s >= 8 ? OK : s >= 6 ? "#8a5a00" : MUTED }}>{s}</b> : <span key="s" style={{ color: "#bbb" }}>…</span>,
                on ? <Tag key="p" tone={s >= 8 ? "ok" : s >= 6 ? "warn" : "mute"}>{prio(s)}</Tag> : "",
              ];
            })}
          />
        </SheetShell>
      </AppWindow>
      <Spot t={t} at={5000} until={10300} x={474} y={176} w={420} h={330} />
      <Rule t={t} at={16000} until={21000} label="Fíjate" style={{ left: 640, bottom: 40 }}>
        Irene es de otro equipo, pero ya te conoce: 1.er grado, 8 puntos. El CEO, 3.
      </Rule>
      <Turn t={t} at={21500} min={6} />
    </div>
  );
}

// ── 12 · Hunter: el patrón del dominio ────────────────────
function HunterPatron({ t }: SceneProps) {
  const dom = typed(JOB.domain, t, 5000, 8);
  const res = t >= 7500;
  const sheet = t >= 15500;
  const emails = [
    ["marta.llobet@lumora.io", "Product Designer"],
    ["nico.albers@lumora.io", "Design Manager"],
    ["laura.pinto@lumora.io", "Talent Partner"],
    ["hugo.marin@lumora.io", "Product Manager"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {!sheet ? (
        <AppWindow x={60} y={30} w={1160} h={590} url="hunter.io/search/lumora.io" style={rise(inn(t, 0, 500), 20)}>
          <HunterShell tab="Domain Search">
            <b style={{ fontSize: 20 }}>Domain Search</b>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <span style={{ flex: 1, padding: "11px 14px", borderRadius: 8, border: `2px solid ${t >= 4800 ? HU : "#ddd"}`, fontSize: 15 }}>
                {dom || <span style={{ color: "#aaa" }}>empresa.com</span>}
                {t >= 4800 && t < 7500 && <Caret t={t} color={HU} />}
              </span>
              <span style={{ padding: "11px 20px", borderRadius: 8, background: HU, color: "#fff", fontWeight: 700 }}>Buscar</span>
            </div>
            {res && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20, padding: "14px 16px", borderRadius: 10, background: "#fff7f3", border: "1px solid #ffd9c9", ...rise(inn(t, 7600, 400), 8), ...ring(t >= 10500 && t < 15500) }}>
                  <span style={{ color: "#666" }}>Patrón más común</span>
                  <b style={{ fontSize: 22, fontFamily: "ui-monospace, Menlo, monospace" }}>
                    <span style={{ color: HU }}>{"{first}"}</span>.<span style={{ color: HU }}>{"{last}"}</span>@lumora.io
                  </b>
                </div>
                <div style={{ marginTop: 16, borderRadius: 10, border: "1px solid #eee", overflow: "hidden" }}>
                  {emails.map(([e, r], i) => (
                    <div key={e} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderBottom: "1px solid #f0f0f0", ...rise(inn(t, 8200 + i * 250, 300), 6) }}>
                      <code style={{ flex: 1, fontSize: 13.5 }}>{e}</code>
                      <span style={{ color: "#666", width: 160 }}>{r}</span>
                      <Tag tone="ok">● fuentes públicas</Tag>
                    </div>
                  ))}
                </div>
                <small style={{ display: "block", marginTop: 10, color: MUTED }}>Datos de ejemplo: Lumora y estas personas son inventadas.</small>
              </>
            )}
          </HunterShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={590} url="mapa-referencias.xlsx · Patrones" style={rise(inn(t, 15500, 500), 20)}>
          <SheetShell active="Patrones" cell="F10" formula={'=SI(O(B10="";C10="");"";SUSTITUIR(SUSTITUIR(…MINUSC(ESPACIOS(B10))…;"á";"a")…)&"."&…&"@"&$C$4)'}>
            <div style={{ padding: "16px 20px", fontSize: 13 }}>
              <div style={{ display: "flex", gap: 30 }}>
                <span>
                  Dominio: <b>lumora.io</b>
                </span>
                <span>
                  Patrón de Hunter: <b style={{ background: INPUT_BG, padding: "2px 8px" }}>nombre.apellido</b>
                </span>
              </div>
              <Grid
                t={t}
                at={16000}
                every={300}
                rowH={40}
                style={{ marginTop: 16 }}
                cols={[
                  { h: "Nombre", w: 90 },
                  { h: "Apellido", w: 100 },
                  { h: "Con el patrón", w: 220 },
                  { h: "napellido", w: 170 },
                  { h: "nombre_apellido", w: 210 },
                  { h: "n.apellido", w: 180 },
                ]}
                hl={[2]}
                rows={[
                  ["Marta", "Llobet", <b key="a">marta.llobet@lumora.io</b>, "mllobet@lumora.io", "marta_llobet@lumora.io", "m.llobet@lumora.io"],
                  ["Sofía", "Reis", <b key="a">sofia.reis@lumora.io</b>, "sreis@lumora.io", "sofia_reis@lumora.io", "s.reis@lumora.io"],
                  ["Álex", "Duarte", <b key="a">alex.duarte@lumora.io</b>, "aduarte@lumora.io", "alex_duarte@lumora.io", "a.duarte@lumora.io"],
                  ["Hugo", "Marín", <b key="a">hugo.marin@lumora.io</b>, "hmarin@lumora.io", "hugo_marin@lumora.io", "h.marin@lumora.io"],
                ]}
              />
              <p style={{ marginTop: 14, color: MUTED }}>Sin tildes, eñes ni espacios: «Álex» → alex, «Marín» → marin.</p>
            </div>
          </SheetShell>
        </AppWindow>
      )}
      <Rule t={t} at={21000} until={26000} label="Ojo" style={{ left: 760, bottom: 120 }}>
        Un patrón es una hipótesis. Verifica cada dirección antes de usarla.
      </Rule>
      <Cursor t={t} path={[[3800, [700, 600]], [4600, [600, 160]], [7000, [1140, 152]]]} clicks={[4800, 7400]} hidden={sheet} />
    </div>
  );
}

// ── 13 · Hunter: verificar y RGPD ─────────────────────────
function HunterVerificar({ t }: SceneProps) {
  const addr = "marta.llobet@lumora.io";
  const ok = t >= 4500;
  const checking = t >= 2600 && t < 4500;
  const rules = [
    ["Datos profesionales", "su email de trabajo, nada personal"],
    ["Uno a uno", "a una persona concreta, sin secuencias masivas"],
    ["Motivo legítimo", "ligado a su trabajo y a la vacante"],
    ["Línea de baja", "puede pedirte que no le escribas más"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={700} h={590} url="hunter.io/email-verifier" style={rise(inn(t, 0, 500), 20)}>
        <HunterShell tab="Email Verifier">
          <b style={{ fontSize: 20 }}>Email Verifier</b>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <span style={{ flex: 1, padding: "11px 14px", borderRadius: 8, border: `2px solid ${HU}`, fontSize: 14 }}>
              {typed(addr, t, 400, 14)}
              {t < 2400 && <Caret t={t} color={HU} />}
            </span>
            <span style={{ padding: "11px 16px", borderRadius: 8, background: HU, color: "#fff", fontWeight: 700 }}>{checking ? "…" : "Verificar"}</span>
          </div>
          <small style={{ display: "block", marginTop: 6, color: MUTED }}>0,5 créditos por verificación</small>
          {ok && (
            <div style={{ marginTop: 18, padding: 18, borderRadius: 12, border: "1px solid #cdeee5", background: "#f3fbf8", ...pop(inn(t, 4500, 500)) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 34, height: 34, borderRadius: "50%", background: OK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>✓</span>
                <b style={{ fontSize: 20, color: OK }}>Valid</b>
                <span style={{ marginLeft: "auto", fontSize: 13, color: MUTED }}>Puntuación 96</span>
              </div>
              <div style={{ display: "grid", gap: 6, marginTop: 12, fontSize: 13 }}>
                {["Formato correcto", "Dominio con servidor de correo", "Buzón existe (SMTP)", "No es «accept all» ni desechable"].map((x, i) => (
                  <span key={x} style={rise(inn(t, 5000 + i * 250, 300), 6)}>
                    <b style={{ color: OK }}>✓</b> {x}
                  </span>
                ))}
              </div>
            </div>
          )}
          <Rule t={t} at={6500} until={9400} label="Si no" style={{ left: 30, right: 30, bottom: 24 }}>
            «Accept all» o «Unknown»: no la uses. Quédate en LinkedIn.
          </Rule>
        </HunterShell>
      </AppWindow>
      <div style={{ ...panel, left: 790, top: 30, width: 430, padding: 20, ...rise(inn(t, 9500, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>RGPD · EN CORTO</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {rules.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 10, ...rise(inn(t, 9800 + i * 600, 400), 8) }}>
              <b style={{ color: OK }}>✓</b>
              <span style={{ fontSize: 13.5 }}>
                <b>{k}</b>: {v}
              </span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Información general, no asesoramiento. Ante dudas, consulta a un profesional.</small>
      </div>
      <div style={{ ...panel, left: 790, top: 312, width: 430, padding: 18, fontSize: 13, lineHeight: 1.5, ...rise(inn(t, 15000, 500), 16) }}>
        <small style={{ color: MUTED }}>Asunto: Senior Product Designer · Payments (ID 4821337)</small>
        <p style={{ margin: "8px 0" }}>Hola, Marta: soy Dani Ortega, Product Designer en Valencia. Encontré tu email profesional con Hunter, a partir del dominio de Lumora…</p>
        <p style={{ margin: 0, padding: "6px 8px", borderRadius: 6, background: t >= 15600 ? "#fff4dc" : undefined, fontWeight: 700 }}>Si prefieres que no te escriba más, dímelo y no volveré a hacerlo.</p>
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 14 · El proyecto de Claude ────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const modal = t >= 1800 && t < 9800;
  const name = typed("Referencias", t, 5400, 10);
  const inProject = t >= 9800;
  const lines = PROJECT_INSTRUCTIONS.split("\n");
  const hlLine = (l: string) => t >= 15000 && (l.startsWith("1.") || l.startsWith("3."));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={590} url={inProject ? "claude.ai/project/referencias" : "claude.ai/projects"} style={rise(inn(t, 0, 500), 20)}>
        <ClaudeShell project={inProject}>
          {!inProject ? (
            <div style={{ padding: "28px 36px" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <b style={{ fontSize: 24, fontFamily: "Georgia, serif" }}>Proyectos</b>
                <span style={{ marginLeft: "auto", padding: "8px 16px", borderRadius: 8, background: "#29261b", color: "#fff", fontWeight: 700 }}>＋ Crear proyecto</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 20 }}>
                {["Portfolio", "Inglés para entrevistas"].map((x) => (
                  <div key={x} style={{ padding: 16, borderRadius: 12, border: "1px solid #e2dfd3", background: "#fff" }}>
                    <b>{x}</b>
                    <br />
                    <small style={{ color: "#8a8574" }}>Actualizado hace 3 días</small>
                  </div>
                ))}
              </div>
              {modal && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(41,38,27,.35)", display: "grid", placeItems: "center" }}>
                  <div style={{ ...panel, position: "relative", width: 520, padding: 24, ...pop(inn(t, 1800, 400)) }}>
                    <b style={{ fontSize: 18 }}>Crear un proyecto</b>
                    <small style={{ display: "block", marginTop: 12, color: MUTED }}>¿En qué estás trabajando?</small>
                    <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 8, border: `2px solid ${CL}`, fontSize: 15 }}>
                      {name || <span style={{ color: "#aaa" }}>Nombre del proyecto</span>}
                      <Caret t={t} color={CL} />
                    </div>
                    <small style={{ display: "block", marginTop: 12, color: MUTED }}>¿Qué quieres conseguir?</small>
                    <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd", minHeight: 44, fontSize: 13 }}>{t >= 7000 ? typed("Pedir referencias internas sin incomodar", t, 7000, 30) : ""}</div>
                    <span style={{ display: "inline-block", marginTop: 14, padding: "8px 16px", borderRadius: 8, background: "#29261b", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", height: "100%" }}>
              <div style={{ flex: 1, padding: "24px 30px" }}>
                <b style={{ fontSize: 22, fontFamily: "Georgia, serif" }}>Referencias</b>
                <div style={{ marginTop: 16, padding: "13px 18px", borderRadius: 14, border: "1px solid #e2dfd3", background: "#fff", color: "#8a8574" }}>¿Cómo puedo ayudarte hoy?</div>
                <small style={{ display: "block", marginTop: 18, color: "#8a8574" }}>Empieza un chat para que aparezca aquí.</small>
              </div>
              <aside style={{ width: 470, borderLeft: "1px solid #e2dfd3", padding: 18, background: "#fff", display: "grid", alignContent: "start", gap: 12 }}>
                <div style={{ padding: 12, borderRadius: 10, border: `1px solid ${t < 19500 ? CL : "#e2dfd3"}` }}>
                  <b>Instrucciones</b>
                  <div style={{ marginTop: 6, fontSize: 11, lineHeight: 1.42, maxHeight: 270, overflow: "hidden" }}>
                    {lines.map((l, i) => {
                      const p = inn(t, 10000 + i * 140, 220);
                      return p > 0 ? (
                        <div key={i} style={{ opacity: p, background: hlLine(l) ? "#fbeee8" : undefined, fontWeight: hlLine(l) ? 700 : 400, minHeight: l ? undefined : 6 }}>
                          {l}
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
                <div style={{ padding: 12, borderRadius: 10, border: `1px solid ${t >= 19500 ? CL : "#e2dfd3"}` }}>
                  <b>Archivos</b>
                  <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
                    {[
                      ["PDF", "Dani-Ortega-CV.pdf"],
                      ["TXT", "Oferta-Lumora-4821337.txt"],
                    ].map(([e, f], i) =>
                      t >= 19800 + i * 600 ? (
                        <span key={f} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, ...pop(inn(t, 19800 + i * 600, 400)) }}>
                          <Tag tone="warn">{e}</Tag> {f}
                        </span>
                      ) : null,
                    )}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Cursor t={t} path={[[600, [900, 400]], [1500, [1110, 105]], [8800, [500, 430]], [9300, [470, 440]]]} clicks={[1700, 9400]} />
    </div>
  );
}

// ── 15 · Mensaje 1: la invitación ─────────────────────────
function Mensaje1({ t }: SceneProps) {
  const count = INVITE.length;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={590} url="claude.ai/chat · Referencias" style={rise(inn(t, 0, 500), 20)}>
        <ClaudeShell project>
          <div style={{ padding: "22px 60px", display: "grid", gap: 14, alignContent: "start" }}>
            <div style={{ justifySelf: "end", maxWidth: "78%", padding: "12px 16px", borderRadius: 14, background: "#efece3", fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 500, 400), 8) }}>
              Persona: Marta Llobet, Product Designer en el equipo de Payments de Lumora (2.º grado; contacto en común: Pau Gil). Motivo real: publicó un caso sobre el rediseño del checkout. Escribe M1, M2, M3 y el recordatorio.
            </div>
            {t >= 5500 && (
              <div style={{ fontSize: 14, lineHeight: 1.55, fontFamily: "Georgia, serif", ...rise(inn(t, 5500, 400), 8) }}>
                <b style={{ fontFamily: "inherit" }}>M1 · Invitación</b>
                <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 10, border: `2px solid ${t >= 11500 ? OK : "#e2dfd3"}`, background: "#fff" }}>
                  {typed(INVITE, t, 6000, 40)}
                  {t >= 11000 && <b style={{ color: OK }}> ({count})</b>}
                </div>
              </div>
            )}
          </div>
        </ClaudeShell>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 380, width: 340, padding: 20, ...pop(inn(t, 11500, 500)) }}>
        <b style={{ fontSize: 15 }}>Límite en cuentas gratuitas</b>
        <div style={{ marginTop: 10, height: 14, borderRadius: 7, background: "#eeedf5", overflow: "hidden" }}>
          <i style={{ display: "block", height: 14, width: `${(count / 200) * 100 * ease.out(prog(t, 11700, 13000))}%`, background: OK }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 13 }}>
          <b style={{ color: OK }}>{count} caracteres</b>
          <span style={{ color: MUTED }}>200</span>
        </div>
      </div>
      <div style={{ ...panel, left: 330, top: 360, width: 340, padding: 20, ...rise(inn(t, 17000, 500), 14) }}>
        <b style={{ fontSize: 15 }}>Lo que NO lleva</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
          {["La vacante", "La petición de referencia", "Enlaces", "«Espero que estés bien»"].map((x, i) => (
            <span key={x} style={rise(inn(t, 17400 + i * 400, 300), 6)}>
              <b style={{ color: BAD }}>✕</b> {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 16 · Mensajes 2 y 3 ───────────────────────────────────
function Bubble({ me, children, t, at, hl }: { me?: boolean; children: ReactNode; t: number; at: number; hl?: boolean }) {
  if (t < at) return null;
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", ...rise(inn(t, at, 400), 10) }}>
      <Avatar p={me ? DANI : MARTA} size={34} />
      <div style={{ flex: 1 }}>
        <b style={{ fontSize: 13 }}>{me ? DANI.n : MARTA.n}</b>
        <div style={{ marginTop: 3, fontSize: 13, lineHeight: 1.5, padding: hl ? "8px 10px" : 0, borderRadius: 8, background: hl ? "#eef6ff" : undefined }}>{children}</div>
      </div>
    </div>
  );
}

function Mensajes23({ t }: SceneProps) {
  const reply = "¡Claro! 1) Ahora mismo más discovery: estamos rehaciendo los pagos recurrentes. 2) Sobre todo con Risk y Data. Si quieres te cuento más.";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={590} url="linkedin.com/messaging · Marta Llobet" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#191919" }}>
          <LiTop />
          <div style={{ padding: "10px 20px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar p={MARTA} size={32} />
            <b>{MARTA.n}</b>
            <small style={{ color: "#666" }}>· {MARTA.c} en Lumora</small>
          </div>
          <div style={{ padding: "12px 20px", display: "grid", gap: 12 }}>
            <small style={{ textAlign: "center", color: "#888" }}>Marta ha aceptado tu invitación · lunes</small>
            <Bubble me t={t} at={300} hl={t < 6500}>
              {M2}
            </Bubble>
            <Bubble t={t} at={6500}>
              {typed(reply, t, 6700, 60)}
            </Bubble>
            <Bubble me t={t} at={11000} hl={t >= 11000}>
              {typed(M3, t, 11200, 70)}
            </Bubble>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 30, width: 330, padding: 20, ...rise(inn(t, 1500, 500), 14) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>LA SECUENCIA</small>
        {[
          ["M1", "Invitación con motivo", "Día 0", 0],
          ["M2", "Gracias + ID + 2 preguntas", "+1 lab. tras aceptar", 300],
          ["M3", "Encaje + petición + salida fácil + kit", "tras su respuesta", 11000],
          ["↺", "Un recordatorio y paras", "+5 lab. sin respuesta", 17000],
        ].map(([k, v, w, at]) => (
          <div key={k as string} style={{ display: "flex", gap: 10, marginTop: 12, opacity: t >= (at as number) ? 1 : 0.25 }}>
            <Tag tone={k === "↺" ? "warn" : "info"} style={{ width: 34, justifyContent: "center" }}>{k}</Tag>
            <span style={{ fontSize: 13.5, lineHeight: 1.35 }}>
              <b>{v}</b>
              <br />
              <small style={{ color: MUTED }}>{w}</small>
            </span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 890, top: 350, width: 330, padding: 18, fontSize: 13, lineHeight: 1.45, ...rise(inn(t, 17000, 500), 14) }}>
        <b>Recordatorio único</b>
        <p style={{ margin: "6px 0 0", color: "#3d3950" }}>{FOLLOW}</p>
      </div>
      <Rule t={t} at={6800} until={10800} label="La clave" style={{ left: 890, bottom: 140, width: 330 }}>
        Si responde a dos preguntas, ya hay conversación. La petición llega sola.
      </Rule>
      <Turn t={t} at={22000} min={6} />
    </div>
  );
}

// ── 17 · El kit para tu referente ─────────────────────────
function Kit({ t }: SceneProps) {
  const en = t >= 16000;
  const blurbLines = (en ? BLURB_EN : BLURB).split("\n");
  const fields: [string, ReactNode, number][] = [
    ["Puesto", JOB.title, 4800],
    ["ID", <code key="id" style={{ color: GH, fontWeight: 800, fontSize: 15 }}>{JOB.id}</code>, 5600],
    ["Enlace", <code key="u" style={{ fontSize: 12.5 }}>{JOB.url}</code>, 6400],
    [
      "CV",
      <span key="cv" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
        <Tag tone="bad">PDF</Tag> Dani-Ortega-Senior-Product-Designer-CV.pdf
      </span>,
      7400,
    ],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 30, width: 760, height: 590, padding: "26px 32px", ...rise(inn(t, 0, 500), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <FileIcon ext="DOCX" color={GH} size={32} />
          <b style={{ fontSize: 20 }}>kit-para-tu-referente.docx</b>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "10px 12px", marginTop: 20, fontSize: 14 }}>
          {fields.map(([k, v, at]) => (
            <span key={k} style={{ display: "contents" }}>
              <span style={{ color: MUTED, opacity: t >= at ? 1 : 0.3 }}>{k}</span>
              <span style={{ minHeight: 22, ...rise(inn(t, at, 400), 6) }}>{t >= at ? v : ""}</span>
            </span>
          ))}
        </div>
        <div style={{ marginTop: 22, padding: 16, borderRadius: 12, border: `2px solid ${t >= 10500 ? OK : LINE}`, background: t >= 10500 ? "#f4fbf9" : "#fafafd" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <b style={{ fontSize: 14 }}>{en ? "Three lines for the referral form" : "Tres líneas para el formulario"}</b>
            <span style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
              <Tag tone={en ? "mute" : "ok"}>ES</Tag>
              <Tag tone={en ? "ok" : "mute"}>EN</Tag>
            </span>
          </div>
          <ol style={{ margin: "10px 0 0", paddingLeft: 20, display: "grid", gap: 8, fontSize: 14, lineHeight: 1.45 }}>
            {blurbLines.map((l, i) => (
              <li key={`${en}-${i}`} style={rise(inn(t, (en ? 16200 : 10800) + i * 700, 400), 6)}>
                {l}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 20, ...rise(inn(t, 2000, 500), 14) }}>
        <b style={{ fontSize: 16 }}>Que te refiera en 2 minutos</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {["No busca la vacante: tiene el ID", "No escribe nada: pega tus tres líneas", "No te pide el CV: va adjunto", "No abre nada: todo en un mensaje"].map((x, i) => (
            <span key={x} style={rise(inn(t, 2500 + i * 500, 300), 6)}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <Rule t={t} at={16000} until={26000} label="Truco" style={{ left: 850, bottom: 150, width: 370 }}>
        Escríbelas en el idioma del ATS. Cada línea, menos de 140 caracteres y nada que no esté en tu CV.
      </Rule>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 18 · Cómo funciona un programa de referidos ───────────
function Programa({ t }: SceneProps) {
  const submitted = t >= 10600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={590} url="app.greenhouse.io/dashboard · vista de Marta" style={rise(inn(t, 0, 500), 20)}>
        <GhShell crumb="Panel de Marta Llobet">
          <div style={{ padding: "20px 26px" }}>
            {!submitted ? (
              <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #dfe6e4", padding: 20 }}>
                <b style={{ fontSize: 17 }}>Add a Referral</b>
                <div style={{ display: "grid", gap: 10, marginTop: 14, fontSize: 13 }}>
                  {[
                    ["Job", `${JOB.title} (${JOB.id})`, 5500],
                    ["Name", DANI.n, 6400],
                    ["Email", "[email de Dani]", 7000],
                    ["Why are you referring this person?", BLURB_EN.split("\n")[0], 7800],
                    ["Resume", "Dani-Ortega-Senior-Product-Designer-CV.pdf", 9000],
                  ].map(([k, v, at]) => (
                    <label key={k as string} style={{ display: "grid", gap: 4 }}>
                      <span style={{ color: "#4b5b58", fontWeight: 600 }}>{k}</span>
                      <span style={{ padding: "8px 10px", borderRadius: 6, border: `1px solid ${t >= (at as number) && t < (at as number) + 1200 ? GH : "#cfd9d6"}`, minHeight: 18, fontSize: 12.5 }}>{t >= (at as number) ? v : ""}</span>
                    </label>
                  ))}
                </div>
                <span style={{ display: "inline-block", marginTop: 14, padding: "8px 18px", borderRadius: 6, background: GH, color: "#fff", fontWeight: 700 }}>Submit referral</span>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 16 }}>
                <CandidateCard name={DANI.n} src="Referral" by={MARTA.n} t={t} at={10600} hl note="Pasa a revisión de recruiting" />
                <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #dfe6e4", padding: 16, fontSize: 13, ...rise(inn(t, 12000, 400), 8) }}>
                  <b>My Referrals</b>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                    <span>{DANI.n} · {JOB.title}</span>
                    <Tag tone="ok">Application review</Tag>
                  </div>
                </div>
              </div>
            )}
          </div>
        </GhShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 30, width: 370, padding: 20, ...rise(inn(t, 11500, 500), 14) }}>
        <small style={{ color: GH, fontWeight: 800, letterSpacing: ".08em" }}>PROGRAMA DE REFERIDOS</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5, lineHeight: 1.4 }}>
          <span>• Muchas empresas pagan un bono a quien refiere si te contratan.</span>
          <span>• Importe, plazos y condiciones: los decide cada empresa.</span>
          <span>• No lo menciones en tus mensajes.</span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 270, width: 370, padding: 20, ...pop(inn(t, 17500, 500)), ...ring(t >= 17500) }}>
        <b style={{ fontSize: 15 }}>Pregunta antes de postularte</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45 }}>«¿Prefieres referirme tú desde el ATS o que me postule y te mencione?»</p>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>En Greenhouse, sólo cuenta como referencia si la fuente es Referral y figura quien refiere.</small>
      </div>
      <Cursor t={t} path={[[4800, [400, 600]], [5300, [400, 205]], [9800, [200, 520]], [10300, [170, 522]]]} clicks={[5500, 10400]} />
    </div>
  );
}

// ── 19 · Enviar la invitación ─────────────────────────────
function Enviar({ t }: SceneProps) {
  const modal = t >= 1500 && t < 8200;
  const noteOn = t >= 3200;
  const pasted = t >= 5200;
  const sent = t >= 8200;
  const sheet = t >= 9500;
  return (
    <div className="axr-vs axr-vs--soft">
      {!sheet ? (
        <AppWindow x={60} y={30} w={1160} h={590} url="linkedin.com/in/marta-llobet-ejemplo" style={rise(inn(t, 0, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919" }}>
            <LiTop />
            <div style={{ margin: "16px 40px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", overflow: "hidden" }}>
              <div style={{ height: 90, background: "linear-gradient(90deg,#3b2a7a,#7c4dff)" }} />
              <div style={{ padding: "0 24px 20px", display: "flex", gap: 16 }}>
                <div style={{ marginTop: -40, border: "4px solid #fff", borderRadius: "50%" }}>
                  <Avatar p={MARTA} size={88} />
                </div>
                <div style={{ paddingTop: 10 }}>
                  <b style={{ fontSize: 22 }}>{MARTA.n}</b>
                  <div>{MARTA.c} en Lumora</div>
                  <small style={{ color: "#666" }}>Barcelona · Remoto · Pau Gil es un contacto en común</small>
                </div>
                <span style={{ marginLeft: "auto", alignSelf: "center", padding: "7px 18px", borderRadius: 999, background: sent ? "#e0dfdc" : LI, color: sent ? "#666" : "#fff", fontWeight: 700 }}>{sent ? "⏱ Pendiente" : "＋ Conectar"}</span>
              </div>
            </div>
          </div>
          {modal && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", display: "grid", placeItems: "center" }}>
              <div style={{ ...panel, position: "relative", width: 640, padding: 22, ...pop(inn(t, 1500, 400)) }}>
                {!noteOn ? (
                  <>
                    <b style={{ fontSize: 18 }}>¿Añadir una nota a tu invitación?</b>
                    <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
                      <span style={{ padding: "8px 18px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700 }}>Añadir una nota</span>
                      <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Enviar sin nota</span>
                    </div>
                  </>
                ) : (
                  <>
                    <b style={{ fontSize: 18 }}>Añade una nota a tu invitación</b>
                    <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 8, border: `2px solid ${LI}`, minHeight: 96, fontSize: 15, lineHeight: 1.45 }}>{pasted ? INVITE : <Caret t={t} color={LI} />}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                      <small style={{ color: "#0b7a6b", fontWeight: 700 }}>{pasted ? INVITE.length : 0}/200</small>
                      <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Enviar</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          <Keys t={t} at={5000} label="⌘ V" x={580} y={480} />
        </AppWindow>
      ) : (
        <AppWindow x={40} y={30} w={1200} h={560} url="mapa-referencias.xlsx · Secuencia" style={rise(inn(t, 9500, 500), 20)}>
          <SheetShell active="Secuencia" cell={t < 14500 ? "C5" : "G8"} formula={t < 14500 ? "04/12/2026" : '=SI(O(F8="";H8<>"");"";DIA.LAB(F8;Supuestos!$C$16;Supuestos!$H$5:$H$20))'}>
            <Grid
              t={t}
              at={9900}
              every={250}
              rowH={42}
              numbers
              firstRow={5}
              hl={t >= 14500 ? [3] : [0, 1]}
              cols={[
                { h: "Persona", w: 130 },
                { h: "M1 enviado", w: 104, align: "center" },
                { h: "Aceptó", w: 98, align: "center" },
                { h: "M2 previsto", w: 104, align: "center" },
                { h: "M2 enviado", w: 100, align: "center" },
                { h: "Recordatorio M2", w: 128, align: "center" },
                { h: "Estado", w: 150 },
                { h: "Próxima acción", w: 300 },
              ]}
              rows={[
                [<b key="a">Marta Llobet</b>, Y("04/12/2026"), Y(""), "", Y(""), "", Y("Invitación enviada"), "Esperar aceptación · retirar el 25/12"],
                [<b key="a">Sofía Reis</b>, Y("04/12/2026"), Y(""), "", Y(""), "", Y("Invitación enviada"), "Esperar aceptación · retirar el 25/12"],
                [<b key="a">Hugo Marín</b>, Y(""), Y(""), "", Y(""), "", Y("Por contactar"), "Enviar M1 (invitación)"],
                [<b key="a">Irene Costa</b>, Y(""), Y("02/12/2026"), "03/12/2026", Y("03/12/2026"), <b key="r" style={{ color: t >= 14500 ? BAD : INK }}>11/12/2026</b>, Y("M2 enviado"), "Esperar · recordatorio el 11/12"],
              ]}
            />
          </SheetShell>
        </AppWindow>
      )}
      <Toast t={t} at={8300} until={9400} x={470} y={560} tone="ok">
        ✓ Invitación enviada a Marta Llobet
      </Toast>
      <Rule t={t} at={14800} until={22000} label="Festivo" style={{ left: 640, bottom: 24 }}>
        Irene: M2 el jueves 03/12. +5 laborables saltando el 8 de diciembre = 11/12.
      </Rule>
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1200, [1100, 244]],
          [2600, [700, 420]],
          [3000, [656, 366]],
          [6800, [860, 440]],
          [7600, [888, 415]],
        ]}
        clicks={[1400, 3100, 7800]}
        hidden={sheet}
      />
      <Turn t={t} at={19000} min={4} />
    </div>
  );
}

// ── 20 · Qué responder ────────────────────────────────────
function Respuestas({ t }: SceneProps) {
  const cards = [
    { at: 4000, in: "«¡Sí, te refiero!»", out: "Mil gracias. Te dejo el kit abajo. ¿Prefieres referirme desde el ATS o que me postule y te mencione?", tone: "ok" as const },
    { at: 8500, in: "«Prefiero conocerte un poco más»", out: "Claro. ¿Te van bien 15 minutos el martes a las 10:00 o el jueves a las 16:00 (CET)?", tone: "info" as const },
    { at: 13000, in: "«No tenemos programa / no puedo»", out: "Lo entiendo, gracias. Sólo una cosa: ¿qué miraría el equipo en una candidatura así?", tone: "warn" as const },
    { at: 18500, in: "«Habla mejor con Nico»", out: "Gracias. ¿Te importa que le diga que me lo sugeriste?", tone: "mute" as const },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que te contestan <em>y qué respondes</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.in} style={{ ...panel, left: 60 + (i % 2) * 590, top: 150 + Math.floor(i / 2) * 230, width: 570, height: 205, padding: 20, ...pop(inn(t, c.at, 500)), opacity: t < c.at ? 0 : 1 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar p={MARTA} size={34} />
            <b style={{ fontSize: 16 }}>{c.in}</b>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <Avatar p={DANI} size={34} />
            <p style={{ margin: 0, flex: 1, padding: "10px 12px", borderRadius: 10, background: "#f4f2ee", fontSize: 14, lineHeight: 1.45, ...rise(inn(t, c.at + 900, 400), 6) }}>{c.out}</p>
          </div>
          <Tag tone={c.tone} style={{ marginTop: 10 }}>{["Confirma y envía el kit", "Propón dos franjas", "Pide sólo un consejo", "Pide permiso"][i]}</Tag>
        </div>
      ))}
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
          4 errores que <em>cierran la puerta</em>
        </>
      }
      cards={[
        { at: 3500, title: "Pedir en la invitación", fix: "El motivo y nada más", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Hola, ¿me puedes referir para la vacante de diseño?»</span>, good: <span style={{ fontSize: 13.5 }}>«Leí tu caso sobre el checkout de Lumora… ¿Conectamos?»</span> },
        { at: 8500, title: "Escribir al CEO", fix: "Un par del equipo", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Tomás Ehrlich · CEO · 3.er grado</span>, good: <span style={{ fontSize: 13.5 }}>Marta Llobet · Product Designer · Payments · 10 pts</span> },
        { at: 13500, title: "Pedir sin vacante", fix: "ID y enlace", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«…para lo que tengáis en diseño»</span>, good: <span style={{ fontSize: 13.5 }}>Senior Product Designer · Payments · ID 4821337</span> },
        { at: 19000, title: "Emails masivos", fix: "Uno a uno y con baja", bad: <b style={{ fontSize: 38, color: BAD }}>200</b>, good: (
          <div style={{ textAlign: "center" }}>
            <b style={{ fontSize: 38, color: OK }}>1</b>
            <div style={{ fontSize: 12.5, color: MUTED }}>verificado, con motivo y baja</div>
          </div>
        ) },
      ]}
    />
  );
}

// ── 22 · El ritmo ─────────────────────────────────────────
function Ritmo({ t }: SceneProps) {
  const funnel = [
    ["Personas en el mapa", 24],
    ["Invitaciones", 12],
    ["Conectadas", 8],
    ["Conversaciones", 3],
    ["Referencias", 1],
  ] as const;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 empresas por semana · <em>2 personas por empresa</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 520, padding: 22, ...rise(inn(t, 400, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Tu semana (40 minutos)</b>
        {[
          ["Lunes · 20 min", "3 empresas nuevas: vacante, mapa e invitaciones a las 2 primeras", "#5b4bf5"],
          ["Jueves · 20 min", "Lo que diga «Próxima acción»: M2, recordatorios y M3", OK],
        ].map(([k, v, c], i) => (
          <div key={k} style={{ display: "flex", gap: 12, marginTop: 14, ...rise(inn(t, 1200 + i * 600, 400), 8) }}>
            <span style={{ width: 8, borderRadius: 4, background: c }} />
            <span style={{ fontSize: 14, lineHeight: 1.4 }}>
              <b>{k}</b>
              <br />
              <span style={{ color: "#3d3950" }}>{v}</span>
            </span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 620, top: 150, width: 600, padding: 22, ...rise(inn(t, 5000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Pestaña Embudo · ejemplo tras 4 semanas</b>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          {funnel.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
              <span style={{ width: 160 }}>{k}</span>
              <span style={{ flex: 1, height: 18, background: "#f1f0f6", borderRadius: 4 }}>
                <i style={{ display: "block", height: 18, borderRadius: 4, width: `${(v / 24) * 100 * ease.out(prog(t, 5400 + i * 300, 6400 + i * 300))}%`, background: i === 3 && t >= 10500 ? BAD : "#5b4bf5" }} />
              </span>
              <b style={{ width: 26, textAlign: "right" }}>{count(t, 5400 + i * 300, 6400 + i * 300, 0, v)}</b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#fdecea", color: "#b3261e", fontSize: 13.5, ...rise(inn(t, 10500, 400), 6) }}>
          8 conectadas, 3 conversaciones: revisa el M2 (pregunta concreta, por escrito, sin pedir nada).
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Cifras del caso de ejemplo, inventadas.</small>
      </div>
      <Rule t={t} at={15500} until={23000} label="Siempre" style={{ left: 60, bottom: 110, width: 520 }}>
        Cuéntale a quien te refirió cómo va, tras cada fase. Y gracias, pase lo que pase.
      </Rule>
    </div>
  );
}

// ── 23 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "La vacante", body: <span>{JOB.title} · <b>ID {JOB.id}</b></span>, k: "greenhouse" as GlyphKind },
    { at: 4000, x: 660, y: 110, title: "Mapa · 8 personas", body: <span>Marta 10 · Sofía 9 · Hugo 8 · Irene 8 · emails <Tag tone="ok">Valid</Tag> ×2</span>, k: "sheets" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Mensajes y kit", body: <span>M1 166/200 · M2 con ID · M3 con salida fácil · kit ES/EN</span>, k: "claude" as GlyphKind },
    { at: 13500, x: 660, y: 350, title: "Enviadas hoy", body: <span>Marta y Sofía · <Tag tone="info">Invitación enviada</Tag> · 04/12/2026</span>, k: "linkedin" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4000) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={18000} min={2} />
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Vacante con ID, la persona adecuada, mensajes, kit y 2 invitaciones"],
        ["El kit", "Mapa, guía, kit para tu referente, mensajes, búsquedas y prompts"],
        ["Checklist", "Persona, búsqueda, email con RGPD, secuencia, kit y seguimiento"],
      ]}
      next="Freelance puente: tu primer cliente internacional en Upwork o Contra"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "por-que": PorQue,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  vacante: Vacante,
  "a-quien": AQuien,
  "linkedin-busqueda": LinkedinBusqueda,
  "linkedin-alumni": LinkedinAlumni,
  mapa: Mapa,
  "hunter-patron": HunterPatron,
  "hunter-verificar": HunterVerificar,
  "claude-proyecto": ClaudeProyecto,
  "mensaje-1": Mensaje1,
  "mensajes-2-3": Mensajes23,
  kit: Kit,
  programa: Programa,
  enviar: Enviar,
  respuestas: Respuestas,
  errores: Errores,
  ritmo: Ritmo,
  prueba: Prueba,
  cierre: Cierre,
};

// ── Iconos de herramienta (trazo propio, no logotipos) ────
type GlyphKind = "linkedin" | "premium" | "theorg" | "hunter" | "snov" | "norbert" | "claude" | "chatgpt" | "gemini" | "greenhouse" | "sheets";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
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
    case "premium":
      return tile(
        "#fbf3e0",
        <>
          <rect x="9" y="12" width="22" height="16" rx="3" fill="none" stroke="#b8860b" strokeWidth="2.4" />
          <path d="M9 14l11 8 11-8" fill="none" stroke="#b8860b" strokeWidth="2.4" />
          <circle cx="30" cy="11" r="4" fill="#e7a91c" />
        </>,
      );
    case "theorg":
      return tile(
        "#eef0ff",
        <>
          <rect x="16" y="7" width="8" height="7" rx="2" fill="#4a3bd6" />
          <path d="M20 14v5M11 19h18M11 19v4M29 19v4M20 19v4" stroke="#4a3bd6" strokeWidth="2" fill="none" />
          <rect x="7" y="23" width="8" height="7" rx="2" fill="#8b80f0" />
          <rect x="16" y="23" width="8" height="7" rx="2" fill="#8b80f0" />
          <rect x="25" y="23" width="8" height="7" rx="2" fill="#8b80f0" />
        </>,
      );
    case "hunter":
      return tile(
        "#fff0ea",
        <>
          <circle cx="18" cy="18" r="8" fill="none" stroke="#fa5320" strokeWidth="3" />
          <path d="M24 24l7 7" stroke="#fa5320" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M14 16l4 3 4-3" stroke="#fa5320" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "snov":
      return tile(
        "#eef2ff",
        <>
          <path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke="#3f51b5" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3.4" fill="#3f51b5" />
        </>,
      );
    case "norbert":
      return tile(
        "#fff3f3",
        <>
          <circle cx="20" cy="17" r="7" fill="none" stroke="#d93a3a" strokeWidth="2.6" />
          <path d="M16 15.5h2M22 15.5h2M16 20c2 1.6 6 1.6 8 0" stroke="#d93a3a" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 31c2-4 5-6 9-6s7 2 9 6" stroke="#d93a3a" strokeWidth="2.4" fill="none" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />);
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "greenhouse":
      return tile(
        "#e7f6f3",
        <>
          <path d="M20 31V18" stroke="#0f7b6c" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M20 22c-6 0-8-4-8-9 5 0 8 3 8 9zM20 19c0-5 3-8 8-8 0 5-3 8-8 8z" fill="#0f7b6c" />
          <path d="M12 31h16" stroke="#0f7b6c" strokeWidth="2.4" strokeLinecap="round" />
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
  }
}


// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Remote Professional: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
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
  firstRow = 2,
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
  firstRow?: number;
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


/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

/** Icono de archivo del kit. */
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
