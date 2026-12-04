"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CUSTOM_URL, HEADLINE, HEADLINE_BEFORE, KEYWORDS, OTW_TITLES, PROJECT_INSTRUCTIONS, RECRUITER_BOOLEAN, TOP_SKILLS } from "@/lib/challenges/videos/linkedin-reclutadores";

// ══════════════════════════════════════════════════════════
//  Challenge 25 · LinkedIn que aparece en las búsquedas de los reclutadores
//  Versión PRO · 24 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/linkedin-reclutadores.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: Irene Salas, Product Designer en Valencia. Las empresas
//  (Nimbo Logística, Kora Studio y las cinco de las ofertas) también son
//  inventadas, las mismas que en el kit (scripts/challenges/linkedin-reclutadores).
//  Las pantallas de LinkedIn, Recruiter, Claude y Canva son recreaciones
//  simplificadas con trazo propio, no capturas.
// ══════════════════════════════════════════════════════════

const GRAD = "li25";
const LI = "#0a66c2";
const LI_BG = "#f4f2ee";
const REC = "#0b3b6f";
const GREEN = "#057642";
const XLS = "perfil-reclutadores.xlsx";
const SHEET_TABS = ["Instrucciones", "Palabras clave", "Titular", "Aptitudes", "Medición"];

const IRENE = { ini: "IS", col: "#7a4dd8" };
const OFFERS = [
  { co: "Lumbra", role: "Senior Product Designer", sec: "SaaS de RR. HH." },
  { co: "Vectra Cloud", role: "Product Designer, Design Systems", sec: "Infraestructura" },
  { co: "Hilo Payments", role: "Product Designer (B2B)", sec: "Fintech" },
  { co: "Brote Health", role: "Senior UX / Product Designer", sec: "Healthtech" },
  { co: "Orbe Analytics", role: "Product Designer", sec: "Analítica" },
];
// Qué ofertas piden cada palabra clave (mismo orden que KEYWORDS y que la hoja).
const MATRIX: number[][] = [
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 0, 1, 1, 1],
  [1, 1, 0, 1, 1],
  [1, 1, 1, 0, 1],
  [1, 0, 1, 0, 1],
  [0, 1, 1, 1, 0],
  [1, 0, 0, 1, 1],
  [0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0],
  [0, 0, 1, 0, 1],
  [1, 0, 0, 0, 0],
];
const TOTAL = KEYWORDS.reduce((a, k) => a + k.n, 0);
const COVER_BEFORE = KEYWORDS.reduce((a, k) => a + (k.before ? k.n : 0), 0) / TOTAL;
const COVER_AFTER = KEYWORDS.reduce((a, k) => a + (k.k === "Workshop facilitation" ? 0 : k.n), 0) / TOTAL;
const pct = (x: number) => `${Math.round(x * 100)} %`;

function Avatar({ p, size = 40, frame }: { p: { ini: string; col: string }; size?: number; frame?: boolean }) {
  return (
    <span style={{ position: "relative", flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36, boxShadow: frame ? `0 0 0 ${size * 0.07}px ${GREEN}` : undefined }}>
      {p.ini}
      {frame && <span style={{ position: "absolute", bottom: -2, left: "50%", transform: "translateX(-50%)", padding: "1px 6px", borderRadius: 999, background: GREEN, color: "#fff", fontSize: Math.max(8, size * 0.11), fontWeight: 800, whiteSpace: "nowrap" }}>#OPENTOWORK</span>}
    </span>
  );
}

// ── LinkedIn ─────────────────────────────────────────────
function LiTop({ search }: { search?: ReactNode }) {
  return (
    <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
      <Glyph k="linkedin" size={26} />
      <span style={{ width: search ? 520 : 240, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12.5, color: "#444", overflow: "hidden", whiteSpace: "nowrap" }}>⌕ {search ?? "Buscar"}</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 22, fontSize: 11.5, color: "#666" }}>
        {["Inicio", "Mi red", "Empleos", "Mensajes", "Notificaciones", "Yo"].map((x) => (
          <span key={x} style={{ display: "grid", justifyItems: "center", gap: 2 }}>
            <i style={{ width: 18, height: 18, borderRadius: 5, background: "#cfd8e3" }} />
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

/** La portada del kit (portada-linkedin-1584x396.png), dibujada a escala. */
function Banner({ h = 110, on = 1 }: { h?: number; on?: number }) {
  return (
    <div style={{ position: "relative", height: h, background: "#9fb0c2", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg,#14213d 0%,#1f3b63 55%,#2a6f97 100%)", opacity: on }} />
      <svg style={{ position: "absolute", right: "1.5%", bottom: "6%", opacity: on * 0.55 }} width={h * 0.9} height={h * 0.46} viewBox="0 0 150 76" aria-hidden>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={c * 38} y={r * 26} width={30} height={18} rx={4} fill="none" stroke={r === 1 && c === 2 ? "#ffb547" : "rgba(255,255,255,.45)"} strokeWidth="2" />),
        )}
      </svg>
      <div style={{ position: "absolute", left: "34%", top: "22%", color: "#fff", opacity: on }}>
        <small style={{ display: "block", color: "#ffb547", fontWeight: 800, letterSpacing: ".04em", fontSize: h * 0.062 }}>SENIOR PRODUCT DESIGNER · SAAS B2B</small>
        <b style={{ display: "block", fontSize: h * 0.12, lineHeight: 1.15 }}>Design systems that scale.</b>
        <b style={{ display: "block", fontSize: h * 0.12, lineHeight: 1.15 }}>Products people understand.</b>
      </div>
    </div>
  );
}

function ProfileHead({ headline, banner = 1, frame, otw, compact }: { headline: ReactNode; banner?: number; frame?: boolean; otw?: ReactNode; compact?: boolean }) {
  const av = compact ? 64 : 92;
  return (
    <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid #e0dfdc", color: "#191919" }}>
      <Banner h={compact ? 76 : 118} on={banner} />
      <div style={{ padding: compact ? "0 16px 12px" : "0 22px 14px", position: "relative" }}>
        <div style={{ marginTop: -av / 2, width: av + 8, height: av + 8, borderRadius: "50%", border: "4px solid #fff", position: "relative", background: "#fff" }}>
          <Avatar p={IRENE} size={av} frame={frame} />
        </div>
        <b style={{ display: "block", fontSize: compact ? 17 : 21, marginTop: 4 }}>Irene Salas</b>
        <div style={{ fontSize: compact ? 12.5 : 14, lineHeight: 1.4, marginTop: 2, maxWidth: 680 }}>{headline}</div>
        <small style={{ color: "#666" }}>Valencia, Comunidad Valenciana, España · Información de contacto</small>
        {otw}
      </div>
    </div>
  );
}

/** El modal de edición de LinkedIn. */
function LiModal({ title, x = 250, y = 70, w = 780, h = 560, children, p = 1, footer = "Guardar" }: { title: string; x?: number; y?: number; w?: number; h?: number; children: ReactNode; p?: number; footer?: string }) {
  if (p <= 0) return null;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.45)", opacity: p, zIndex: 5 }} />
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#fff", borderRadius: 10, zIndex: 6, display: "flex", flexDirection: "column", color: "#191919", ...rise(p, 16) }}>
        <div style={{ padding: "14px 22px", borderBottom: "1px solid #e8e8e8", display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 600 }}>
          {title} <span style={{ color: "#666" }}>✕</span>
        </div>
        <div style={{ flex: 1, padding: "14px 22px", overflow: "hidden", fontSize: 14 }}>{children}</div>
        <div style={{ padding: "12px 22px", borderTop: "1px solid #e8e8e8", display: "flex", justifyContent: "flex-end" }}>
          <span style={{ padding: "6px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>{footer}</span>
        </div>
      </div>
    </>
  );
}

function Field({ label, children, on, hint }: { label: string; children: ReactNode; on?: boolean; hint?: ReactNode }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "flex", justifyContent: "space-between" }}>
        <span>{label}</span>
        {hint}
      </div>
      <div style={{ minHeight: 36, padding: "8px 10px", borderRadius: 4, border: `${on ? 2 : 1}px solid ${on ? "#191919" : "#8c8c8c"}`, fontSize: 14, lineHeight: 1.4 }}>{children}</div>
    </div>
  );
}

function Chip({ children, on = true, style }: { children: ReactNode; on?: boolean; style?: CSSProperties }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 999, background: on ? GREEN : "#fff", color: on ? "#fff" : "#444", border: `1px solid ${on ? GREEN : "#8c8c8c"}`, fontWeight: 600, fontSize: 13, ...style }}>{children}</span>;
}

function Radio({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "6px 0" }}>
      <span style={{ flex: "none", width: 18, height: 18, borderRadius: "50%", border: `2px solid ${on ? GREEN : "#666"}`, display: "grid", placeItems: "center", marginTop: 1 }}>{on && <i style={{ width: 9, height: 9, borderRadius: "50%", background: GREEN }} />}</span>
      <span>{children}</span>
    </div>
  );
}

function Check({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center", marginRight: 18 }}>
      <span style={{ width: 18, height: 18, borderRadius: 3, border: `2px solid ${on ? GREEN : "#666"}`, background: on ? GREEN : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>{on ? "✓" : ""}</span>
      {children}
    </span>
  );
}

/** Una celda de entrada de la hoja (amarilla) o calculada (gris). */
const inCell: CSSProperties = { background: "#fff4dc" };
const calcCell: CSSProperties = { background: "#f3f2f8", fontWeight: 700 };

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="LinkedIn que aparece en las búsquedas de los reclutadores" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, w: number, h: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: w, height: h, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 700, 300, 0, t < 5500)}>
        <ProfileHead compact headline={<b>{typed(HEADLINE, t, 800, 60) || " "}</b>} />
        <div style={{ padding: "6px 16px", display: "flex", gap: 6, flexWrap: "wrap" }}>
          {TOP_SKILLS.map((s, i) => (
            <Tag key={s} tone="info" style={{ ...pop(inn(t, 2600 + i * 200, 300)) }}>
              {s}
            </Tag>
          ))}
        </div>
      </div>
      <div style={box(790, 40, 430, 300, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "12px 16px", background: "#107c41", color: "#fff", fontWeight: 700 }}>Cobertura de palabras clave · 5 ofertas</div>
        <div style={{ padding: 16, display: "grid", gap: 7 }}>
          {KEYWORDS.slice(0, 7).map((k, i) => {
            const on = k.before || t > 7000 + i * 300;
            return (
              <div key={k.k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                <span style={{ width: 150 }}>{k.k}</span>
                <i style={{ display: "block", height: 12, borderRadius: 4, width: k.n * 34, background: on ? OK : "#e6e4ee" }} />
                <b style={{ color: on ? OK : MUTED }}>{on ? "✓" : "—"}</b>
              </div>
            );
          })}
          <b style={{ fontSize: 30, color: OK, marginTop: 4 }}>{Math.round((COVER_BEFORE + (COVER_AFTER - COVER_BEFORE) * ease.out(prog(t, 6500, 10000))) * 100)} %</b>
        </div>
      </div>
      <div style={box(60, 370, 700, 250, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "12px 16px", background: LI, color: "#fff", fontWeight: 700, display: "flex", justifyContent: "space-between" }}>
          Abierto a · Buscar un nuevo empleo <span>Solo reclutadores</span>
        </div>
        <div style={{ padding: 16, display: "grid", gap: 10, fontSize: 14 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {OTW_TITLES.map((x, i) => (
              <Chip key={x} style={pop(inn(t, 11300 + i * 200, 300))}>
                {x}
              </Chip>
            ))}
          </div>
          <span>
            <b>Tipo de lugar de trabajo:</b> En remoto · <b>Ubicaciones en remoto:</b> España, Unión Europea
          </span>
          <span style={{ color: MUTED }}>Sin marco verde · oculto a los reclutadores de tu empresa actual</span>
        </div>
      </div>
      <div style={box(790, 370, 430, 250, 16300, t >= 16500)}>
        <div style={{ padding: "12px 16px", background: "#191919", color: "#fff", fontWeight: 700 }}>Analíticas · Apariciones en búsquedas</div>
        <div style={{ padding: 18, display: "flex", gap: 18, alignItems: "center" }}>
          <b style={{ fontSize: 76, lineHeight: 1, color: LI }}>{count(t, 16600, 18200, 0, 9)}</b>
          <div style={{ fontSize: 14, lineHeight: 1.5 }}>
            Línea base · semana 0
            <br />
            <span style={{ color: MUTED }}>Se mide cada lunes en la hoja</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 03 · Cómo busca un reclutador ─────────────────────────
function ComoBusca({ t }: SceneProps) {
  const steps = [
    { at: 5500, f: "Job titles", v: "Product Designer", reads: "Cargo del puesto actual", y: 120 },
    { at: 10500, f: "Skills", v: "Design Systems · Figma", reads: "Sección Aptitudes", y: 214 },
    { at: 15000, f: "Locations", v: "España", reads: "Ubicación del perfil", y: 308 },
    { at: 17200, f: "Keywords", v: '"user research"', reads: "Todo el perfil", y: 402 },
    { at: 20500, f: "Spotlights", v: "Open to work", reads: "Preferencias de empleo", y: 496 },
  ];
  const results = t < 5500 ? 48210 : t < 10500 ? count(t, 5500, 8000, 48210, 6930) : t < 15000 ? count(t, 10500, 13000, 6930, 1874) : t < 20500 ? count(t, 15000, 18500, 1874, 412) : count(t, 20500, 23500, 412, 96);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="linkedin.com/talent/search · Recruiter" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f3f6f8", color: "#1d2226", fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 18px", background: REC, color: "#fff" }}>
            <Glyph k="recruiter" size={24} />
            <b>Recruiter</b>
            <span style={{ marginLeft: 20, opacity: 0.8 }}>Proyectos · Búsqueda · Pipeline · InMail</span>
            <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 4, background: "rgba(255,255,255,.15)", fontSize: 12 }}>Vista recreada · ejemplo</span>
          </div>
          <div style={{ position: "absolute", left: 0, top: 44, bottom: 0, width: 380, background: "#fff", borderRight: "1px solid #e0e0e0", padding: "14px 16px" }}>
            <b style={{ fontSize: 15 }}>Filtros</b>
            {steps.map((s) => {
              const on = t >= s.at;
              const act = t >= s.at - 300 && t < s.at + 4200;
              return (
                <div key={s.f} style={{ position: "absolute", left: 16, right: 16, top: s.y - 70, padding: "10px 10px", borderRadius: 8, border: `1px solid ${act ? "#ffb547" : "#eee"}`, background: act ? "#fffaf0" : "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                    {s.f} <span style={{ color: LI }}>{on ? "✓" : "＋"}</span>
                  </div>
                  {on && (
                    <span style={{ display: "inline-block", marginTop: 6, padding: "2px 10px", borderRadius: 999, background: s.f === "Spotlights" ? "#e6f4ea" : "#e8f1fb", color: s.f === "Spotlights" ? GREEN : LI, fontWeight: 700, fontSize: 12, ...pop(inn(t, s.at, 300)) }}>
                      {s.v} ✕
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 400, right: 20, top: 60 }}>
            <div style={{ fontSize: 15 }}>
              <b style={{ fontSize: 24 }}>{results.toLocaleString("es-ES")}</b> resultados
            </div>
            <div style={{ marginTop: 14, background: "#fff", borderRadius: 10, border: "1px solid #e0e0e0", padding: 18, display: "flex", gap: 16 }}>
              <Avatar p={IRENE} size={64} />
              <div style={{ flex: 1, display: "grid", gap: 8, fontSize: 13.5 }}>
                <b style={{ fontSize: 17, color: LI }}>Irene Salas</b>
                {[
                  { at: 5500, k: "Experiencia", v: "Product Designer · Nimbo Logística · 2022–hoy" },
                  { at: 10500, k: "Aptitudes", v: "Design Systems · Figma · User Research · Prototyping" },
                  { at: 15000, k: "Ubicación", v: "Valencia, Comunidad Valenciana, España" },
                  { at: 17200, k: "Acerca de", v: "…18 entrevistas de user research por trimestre…" },
                  { at: 20500, k: "Señal", v: "Open to work · En remoto · Product Designer" },
                ].map((r) => {
                  const act = t >= r.at - 300 && t < r.at + 4200;
                  return (
                    <div key={r.k} style={{ display: "flex", gap: 10, padding: "6px 10px", borderRadius: 6, background: act ? "#fff4dc" : "#f7f8fa", boxShadow: act ? "inset 0 0 0 2px #ffb547" : undefined, opacity: t >= r.at - 300 ? 1 : 0.45 }}>
                      <b style={{ width: 96, color: MUTED }}>{r.k}</b>
                      <span>{r.v}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {steps.map((s) => (
                <div key={s.f} style={{ padding: "8px 12px", borderRadius: 8, background: "#fff", border: "1px solid #e0e0e0", fontSize: 13, ...rise(inn(t, s.at + 600, 400), 8) }}>
                  <b>{s.f}</b> lee → {s.reads}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={6500} until={10300} label="Ojo" style={{ left: 880, bottom: 70 }}>
        El filtro de cargo lee tus puestos, no tu titular.
      </Rule>
      <Rule t={t} at={21500} until={28000} label="La clave" style={{ left: 880, bottom: 70 }}>
        Sin Open to Work activado, no entras en el filtro de señal.
      </Rule>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsCompare
      t={t}
      jobs={[
        {
          job: "Palabras clave y textos del perfil",
          at: 4000,
          pickAt: 7500,
          opts: [
            { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
            { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
            { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
          ],
          reason: "Proyecto con tus logros reales y un inglés que suena nativo.",
        },
        {
          job: "Portada de 1584 × 396",
          at: 11000,
          pickAt: 13500,
          opts: [
            { k: "canva", name: "Canva", plan: "Gratis · Pro 110 €/año" },
            { k: "adobe", name: "Adobe Express", plan: "Gratis · prueba Premium 30 días" },
            { k: "figma", name: "Figma", plan: "Starter gratis" },
          ],
          reason: "Tamaño exacto, plantillas y PNG, gratis.",
        },
        {
          job: "Auditoría del perfil",
          at: 17000,
          pickAt: 19500,
          opts: [
            { k: "rw", name: "Resume Worded", plan: "LinkedIn Review gratis" },
            { k: "jobscan", name: "Jobscan", plan: "Pocos escaneos gratis" },
            { k: "premium", name: "Premium Career", plan: "De pago según país" },
          ],
          reason: "Sólo con la URL pública, sin conectar tu cuenta.",
        },
      ]}
    />
  );
}

// ── 05 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <Accounts
      t={t}
      note="Todos los enlaces exactos están en la ficha del challenge, en «Herramientas»."
      rows={[
        { k: "linkedin", name: "Tu perfil de LinkedIn", url: "linkedin.com/in/me", plan: "Gratis", at: 3500 },
        { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis · 5 proyectos", at: 7000 },
        { k: "canva", name: "Canva", url: "canva.com/signup", plan: "Gratis", at: 9200 },
        { k: "rw", name: "Resume Worded · LinkedIn Review", url: "resumeworded.com/linkedin-review", plan: "Gratis con cuenta", at: 11500 },
      ]}
      side={
        <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 12500, 500)) }}>
          <b style={{ fontSize: 16 }}>Tu URL pública</b>
          <p style={{ margin: "8px 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Resume Worded sólo pide la URL pública. No le des tu contraseña de LinkedIn a ninguna herramienta.</p>
          <code style={{ fontSize: 13, color: LI }}>linkedin.com/in/irene-salas-…</code>
        </div>
      }
    />
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <Kit
      t={t}
      files={[
        { ext: "XLSX", color: "#107c41", file: XLS, use: "Palabras clave, titular, aptitudes y medición. 5 pestañas.", at: 3500 },
        { ext: "DOCX", color: "#2b579a", file: "guia-linkedin-recruiter.docx", use: "Qué lee cada filtro y cómo optimizar cada campo.", at: 8500 },
        { ext: "MD", color: "#3d3950", file: "prompts-proyecto-claude.md", use: "Instrucciones del proyecto y 6 prompts.", at: 10000 },
        { ext: "CSV", color: "#00897b", file: "titulos-estandar-por-rol.csv", use: "Tu título interno → el que busca el reclutador.", at: 11500 },
        { ext: "PNG", color: "#7a4dd8", file: "portada-linkedin-1584x396.png", use: "Portada de ejemplo, a la medida exacta.", at: 13000 },
        { ext: "PNG", color: "#e08a00", file: "plantilla-zonas-seguras-1584x396.png", use: "Qué tapa la foto y qué recorta el móvil.", at: 14500 },
      ]}
    />
  );
}

// ── 07 · Línea base ───────────────────────────────────────
function LineaBase({ t }: SceneProps) {
  const detail = t >= 6000;
  const sheet = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={640} url={detail ? "linkedin.com/analytics/search-appearances" : "linkedin.com/in/irene-salas · Analíticas"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919" }}>
          <LiTop />
          {!detail ? (
            <div style={{ margin: "16px 26px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 18 }}>
              <b style={{ fontSize: 18 }}>Analíticas</b>
              <div style={{ color: "#666", fontSize: 12.5 }}>Solo tú puedes ver esto</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
                {[
                  ["38", "visualizaciones del perfil"],
                  ["112", "impresiones de publicaciones"],
                  ["9", "apariciones en búsquedas"],
                ].map(([n, k], i) => (
                  <div key={k} style={{ padding: 12, borderRadius: 8, background: i === 2 ? "#eef6ff" : "#f7f7f7", boxShadow: i === 2 && t > 2500 ? "inset 0 0 0 2px #ffb547" : undefined }}>
                    <b style={{ fontSize: 26 }}>{n}</b>
                    <div style={{ fontSize: 13, color: "#444" }}>{k}</div>
                    <small style={{ color: "#666" }}>Últimos 7 días</small>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ margin: "16px 26px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 20, ...rise(inn(t, 6000, 500), 10) }}>
              <b style={{ fontSize: 30 }}>{count(t, 6100, 7600, 0, 9)}</b> <span style={{ fontSize: 16 }}>apariciones en búsquedas</span>
              <div style={{ color: "#666", fontSize: 12.5 }}>Del 27 nov. al 3 dic. · ejemplo</div>
              <div style={{ marginTop: 16, fontWeight: 700 }}>Dónde apareciste</div>
              {[
                ["Búsqueda de personas", 6],
                ["Publicaciones", 2],
                ["Empleos", 1],
              ].map(([k, v], i) => (
                <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6, fontSize: 13, ...rise(inn(t, 7200 + i * 300, 300), 6) }}>
                  <span style={{ width: 170 }}>{k}</span>
                  <i style={{ display: "block", height: 12, borderRadius: 4, background: LI, width: Number(v) * 40 }} />
                  <b>{v}</b>
                </div>
              ))}
              <div style={{ marginTop: 18, fontWeight: 700 }}>Cargos de quienes te buscan</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                {["Diseñador gráfico", "Estudiante", "Desarrollador front-end", "Fundador"].map((x, i) => (
                  <span key={x} style={{ padding: "4px 12px", borderRadius: 999, border: "1px solid #ccc", fontSize: 13, background: t > 10500 ? "#fff4dc" : "#fff", ...pop(inn(t, 10500 + i * 250, 300)) }}>
                    {x}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 12, fontSize: 13.5, color: BAD, fontWeight: 700, opacity: inn(t, 12000, 400) }}>Ningún reclutador entre quienes la buscan.</div>
            </div>
          )}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 90, width: 400, height: 360, overflow: "hidden", opacity: sheet ? 1 : 0.25, ...rise(inn(t, 15000, 600), 20) }}>
        <SheetShell file={XLS} tabs={["Medición"]} active="Medición" cell={t < 17500 ? "C5" : "H5"} formula={t < 17500 ? "9" : "54"}>
          <Grid
            t={t}
            at={15600}
            numbers
            firstRow={4}
            rowH={38}
            cols={[
              { h: "Sem.", w: 46 },
              { h: "Fecha", w: 92 },
              { h: "Apar.", w: 60, align: "right" },
              { h: "RW", w: 56, align: "right" },
            ]}
            rows={[["", "", "", ""], ["0", "04/12/2026", <span key="a" style={{ ...inCell, padding: "2px 8px" }}>{typed("9", t, 16500, 4) || " "}</span>, <span key="b" style={{ ...inCell, padding: "2px 8px" }}>{typed("54", t, 17800, 4) || " "}</span>], ["1", "11/12/2026", "", ""]]}
          />
        </SheetShell>
      </div>
      <Toast t={t} at={18800} until={23500} x={870} y={480} tone="ok">
        ✓ Semana 0 apuntada
      </Toast>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 08 · Ofertas → palabras clave con Claude ──────────────
function Ofertas({ t }: SceneProps) {
  const instr = PROJECT_INSTRUCTIONS.split("\n").slice(0, 9);
  const table = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="claude.ai/project · Perfil LinkedIn" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell
          project="Perfil LinkedIn"
          input={t >= 11000 && t < 15500 ? <span>{typed("Te pego 5 ofertas en las que encajo. Para cada una, extrae el título exacto…", t, 11200, 40)}<Caret t={t} /></span> : "Responder…"}
        >
          {t < 11000 ? (
            <div style={{ background: "#fff", border: "1px solid #dedad0", borderRadius: 12, padding: 16, ...rise(inn(t, 6000, 500), 10) }}>
              <b>Instrucciones del proyecto</b>
              <div style={{ marginTop: 8, fontSize: 12.5, lineHeight: 1.5, color: "#3d3a2f" }}>
                {instr.map((l, i) => (
                  <div key={i} style={{ opacity: inn(t, 6400 + i * 260, 260), minHeight: 6 }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <Bubble>
                <b>Te pego 5 ofertas en las que encajo…</b>
                <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  {OFFERS.map((o, i) => (
                    <span key={o.co} style={{ padding: "4px 8px", borderRadius: 8, background: "#fff", fontSize: 11.5, ...pop(inn(t, 12500 + i * 300, 300)) }}>
                      <b>{o.co}</b> · {o.role}
                    </span>
                  ))}
                </div>
              </Bubble>
              {table && (
                <div style={{ background: "#fff", border: "1px solid #dedad0", borderRadius: 12, padding: "10px 14px", ...rise(inn(t, 16000, 400), 8) }}>
                  <div style={{ fontSize: 12.5, marginBottom: 6 }}>Esta es la tabla, de más a menos frecuente. No he añadido ninguna palabra que no salga en las ofertas.</div>
                  <Grid
                    t={t}
                    at={16400}
                    every={260}
                    rowH={27}
                    font={12}
                    hl={t >= 21000 ? [0, 1, 2, 3] : undefined}
                    cols={[
                      { h: "Palabra clave", w: 230 },
                      { h: "Ofertas", w: 80, align: "center" },
                      { h: "Tipo", w: 130 },
                    ]}
                    rows={KEYWORDS.slice(0, 10).map((k, i) => [<b key="k">{k.k}</b>, `${k.n}/5`, <Tag key="t" tone={i < 5 ? "warn" : "mute"}>{i < 5 ? "Imprescindible" : "Deseable"}</Tag>])}
                  />
                </div>
              )}
            </>
          )}
        </ClaudeShell>
      </AppWindow>
      <Rule t={t} at={1000} until={5800} label="La regla">
        Las palabras clave se copian de las ofertas. No se inventan.
      </Rule>
    </div>
  );
}

// ── 09 · Cobertura en la hoja ─────────────────────────────
const FX_COVER = "=IFERROR(SUMPRODUCT(G4:G15,--(H4:H15=\"Sí\"))/SUM(G4:G15),0)";
function Cobertura({ t }: SceneProps) {
  const after = t >= 15500;
  const rows = KEYWORDS.map((k, i) => {
    const mine = k.before ? "Sí" : "No";
    const p = k.n >= 3 && !k.before ? "Añadir ya" : !k.before ? "Después" : "—";
    return [
      <b key="k">{k.k}</b>,
      ...MATRIX[i].map((m, j) => <span key={j} style={{ color: m ? OK : "#c9c6d6", fontWeight: 800 }}>{m ? "1" : "0"}</span>),
      <span key="n" style={{ ...calcCell, padding: "2px 8px" }}>{k.n}</span>,
      <span key="m" style={{ ...inCell, padding: "2px 8px", color: k.before ? OK : BAD, fontWeight: 700 }}>{t >= 4500 + i * 200 ? mine : ""}</span>,
      <Tag key="p" tone={p === "Añadir ya" ? "bad" : p === "Después" ? "warn" : "mute"}>{p}</Tag>,
    ];
  });
  const cov = t < 9500 ? 0 : COVER_BEFORE * ease.out(prog(t, 9500, 11500));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={640} url={`${XLS} · Palabras clave`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Palabras clave" cell={t < 9500 ? "H4" : "C18"} formula={t < 9500 ? "Sí" : FX_COVER}>
          <Grid
            t={t}
            at={600}
            every={120}
            numbers
            firstRow={4}
            rowH={34}
            font={12}
            hl={after ? KEYWORDS.map((k, i) => (k.n >= 3 && !k.before ? i : -1)).filter((i) => i >= 0) : undefined}
            cols={[
              { h: "Palabra clave", w: 190 },
              ...OFFERS.map((o) => ({ h: o.co.split(" ")[0], w: 62, align: "center" as const })),
              { h: "Total", w: 58, align: "center" },
              { h: "¿En mi perfil?", w: 104, align: "center" },
              { h: "Prioridad", w: 100 },
            ]}
            rows={rows}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 90, width: 270, padding: 22, textAlign: "center", ...rise(inn(t, 9300, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>COBERTURA PONDERADA</small>
        <svg width="190" height="190" viewBox="0 0 190 190" style={{ display: "block", margin: "10px auto 0" }} aria-hidden>
          <circle cx="95" cy="95" r="78" fill="none" stroke="#eeedf5" strokeWidth="16" />
          <circle cx="95" cy="95" r="78" fill="none" stroke={BAD} strokeWidth="16" strokeLinecap="round" strokeDasharray={2 * Math.PI * 78} strokeDashoffset={2 * Math.PI * 78 * (1 - cov)} transform="rotate(-90 95 95)" />
          <text x="95" y="108" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK}>
            {Math.round(cov * 100)} %
          </text>
        </svg>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>Suma las ofertas de lo que ya tienes, entre el total ({TOTAL}).</p>
      </div>
      <div style={{ ...panel, left: 970, top: 430, width: 270, padding: 18, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Primero, lo que sale en 3 o más</b>
        <div style={{ display: "grid", gap: 5, marginTop: 8, fontSize: 13 }}>
          {KEYWORDS.filter((k) => k.n >= 3 && !k.before).map((k) => (
            <span key={k.k}>
              <Tag tone="bad">{k.n}/5</Tag> {k.k}
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={20000} min={6} />
    </div>
  );
}

// ── 10 · El cargo estándar ────────────────────────────────
function Cargo({ t }: SceneProps) {
  const del = prog(t, 10500, 11800);
  const typing = t >= 12000;
  const value = typing ? typed("Product Designer", t, 12000, 14) : "Diseñadora UX/UI".slice(0, Math.round(16 * (1 - del)));
  const match = t >= 13500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={640} url="linkedin.com/in/irene-salas/edit/forms/position" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop />
          <LiModal title="Editar experiencia" x={30} y={60} w={740} h={520}>
            <Field label="Cargo*" on={t >= 9500 && t < 15000}>
              {value}
              {t >= 9500 && t < 15000 && <Caret t={t} />}
            </Field>
            <Field label="Tipo de empleo">Jornada completa</Field>
            <Field label="Nombre de la empresa*">Nimbo Logística</Field>
            <Field label="Ubicación">Valencia, Comunidad Valenciana, España</Field>
            <Field label="Descripción" on={t >= 15000}>
              {t >= 15000 ? (
                <>
                  <b>{typed("Título interno: Diseñadora UX/UI.", t, 15300, 30)}</b> Diseño del producto SaaS B2B de gestión de flotas…
                </>
              ) : (
                <span style={{ color: "#666" }}>Diseño del producto SaaS B2B de gestión de flotas…</span>
              )}
            </Field>
          </LiModal>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 60, width: 370, padding: 20, ...rise(inn(t, 4500, 500), 16) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="recruiter" size={32} />
          <b style={{ fontSize: 16 }}>Recruiter · Job titles</b>
        </div>
        <div style={{ marginTop: 12, padding: "8px 12px", borderRadius: 8, background: "#e8f1fb", color: LI, fontWeight: 700 }}>Product Designer ✕</div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 10, border: `2px solid ${match ? OK : BAD}`, background: match ? "#effaf7" : "#fdecea" }}>
          <Avatar p={IRENE} size={36} />
          <span style={{ flex: 1, fontSize: 13.5 }}>
            <b>Irene Salas</b>
            <br />
            {match ? "Product Designer" : "Diseñadora UX/UI"}
          </span>
          <b style={{ fontSize: 20, color: match ? OK : BAD }}>{match ? "✓" : "✕"}</b>
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 330, width: 370, padding: 0, overflow: "hidden", ...rise(inn(t, 19500, 500), 16) }}>
        <div style={{ padding: "10px 16px", background: "#00897b", color: "#fff", fontWeight: 700 }}>titulos-estandar-por-rol.csv</div>
        <Grid
          t={t}
          at={19700}
          every={200}
          rowH={32}
          font={12}
          cols={[
            { h: "Título interno", w: 170 },
            { h: "Título estándar", w: 200 },
          ]}
          rows={[
            ["Diseñadora UX/UI", <b key="a">Product Designer</b>],
            ["Técnico de soporte", <b key="b">Customer Support Specialist</b>],
            ["Programador/a web", <b key="c">Frontend Developer</b>],
            ["Responsable de cuentas", <b key="d">Customer Success Manager</b>],
            ["Analista de datos jr.", <b key="e">Data Analyst</b>],
          ]}
        />
      </div>
    </div>
  );
}

// ── 11 · Titular ──────────────────────────────────────────
const FORMULA = [
  { k: "Cargo estándar", v: "Senior Product Designer", c: "#7a4dd8" },
  { k: "Sector", v: "SaaS B2B", c: "#0a66c2" },
  { k: "3 palabras clave", v: "Design Systems · User Research · Figma", c: "#0f9d8a" },
  { k: "Prueba", v: "6 años en producto", c: "#e08a00" },
  { k: "Remoto y zona", v: "Remote (EU, CET)", c: "#c2185b" },
];
function Titular({ t }: SceneProps) {
  const modal = t >= 16500;
  const h = typed(HEADLINE, t, 17000, 40);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 1160, padding: "20px 24px", ...rise(inn(t, 0, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>ASÍ SE VE EN UN RESULTADO DE BÚSQUEDA</small>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 10 }}>
          <Avatar p={IRENE} size={48} />
          <div style={{ fontSize: 15, lineHeight: 1.35, minWidth: 0 }}>
            <b style={{ color: LI }}>Irene Salas</b> · 2.º
            <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 1000 }}>{t < 5500 ? HEADLINE_BEFORE : HEADLINE}</div>
            <small style={{ color: "#666" }}>Valencia, España</small>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 190, width: 1160, display: "flex", gap: 10 }}>
        {FORMULA.map((f, i) => (
          <div key={f.k} style={{ flex: i === 2 ? 1.6 : 1, padding: "12px 14px", borderRadius: 14, background: "#fff", borderTop: `5px solid ${f.c}`, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, 5800 + i * 600, 400)) }}>
            <small style={{ color: f.c, fontWeight: 800, letterSpacing: ".06em", fontSize: 11.5 }}>{f.k.toUpperCase()}</small>
            <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 4 }}>{f.v}</div>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 300, width: 520, height: 330, overflow: "hidden", ...rise(inn(t, 11300, 500), 16) }}>
        <SheetShell file={XLS} tabs={["Titular"]} active="Titular" cell="C6" formula='=IF(LEN(C4)<=220,"OK","Recorta "&LEN(C4)-220)'>
          <div style={{ padding: 14, display: "grid", gap: 10, fontSize: 13 }}>
            <div style={{ ...inCell, padding: 10, borderRadius: 4, lineHeight: 1.4 }}>{HEADLINE}</div>
            {[
              ["Caracteres", `${count(t, 11800, 13500, 0, HEADLINE.length)} / 220`],
              ["Estado", "OK"],
              ["Empieza por el cargo", "Sí"],
              ["Top 3 palabras clave", "3 de 3"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", borderBottom: `1px solid ${LINE}`, paddingBottom: 6 }}>
                <span>{k}</span>
                <b style={{ ...calcCell, padding: "1px 8px", color: OK }}>{v}</b>
              </div>
            ))}
          </div>
        </SheetShell>
      </div>
      <div style={{ ...panel, left: 610, top: 300, width: 610, height: 330, overflow: "hidden", opacity: modal ? 1 : 0.2, ...rise(inn(t, 16300, 500), 16) }}>
        <div style={{ padding: "12px 18px", borderBottom: "1px solid #e8e8e8", fontWeight: 600, fontSize: 17 }}>Editar introducción</div>
        <div style={{ padding: 18 }}>
          <Field label="Nombre*">Irene</Field>
          <Field label="Titular*" on hint={<span>{h.length}/220</span>}>
            {modal ? h : HEADLINE_BEFORE}
            {modal && <Caret t={t} />}
          </Field>
          <span style={{ float: "right", padding: "6px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Guardar</span>
        </div>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 12 · Aptitudes ────────────────────────────────────────
function Aptitudes({ t }: SceneProps) {
  const q = typed("Design sys", t, 5800, 10);
  const pick = t >= 11500;
  const assoc = t >= 16000;
  const nSkills = count(t, 18000, 23000, 14, 31);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={640} url="linkedin.com/in/irene-salas/add-edit/SKILL" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop />
          <LiModal title="Añadir aptitud" x={40} y={60} w={740} h={520}>
            <Field label="Aptitud*" on={!pick}>
              {pick ? "Design Systems" : q}
              {!pick && <Caret t={t} />}
            </Field>
            {!pick && t >= 8000 && (
              <div style={{ marginTop: -8, border: "1px solid #ddd", borderRadius: 6, boxShadow: "0 8px 20px rgba(0,0,0,.12)", ...rise(inn(t, 8000, 300), 6) }}>
                {["Design Systems", "Design System Development", "Systems Design"].map((s, i) => (
                  <div key={s} style={{ padding: "10px 12px", background: i === 0 && t > 10000 ? "#eef3f8" : "#fff", fontWeight: i === 0 ? 700 : 400 }}>
                    {s}
                  </div>
                ))}
              </div>
            )}
            {pick && (
              <div style={{ ...rise(inn(t, 11800, 400), 8) }}>
                <div style={{ fontWeight: 700, margin: "4px 0 10px" }}>¿Dónde has puesto en práctica esta aptitud?</div>
                {[
                  ["Product Designer · Nimbo Logística", 16500],
                  ["UX Designer · Kora Studio", 17500],
                  ["Diseño de producto (curso) · Escuela de Diseño", 99999],
                ].map(([k, at]) => (
                  <div key={k as string} style={{ padding: "8px 0" }}>
                    <Check on={assoc && t >= (at as number)}>{k}</Check>
                  </div>
                ))}
              </div>
            )}
          </LiModal>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 60, width: 350, padding: 20, ...rise(inn(t, 2000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Aptitudes de Irene</b>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
          <b style={{ fontSize: 44, color: LI }}>{nSkills}</b>
          <span style={{ color: MUTED }}>de 100 posibles</span>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
          {KEYWORDS.filter((k) => !k.before && k.n >= 2).map((k, i) => (
            <Tag key={k.k} tone={t > 18500 + i * 350 ? "ok" : "mute"}>
              {t > 18500 + i * 350 ? "✓ " : "+ "}
              {k.k}
            </Tag>
          ))}
        </div>
      </div>
      <Rule t={t} at={10000} until={15500} label="La regla" style={{ left: 890, bottom: 150 }}>
        Elige el nombre que propone LinkedIn: es el que se filtra.
      </Rule>
      <Rule t={t} at={21500} until={28000} label="Joya" style={{ left: 890, bottom: 150 }}>
        Una aptitud asociada a tus puestos pesa más que una suelta.
      </Rule>
    </div>
  );
}

// ── 13 · Aptitudes principales ────────────────────────────
function Principales({ t }: SceneProps) {
  const removed = ["Photoshop", "Microsoft Office", "Trabajo en equipo"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={640} url="linkedin.com/in/irene-salas/edit/about" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop />
          <LiModal title="Editar acerca de" x={30} y={50} w={700} h={540}>
            <div style={{ fontSize: 13, color: "#555" }}>Acerca de</div>
            <div style={{ padding: 10, border: "1px solid #8c8c8c", borderRadius: 4, height: 110, fontSize: 13, lineHeight: 1.45, color: "#333", overflow: "hidden" }}>I design B2B SaaS products and the design systems behind them. For 6 years I have helped product teams…</div>
            <div style={{ marginTop: 16, fontWeight: 700, fontSize: 16 }}>Aptitudes principales</div>
            <div style={{ fontSize: 12.5, color: "#666" }}>Muestra hasta 5 aptitudes por las que quieres que te conozcan.</div>
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
              {TOP_SKILLS.map((s, i) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 6, border: "1px solid #ddd", ...rise(inn(t, 5800 + i * 700, 400), 8) }}>
                  <b style={{ width: 20, color: LI }}>{i + 1}</b>
                  <span style={{ flex: 1 }}>{s}</span>
                  <Tag tone="info">{KEYWORDS.find((k) => k.k.toLowerCase() === s.toLowerCase())?.n ?? 5}/5 ofertas</Tag>
                </div>
              ))}
            </div>
          </LiModal>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 60, width: 410, padding: 20, ...rise(inn(t, 11000, 500), 16) }}>
        <b>Así se ve en el perfil</b>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 8, border: "1px solid #e0dfdc", fontSize: 13 }}>
          <b>Acerca de</b>
          <p style={{ margin: "4px 0 8px", color: "#444" }}>I design B2B SaaS products and the design systems behind them…</p>
          <div style={{ padding: 8, borderRadius: 6, border: "1px solid #e0dfdc" }}>
            <b>◆ Aptitudes principales</b>
            <div style={{ color: "#444" }}>{TOP_SKILLS.join(" • ")}</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 830, top: 330, width: 410, padding: 20, ...rise(inn(t, 15500, 500), 16) }}>
        <b>Fuera: no las pide ninguna oferta</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {removed.map((r, i) => {
            const p = prog(t, 16500 + i * 700, 17300 + i * 700);
            return (
              <div key={r} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 8, background: "#f7f6fb", opacity: 1 - p * 0.6 }}>
                <span style={{ textDecoration: p > 0.5 ? "line-through" : undefined }}>{r}</span>
                <span style={{ color: BAD, fontWeight: 700 }}>{p > 0.5 ? "Eliminada" : "Quitar"}</span>
              </div>
            );
          })}
        </div>
      </div>
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 14 · Acerca de ────────────────────────────────────────
function Acerca({ t }: SceneProps) {
  const kw = (s: string) => <mark style={{ background: t >= 10000 ? "#d9f2ea" : "transparent", color: "inherit", padding: "0 2px", borderRadius: 3 }}>{s}</mark>;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 600, padding: "22px 26px", ...rise(inn(t, 0, 500), 16) }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <b style={{ fontSize: 20 }}>About</b>
          <Tag tone="mute">{count(t, 600, 3000, 0, 1684)} / 2.600</Tag>
        </div>
        <div style={{ marginTop: 12, fontSize: 15, lineHeight: 1.55, color: "#222" }}>
          <div style={{ padding: 10, borderRadius: 8, background: t >= 4500 && t < 10000 ? "#fff4dc" : undefined, boxShadow: t >= 4500 && t < 10000 ? "inset 0 0 0 2px #ffb547" : undefined }}>
            I design {kw("B2B SaaS")} products and the {kw("design systems")} behind them. For 6 years I have helped product teams ship features users understand at first try: our customer onboarding went from 9 steps to 4.
          </div>
          <div style={{ borderTop: "2px dashed #c9c6d6", margin: "6px 0", position: "relative" }}>
            <span style={{ position: "absolute", right: 0, top: -11, background: "#fff", padding: "0 6px", fontSize: 12, color: MUTED }}>…ver más</span>
          </div>
          <p style={{ margin: "8px 10px", opacity: 0.85 }}>
            How I work: I start with {kw("user research")} (18 interviews per quarter), turn findings into {kw("prototyping")} in {kw("Figma")} and validate them with {kw("usability testing")} before a single line of code…
          </p>
          <ul style={{ margin: "4px 10px", paddingLeft: 18, opacity: 0.85 }}>
            <li>Built a design system of 140 components used by 3 squads.</li>
            <li>Ran {kw("product discovery")} for a new fleet-planning module.</li>
          </ul>
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 80, width: 420, padding: 20, ...rise(inn(t, 13500, 500), 16) }}>
        <Tag tone="bad">✕ Relleno de palabras clave</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.5, color: MUTED }}>Figma · Figma expert · UX · UI · UX/UI · design systems · design system · Figma · prototyping · UX research · UI design · Figma…</p>
      </div>
      <div style={{ ...panel, left: 800, top: 290, width: 420, padding: 20, ...rise(inn(t, 15000, 500), 16) }}>
        <small style={{ color: LI, fontWeight: 800, letterSpacing: ".08em" }}>AYUDA DE LINKEDIN · RELEVANCIA EN BÚSQUEDAS</small>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Las palabras clave que describen tu experiencia ayudan. Un perfil que parece sobreoptimizado puede verse afectado por los sistemas de detección de spam.</p>
      </div>
      <Rule t={t} at={4800} until={9800} label="Las 3 primeras líneas" style={{ left: 800, bottom: 90 }}>
        Qué haces, para quién y un resultado real.
      </Rule>
    </div>
  );
}

// ── 15 · Open to Work ─────────────────────────────────────
function OpenToWork({ t }: SceneProps) {
  const vis = t >= 15000;
  const scroll = vis ? Math.min(1, prog(t, 15000, 16200)) * 230 : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={640} url="linkedin.com/in/irene-salas/opportunities/job-opportunities/edit" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop />
          <LiModal title="Añadir preferencias de búsqueda de empleo" x={30} y={50} w={760} h={540}>
            <div style={{ transform: `translateY(${-scroll}px)` }}>
              <div style={{ fontSize: 13, color: "#555" }}>Cargos*</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "6px 0 14px" }}>
                {OTW_TITLES.map((x, i) => (
                  <Chip key={x} style={pop(inn(t, 5000 + i * 500, 300))}>
                    {x} ✕
                  </Chip>
                ))}
              </div>
              <div style={{ fontSize: 13, color: "#555" }}>Tipos de lugar de trabajo*</div>
              <div style={{ display: "flex", gap: 6, margin: "6px 0 14px" }}>
                <Chip on={false}>Presencial</Chip>
                <Chip on={t >= 12500}>Híbrido {t >= 12500 ? "✓" : "+"}</Chip>
                <Chip on={t >= 9800}>En remoto {t >= 9800 ? "✓" : "+"}</Chip>
              </div>
              <div style={{ fontSize: 13, color: "#555" }}>Ubicaciones (en remoto)</div>
              <div style={{ display: "flex", gap: 6, margin: "6px 0 14px" }}>
                {["España", "Unión Europea"].map((x, i) => (
                  <Chip key={x} style={pop(inn(t, 11000 + i * 500, 300))}>
                    {x} ✕
                  </Chip>
                ))}
              </div>
              <div style={{ fontSize: 13, color: "#555" }}>Fecha de inicio</div>
              <Radio on>Inmediatamente, estoy buscando activamente</Radio>
              <div style={{ fontSize: 13, color: "#555", marginTop: 10 }}>Tipos de empleo</div>
              <div style={{ margin: "6px 0 14px" }}>
                <Check on>Jornada completa</Check>
                <Check on={false}>Contrato por obra</Check>
              </div>
              <div style={{ fontSize: 13, color: "#555", fontWeight: 700 }}>Visibilidad</div>
              <div style={{ padding: 8, borderRadius: 8, background: t >= 16500 ? "#fffaf0" : undefined, boxShadow: t >= 16500 ? "inset 0 0 0 2px #ffb547" : undefined }}>
                <Radio on={t >= 17500}>
                  <b>Solo reclutadores</b>
                  <br />
                  <small style={{ color: "#666" }}>Visible para personas que usan LinkedIn Recruiter. Hacemos lo posible por ocultarlo a los reclutadores de tu empresa actual, pero no podemos garantizar una privacidad total.</small>
                </Radio>
                <Radio on={t < 17500}>
                  <b>Todos los miembros de LinkedIn</b>
                  <br />
                  <small style={{ color: "#666" }}>Incluye a reclutadores y personas de tu empresa actual. Añade el marco #OpenToWork a tu foto.</small>
                </Radio>
              </div>
            </div>
          </LiModal>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 60, width: 350, padding: 20, ...rise(inn(t, 15000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Qué ve cada persona</b>
        <div style={{ display: "flex", gap: 20, marginTop: 16, justifyContent: "center" }}>
          <div style={{ textAlign: "center", opacity: t >= 17500 ? 0.45 : 1 }}>
            <Avatar p={IRENE} size={84} frame />
            <div style={{ marginTop: 10, fontSize: 12.5 }}>Todos los miembros</div>
          </div>
          <div style={{ textAlign: "center", opacity: t >= 17500 ? 1 : 0.45 }}>
            <Avatar p={IRENE} size={84} />
            <div style={{ marginTop: 10, fontSize: 12.5 }}>Solo reclutadores</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 890, top: 330, width: 350, padding: 20, ...rise(inn(t, 21500, 500), 16) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="recruiter" size={30} />
          <b>Recruiter · Spotlights</b>
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
          <Chip>Open to work</Chip>
          <span style={{ fontSize: 13 }}>→ Irene ya entra</span>
        </div>
      </div>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 16 · La señal de interés ──────────────────────────────
function Senales({ t }: SceneProps) {
  const on = t >= 12000;
  const companies = ["Lumbra", "Vectra Cloud", "Hilo Payments", "Brote Health", "Orbe Analytics", "Sendal", "Cardo Labs", "Prisma HR", "Nodo Travel", "Faro Data"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={640} url="linkedin.com/mypreferences/d/categories/job-seeking" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919", display: "flex" }}>
          <aside style={{ width: 230, background: "#fff", padding: "18px 14px", borderRight: "1px solid #e0dfdc", fontSize: 13.5 }}>
            <b style={{ fontSize: 18 }}>Ajustes</b>
            {["Preferencias de la cuenta", "Inicio de sesión y seguridad", "Visibilidad", "Privacidad de datos", "Datos de publicidad", "Notificaciones"].map((x) => (
              <div key={x} style={{ padding: "9px 8px", marginTop: 4, borderLeft: x === "Privacidad de datos" ? `3px solid ${GREEN}` : "3px solid transparent", fontWeight: x === "Privacidad de datos" ? 700 : 400, color: x === "Privacidad de datos" ? GREEN : "#444" }}>
                {x}
              </div>
            ))}
          </aside>
          <div style={{ flex: 1, padding: 20 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: 18, border: "1px solid #e0dfdc" }}>
              <b style={{ fontSize: 17 }}>Preferencias de búsqueda de empleo</b>
              {["Preferencias de solicitud de empleo", "Compartir tu perfil cuando haces clic en Solicitar", "Señala tu interés a los reclutadores de empresas para las que has creado alertas de empleo", "Recordatorio de solicitudes"].map((x, i) => {
                const hl = i === 2;
                return (
                  <div key={x} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 8px", borderTop: "1px solid #eee", background: hl && t >= 6500 ? "#fffaf0" : undefined, boxShadow: hl && t >= 6500 ? "inset 0 0 0 2px #ffb547" : undefined, borderRadius: hl ? 6 : 0 }}>
                    <span style={{ flex: 1, fontSize: 14, fontWeight: hl ? 700 : 400 }}>{x}</span>
                    <span style={{ color: "#666", fontSize: 13 }}>{hl ? (on ? "Sí" : "No") : i === 1 ? "Sí" : ""}</span>
                    {hl && (
                      <span style={{ width: 40, height: 22, borderRadius: 999, background: on ? GREEN : "#8c8c8c", position: "relative" }}>
                        <i style={{ position: "absolute", top: 3, left: on ? 21 : 3, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 60, width: 350, padding: 20, ...rise(inn(t, 12500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Alertas de empleo · 10 empresas objetivo</b>
        <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
          {companies.map((c, i) => (
            <div key={c} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: "#f7f6fb", fontSize: 13, ...rise(inn(t, 13000 + i * 250, 300), 6) }}>
              <span>{c}</span>
              <span style={{ color: GREEN, fontWeight: 700 }}>Alerta activa</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Empresas inventadas para el ejemplo.</small>
      </div>
      <Cursor t={t} path={[[9000, [600, 500]], [11500, [770, 395]]]} clicks={[12000]} />
    </div>
  );
}

// ── 17 · Portada en Canva ─────────────────────────────────
function Portada({ t }: SceneProps) {
  const zones = t >= 10500;
  const text = t >= 20500 ? 1 : inn(t, 18000, 800);
  const W2 = 792;
  const H2 = 198;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="canva.com/design · Portada LinkedIn" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f1f2f6", color: "#0e1318" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 16px", background: "linear-gradient(90deg,#00c4cc,#7d2ae8)", color: "#fff", fontWeight: 600, fontSize: 13 }}>
            <Glyph k="canva" size={24} /> Archivo · Redimensionar · Portada LinkedIn · 1584 × 396 px
            <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 6, background: t >= 22500 ? "#fff" : "rgba(255,255,255,.2)", color: t >= 22500 ? "#7d2ae8" : "#fff" }}>Compartir › Descargar › PNG</span>
          </div>
          {t < 5500 ? (
            <div style={{ position: "absolute", left: 380, top: 140, width: 440, padding: 22, background: "#fff", borderRadius: 12, boxShadow: "0 12px 40px rgba(0,0,0,.15)", ...rise(inn(t, 800, 400), 8) }}>
              <b>Tamaño personalizado</b>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <span style={{ flex: 1, padding: 10, border: "1px solid #ccc", borderRadius: 6 }}>Ancho: {typed("1584", t, 1800, 8)}</span>
                <span style={{ flex: 1, padding: 10, border: "1px solid #ccc", borderRadius: 6 }}>Alto: {typed("396", t, 2800, 8)}</span>
                <span style={{ padding: 10 }}>px</span>
              </div>
              <span style={{ display: "block", marginTop: 14, padding: 10, borderRadius: 6, background: "#7d2ae8", color: "#fff", textAlign: "center", fontWeight: 700 }}>Crear diseño nuevo</span>
            </div>
          ) : (
            <div style={{ position: "absolute", left: (1200 - W2) / 2, top: 110, width: W2, height: H2, ...rise(inn(t, 5500, 500), 10) }}>
              <div style={{ position: "absolute", inset: 0, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.18)" }}>
                <Banner h={H2} on={text} />
              </div>
              {zones && (
                <>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: W2 * 0.12, background: "repeating-linear-gradient(45deg,rgba(228,70,47,.35) 0 8px,transparent 8px 16px)", opacity: inn(t, 15500, 400) }} />
                  <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: W2 * 0.12, background: "repeating-linear-gradient(45deg,rgba(228,70,47,.35) 0 8px,transparent 8px 16px)", opacity: inn(t, 15500, 400) }} />
                  <div style={{ position: "absolute", left: W2 * 0.04, top: H2 * 0.38, width: W2 * 0.22, height: W2 * 0.22, borderRadius: "50%", background: "rgba(228,70,47,.35)", border: "2px dashed #e4462f", opacity: inn(t, 15500, 400) }} />
                  <div style={{ position: "absolute", left: W2 * 0.32, top: H2 * 0.12, width: W2 * 0.56, height: H2 * 0.76, border: "2px dashed #0f9d8a", borderRadius: 6, opacity: inn(t, 11000, 400) }} />
                </>
              )}
            </div>
          )}
          {zones && (
            <div style={{ position: "absolute", left: 204, top: 340, display: "flex", gap: 22, fontSize: 13.5 }}>
              <span style={{ ...rise(inn(t, 11000, 300), 6) }}>
                <b style={{ color: OK }}>▢ Zona segura</b> · cargo y promesa
              </span>
              <span style={{ ...rise(inn(t, 15500, 300), 6) }}>
                <b style={{ color: BAD }}>● Foto (escritorio)</b>
              </span>
              <span style={{ ...rise(inn(t, 16200, 300), 6) }}>
                <b style={{ color: BAD }}>▨ Recorte en móvil (aprox.)</b>
              </span>
            </div>
          )}
          {zones && (
            <div style={{ position: "absolute", left: 204, top: 380, width: 792, display: "flex", gap: 14, ...rise(inn(t, 10500, 400), 8) }}>
              {[
                ["Capa 1", "plantilla-zonas-seguras-1584x396.png", "Borrar antes de descargar"],
                ["Capa 2", "Fondo y textura", "Sin texto en los laterales"],
                ["Capa 3", "SENIOR PRODUCT DESIGNER · SAAS B2B", "Texto ≥ 40 px"],
              ].map(([a, b, c]) => (
                <div key={a} style={{ flex: 1, padding: 12, borderRadius: 8, background: "#fff", fontSize: 12.5 }}>
                  <b>{a}</b> · {b}
                  <br />
                  <small style={{ color: MUTED }}>{c}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </AppWindow>
      <Toast t={t} at={23000} until={26000} x={980} y={110} tone="ok">
        ✓ portada.png descargada
      </Toast>
    </div>
  );
}

// ── 18 · Destacado, URL e inglés ──────────────────────────
function DestacadoUrl({ t }: SceneProps) {
  const url = t >= 10500;
  const lang = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 760, padding: 20, ...rise(inn(t, 0, 500), 16), ...ring(t < 10500) }}>
        <b style={{ fontSize: 18 }}>Destacado</b>
        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          {[
            ["CASO", "De 9 a 4 pasos: rediseño del alta de clientes", "Enlace · irenesalas.design", "#7a4dd8"],
            ["CV", "Irene Salas · CV (English)", "Documento · PDF", "#0a66c2"],
            ["POST", "Cómo auditamos 140 componentes", "Publicación", "#0f9d8a"],
          ].map(([k, h, s, c], i) => (
            <div key={k} style={{ flex: 1, borderRadius: 8, border: "1px solid #e0dfdc", overflow: "hidden", ...pop(inn(t, 4800 + i * 700, 400)) }}>
              <div style={{ height: 70, background: `${c}22`, display: "grid", placeItems: "center", color: c, fontWeight: 800 }}>{k}</div>
              <div style={{ padding: 10, fontSize: 12.5 }}>
                <b>{h}</b>
                <br />
                <small style={{ color: "#666" }}>{s}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 300, width: 760, padding: 20, opacity: url ? 1 : 0.25, ...rise(inn(t, 10300, 500), 16), ...ring(url && !lang) }}>
        <small style={{ color: MUTED }}>linkedin.com/public-profile/settings</small>
        <b style={{ display: "block", fontSize: 18, marginTop: 4 }}>Editar tu URL personalizada</b>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 4, fontSize: 16 }}>
          <span style={{ color: "#666" }}>www.linkedin.com/in/</span>
          <span style={{ padding: "6px 10px", border: "2px solid #191919", borderRadius: 4, minWidth: 260 }}>
            {url ? (t < 12000 ? "irene-salas-4b8a21907" : typed(CUSTOM_URL.replace("linkedin.com/in/", ""), t, 12300, 14)) : "irene-salas-4b8a21907"}
            {url && !lang && <Caret t={t} />}
          </span>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>De 3 a 100 letras o números, sin espacios ni símbolos.</small>
      </div>
      <div style={{ ...panel, left: 60, top: 500, width: 760, padding: 20, opacity: lang ? 1 : 0.25, ...rise(inn(t, 15800, 500), 16), ...ring(lang) }}>
        <b style={{ fontSize: 16 }}>Añadir perfil en otro idioma</b>
        <div style={{ display: "flex", gap: 12, marginTop: 10, alignItems: "center", fontSize: 14 }}>
          <Tag tone="info">Idioma: English</Tag>
          <span>Titular, Acerca de y experiencia, escritos para quien contrata fuera.</span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 40, width: 370, padding: 0, overflow: "hidden", ...rise(inn(t, 800, 500), 16) }}>
        <ProfileHead compact headline={HEADLINE} />
        <div style={{ padding: "4px 16px 14px", fontSize: 12.5, color: LI, fontWeight: 700 }}>{url && t >= 14000 ? CUSTOM_URL : "linkedin.com/in/irene-salas-4b8a21907"}</div>
      </div>
      <Turn t={t} at={21500} min={6} />
    </div>
  );
}

// ── 19 · Compruébate como un reclutador ───────────────────
function Comprueba({ t }: SceneProps) {
  const q = typed(RECRUITER_BOOLEAN, t, 1500, 38);
  const results = t >= 11000;
  const people = [
    { n: "Marta Ibarra", h: "Senior Product Designer | Design Systems | Fintech", ini: "MI", col: "#00897b" },
    { n: "Pau Rovira", h: "Product Designer · B2B SaaS · Figma, research", ini: "PR", col: "#3949ab" },
    { n: "Irene Salas", h: HEADLINE, ini: "IS", col: "#7a4dd8", me: true },
    { n: "Álex Moreno", h: "Product Design Lead | Design Systems", ini: "AM", col: "#c2185b" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={640} url="linkedin.com/search/results/people" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop
            search={
              <>
                {q}
                {t < 6000 && <Caret t={t} />}
              </>
            }
          />
          <div style={{ display: "flex", gap: 8, padding: "10px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
            <Chip>Personas</Chip>
            <Chip on={t >= 11000}>Ubicaciones: España {t >= 11000 ? "✓" : "▾"}</Chip>
            <Chip on={false}>Empresa actual ▾</Chip>
            <Chip on={false}>Todos los filtros</Chip>
          </div>
          <div style={{ margin: "14px 22px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc" }}>
            {results &&
              people.map((p, i) => (
                <div key={p.n} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 16px", borderBottom: "1px solid #eee", background: p.me && t >= 13000 ? "#fff4dc" : undefined, ...rise(inn(t, 11300 + i * 300, 300), 8) }}>
                  <Avatar p={p} size={44} />
                  <span style={{ flex: 1, minWidth: 0, fontSize: 13.5, lineHeight: 1.35 }}>
                    <b style={{ color: LI }}>{p.n}</b> · 2.º
                    <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.h}</div>
                    <small style={{ color: "#666" }}>España</small>
                  </span>
                  {p.me ? <Tag tone="warn">Tú · puesto 3</Tag> : <Tag tone="mute">Mira su titular</Tag>}
                </div>
              ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 60, width: 270, padding: 18, ...rise(inn(t, 6000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>La sintaxis</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5 }}>
          {[
            ['"…"', "frase exacta"],
            ["AND", "las dos"],
            ["OR", "cualquiera"],
            ["NOT", "excluye"],
            ["( )", "agrupa"],
          ].map(([k, v], i) => (
            <span key={k} style={{ display: "flex", gap: 10, ...rise(inn(t, 6300 + i * 300, 300), 6) }}>
              <code style={{ width: 50, fontWeight: 800, color: LI }}>{k}</code> {v}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Operadores en MAYÚSCULAS.</small>
      </div>
      <Rule t={t} at={17000} until={24000} label="Ojo" style={{ left: 970, bottom: 90, maxWidth: 270 }}>
        Los resultados dependen de tu red. Es orientativo, no un ranking. Ejemplo inventado.
      </Rule>
    </div>
  );
}

// ── 20 · Auditoría con Resume Worded ──────────────────────
function Auditoria({ t }: SceneProps) {
  const score = t < 5000 ? 54 : count(t, 5000, 8000, 54, 81);
  const fixes = [
    ["Titular con el cargo y palabras clave", true],
    ["Aptitudes alineadas con tu rol", true],
    ["URL personalizada", true],
    ["Logros con cifra en cada puesto", false],
    ["Recomendaciones recientes", false],
  ] as const;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="resumeworded.com/linkedin-review" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f6f8fb", color: "#1f2a44", display: "flex", gap: 24, padding: 30 }}>
          <div style={{ width: 340, background: "#fff", borderRadius: 14, padding: 24, textAlign: "center", boxShadow: "0 8px 30px rgba(31,42,68,.08)" }}>
            <Glyph k="rw" size={40} />
            <div style={{ marginTop: 10, fontWeight: 700 }}>Puntuación del perfil</div>
            <svg width="220" height="220" viewBox="0 0 220 220" style={{ display: "block", margin: "10px auto" }} aria-hidden>
              <circle cx="110" cy="110" r="90" fill="none" stroke="#eef1f6" strokeWidth="18" />
              <circle cx="110" cy="110" r="90" fill="none" stroke={score >= 70 ? OK : "#f6ad55"} strokeWidth="18" strokeLinecap="round" strokeDasharray={2 * Math.PI * 90} strokeDashoffset={2 * Math.PI * 90 * (1 - score / 100)} transform="rotate(-90 110 110)" />
              <text x="110" y="126" textAnchor="middle" fontSize="54" fontWeight="800" fill="#1f2a44">
                {score}
              </text>
            </svg>
            <div style={{ fontSize: 13, color: MUTED }}>Línea base: 54 · hoy: {score}</div>
            <small style={{ display: "block", marginTop: 6, color: MUTED }}>Puntuaciones de ejemplo</small>
          </div>
          <div style={{ flex: 1, background: "#fff", borderRadius: 14, padding: 24, boxShadow: "0 8px 30px rgba(31,42,68,.08)" }}>
            <b style={{ fontSize: 18 }}>Qué mejorar</b>
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {fixes.map(([k, ok], i) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 10, background: ok ? "#effaf7" : "#fff8ec", ...rise(inn(t, 9500 + i * 500, 400), 8) }}>
                  <b style={{ color: ok ? OK : "#c27c0e", fontSize: 18 }}>{ok ? "✓" : "!"}</b>
                  <span style={{ flex: 1, fontSize: 15 }}>{k}</span>
                  <Tag tone={ok ? "ok" : "warn"}>{ok ? "Hecho hoy" : "Pendiente"}</Tag>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={15000} until={22000} label="La regla" style={{ left: 820, bottom: 70 }}>
        No persigas el 100: persigue lo que busca tu reclutador.
      </Rule>
    </div>
  );
}

// ── 21 · Medir cada lunes ─────────────────────────────────
function Medir({ t }: SceneProps) {
  const weeks: [string, string, number | null, string][] = [
    ["0", "04/12/2026", 9, "Diseñador gráfico, Estudiante"],
    ["1", "11/12/2026", 21, "Technical Recruiter, Talent Partner"],
    ["2", "18/12/2026", 27, "Talent Acquisition, Head of Design"],
    ["3", "25/12/2026", 24, "Recruiter, Product Manager"],
    ["4", "01/01/2027", null, ""],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={640} url={`${XLS} · Medición`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Medición" cell={t < 10000 ? "D6" : "F8"} formula={t < 10000 ? "=IF(C6=\"\",\"\",(C6-C5)/MAX(C5,1))" : "=IF(COUNT(C5:C8)<4,\"\",AVERAGE(C5:C8))"}>
          <Grid
            t={t}
            at={500}
            every={500}
            numbers
            firstRow={5}
            rowH={46}
            font={12.5}
            hl={t >= 10000 ? [1, 2] : undefined}
            cols={[
              { h: "Sem.", w: 46, align: "center" },
              { h: "Fecha (lunes)", w: 110 },
              { h: "Apariciones", w: 100, align: "right" },
              { h: "Var.", w: 70, align: "right" },
              { h: "Cargos de quienes te buscan", w: 300 },
              { h: "Media 4 sem.", w: 110, align: "right" },
            ]}
            rows={weeks.map(([w, f, n, c], i) => {
              const prev = i > 0 ? weeks[i - 1][2] : null;
              const v = n !== null && prev !== null ? `${Math.round(((n - prev) / Math.max(prev, 1)) * 100)} %` : "";
              return [w, f, <span key="n" style={{ ...inCell, padding: "2px 8px" }}>{n ?? ""}</span>, <span key="v" style={calcCell}>{v}</span>, <span key="c" style={{ color: i > 0 ? OK : MUTED }}>{c}</span>, <span key="m" style={calcCell}>{i === 3 ? "20,3" : ""}</span>];
            })}
          />
          <div style={{ position: "absolute", left: 40, bottom: 20, display: "flex", alignItems: "flex-end", gap: 18, height: 170 }}>
            {weeks.map(([w, , n]) => (
              <div key={w} style={{ textAlign: "center", fontSize: 12 }}>
                <i style={{ display: "block", width: 50, height: ((n ?? 0) / 30) * 140 * inn(t, 5000, 1200), background: w === "0" ? "#9a96ad" : "#107c41", borderRadius: "6px 6px 0 0" }} />
                Sem. {w}
              </div>
            ))}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 60, width: 270, padding: 18, ...rise(inn(t, 10000, 500), 16) }}>
        <b>Qué mirar</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5, lineHeight: 1.4 }}>
          <span>
            <Tag tone="ok">Bien</Tag> aparecen reclutadores entre quienes te buscan.
          </span>
          <span style={{ ...rise(inn(t, 15500, 400), 6) }}>
            <Tag tone="warn">Revisa</Tag> sube el número, pero no hay reclutadores: cargo y aptitudes.
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 970, top: 330, width: 270, padding: "12px 16px", borderRadius: 14, background: "#ffb547", fontWeight: 700, fontSize: 15, ...pop(inn(t, 20000, 500)) }}>Datos de ejemplo del caso inventado. Los tuyos, desde hoy.</div>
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
          4 errores que te sacan <em>de las búsquedas</em>
        </>
      }
      cards={[
        { at: 3500, title: "Cargo creativo", fix: "Título estándar", bad: <span style={{ color: MUTED }}>«Ninja del diseño UX/UI»</span>, good: <b>Product Designer</b> },
        { at: 8500, title: "«Remote» como ubicación", fix: "Tu ciudad real", bad: <span style={{ color: MUTED }}>Ubicación: Remote · Worldwide</span>, good: <span style={{ fontSize: 13.5 }}>Valencia, España · remoto en Open to Work</span> },
        { at: 13500, title: "Relleno de palabras", fix: "En frases + aptitudes", bad: <span style={{ color: MUTED, fontSize: 13 }}>Figma Figma UX UI UX/UI design systems Figma…</span>, good: <span style={{ fontSize: 13.5 }}>«…prototipos en Figma validados con usability testing…»</span> },
        { at: 19000, title: "Open to Work vacío", fix: "5 cargos + remoto", bad: <span style={{ color: MUTED }}>Cargos: —</span>, good: <span style={{ fontSize: 13.5 }}>5 cargos · En remoto · España, UE</span> },
      ]}
    />
  );
}

// ── 23 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Perfil público (incógnito)", body: <span style={{ fontSize: 13 }}>{HEADLINE}</span>, k: "linkedin" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Portada y URL", body: <span>1584 × 396 legible · {CUSTOM_URL}</span>, k: "canva" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Aptitudes y Open to Work", body: <span>5 principales · 31 aptitudes · <Tag tone="ok">Solo reclutadores</Tag></span>, k: "recruiter" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Hoja", body: <span>Cobertura {pct(COVER_AFTER)} · semana 0 apuntada · lunes 9:00 en el calendario</span>, k: "sheets" as GlyphKind },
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
      <Turn t={t} at={19000} min={3} />
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Perfil con cargo estándar, palabras clave y Open to Work para reclutadores"],
        ["El kit", "Hoja, guía de Recruiter, prompts, títulos estándar y portada"],
        ["Checklist", "Línea base, titular, aptitudes, señales, portada, URL y medición"],
      ]}
      next="Tu portfolio de prueba de trabajo, publicado en 45 minutos"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "como-busca": ComoBusca,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "linea-base": LineaBase,
  ofertas: Ofertas,
  cobertura: Cobertura,
  cargo: Cargo,
  titular: Titular,
  aptitudes: Aptitudes,
  principales: Principales,
  acerca: Acerca,
  "open-to-work": OpenToWork,
  senales: Senales,
  portada: Portada,
  "destacado-url": DestacadoUrl,
  comprueba: Comprueba,
  auditoria: Auditoria,
  medir: Medir,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en los challenges de Remote Professional: portada,
//  herramientas, cuentas, kit, «Tu turno», errores y cierre. Viven aquí (y
//  no en kit.tsx) para que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const VIOLET = "#5b4bf5";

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
  | "recruiter"
  | "claude"
  | "chatgpt"
  | "gemini"
  | "canva"
  | "adobe"
  | "figma"
  | "rw"
  | "jobscan"
  | "premium"
  | "sheets"
  | "docs"
  | "framer"
  | "notion"
  | "carrd"
  | "loom"
  | "tella"
  | "vidyard"
  | "cloudflare"
  | "porkbun";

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
      <text x="20" y="20" dy=".36em" textAnchor="middle" fontSize={fs} fontWeight="800" fill={fg} fontFamily="Inter, system-ui, sans-serif">
        {txt}
      </text>,
    );
  switch (k) {
    case "linkedin":
      return letter("#0a66c2", "#fff", "in", 18);
    case "recruiter":
      return tile(
        "#0b3b6f",
        <>
          <circle cx="18" cy="18" r="8" fill="none" stroke="#fff" strokeWidth="3" />
          <path d="M24 24l8 8" stroke="#70b5f9" strokeWidth="3.6" strokeLinecap="round" />
        </>,
      );
    case "claude":
      return tile(
        "#f4e9df",
        <g stroke="#d97757" strokeWidth="3.2" strokeLinecap="round">
          {[0, 45, 90, 135].map((a) => (
            <path key={a} d="M20 9v22" transform={`rotate(${a} 20 20)`} />
          ))}
        </g>,
      );
    case "chatgpt":
      return tile(
        "#10a37f",
        <g fill="none" stroke="#fff" strokeWidth="2.2">
          {[0, 60, 120].map((a) => (
            <ellipse key={a} cx="20" cy="20" rx="10" ry="5" transform={`rotate(${a} 20 20)`} />
          ))}
        </g>,
      );
    case "gemini":
      return tile("#eef2ff", <path d="M20 7c1.2 7 5.8 11.8 13 13-7.2 1.2-11.8 6-13 13-1.2-7-5.8-11.8-13-13 7.2-1.2 11.8-6 13-13z" fill="#5b7cff" />);
    case "canva":
      return tile("#7d2ae8", <path d="M26 15c-1.4-2-3.6-3-6-3-4.6 0-8 3.6-8 8s3.4 8 8 8c2.4 0 4.6-1 6-3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />);
    case "adobe":
      return letter("#ff2e4c", "#fff", "Ae", 15);
    case "figma":
      return tile(
        "#1e1e1e",
        <>
          <circle cx="16" cy="12" r="4" fill="#f24e1e" />
          <circle cx="24" cy="12" r="4" fill="#ff7262" />
          <circle cx="16" cy="20" r="4" fill="#a259ff" />
          <circle cx="24" cy="20" r="4" fill="#1abcfe" />
          <circle cx="16" cy="28" r="4" fill="#0acf83" />
        </>,
      );
    case "rw":
      return letter("#1f2a44", "#5ee0b6", "RW", 15);
    case "jobscan":
      return tile(
        "#e8f3ff",
        <>
          <rect x="10" y="9" width="16" height="22" rx="2" fill="#fff" stroke="#2b6cb0" strokeWidth="2" />
          <path d="M13 15h10M13 19h10M13 23h6" stroke="#2b6cb0" strokeWidth="1.8" />
          <circle cx="27" cy="27" r="5" fill="none" stroke="#f6ad55" strokeWidth="2.6" />
        </>,
      );
    case "premium":
      return tile("#f8c77e", <path d="M10 14h20v14H10z M14 14v-3h12v3" fill="none" stroke="#5c3b00" strokeWidth="2.4" strokeLinejoin="round" />);
    case "sheets":
      return tile(
        "#e7f5ec",
        <>
          <rect x="10" y="8" width="20" height="24" rx="3" fill="#107c41" />
          <path d="M13 15h14M13 20h14M13 25h14M20 12v17" stroke="#fff" strokeWidth="1.6" />
        </>,
      );
    case "docs":
      return tile(
        "#e8f0fe",
        <>
          <rect x="11" y="8" width="18" height="24" rx="3" fill="#2b579a" />
          <path d="M14 15h12M14 19h12M14 23h8" stroke="#fff" strokeWidth="1.6" />
        </>,
      );
    case "framer":
      return tile("#111", <path d="M12 8h16v8H20zM12 16h8l8 8H12zM12 24h8v8z" fill="#fff" />);
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="8" y="8" width="24" height="24" rx="4" fill="#fff" stroke="#111" strokeWidth="2.4" />
          <path d="M15 27V14l10 13V14" fill="none" stroke="#111" strokeWidth="2.6" strokeLinejoin="round" />
        </>,
      );
    case "carrd":
      return tile("#2c3e50", <path d="M12 12h16v16H12z" fill="none" stroke="#5ee0b6" strokeWidth="3" />);
    case "loom":
      return tile(
        "#625df5",
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
          {[0, 45, 90, 135].map((a) => (
            <path key={a} d="M20 8v7M20 25v7" transform={`rotate(${a} 20 20)`} />
          ))}
        </g>,
      );
    case "tella":
      return letter("#ff6b4a", "#fff", "T", 20);
    case "vidyard":
      return tile("#2a9d8f", <path d="M12 12l8 16 8-16" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round" />);
    case "cloudflare":
      return tile("#fff3e8", <path d="M10 27h20a5 5 0 0 0-2-9.6 8 8 0 0 0-15.4 2A4 4 0 0 0 10 27z" fill="#f48120" />);
    case "porkbun":
      return tile("#fde8ef", <circle cx="20" cy="21" r="10" fill="#ef7a9b" />);
  }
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
        <circle cx="150" cy="150" r="120" stroke={`url(#gr-ring-${GRAD})`} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id={`gr-ring-${GRAD}`} x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#c9c2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 8 ? 50 : 60 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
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

/** Una tabla (hoja, lista) cuyas filas entran una a una. */
function Grid({ cols, rows, t, at = 0, every = 110, hl, rowH = 34, font = 12.5, numbers, firstRow = 2, style }: { cols: GridCol[]; rows: ReactNode[][]; t: number; at?: number; every?: number; hl?: number[]; rowH?: number; font?: number; numbers?: boolean; firstRow?: number; style?: CSSProperties }) {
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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

type Opt = { k: GlyphKind; name: string; plan: string };
type Job = { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string };

/** La comparativa: cada trabajo, tres candidatas y la elegida. */
function ToolsCompare({ t, jobs }: { t: number; jobs: Job[] }) {
  const n = jobs.length;
  const w = n > 3 ? 280 : 370;
  const g = n > 3 ? 18 : 25;
  const x0 = (1280 - n * w - (n - 1) * g) / 2;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {n} trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {jobs.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: x0 + ji * (w + g), top: 150, width: w, height: 430, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: n > 3 ? 17 : 19, margin: "4px 0 12px", lineHeight: 1.2, minHeight: 46 }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 11px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 350, 400), 10) }}>
                  <Glyph k={o.k} size={32} />
                  <span style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED, fontSize: 11.5 }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#f6f5fb", fontSize: 13.5, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
    </div>
  );
}

type Account = { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean };

/** «Abre estas pestañas»: cada cuenta se marca al pulsarla. */
function Accounts({ t, rows, note, side }: { t: number; rows: Account[]; note: string; side?: ReactNode }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: side ? 820 : 1160, height: 130 + rows.length * 76, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas {rows.length} pestañas</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: "#0a66c2" }}>{r.url}</code>
                </span>
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, color: MUTED }}>{note}</p>
      </div>
      {side}
      <Cursor t={t} path={rows.flatMap((r, i) => [[r.at - 500, [560, 208 + i * 76]] as const, [r.at, [560, 212 + i * 76]] as const])} clicks={rows.map((r) => r.at)} />
    </div>
  );
}

type KitFile = { ext: string; color: string; file: string; use: string; at: number };

/** El kit de descargables, uno a uno. */
function Kit({ t, files }: { t: number; files: KitFile[] }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>{files.length} archivos</em> que vas a usar hoy
      </h2>
      {files.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 8, color: VIOLET, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** La hoja de cálculo del kit (Excel / Google Sheets). */
function SheetShell({ file, tabs, active, cell, formula, children }: { file: string; tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  const XL = "#107c41";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff", whiteSpace: "nowrap", overflow: "hidden" }}>
        <b>{file}</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos", "Ver"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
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

/** Un chat de Claude dentro de un Proyecto. */
function ClaudeShell({ project, input, children }: { project: string; input: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#29261b", fontSize: 13.5 }}>
      <aside style={{ width: 220, background: "#f0eee6", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#fff", fontWeight: 600 }}>＋ Nuevo chat</span>
        <small style={{ color: "#8a8676", marginTop: 6 }}>Proyectos</small>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#e6e2d6", fontWeight: 700 }}>▣ {project}</span>
        <small style={{ color: "#8a8676", marginTop: 6 }}>Recientes</small>
        {[80, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#dedad0", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 24px", fontWeight: 700, display: "flex", gap: 8 }}>
          {project} <span style={{ color: "#8a8676", fontWeight: 500 }}>· Instrucciones del proyecto activas</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 40px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 40px 16px", padding: "12px 16px", borderRadius: 16, border: "1px solid #dedad0", background: "#fff", minHeight: 46, fontSize: 13, color: "#555", overflow: "hidden", maxHeight: 84 }}>{input}</div>
      </div>
    </div>
  );
}

function Bubble({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 16, background: "#ece9df", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}
