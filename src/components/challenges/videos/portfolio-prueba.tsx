"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASE_SECTIONS, CASE_TITLE, CASE_TLDR, CASE_URL, FRAMER_DNS, LOOM_SCRIPT, PROJECT_INSTRUCTIONS, UTM_EXAMPLE } from "@/lib/challenges/videos/portfolio-prueba";

// ══════════════════════════════════════════════════════════
//  Challenge 26 · Tu portfolio de prueba de trabajo: un caso real publicado
//  en 45 minutos. Versión PRO · 23 escenas. El guion (tiempos y narración)
//  está en lib/challenges/videos/portfolio-prueba.ts: los instantes de aquí
//  van atados a esos subtítulos.
//
//  Caso inventado: Noa Rivas, Customer Success Manager, y una empresa
//  ficticia bajo NDA que se anonimiza como «una SaaS B2B de logística de unas
//  80 personas». El dominio noarivas.com es de ejemplo. Las pantallas de
//  Framer, Loom, Claude y Cloudflare son recreaciones simplificadas con
//  trazo propio, no capturas.
// ══════════════════════════════════════════════════════════

const GRAD = "pf26";
const ACC = "#e0663a";
const DARK = "#141414";
const LOOM = "#625df5";
const CF = "#f48120";
const XLS = "portfolio-caso.xlsx";
const SHEET_TABS = ["Instrucciones", "Elegir proyecto", "Anonimizar", "Rúbrica", "Enlaces"];
const NOA = { ini: "NR", col: ACC };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const METRICS = [
  ["−57 %", "días hasta el primer envío"],
  ["2", "trimestres"],
  ["0", "contrataciones extra"],
] as const;

/** El vídeo de Loom insertado (miniatura con reproductor). */
function LoomEmbed({ w, h, t = 0, playing }: { w: number; h: number; t?: number; playing?: boolean }) {
  const p = playing ? ((t / 1000) % 87) / 87 : 0;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 10, overflow: "hidden", background: "linear-gradient(135deg,#1d1b3a,#3b3577)" }}>
      <div style={{ position: "absolute", left: "8%", top: "12%", width: "62%", height: "70%", borderRadius: 6, background: "#fff", opacity: 0.92, padding: 8 }}>
        <i style={{ display: "block", height: 8, width: "70%", background: "#222", borderRadius: 4 }} />
        <i style={{ display: "block", height: 5, width: "90%", background: "#bbb", borderRadius: 3, marginTop: 6 }} />
        <i style={{ display: "block", height: 5, width: "80%", background: "#bbb", borderRadius: 3, marginTop: 4 }} />
        <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
          {[0, 1, 2].map((i) => (
            <i key={i} style={{ flex: 1, height: h * 0.14, background: i === 0 ? ACC : "#eee", borderRadius: 4 }} />
          ))}
        </div>
      </div>
      <span style={{ position: "absolute", left: 10, bottom: 10, width: h * 0.32, height: h * 0.32, borderRadius: "50%", border: "3px solid #fff", background: ACC, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: h * 0.11 }}>NR</span>
      {!playing && <span style={{ position: "absolute", left: "50%", top: "45%", transform: "translate(-50%,-50%)", width: h * 0.26, height: h * 0.26, borderRadius: "50%", background: LOOM, display: "grid", placeItems: "center", color: "#fff", fontSize: h * 0.1 }}>▶</span>}
      <span style={{ position: "absolute", right: 10, top: 8, padding: "2px 8px", borderRadius: 6, background: "rgba(0,0,0,.5)", color: "#fff", fontSize: 11, fontWeight: 700 }}>1:27</span>
      <i style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${p * 100}%`, background: LOOM }} />
    </div>
  );
}

/** La página publicada del caso (lo que construye el vídeo). */
function CasePage({ built = 1, loom = true, scroll = 0, hl, t = 0, compact, playing }: { built?: number; loom?: boolean; scroll?: number; hl?: string; t?: number; compact?: boolean; playing?: boolean }) {
  const sec = (i: number) => prog(built, 0.25 + i * 0.12, 0.35 + i * 0.12);
  const box = (k: string): CSSProperties => (hl === k ? { boxShadow: "0 0 0 3px #ffb547", borderRadius: 8, background: "#fffaf0" } : {});
  const f = compact ? 0.82 : 1;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fbfaf7", color: DARK, overflow: "hidden", fontSize: 13 * f }}>
      <div style={{ transform: `translateY(${-scroll}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 28px", borderBottom: "1px solid #eee" }}>
          <Avatar p={NOA} size={26} />
          <b>Noa Rivas</b>
          <span style={{ marginLeft: "auto", color: "#666", fontSize: 12 * f }}>Casos · Sobre mí · CV · Contacto</span>
        </div>
        <div style={{ padding: `${18 * f}px 28px 0`, ...box("titular") }}>
          <small style={{ color: ACC, fontWeight: 800, letterSpacing: ".08em" }}>CASO · CUSTOMER SUCCESS</small>
          <h1 style={{ margin: "6px 0 8px", fontSize: 30 * f, lineHeight: 1.1, letterSpacing: "-0.02em", opacity: prog(built, 0, 0.1) }}>{CASE_TITLE}</h1>
          <p style={{ margin: 0, fontSize: 14 * f, lineHeight: 1.45, color: "#333", maxWidth: 640, opacity: prog(built, 0.05, 0.15) }}>{CASE_TLDR}</p>
        </div>
        <div style={{ display: "flex", gap: 10, padding: "14px 28px 0", opacity: prog(built, 0.1, 0.2), ...box("metricas") }}>
          {METRICS.map(([n, k]) => (
            <div key={k} style={{ flex: 1, padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #eee" }}>
              <b style={{ fontSize: 22 * f, color: ACC }}>{n}</b>
              <div style={{ fontSize: 11.5 * f, color: "#555" }}>{k}</div>
            </div>
          ))}
        </div>
        {loom && (
          <div style={{ padding: "14px 28px 0", opacity: prog(built, 0.18, 0.28), ...box("loom") }}>
            <LoomEmbed w={compact ? 380 : 520} h={compact ? 190 : 250} t={t} playing={playing} />
          </div>
        )}
        <div style={{ padding: "8px 28px 30px", display: "grid", gap: 8 }}>
          {CASE_SECTIONS.slice(1).map((s, i) => (
            <div key={s.k} style={{ opacity: sec(i), padding: 6, ...box(s.k) }}>
              <b style={{ fontSize: 15 * f }}>{s.k}</b>
              <p style={{ margin: "3px 0 0", lineHeight: 1.45, color: "#333", maxWidth: 700 }}>{s.ex}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Framer ───────────────────────────────────────────────
function FramerShell({ children, right, layers, crumb = "Caso · onboarding-21-a-9", publishOn }: { children: ReactNode; right?: ReactNode; layers?: string[]; crumb?: string; publishOn?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#1b1b1b", color: "#eee", fontSize: 12.5 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 40, padding: "0 14px", borderBottom: "1px solid #2c2c2c" }}>
        <Glyph k="framer" size={22} />
        <span>Insertar</span>
        <span>Páginas</span>
        <span style={{ color: "#999" }}>{crumb}</span>
        <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 6, background: publishOn ? "#0099ff" : "#333", color: "#fff", fontWeight: 700 }}>Publish</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 40, bottom: 0, width: 190, borderRight: "1px solid #2c2c2c", padding: 12 }}>
        <small style={{ color: "#888" }}>Páginas</small>
        {["Inicio", "/casos/onboarding-21-a-9", "Sobre mí"].map((p, i) => (
          <div key={p} style={{ padding: "6px 8px", marginTop: 4, borderRadius: 5, background: i === 1 ? "#2f2f2f" : undefined, fontWeight: i === 1 ? 700 : 400 }}>
            {p}
          </div>
        ))}
        <small style={{ display: "block", color: "#888", marginTop: 14 }}>Capas</small>
        {(layers ?? ["Navegación", "Titular", "TL;DR", "Métricas", "Vídeo", "Secciones", "Contacto"]).map((l) => (
          <div key={l} style={{ padding: "5px 8px", color: "#ccc" }}>
            ▭ {l}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 190, right: right ? 250 : 0, top: 40, bottom: 0, background: "#242424", overflow: "hidden" }}>{children}</div>
      {right && <div style={{ position: "absolute", right: 0, top: 40, bottom: 0, width: 250, borderLeft: "1px solid #2c2c2c", padding: 14 }}>{right}</div>}
    </div>
  );
}

function FInput({ label, children, on }: { label: string; children: ReactNode; on?: boolean }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <small style={{ color: "#999" }}>{label}</small>
      <div style={{ marginTop: 3, padding: "7px 9px", borderRadius: 6, background: "#2c2c2c", border: `1px solid ${on ? "#0099ff" : "#3a3a3a"}`, minHeight: 30, fontSize: 12, lineHeight: 1.4, color: "#eee", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

/** Una celda de entrada de la hoja (amarilla) o calculada (gris). */
const inCell: CSSProperties = { background: "#fff4dc", padding: "2px 8px" };
const calcCell: CSSProperties = { background: "#f3f2f8", fontWeight: 700, padding: "2px 8px" };

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tu portfolio de prueba de trabajo: un caso real publicado en 45 minutos" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const hl = t < 5500 ? "titular" : t < 11000 ? "loom" : undefined;
  const scroll = t < 11000 ? 0 : Math.min(1, prog(t, 11000, 14500)) * 330;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={40} w={760} h={600} url={CASE_URL} style={rise(inn(t, 0, 600), 30)}>
        <CasePage built={inn(t, 300, 4000)} hl={hl} scroll={scroll} t={t} playing={t >= 6500 && t < 11000} />
      </AppWindow>
      {t < 16300 &&
        [
          { at: 600, k: "Tu dominio", v: "noarivas.com · https", on: t < 5500 },
          { at: 5500, k: "Recorrido en Loom", v: "1:27 · pantalla y cámara", on: t >= 5500 && t < 11000 },
          { at: 11000, k: "7 bloques", v: "Problema · Restricciones · Mi papel · Proceso · Resultado · Qué haría después", on: t >= 11000 },
        ].map((c, i) => (
          <div key={c.k} style={{ ...panel, left: 850, top: 70 + i * 150, width: 370, padding: 18, ...rise(inn(t, c.at, 500), 16), opacity: Math.min(inn(t, c.at, 500), 1 - prog(t, 15600, 16300)), ...ring(c.on) }}>
            <small style={{ color: ACC, fontWeight: 800, letterSpacing: ".08em" }}>0{i + 1}</small>
            <b style={{ display: "block", fontSize: 18, marginTop: 4 }}>{c.k}</b>
            <span style={{ fontSize: 13.5, color: MUTED, lineHeight: 1.4 }}>{c.v}</span>
          </div>
        ))}
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 18, ...rise(inn(t, 16300, 500), 16), ...ring(t >= 16500) }}>
        <b style={{ fontSize: 14 }}>CV · cabecera</b>
        <div style={{ marginTop: 8, fontSize: 13, color: "#3d3950" }}>
          Noa Rivas · Customer Success Manager · Sevilla (CET)
          <br />
          <span style={{ color: "#0a66c2", fontWeight: 700 }}>Caso: {CASE_URL}</span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 220, width: 370, padding: 18, ...rise(inn(t, 17300, 500), 16), ...ring(t >= 16500) }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="linkedin" size={26} />
          <b style={{ fontSize: 14 }}>Destacado</b>
        </div>
        <div style={{ marginTop: 10, borderRadius: 8, border: "1px solid #e0dfdc", overflow: "hidden" }}>
          <div style={{ height: 70, background: "linear-gradient(135deg,#fbe3d8,#fbfaf7)", display: "grid", placeItems: "center", fontWeight: 800, color: ACC }}>De 21 a 9 días</div>
          <div style={{ padding: 8, fontSize: 12 }}>
            <b>{CASE_TITLE}</b>
            <br />
            <small style={{ color: "#666" }}>noarivas.com</small>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 430, width: 370, padding: 18, ...rise(inn(t, 18300, 500), 16), ...ring(t >= 16500) }}>
        <b style={{ fontSize: 14 }}>Candidatura · Portfolio / Website</b>
        <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 6, border: "1px solid #ccc", fontSize: 12.5 }}>https://{CASE_URL}</div>
      </div>
    </div>
  );
}

// ── 03 · Cómo lo lee quien contrata ───────────────────────
function Lectura({ t }: SceneProps) {
  const hl = t < 5000 ? undefined : t < 10500 ? "titular" : t < 15500 ? "Mi papel" : t < 20000 ? "Proceso" : "Qué haría después";
  const scroll = t < 10500 ? 0 : t < 15500 ? prog(t, 10500, 11800) * 420 : 420 + prog(t, 15500, 16800) * 120;
  const marks = [
    { at: 5000, n: "1", k: "Resultado", where: "Titular y primer párrafo" },
    { at: 10500, n: "2", k: "Tu papel", where: "Bloque «Mi papel»" },
    { at: 15500, n: "3", k: "Cómo piensas", where: "Decisiones del proceso y qué harías después" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={640} url={CASE_URL} style={rise(inn(t, 0, 600), 30)}>
        <CasePage loom={false} hl={hl} scroll={scroll} />
        <svg style={{ position: "absolute", inset: 0, pointerEvents: "none" }} width="760" height="600" aria-hidden>
          <path d="M40 60 L700 60 M40 110 L520 110 M40 170 L380 170 M40 260 L300 260 M40 360 L260 360 M40 460 L220 460" stroke={ACC} strokeWidth="3" strokeDasharray="4 8" fill="none" strokeLinecap="round" opacity={0.55 * inn(t, 800, 800)} pathLength={1} />
        </svg>
      </AppWindow>
      {marks.map((m, i) => (
        <div key={m.k} style={{ ...panel, left: 830, top: 90 + i * 150, width: 400, padding: 18, display: "flex", gap: 14, alignItems: "center", ...rise(inn(t, m.at, 500), 16), ...ring(t >= m.at && t < m.at + 5000) }}>
          <b style={{ width: 44, height: 44, borderRadius: "50%", background: ACC, color: "#fff", display: "grid", placeItems: "center", fontSize: 20 }}>{m.n}</b>
          <span>
            <b style={{ fontSize: 17 }}>{m.k}</b>
            <br />
            <span style={{ color: MUTED, fontSize: 14 }}>{m.where}</span>
          </span>
        </div>
      ))}
      <Rule t={t} at={20000} until={24000} label="La regla" style={{ left: 830, bottom: 60 }}>
        Cada bloque empieza por su frase más importante.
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
          job: "Escribir y anonimizar",
          at: 3500,
          pickAt: 6500,
          opts: [
            { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
            { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
            { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
          ],
          reason: "Reglas de anonimización en todos los chats.",
        },
        {
          job: "Vídeo de 60–90 s",
          at: 9000,
          pickAt: 12000,
          opts: [
            { k: "loom", name: "Loom", plan: "Gratis · 25 vídeos · 5 min" },
            { k: "tella", name: "Tella", plan: "7 días · 13 $/mes anual" },
            { k: "vidyard", name: "Vidyard", plan: "Gratis · 5 vídeos/mes" },
          ],
          reason: "Graba, recorta e inserta, gratis.",
        },
        {
          job: "Publicar la página",
          at: 14500,
          pickAt: 17500,
          opts: [
            { k: "framer", name: "Framer", plan: "Gratis · Basic 10 $/mes" },
            { k: "notion", name: "Notion Sites", plan: "Gratis · dominio 8 $/mes" },
            { k: "carrd", name: "Carrd", plan: "Pro Standard 19 $/año" },
          ],
          reason: "Diseño, SEO por página y dominio en minutos.",
        },
        {
          job: "Comprar el dominio",
          at: 20500,
          pickAt: 23000,
          opts: [
            { k: "cloudflare", name: "Cloudflare", plan: "A precio de coste" },
            { k: "porkbun", name: "Porkbun", plan: ".com 11,81 $/año" },
            { k: "framer", name: "Incluido en Framer", plan: "Con plan anual" },
          ],
          reason: "Sin margen, también al renovar.",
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
        { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis · 5 proyectos", at: 3500 },
        { k: "loom", name: "Loom · Starter", url: "loom.com/signup", plan: "Gratis", at: 5800 },
        { k: "framer", name: "Framer", url: "framer.com/signup", plan: "Gratis · dominio desde 10 $/mes", at: 7500, paid: true },
        { k: "cloudflare", name: "Cloudflare Registrar", url: "cloudflare.com/products/registrar", plan: "Precio de coste", at: 12000, paid: true },
      ]}
      side={
        <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 8500, 500)) }}>
          <b style={{ fontSize: 16 }}>¿Sin presupuesto?</b>
          <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Publica gratis en el subdominio de Framer (tunombre.framer.website) o en Notion (notion.site) y conecta el dominio más adelante. El caso es lo que cuenta.</p>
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
        { ext: "XLSX", color: "#107c41", file: XLS, use: "Elegir, anonimizar, rúbrica y UTM. 5 pestañas.", at: 3500 },
        { ext: "DOCX", color: "#2b579a", file: "plantilla-caso-estudio.docx", use: "Los 7 bloques, con ejemplo y en blanco.", at: 8500 },
        { ext: "MD", color: "#3d3950", file: "prompts-caso-claude.md", use: "Instrucciones del proyecto y 6 prompts.", at: 10000 },
        { ext: "MD", color: LOOM, file: "guion-loom-90s.md", use: "5 bloques con tiempos y qué enseñar.", at: 11500 },
        { ext: "MD", color: "#b3261e", file: "anonimizacion-nda.md", use: "5 capas y el correo para pedir permiso.", at: 13000 },
        { ext: "PNG", color: ACC, file: "imagen-social-1200x630.png", use: "La vista previa del enlace, de ejemplo.", at: 14500 },
      ]}
    />
  );
}

// ── 07 · Elegir proyecto ──────────────────────────────────
const CANDIDATES: [string, number[], number][] = [
  ["Onboarding de clientes 21 → 9 días", [5, 5, 5, 3, 4], 4.6],
  ["Migración del centro de ayuda", [4, 3, 3, 4, 5], 3.7],
  ["Encuesta NPS trimestral", [3, 2, 4, 5, 3], 3.3],
];
function Elige({ t }: SceneProps) {
  const crit = ["Relación con el puesto", "Resultado medible", "Tu papel claro", "Riesgo NDA (5 = ninguno)", "Material visual"];
  const weights = ["30 %", "25 %", "20 %", "15 %", "10 %"];
  const win = t >= 13000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url={`${XLS} · Elegir proyecto`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Elegir proyecto" cell={win ? "H4" : "C4"} formula={win ? "=SUMPRODUCT(C4:G4,$C$3:$G$3)" : "5"}>
          <div style={{ padding: "10px 14px", fontSize: 13 }}>
            <b>Rol al que aspiras:</b> <span style={inCell}>Customer Success Manager · SaaS B2B · remoto UE</span>
          </div>
          <Grid
            t={t}
            at={600}
            every={250}
            numbers
            firstRow={3}
            rowH={46}
            font={12.5}
            hl={win ? [1] : undefined}
            cols={[
              { h: "Proyecto", w: 260 },
              ...crit.map((c) => ({ h: c, w: 130, align: "center" as const })),
              { h: "Media", w: 90, align: "center" },
              { h: "Veredicto", w: 110, align: "center" },
            ]}
            rows={[
              [<b key="p">Peso</b>, ...weights.map((w) => <span key={w} style={inCell}>{w}</span>), "", ""],
              ...CANDIDATES.map(([p, s, m], i) => [
                <b key="p">{p}</b>,
                ...s.map((v, j) => <span key={j} style={{ ...inCell, opacity: t >= 6000 + j * 900 ? 1 : 0.25 }}>{t >= 6000 + j * 900 ? v : ""}</span>),
                <span key="m" style={calcCell}>{t >= 12500 ? m.toFixed(1).replace(".", ",") : ""}</span>,
                win ? <Tag key="v" tone={i === 0 ? "ok" : "mute"}>{i === 0 ? "✓ Elegido" : "Otro mes"}</Tag> : "",
              ]),
            ]}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={14500} until={19000} label="Por qué gana" style={{ left: 60, bottom: 80 }}>
        Número antes y después, y lo lideró ella. NDA: se anonimiza.
      </Rule>
      <Turn t={t} at={19000} min={3} />
    </div>
  );
}

// ── 08 · Anonimizar en 5 capas ────────────────────────────
function Anonimiza({ t }: SceneProps) {
  const layers = [
    { at: 5500, k: "Empresa", a: "Rutalia Logistics S.L.", b: "Una SaaS B2B de logística de unas 80 personas" },
    { at: 10500, k: "Clientes y personas", a: "TransGalicia, Marta P. (COO)", b: "Una distribuidora regional · su directora de operaciones" },
    { at: 12500, k: "Herramientas internas", a: "Panel Atlas v2", b: "El panel de clientes" },
    { at: 15500, k: "Capturas", a: "Pantalla real del CRM", b: "Esquema recreado con datos ficticios" },
    { at: 17500, k: "Cifras de negocio", a: "1.240 clientes · 3,2 M€", b: "Más de mil clientes · índice base 100" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 40 }}>
        Anonimizar en <em>5 capas</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 130, width: 1120, display: "grid", gap: 12 }}>
        {layers.map((l, i) => {
          const done = t >= l.at + 1600;
          return (
            <div key={l.k} style={{ ...panel, position: "relative", display: "grid", gridTemplateColumns: "50px 220px 1fr 40px 1fr", alignItems: "center", gap: 10, padding: "14px 18px", ...rise(inn(t, l.at - 400, 500), 14), opacity: t < l.at - 400 ? 0.25 : 1 }}>
              <b style={{ color: ACC, fontSize: 20 }}>0{i + 1}</b>
              <b style={{ fontSize: 16 }}>{l.k}</b>
              <span style={{ color: done ? MUTED : BAD, textDecoration: done ? "line-through" : undefined, fontSize: 15 }}>{l.a}</span>
              <span style={{ color: MUTED, fontSize: 20 }}>→</span>
              <b style={{ color: OK, fontSize: 15, opacity: inn(t, l.at + 1200, 400) }}>{l.b}</b>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 130, fontSize: 11, color: MUTED, transform: "translateY(-22px)" }}>Nombres reales del ejemplo: también inventados.</div>
      <Rule t={t} at={20500} until={26000} label="Antes de publicar" style={{ left: 80, bottom: 40, maxWidth: 560 }}>
        ¿Tu contrato o tu NDA lo prohíben? Pide permiso por escrito o elige otro proyecto.
      </Rule>
    </div>
  );
}

// ── 09 · Anonimizar cifras en la hoja ─────────────────────
function Cifras({ t }: SceneProps) {
  const rows: [string, string, string, string, string, number][] = [
    ["Días hasta el primer envío", "21", "9", '=(C5-B5)/B5', "−57 %", 5000],
    ["Clientes activos", "1.240", "", '=IF(B6>=1000,"Más de "&ROUNDDOWN(B6,-3)/1000&" mil",…)', "Más de mil", 9500],
    ["Ingresos del segmento (índice)", "3,2 M€", "3,9 M€", "=C7/B7*100", "100 → 122", 11000],
    ["Bajas en el primer trimestre", "30 %", "14 %", "=C8-B8", "−16 p. p.", 12500],
  ];
  const active = rows.reduce((a, r, i) => (t >= r[5] ? i : a), -1);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url={`${XLS} · Anonimizar`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Anonimizar" cell={active < 0 ? "B5" : `E${5 + active}`} formula={active < 0 ? "21" : rows[active][3]}>
          <Grid
            t={t}
            at={600}
            every={300}
            numbers
            firstRow={4}
            rowH={52}
            font={13.5}
            hl={active >= 0 ? [active + 1] : undefined}
            cols={[
              { h: "Dato", w: 300 },
              { h: "Antes (real, privado)", w: 180, align: "right" },
              { h: "Después (real, privado)", w: 190, align: "right" },
              { h: "Se publica", w: 250, align: "right" },
            ]}
            rows={[
              ["", "", "", ""],
              ...rows.map((r) => [<b key="a">{r[0]}</b>, <span key="b" style={inCell}>{r[1]}</span>, <span key="c" style={inCell}>{r[2]}</span>, <b key="d" style={{ ...calcCell, color: OK, opacity: t >= r[5] ? 1 : 0 }}>{r[4]}</b>]),
            ]}
          />
          <div style={{ position: "absolute", left: 40, bottom: 30, width: 560, padding: 16, borderRadius: 12, background: "#effaf7", fontSize: 14, lineHeight: 1.45, opacity: inn(t, 14500, 500) }}>
            <b>Se publica:</b> «De 21 a 9 días hasta el primer envío (−57 %), con más de mil clientes activos.»
          </div>
          <div style={{ position: "absolute", right: 40, bottom: 30, width: 420, padding: 16, borderRadius: 12, background: "#fdecea", fontSize: 13.5, lineHeight: 1.45, opacity: inn(t, 3000, 500) }}>
            Las columnas «real» se quedan en tu ordenador. Nunca subas esta hoja con tus cifras al proyecto de Claude.
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={18500} min={5} />
    </div>
  );
}

// ── 10 · La estructura de 7 bloques ───────────────────────
function Estructura({ t }: SceneProps) {
  const at = [4500, 9500, 10800, 12100, 14000, 19000, 20500];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        7 bloques · <em>presupuesto de palabras</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 130, width: 1120, display: "grid", gap: 9 }}>
        {CASE_SECTIONS.map((s, i) => {
          const len = i === 4 ? 1 : i === 0 ? 0.45 : 0.35 + (i % 3) * 0.08;
          return (
            <div key={s.k} style={{ ...panel, position: "relative", display: "grid", gridTemplateColumns: "190px 120px 1fr", alignItems: "center", gap: 14, padding: "11px 16px", ...rise(inn(t, at[i], 500), 12), opacity: t < at[i] ? 0.15 : 1 }}>
              <b style={{ fontSize: 15 }}>{s.k}</b>
              <Tag tone={i === 4 ? "warn" : "info"}>{s.words} pal.</Tag>
              <span style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                <i style={{ flex: "none", display: "block", height: 10, borderRadius: 5, background: i === 4 ? "#ffb547" : ACC, width: 240 * len * inn(t, at[i] + 200, 600) }} />
                <small style={{ color: MUTED, fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.ex}</small>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── 11 · Borrador con Claude ──────────────────────────────
function ClaudeCaso({ t }: SceneProps) {
  const instr = PROJECT_INSTRUCTIONS.split("\n").slice(0, 14);
  const notes = "Notas: el onboarding tardaba ~3 semanas, la gente se iba antes del primer envío. Entrevisté a 12 clientes en Rutalia. Quitamos 4 pasos, plantilla de importación, llamada el día 1…";
  const answer = t >= 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="claude.ai/project · Portfolio" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project="Portfolio" input={t >= 5500 && t < 10000 ? <span>{typed(notes, t, 5800, 48)}<Caret t={t} /></span> : "Responder…"}>
          {t < 5500 ? (
            <div style={{ background: "#fff", border: "1px solid #dedad0", borderRadius: 12, padding: 16, ...rise(inn(t, 1500, 500), 10) }}>
              <b>Instrucciones del proyecto</b>
              <div style={{ marginTop: 8, fontSize: 12, lineHeight: 1.45, color: "#3d3a2f" }}>
                {instr.map((l, i) => (
                  <div key={i} style={{ opacity: inn(t, 1800 + i * 220, 220), minHeight: 6 }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <Bubble>
                <b>Con mis notas en bruto, escribe el caso completo…</b>
                <div style={{ marginTop: 4, color: "#555" }}>{notes.slice(0, 110)}…</div>
              </Bubble>
              {answer && (
                <div style={{ background: "#fff", border: "1px solid #dedad0", borderRadius: 12, padding: "12px 16px", fontSize: 12.5, lineHeight: 1.45, ...rise(inn(t, 10500, 400), 8) }}>
                  {CASE_SECTIONS.slice(0, 5).map((s, i) => (
                    <div key={s.k} style={{ opacity: inn(t, 10800 + i * 500, 300), marginBottom: 4 }}>
                      <b>{s.k}.</b> {i === 2 ? <>Sin presupuesto para herramientas nuevas, <mark style={{ background: "#fff4dc" }}>[plazo del proyecto]</mark> y un equipo de 3 personas.</> : s.ex.slice(0, 120)}
                    </div>
                  ))}
                  {t >= 16000 && (
                    <div style={{ marginTop: 8, padding: 10, borderRadius: 8, background: "#fdecea", ...rise(inn(t, 16000, 400), 6) }}>
                      <b>Datos que podrían identificar a la empresa:</b>
                      <div style={{ textDecoration: t >= 18500 ? "line-through" : undefined }}>1. «Rutalia» en el proceso · 2. «Panel Atlas» en el paso 3</div>
                      {t >= 18500 && <b style={{ color: OK }}>✓ Quitados</b>}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </ClaudeShell>
      </AppWindow>
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── 12 · El guion de Loom ─────────────────────────────────
function GuionLoom({ t }: SceneProps) {
  const total = 90;
  const spans = [10, 15, 30, 20, 15];
  let acc = 0;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        90 segundos · <em>5 bloques</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 140, width: 1120, height: 46, display: "flex", borderRadius: 12, overflow: "hidden" }}>
        {spans.map((s, i) => {
          const x = acc;
          acc += s;
          return (
            <div key={i} style={{ width: `${(s / total) * 100}%`, background: ["#8d7dff", "#5b4bf5", ACC, "#0f9d8a", "#ffb547"][i], color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14, opacity: inn(t, 4500 + i * 700, 400) }}>
              {LOOM_SCRIPT[i].k} · {x}–{x + s} s
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 210, width: 1120, display: "grid", gap: 10 }}>
        {LOOM_SCRIPT.map((l, i) => (
          <div key={l.s} style={{ ...panel, position: "relative", display: "grid", gridTemplateColumns: "100px 120px 1fr", gap: 14, alignItems: "center", padding: "12px 18px", ...rise(inn(t, 5000 + i * 900, 400), 10) }}>
            <b style={{ color: ACC }}>{l.s}</b>
            <b>{l.k}</b>
            <span style={{ fontSize: 15, lineHeight: 1.4 }}>«{l.txt}»</span>
          </div>
        ))}
      </div>
      <Rule t={t} at={10500} until={15000} label="Idioma" style={{ left: 80, bottom: 40 }}>
        En inglés para empresas internacionales. 150–200 palabras.
      </Rule>
      <Rule t={t} at={15500} until={22000} label="Antes de grabar" style={{ left: 80, bottom: 40 }}>
        Léelo una vez en voz alta. Recorta lo que no te salga natural.
      </Rule>
    </div>
  );
}

// ── 13 · Grabar en Loom ───────────────────────────────────
function LoomGraba({ t }: SceneProps) {
  const rec = t >= 5500 && t < 11000;
  const trim = t >= 11000 && t < 15500;
  const share = t >= 15500;
  const secs = rec ? Math.floor((t - 5500) / 1000) * 17 : 87;
  const s = Math.min(secs, 94);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url={share ? "loom.com/share/…" : trim ? "loom.com/edit" : CASE_URL} style={rise(inn(t, 0, 600), 30)}>
        {!trim && !share ? (
          <>
            <CasePage compact scroll={rec ? prog(t, 6000, 11000) * 300 : 0} loom={false} />
            <div style={{ position: "absolute", right: 24, top: 20, width: 260, padding: 14, borderRadius: 14, background: "#fff", color: INK, boxShadow: "0 12px 40px rgba(0,0,0,.2)", fontSize: 13, ...rise(inn(t, 500, 400), 8) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Glyph k="loom" size={24} /> <b>Loom</b>
              </div>
              {[
                ["Modo", "Pantalla y cámara"],
                ["Pantalla", "Pantalla completa"],
                ["Cámara", "FaceTime HD"],
                ["Micrófono", "Micrófono integrado"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${LINE}` }}>
                  <span style={{ color: MUTED }}>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
              <span style={{ display: "block", marginTop: 10, padding: "9px 0", borderRadius: 8, background: rec ? BAD : LOOM, color: "#fff", textAlign: "center", fontWeight: 800 }}>{rec ? `● Grabando 0:${String(s % 60).padStart(2, "0")}` : "Empezar a grabar"}</span>
            </div>
            <span style={{ position: "absolute", left: 24, bottom: 24, width: 110, height: 110, borderRadius: "50%", background: ACC, border: "4px solid #fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 30, boxShadow: "0 10px 30px rgba(0,0,0,.25)", opacity: inn(t, 2500, 400) }}>NR</span>
          </>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "#f6f6fb", color: INK, padding: 26 }}>
            <div style={{ display: "flex", gap: 20 }}>
              <LoomEmbed w={640} h={340} t={t} />
              <div style={{ flex: 1, background: "#fff", borderRadius: 14, padding: 18, boxShadow: "0 8px 30px rgba(0,0,0,.08)" }}>
                {share ? (
                  <div style={{ ...rise(inn(t, 15500, 400), 8) }}>
                    <b style={{ fontSize: 16 }}>Compartir</b>
                    <div style={{ marginTop: 12, padding: 10, borderRadius: 8, border: `2px solid ${OK}`, fontSize: 13.5 }}>
                      <b>Cualquiera con el enlace puede ver</b>
                      <br />
                      <small style={{ color: MUTED }}>Sin cuenta de Loom</small>
                    </div>
                    <span style={{ display: "block", marginTop: 12, padding: "9px 0", borderRadius: 8, background: LOOM, color: "#fff", textAlign: "center", fontWeight: 800 }}>Copiar enlace</span>
                  </div>
                ) : (
                  <>
                    <b style={{ fontSize: 16 }}>Editar › Recortar</b>
                    <p style={{ color: MUTED, fontSize: 13 }}>Quita los segundos del principio y del final.</p>
                    <b style={{ fontSize: 34, color: LOOM }}>{count(t, 11500, 13500, 94, 87)} s</b>
                  </>
                )}
              </div>
            </div>
            <div style={{ position: "relative", marginTop: 22, height: 54, borderRadius: 10, background: "#e7e6f3" }}>
              {Array.from({ length: 60 }, (_, i) => (
                <i key={i} style={{ position: "absolute", left: 10 + i * 18, top: 27 - (6 + ((i * 37) % 17)), width: 6, height: 12 + ((i * 37) % 17) * 2, borderRadius: 3, background: "#b9b4e8" }} />
              ))}
              <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${4 * inn(t, 11800, 600)}%`, background: "rgba(228,70,47,.35)", borderRight: `3px solid ${BAD}` }} />
              <i style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${4 * inn(t, 12400, 600)}%`, background: "rgba(228,70,47,.35)", borderLeft: `3px solid ${BAD}` }} />
            </div>
          </div>
        )}
      </AppWindow>
      <Toast t={t} at={17500} until={22000} x={900} y={560} tone="ok">
        ✓ Enlace copiado
      </Toast>
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 14 · Framer: la página ────────────────────────────────
function FramerPagina({ t }: SceneProps) {
  const modal = t < 5000;
  const slug = typed("/casos/onboarding-21-a-9", t, 6000, 14);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="framer.com/projects/noa-rivas" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell
          layers={t < 11000 ? ["Navegación"] : t < 16500 ? ["Navegación", "Titular", "TL;DR"] : ["Navegación", "Titular", "TL;DR", "Métricas"]}
          right={
            <div>
              <b>Página</b>
              <FInput label="Ruta" on={t >= 5000 && t < 11000}>
                {t < 6000 ? "/nueva-pagina" : slug}
                {t >= 6000 && t < 11000 && <Caret t={t} />}
              </FInput>
              <FInput label="Título de la página">{t >= 11000 ? CASE_TITLE : "Nueva página"}</FInput>
            </div>
          }
        >
          {modal ? (
            <div style={{ position: "absolute", left: 60, top: 60, right: 60, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, ...rise(inn(t, 600, 400), 10) }}>
              {["En blanco", "Portfolio · minimal", "Portfolio · casos"].map((x, i) => (
                <div key={x} style={{ height: 200, borderRadius: 10, background: "#2f2f2f", border: `2px solid ${i === 0 && t > 3000 ? "#0099ff" : "#3a3a3a"}`, padding: 12, color: "#ddd" }}>
                  <div style={{ height: 130, borderRadius: 6, background: i === 0 ? "#3a3a3a" : "linear-gradient(#fbfaf7,#eee)" }} />
                  <div style={{ marginTop: 10, fontWeight: 700 }}>{x}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ position: "absolute", left: 40, top: 24, width: 640, height: 520, borderRadius: 6, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
              <CasePage built={t < 11000 ? 0.02 : t < 16500 ? 0.17 : 0.2} loom={false} hl={t >= 11000 && t < 16500 ? "titular" : t >= 16500 ? "metricas" : undefined} />
            </div>
          )}
        </FramerShell>
      </AppWindow>
      <Rule t={t} at={11500} until={16000} label="Sin scroll" style={{ left: 60, bottom: 60 }}>
        Titular y resumen: lo primero que se ve.
      </Rule>
    </div>
  );
}

// ── 15 · Framer: vídeo y bloques ──────────────────────────
function FramerBloques({ t }: SceneProps) {
  const url = typed("https://www.loom.com/share/…", t, 1500, 22);
  const embedded = t >= 5500;
  const built = embedded ? 0.28 + prog(t, 10000, 15000) * 0.72 : 0.2;
  const scroll = t < 10000 ? 0 : prog(t, 10000, 20000) * 420;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="framer.com/projects/noa-rivas" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell
          right={
            <div>
              <b>{t < 10000 ? "Embed" : t < 15500 ? "Texto" : "Imagen"}</b>
              {t < 10000 ? (
                <FInput label="URL" on={!embedded}>
                  {url}
                  {!embedded && <Caret t={t} />}
                </FInput>
              ) : t < 15500 ? (
                <FInput label="Contenido">Pega el bloque del borrador. Título corto por bloque.</FInput>
              ) : (
                <>
                  <FInput label="Imagen" on>
                    proceso-antes-despues.png
                  </FInput>
                  <small style={{ color: "#f6ad55" }}>Recreada con datos ficticios</small>
                </>
              )}
            </div>
          }
        >
          <div style={{ position: "absolute", left: 40, top: 24, width: 640, height: 520, borderRadius: 6, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
            <CasePage built={built} loom={embedded} scroll={scroll} hl={t < 10000 && embedded ? "loom" : t >= 10000 && t < 15500 ? "Proceso" : undefined} />
            {t >= 15500 && (
              <div style={{ position: "absolute", left: 40, top: 160, width: 560, padding: 14, borderRadius: 10, background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,.15)", color: DARK, ...rise(inn(t, 15500, 400), 10) }}>
                <b style={{ fontSize: 13 }}>Proceso · antes y después (esquema recreado)</b>
                <div style={{ display: "flex", gap: 5, marginTop: 10, alignItems: "center" }}>
                  {Array.from({ length: 9 }, (_, i) => (
                    <i key={i} style={{ flex: 1, height: 18, borderRadius: 4, background: "#f1c9b8" }} />
                  ))}
                  <b style={{ fontSize: 12, marginLeft: 6 }}>9 pasos</b>
                </div>
                <div style={{ display: "flex", gap: 5, marginTop: 6, alignItems: "center" }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <i key={i} style={{ width: 50, height: 18, borderRadius: 4, background: ACC }} />
                  ))}
                  <b style={{ fontSize: 12, marginLeft: 6 }}>5 pasos</b>
                </div>
              </div>
            )}
            {t >= 20500 && (
              <div style={{ position: "absolute", left: 40, bottom: 20, width: 560, padding: 12, borderRadius: 10, background: DARK, color: "#fff", fontSize: 13, ...rise(inn(t, 20500, 400), 8) }}>
                ¿Hablamos? noa@noarivas.com · linkedin.com/in/noa-rivas-cs
              </div>
            )}
          </div>
        </FramerShell>
      </AppWindow>
    </div>
  );
}

// ── 16 · Framer: SEO, imagen social y publicar ────────────
function FramerSeo({ t }: SceneProps) {
  const pub = t >= 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={640} url="framer.com/projects/noa-rivas · Page Settings" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell publishOn={pub}>
          <div style={{ position: "absolute", left: 30, top: 24, right: 30, padding: 18, borderRadius: 10, background: "#2a2a2a" }}>
            <b style={{ fontSize: 15 }}>Page Settings · SEO</b>
            <div style={{ marginTop: 12 }}>
              <FInput label="Title" on={t < 2500}>
                {typed(`${CASE_TITLE} · Noa Rivas`, t, 600, 40)}
              </FInput>
              <FInput label="Description" on={t >= 2500 && t < 4500}>
                {typed("Cómo rediseñé el onboarding de una SaaS B2B de logística: de 21 a 9 días hasta el primer envío.", t, 2400, 50)}
              </FInput>
              <FInput label="Social image · 1200 × 630" on={t >= 4500 && t < 10000}>
                {t >= 5500 ? "imagen-social-1200x630.png ✓" : "Subir imagen…"}
              </FInput>
            </div>
          </div>
          {pub && (
            <div style={{ position: "absolute", right: 30, top: 0, width: 290, padding: 14, borderRadius: 10, background: "#2a2a2a", border: "1px solid #3a3a3a", ...rise(inn(t, 10500, 400), 8) }}>
              <b>Publish</b>
              <div style={{ marginTop: 8, color: "#7ee2b8" }}>✓ noa-rivas.framer.website</div>
              <small style={{ color: "#999" }}>Actualizado hace unos segundos</small>
            </div>
          )}
        </FramerShell>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 80, width: 400, overflow: "hidden", ...rise(inn(t, 4500, 500), 16) }}>
        <div style={{ padding: "10px 14px", fontSize: 12.5, color: MUTED }}>Así sale al pegar el enlace</div>
        <div style={{ height: 210, background: "linear-gradient(135deg,#fbe3d8,#fbfaf7)", display: "grid", placeItems: "center", textAlign: "center", padding: 20 }}>
          <div>
            <small style={{ color: ACC, fontWeight: 800, letterSpacing: ".08em" }}>CASO · CUSTOMER SUCCESS</small>
            <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.1, marginTop: 6 }}>De 21 a 9 días</div>
            <div style={{ fontSize: 13, color: "#555", marginTop: 6 }}>Onboarding de clientes · Noa Rivas</div>
          </div>
        </div>
        <div style={{ padding: "10px 14px", fontSize: 13 }}>
          <b>{CASE_TITLE} · Noa Rivas</b>
          <br />
          <small style={{ color: MUTED }}>noarivas.com</small>
        </div>
      </div>
      <Toast t={t} at={11000} until={15000} x={860} y={440} tone="ok">
        ✓ Publicado en noa-rivas.framer.website
      </Toast>
      <Turn t={t} at={15000} min={6} />
    </div>
  );
}

// ── 17 · El dominio ───────────────────────────────────────
function Dominio({ t }: SceneProps) {
  const framer = t >= 5500 && t < 16000;
  const dns = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      {!framer && !dns && (
        <AppWindow x={40} y={30} w={1200} h={640} url="dash.cloudflare.com · Registrar" style={rise(inn(t, 0, 600), 30)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 30 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k="cloudflare" size={30} /> <b style={{ fontSize: 18 }}>Registrar · Registrar dominios</b>
            </div>
            <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 8, border: "2px solid #0051c3", fontSize: 16 }}>
              {typed("noarivas", t, 800, 10)}
              <Caret t={t} />
            </div>
            <div style={{ marginTop: 16, display: "grid", gap: 8 }}>
              {[
                ["noarivas.com", "Disponible", true],
                ["noarivas.es", "Disponible", false],
                ["noarivas.dev", "Disponible", false],
              ].map(([d, s, main], i) => (
                <div key={d as string} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 8, background: main ? "#fff7ef" : "#f7f7f9", ...rise(inn(t, 2200 + i * 300, 300), 6) }}>
                  <b style={{ flex: 1, fontSize: 15 }}>{d}</b>
                  <Tag tone="ok">{s}</Tag>
                  <span style={{ color: MUTED, fontSize: 13 }}>Precio de coste · renovación igual</span>
                  <span style={{ padding: "6px 14px", borderRadius: 6, background: main ? CF : "#e6e6ea", color: main ? "#fff" : INK, fontWeight: 700 }}>Comprar</span>
                </div>
              ))}
            </div>
            <small style={{ display: "block", marginTop: 14, color: MUTED }}>Dominio de ejemplo. El precio exacto lo marca cada extensión y se ve al comprar.</small>
          </div>
        </AppWindow>
      )}
      {framer && (
        <AppWindow x={40} y={30} w={1200} h={640} url="framer.com · Site Settings › Domains" dark style={rise(inn(t, 5500, 500), 20)}>
          <FramerShell>
            <div style={{ position: "absolute", left: 40, top: 24, right: 40, padding: 20, borderRadius: 10, background: "#2a2a2a" }}>
              <b style={{ fontSize: 16 }}>Domains</b>
              <div style={{ marginTop: 10, color: "#aaa" }}>noa-rivas.framer.website · Gratis</div>
              <div style={{ marginTop: 14, padding: 12, borderRadius: 8, border: "1px solid #0099ff" }}>
                <b>Connect a domain you own</b> <Tag tone="warn">Plan de pago</Tag>
                <div style={{ marginTop: 8, padding: "6px 10px", background: "#333", borderRadius: 6 }}>noarivas.com</div>
              </div>
              {t >= 11000 && (
                <div style={{ marginTop: 14, ...rise(inn(t, 11000, 400), 8) }}>
                  <b>Añade estos registros en tu proveedor</b>
                  <div style={{ marginTop: 8, display: "grid", gap: 6, fontFamily: "ui-monospace, Menlo, monospace" }}>
                    {FRAMER_DNS.map((r, i) => (
                      <div key={i} style={{ display: "grid", gridTemplateColumns: "90px 80px 1fr", padding: "8px 12px", borderRadius: 6, background: "#333", ...rise(inn(t, 11300 + i * 300, 300), 6) }}>
                        <b style={{ color: "#7ee2b8" }}>{r.type}</b>
                        <span>{r.name}</span>
                        <span>{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </FramerShell>
        </AppWindow>
      )}
      {dns && (
        <AppWindow x={40} y={30} w={1200} h={640} url="dash.cloudflare.com · noarivas.com › DNS › Registros" style={rise(inn(t, 16000, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 24 }}>
            <b style={{ fontSize: 18 }}>Registros DNS</b>
            <Grid
              t={t}
              at={16300}
              every={350}
              rowH={46}
              font={13.5}
              style={{ marginTop: 14 }}
              cols={[
                { h: "Tipo", w: 110 },
                { h: "Nombre", w: 140 },
                { h: "Contenido", w: 320 },
                { h: "Estado del proxy", w: 260 },
                { h: "", w: 140 },
              ]}
              rows={[
                ...FRAMER_DNS.map((r) => [<b key="t">{r.type}</b>, r.name, <code key="c">{r.value}</code>, <span key="p" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><i style={{ width: 16, height: 16, borderRadius: "50%", background: "#9aa0a6" }} />Solo DNS</span>, <Tag key="o" tone="ok">Añadido</Tag>]),
                [<b key="t" style={{ textDecoration: t >= 19500 ? "line-through" : undefined }}>AAAA</b>, "@", <code key="c" style={{ textDecoration: t >= 19500 ? "line-through" : undefined }}>2606:4700::…</code>, "Redirigido mediante proxy", <Tag key="o" tone="bad">{t >= 19500 ? "Eliminado" : "Borrar"}</Tag>],
              ]}
            />
            <div style={{ marginTop: 20, padding: 14, borderRadius: 10, background: "#fff7ef", fontSize: 14, opacity: inn(t, 21000, 400) }}>
              La propagación puede tardar hasta 48 h. Framer marca el dominio como activo y crea el certificado https.
            </div>
          </div>
        </AppWindow>
      )}
    </div>
  );
}

// ── 18 · Enlázalo ─────────────────────────────────────────
function Enlaza({ t }: SceneProps) {
  const spots = [
    { at: 4500, k: "CV · cabecera", body: <>Noa Rivas · Customer Success Manager · Sevilla (CET)<br /><b style={{ color: "#0a66c2" }}>Caso: {CASE_URL}</b></> },
    { at: 7000, k: "LinkedIn · Destacado", body: <>Añadir › Añadir un enlace › {CASE_URL}</> },
    { at: 10000, k: "Candidatura · Portfolio", body: <>Campo «Portfolio / Website»: https://{CASE_URL}</> },
    { at: 12000, k: "Carta · primera línea", body: <>«Así reduje el onboarding de 21 a 9 días: {CASE_URL}»</> },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {spots.map((s, i) => (
        <div key={s.k} style={{ ...panel, left: 60 + (i % 2) * 590, top: 50 + Math.floor(i / 2) * 170, width: 560, height: 140, padding: 20, ...rise(inn(t, s.at, 500), 16), ...ring(t >= s.at && t < s.at + 2800) }}>
          <b style={{ fontSize: 16 }}>{s.k}</b>
          <div style={{ marginTop: 10, fontSize: 14.5, lineHeight: 1.5, color: "#3d3950" }}>{s.body}</div>
        </div>
      ))}
      <div style={{ ...panel, left: 60, top: 400, width: 1150, height: 250, overflow: "hidden", ...rise(inn(t, 15000, 500), 16) }}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Enlaces" cell="D5" formula={'=$B$2&"?utm_source="&B5&"&utm_medium="&C5&"&utm_campaign="&$B$3'}>
          <Grid
            t={t}
            at={15300}
            every={250}
            rowH={30}
            font={12}
            cols={[
              { h: "Canal", w: 120 },
              { h: "utm_source", w: 120 },
              { h: "utm_medium", w: 120 },
              { h: "URL para pegar", w: 760 },
            ]}
            rows={[
              ["LinkedIn", "linkedin", "featured", <span key="u" style={calcCell}>{UTM_EXAMPLE}</span>],
              ["CV", "cv", "pdf", <span key="u" style={calcCell}>{UTM_EXAMPLE.replace("linkedin&utm_medium=featured", "cv&utm_medium=pdf")}</span>],
              ["Candidatura", "candidatura", "formulario", <span key="u" style={calcCell}>{UTM_EXAMPLE.replace("linkedin&utm_medium=featured", "candidatura&utm_medium=formulario")}</span>],
            ]}
          />
        </SheetShell>
      </div>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 19 · Rúbrica ──────────────────────────────────────────
const RUBRIC: [string, number][] = [
  ["Resultado en el titular", 2],
  ["TL;DR de 30–40 palabras", 2],
  ["Problema con impacto de negocio", 2],
  ["Restricciones reales", 1],
  ["Tu papel separado del equipo", 2],
  ["Decisiones en el proceso", 2],
  ["Resultado medido y cómo se midió", 1],
  ["Qué harías después", 1],
  ["Anonimizado (5 capas)", 2],
  ["Vídeo ≤ 90 s y móvil legible", 1],
];
function Rubrica({ t }: SceneProps) {
  const shown = RUBRIC.filter((_, i) => t >= 1500 + i * 700).length;
  const total = RUBRIC.slice(0, shown).reduce((a, r) => a + r[1], 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={640} url={`${XLS} · Rúbrica`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={XLS} tabs={SHEET_TABS} active="Rúbrica" cell="B15" formula={'=SUM(B4:B13)&" / 20"'}>
          <Grid
            t={t}
            at={1500}
            every={700}
            numbers
            firstRow={4}
            rowH={40}
            font={13}
            hl={t >= 10500 ? [6] : undefined}
            cols={[
              { h: "Criterio", w: 380 },
              { h: "0–2", w: 90, align: "center" },
              { h: "Nota", w: 230 },
            ]}
            rows={RUBRIC.map(([k, v], i) => [k, <span key="v" style={inCell}>{v}</span>, i === 6 ? <span key="n" style={{ color: BAD }}>Di cómo se midió (CRM, todas las altas)</span> : ""])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 90, width: 340, padding: 24, textAlign: "center", ...rise(inn(t, 9500, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>PUNTUACIÓN</small>
        <div style={{ fontSize: 72, fontWeight: 800, color: total >= 14 ? OK : "#e08a00", lineHeight: 1.1 }}>{total}</div>
        <div style={{ color: MUTED }}>de 20</div>
        <div style={{ marginTop: 14, ...pop(inn(t, 15000, 500)) }}>
          <Tag tone="ok">≥ 14: listo para enviar</Tag>
          <br />
          <Tag tone="bad" style={{ marginTop: 6 }}>&lt; 14: revísalo antes</Tag>
        </div>
      </div>
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que hacen que <em>nadie lo lea</em>
        </>
      }
      cards={[
        { at: 3500, title: "Lista de tareas", fix: "Resultado en el titular", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Proyecto de onboarding 2025: tareas y responsabilidades»</span>, good: <b>De 21 a 9 días</b> },
        { at: 8500, title: "Romper el NDA", fix: "Las 5 capas", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Captura real del CRM con nombres de clientes</span>, good: <span style={{ fontSize: 13.5 }}>Esquema recreado · «una SaaS B2B de logística»</span> },
        { at: 13500, title: "Vídeo de 6 minutos", fix: "90 segundos", bad: <b style={{ fontSize: 38, color: BAD }}>6:12</b>, good: <b style={{ fontSize: 38, color: OK }}>1:27</b> },
        { at: 19000, title: "Enlace escondido", fix: "Dominio en CV y LinkedIn", bad: <span style={{ color: MUTED, fontSize: 13 }}>drive.google.com/file/d/1x…/view (sin permisos)</span>, good: <span style={{ fontSize: 13.5 }}>{CASE_URL}</span> },
      ]}
    />
  );
}

// ── 21 · El siguiente caso ────────────────────────────────
function Siguiente({ t }: SceneProps) {
  const months = [
    ["Diciembre", CASE_TITLE, true],
    ["Enero", "Migración del centro de ayuda: −35 % de tickets repetidos", false],
    ["Febrero", "Plan de renovación de cuentas en riesgo", false],
  ] as const;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        Un caso <em>al mes</em>
      </h2>
      {months.map(([m, k, done], i) => (
        <div key={m} style={{ ...panel, left: 110 + i * 360, top: 170, width: 330, height: 200, padding: 22, ...rise(inn(t, 1000 + i * 1500, 500), 16) }}>
          <small style={{ color: ACC, fontWeight: 800, letterSpacing: ".08em" }}>{m.toUpperCase()}</small>
          <b style={{ display: "block", fontSize: 18, marginTop: 8, lineHeight: 1.25 }}>{k}</b>
          <div style={{ marginTop: 14 }}>{done ? <Tag tone="ok">✓ Publicado</Tag> : <Tag tone="mute">Siguiente · ejemplo</Tag>}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 110, top: 420, width: 1050, padding: "18px 24px", borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", fontSize: 18, lineHeight: 1.5, ...rise(inn(t, 10000, 500), 16) }}>
        <b>En la entrevista:</b> «¿Me cuentas un logro?» → «Te lo enseño: tengo el caso publicado» y compartes pantalla.
      </div>
    </div>
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, title: "Móvil e incógnito", body: "Titular legible sin zoom · textos completos", k: "framer" as GlyphKind },
    { at: 5000, title: "Vídeo y https", body: "El Loom se reproduce · candado · noarivas.com responde", k: "loom" as GlyphKind },
    { at: 10000, title: "Vista previa en LinkedIn", body: "Sale la imagen social · si no, linkedin.com/post-inspector", k: "linkedin" as GlyphKind },
    { at: 15000, title: "Rúbrica y envío", body: "16 / 20 · enlazado en la próxima candidatura", k: "sheets" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 60, width: 300, height: 600, borderRadius: 36, background: DARK, padding: 12, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", background: "#fbfaf7" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 600, height: 1200, transform: "scale(0.46)", transformOrigin: "0 0" }}>
            <CasePage t={t} playing={t >= 5000 && t < 10000} scroll={t >= 10000 ? 260 : 0} />
          </div>
        </div>
      </div>
      {checks.map((c, i) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: 400, top: 60 + i * 150, width: 820, height: 130, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 12, fontSize: 15, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={17500} min={3} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Un caso real anonimizado, con vídeo y en tu dominio"],
        ["El kit", "Hoja, plantilla, prompts, guion de Loom y guía de NDA"],
        ["Checklist", "Anonimizar, 7 bloques, Loom, Framer, dominio y enlaces"],
      ]}
      next="El mercado oculto: ofertas remotas que no ves en LinkedIn"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  lectura: Lectura,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  elige: Elige,
  anonimiza: Anonimiza,
  cifras: Cifras,
  estructura: Estructura,
  "claude-caso": ClaudeCaso,
  "guion-loom": GuionLoom,
  "loom-graba": LoomGraba,
  "framer-pagina": FramerPagina,
  "framer-bloques": FramerBloques,
  "framer-seo": FramerSeo,
  dominio: Dominio,
  enlaza: Enlaza,
  rubrica: Rubrica,
  errores: Errores,
  siguiente: Siguiente,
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
