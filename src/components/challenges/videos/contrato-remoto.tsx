"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASE, CLAUSES, EMAIL_TEMPLATE, PROJECT_INSTRUCTIONS, type Clause, type Light } from "@/lib/challenges/videos/contrato-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 37 · Lee tu contrato remoto con IA
//  Versión PRO · 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/contrato-remoto.ts: los instantes de aquí van atados
//  a esos subtítulos.
//
//  Caso INVENTADO: Irene Sanz y «Lumora Health Inc.». Las cláusulas, los
//  números y las fechas son los mismos del kit
//  (scripts/challenges/contrato-remoto/build.py).
//
//  Las piezas comunes del final (portada, herramientas, kit, «Tu turno»,
//  errores, cierre, hoja de cálculo, iconos…) se exportan: las usa también
//  el challenge 38 (cobra-multidivisa.tsx), de la misma línea y autor.
// ══════════════════════════════════════════════════════════

const DEEL = "#15357a";
const CLAUDE = "#d97757";
const CLAUDE_BG = "#faf9f5";
const DRAFT = "#2563eb";

const LIGHT: Record<Light, { bg: string; fg: string; dot: string; label: string }> = {
  rojo: { bg: "#fdecea", fg: "#b3261e", dot: "#e4462f", label: "Rojo" },
  ambar: { bg: "#fff4dc", fg: "#8a5a00", dot: "#f2a516", label: "Ámbar" },
  verde: { bg: "#e7f6f3", fg: "#0b7a6b", dot: "#0f9d8a", label: "Verde" },
};

const IRENE = { ini: "IS", col: "#7c4dff" };
const clause = (k: string) => CLAUSES.find((c) => c.key === k) as Clause;

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

function Dot({ l, size = 12 }: { l: Light; size?: number }) {
  return <i style={{ display: "inline-block", flex: "none", width: size, height: size, borderRadius: "50%", background: LIGHT[l].dot }} />;
}

function LightTag({ l, style }: { l: Light; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, background: LIGHT[l].bg, color: LIGHT[l].fg, fontWeight: 800, fontSize: 12, whiteSpace: "nowrap", ...style }}>
      <Dot l={l} size={9} /> {LIGHT[l].label}
    </span>
  );
}

// ── Claude ───────────────────────────────────────────────
function ClaudeShell({ children, input, project, crumb }: { children: ReactNode; input?: ReactNode; project?: boolean; crumb?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: CLAUDE_BG, color: "#1f1e1d", fontSize: 14 }}>
      <aside style={{ width: 210, background: "#f2f0e8", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13, borderRight: "1px solid #e6e2d6" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#e9e5d8", fontWeight: 600 }}>＋ Nuevo chat</span>
        <span style={{ padding: "6px 10px", color: "#555" }}>Chats</span>
        <span style={{ padding: "6px 10px", borderRadius: 8, background: project ? "#e9e5d8" : undefined, fontWeight: project ? 700 : 400 }}>Proyectos</span>
        {project && <span style={{ padding: "5px 10px 5px 22px", color: CLAUDE, fontWeight: 700 }}>▣ Contratos remotos</span>}
        <small style={{ color: "#8a877c", marginTop: 8 }}>Recientes</small>
        {[80, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", height: 8, width: `${w}%`, borderRadius: 4, background: "#e2ded1", margin: "3px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "11px 22px", fontWeight: 600, color: "#5e5d59", fontSize: 13 }}>{crumb ?? (project ? "Proyectos › Contratos remotos" : "Nuevo chat")}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 34px", display: "grid", alignContent: "start", gap: 10 }}>{children}</div>
        {input !== undefined && (
          <div style={{ margin: "0 34px 14px", padding: "12px 16px", borderRadius: 16, border: "1px solid #ddd8c9", background: "#fff", minHeight: 44, fontSize: 13, color: "#555", overflow: "hidden", maxHeight: 86 }}>{input}</div>
        )}
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#ece9df", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}

function Chip({ ext, color, name }: { ext: string; color: string; name: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 10, background: "#fff", border: "1px solid #ddd8c9", fontSize: 12 }}>
      <FileIcon ext={ext} color={color} size={20} />
      {name}
    </span>
  );
}

// ── El contrato de ejemplo (Word / PDF) ──────────────────
function ContractPage({ children, title = "INDEPENDENT CONTRACTOR AGREEMENT", sub, style }: { children: ReactNode; title?: string; sub?: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", background: "#fff", color: "#222", fontFamily: "Georgia, 'Times New Roman', serif", boxShadow: "0 24px 60px rgba(41,29,112,.18)", borderRadius: 6, padding: "26px 34px", overflow: "hidden", ...style }}>
      <div style={{ textAlign: "center", fontWeight: 700, letterSpacing: ".06em", fontSize: 15 }}>{title}</div>
      <div style={{ textAlign: "center", fontSize: 11, color: "#666", margin: "4px 0 14px", fontFamily: "Inter, system-ui, sans-serif" }}>{sub ?? "Lumora Health Inc. (Delaware) · [CONTRACTOR] · EJEMPLO INVENTADO"}</div>
      {children}
    </div>
  );
}

/** Un párrafo del contrato que se subraya en `at` (resaltado que crece). */
function Para({ t, n, title, text, at, l, strike, size = 13 }: { t: number; n: number | string; title: string; text: string; at?: number; l?: Light; strike?: { from: string; at: number }; size?: number }) {
  const p = at !== undefined ? prog(t, at, at + 900) : 0;
  const col = l ? LIGHT[l].dot : "#ffb547";
  const parts = strike ? text.split(strike.from) : [text];
  const sp = strike ? prog(t, strike.at, strike.at + 700) : 0;
  return (
    <p style={{ margin: "0 0 10px", fontSize: size, lineHeight: 1.55 }}>
      <b>
        {n}. {title}.
      </b>{" "}
      <span style={{ backgroundImage: `linear-gradient(${col}55, ${col}55)`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 100%`, borderRadius: 3 }}>
        {parts[0]}
        {strike && (
          <>
            <span style={{ textDecoration: sp > 0.3 ? "line-through" : undefined, textDecorationColor: BAD, textDecorationThickness: 2, color: sp > 0.3 ? BAD : undefined }}>{strike.from}</span>
            {parts[1]}
          </>
        )}
      </span>
    </p>
  );
}

function Filler({ lines = 3, w = [96, 90, 70] }: { lines?: number; w?: number[] }) {
  return (
    <div style={{ display: "grid", gap: 6, margin: "2px 0 12px" }}>
      {Array.from({ length: lines }).map((_, i) => (
        <i key={i} style={{ display: "block", height: 7, width: `${w[i % w.length]}%`, borderRadius: 4, background: "#e6e4ee" }} />
      ))}
    </div>
  );
}

// ── Deel ─────────────────────────────────────────────────
function DeelShell({ children, active = "Contratos" }: { children: ReactNode; active?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f7fb", color: "#101828", fontSize: 13 }}>
      <aside style={{ width: 200, background: DEEL, color: "#fff", padding: 16, display: "grid", alignContent: "start", gap: 6 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, marginBottom: 10 }}>
          <Glyph k="deel" size={24} /> deel.
        </span>
        {["Inicio", "Contratos", "Pagos", "Documentos", "Retiradas", "Ajustes"].map((x) => (
          <span key={x} style={{ padding: "7px 10px", borderRadius: 8, background: x === active ? "rgba(255,255,255,.16)" : undefined, fontWeight: x === active ? 700 : 400, opacity: x === active ? 1 : 0.8 }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Lee tu contrato remoto con IA: EOR, contractor y 9 cláusulas" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 20, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 6000)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>01 · TU MODALIDAD</small>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          {[
            ["Empleo directo", "Nómina de la empresa", false],
            ["EOR", "Nómina vía Deel · 52.000 €", false],
            ["Contractor", "Factura · 4.900 USD/mes", true],
          ].map(([k, v, on], i) => (
            <div key={k as string} style={{ flex: 1, padding: 12, borderRadius: 12, border: `2px solid ${on && t > 2200 ? VIOLET : LINE}`, background: on && t > 2200 ? "#f1effe" : "#fff", ...rise(inn(t, 600 + i * 300, 400), 8) }}>
              <b style={{ fontSize: 15 }}>{k}</b>
              <div style={{ fontSize: 12, color: MUTED, marginTop: 4 }}>{v}</div>
              {on && t > 2200 && <Tag tone="info" style={{ marginTop: 8 }}>Oferta que revisamos</Tag>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, fontSize: 13, color: "#3d3950" }}>
          <b>Indicios de falso autónomo:</b> horario fijo 9–17 ET · exclusividad
        </div>
      </div>
      <div style={box(660, 40, 5800, t >= 6000 && t < 11500)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>02 · LAS 9 CLÁUSULAS</small>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", marginTop: 12 }}>
          {CLAUSES.map((c, i) => (
            <div key={c.key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, ...rise(inn(t, 6200 + i * 220, 300), 6) }}>
              <Dot l={c.light} />
              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {c.n}. {c.name}
              </span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <LightTag l="rojo" /> <b style={{ fontSize: 13 }}>4</b> <LightTag l="ambar" /> <b style={{ fontSize: 13 }}>4</b> <LightTag l="verde" /> <b style={{ fontSize: 13 }}>1</b>
        </div>
      </div>
      <div style={box(60, 310, 11300, t >= 11500 && t < 16500)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>03 · TU IMPORTE DE EQUILIBRIO</small>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 18 }}>
          <b style={{ fontSize: 66, letterSpacing: "-0.03em", color: XL }}>{es(count(t, 11800, 14000, 4900, CASE.breakEvenUsd))}</b>
          <span style={{ fontSize: 20, color: MUTED, fontWeight: 700 }}>USD/mes</span>
        </div>
        <div style={{ fontSize: 14, color: "#3d3950" }}>
          para igualar el empleo EOR de 52.000 € brutos. Le ofrecen <b>4.900</b>.
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>04 · EMAIL A RR. HH.</small>
        <div style={{ marginTop: 10, fontSize: 12.5, lineHeight: 1.5, color: "#3d3950" }}>
          <b style={{ color: INK }}>Contractor Agreement – a few questions before signing</b>
          <br />
          1. Non-compete: remove it, keep the 12-month non-solicitation?
          <br />
          2. IP: limit it to work created for Lumora?
          <br />
          3. Notice: 30 days for both parties?
          <br />… 5 preguntas · 159 palabras
        </div>
        <Tag tone="ok" style={{ marginTop: 10 }}>✓ Enviado</Tag>
      </div>
      <div style={{ position: "absolute", left: 240, top: 582, width: 800, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Informativo, no asesoramiento legal. Si hay rojos, lo revisa una profesional.</div>
    </div>
  );
}

// ── 03 · Herramientas ────────────────────────────────────
const JOBS: ToolJob[] = [
  {
    job: "Ver tu contrato y tu modalidad",
    at: 3500,
    pickAt: 7000,
    opts: [
      { k: "deel", name: "Deel", plan: "Lo paga la empresa · desde 49 $/mes" },
      { k: "remote", name: "Remote", plan: "Lo paga la empresa · desde 29 $/mes" },
      { k: "oyster", name: "Oyster", plan: "Lo paga la empresa · desde 29 $/mes" },
    ],
    reason: "Si tu empresa contrata con Deel, ahí están tu contrato, su tipo y tus pagos.",
  },
  {
    job: "Leer el contrato con IA",
    at: 10500,
    pickAt: 13500,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Lee contratos largos y cita el texto exacto. Proyecto con tus reglas.",
  },
  {
    job: "Comparar versiones",
    at: 17000,
    pickAt: 19000,
    opts: [
      { k: "draftable", name: "Draftable", plan: "Gratis · sin registro" },
      { k: "diffchecker", name: "Diffchecker", plan: "Gratis con límites · 15 $/mes" },
      { k: "gdocs", name: "Google Docs", plan: "Gratis · Comparar documentos" },
    ],
    reason: "Word contra PDF, sin cuenta: ves cada cambio en rojo y verde.",
  },
];

function Herramientas({ t }: SceneProps) {
  return <ToolsCompare t={t} jobs={JOBS} />;
}

// ── 04 · Cuentas ─────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <Accounts
      t={t}
      title="Abre estas 3 pestañas"
      rows={[
        { k: "deel", name: "Deel · tu invitación", url: "app.deel.com/login", plan: "Gratis para ti", at: 0 },
        { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis · 5 proyectos", at: 6500 },
        { k: "draftable", name: "Draftable · comparador", url: "draftable.com/compare", plan: "Gratis · sin cuenta", at: 11500 },
      ]}
      side={{
        at: 15500,
        title: "¿Quién paga la plataforma?",
        lines: [
          ["Deel", "Contractors desde 49 $/mes · EOR desde 599 $/mes"],
          ["Remote", "Contractors desde 29 $/mes · EOR desde 599 $/mes"],
          ["Tú", "0 €: lo paga la empresa que contrata"],
        ],
        foot: "Precios publicados para empresas, 4 dic. 2026.",
      }}
    />
  );
}

// ── 05 · Descargables ────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <KitGrid
      t={t}
      files={[
        { ext: "XLSX", color: XL, file: "revision-contrato-remoto.xlsx", use: "Comparador, 9 cláusulas con semáforo y fechas. 5 pestañas.", at: 3500 },
        { ext: "DOCX", color: "#2b579a", file: "contrato-ejemplo-lumora.docx", use: "Contrato inventado con los problemas típicos, para practicar.", at: 8000 },
        { ext: "DOCX", color: "#2b579a", file: "guia-9-clausulas-contrato.docx", use: "Qué buscar, señales rojas y qué pedir en cada cláusula.", at: 12500 },
        { ext: "MD", color: "#3d3950", file: "prompts-revision-claude.md", use: "Anonimizar, instrucciones del proyecto y 5 prompts.", at: 13800 },
        { ext: "MD", color: CLAUDE, file: "email-preguntas-rrhh.md", use: "3 emails en inglés y español para RR. HH.", at: 15000 },
        { ext: "PNG", color: VIOLET, file: "chuleta-9-clausulas.png", use: "Las 9 cláusulas en una página.", at: 16200 },
      ]}
    />
  );
}

// ── 06 · Los tres modelos ────────────────────────────────
function TresModelos({ t }: SceneProps) {
  const cols: { at: number; k: string; who: string; contract: string; rows: string[]; tone: string }[] = [
    { at: 4000, k: "Empleo directo", who: "La empresa, con sociedad en España", contract: "Contrato laboral español", rows: ["Nómina y Seguridad Social", "Vacaciones pagadas", "Indemnización por despido"], tone: "#1f4e79" },
    { at: 9500, k: "EOR", who: "Un EOR (p. ej. Deel) es tu empleador legal", contract: "Contrato laboral español", rows: ["Nómina del EOR en España", "Mismos derechos que un empleo", "Trabajas para Lumora"], tone: VIOLET },
    { at: 17000, k: "Contractor", who: "Tú, como autónomo/a", contract: "Contrato mercantil de servicios", rows: ["Facturas cada mes", "Pagas tu cuota de autónomos", "Sin vacaciones ni indemnización"], tone: "#e08a00" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 40 }}>
        ¿Qué te ofrecen? <em>3 modelos</em>
      </h2>
      {cols.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 130, width: 370, height: 330, padding: 22, ...rise(inn(t, c.at - 300, 500), 20), opacity: t < c.at - 300 ? 0.15 : 1, ...ring(t >= c.at && t < c.at + 5000) }}>
          <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 999, background: c.tone, color: "#fff", fontWeight: 800, fontSize: 13 }}>{c.k}</span>
          <div style={{ marginTop: 12, fontSize: 13, color: MUTED }}>Quién te contrata</div>
          <b style={{ display: "block", fontSize: 17, lineHeight: 1.3 }}>{c.who}</b>
          <div style={{ marginTop: 10, fontSize: 13, color: MUTED }}>Qué firmas</div>
          <b style={{ display: "block", fontSize: 16 }}>{c.contract}</b>
          <div style={{ display: "grid", gap: 7, marginTop: 14 }}>
            {c.rows.map((r, j) => (
              <span key={r} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, ...rise(inn(t, c.at + 500 + j * 350, 350), 6) }}>
                <i style={{ width: 8, height: 8, borderRadius: 2, background: c.tone, flex: "none" }} />
                {r}
              </span>
            ))}
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 250, top: 480, width: 780, height: 150, padding: "16px 22px", display: "flex", gap: 20, alignItems: "center", ...rise(inn(t, 22500, 500), 18) }}>
        <div style={{ width: 300, padding: "12px 14px", borderRadius: 6, border: `1px solid ${LINE}`, fontFamily: "Georgia, serif", fontSize: 13, textAlign: "center", boxShadow: t > 23500 ? "0 0 0 3px #ffb547" : undefined }}>
          <b style={{ letterSpacing: ".05em" }}>INDEPENDENT CONTRACTOR AGREEMENT</b>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>between Lumora Health Inc. and [CONTRACTOR]</div>
        </div>
        <div style={{ fontSize: 15, lineHeight: 1.45 }}>
          <b>Pista:</b> «Contractor», «Fees» e «Invoice» = contractor. «Employer», «Salary» y una sociedad española = empleo (directo o EOR).
        </div>
      </div>
      <Turn t={t} at={24500} min={3} />
    </div>
  );
}

// ── 07 · Quién paga qué ──────────────────────────────────
function QuienPaga({ t }: SceneProps) {
  const rows: [string, string, string][] = [
    ["Seguridad Social de la empresa", "La paga la empresa (o el EOR)", "No existe: pagas tu cuota"],
    ["Tu cotización", "Descontada en la nómina", "Cuota de autónomos, cada mes"],
    ["IRPF", "Retención en nómina", "Pagos fraccionados (modelo 130)"],
    ["Vacaciones", "Pagadas (30 días naturales)", "Solo si las negocias"],
    ["Fin del contrato", "Preaviso e indemnización según la ley", "Lo que diga el contrato"],
    ["Equipo y gastos", "Ley de trabajo a distancia: los cubre la empresa", "Por tu cuenta, salvo pacto"],
  ];
  const signs = ["Horario fijo impuesto (9–17 ET)", "Exclusividad con un solo cliente", "Un jefe que te da órdenes y te evalúa", "Email, equipo y software de la empresa"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 800, height: 600, padding: 22, ...rise(inn(t, 0, 600), 24) }}>
        <b style={{ fontSize: 22 }}>Quién paga qué</b>
        <div style={{ display: "grid", gridTemplateColumns: "210px 1fr 1fr", marginTop: 14, fontSize: 14 }}>
          {["", "EOR / empleo directo", "Contractor"].map((h, i) => (
            <span key={i} style={{ padding: "8px 10px", fontWeight: 800, color: i === 1 ? VIOLET : i === 2 ? "#b45309" : MUTED, borderBottom: `2px solid ${LINE}` }}>
              {h}
            </span>
          ))}
          {rows.map((r, i) => {
            const at = 3500 + i * 1100;
            const o = inn(t, at, 400);
            return (
              <div key={r[0]} style={{ display: "contents" }}>
                <span style={{ padding: "12px 10px", fontWeight: 700, borderBottom: `1px solid ${LINE}`, opacity: o }}>{r[0]}</span>
                <span style={{ padding: "12px 10px", borderBottom: `1px solid ${LINE}`, opacity: o, background: t > 3500 && t < 10000 ? "#f6f4ff" : undefined }}>{r[1]}</span>
                <span style={{ padding: "12px 10px", borderBottom: `1px solid ${LINE}`, opacity: inn(t, Math.max(at, 10000 + i * 500), 400), background: t > 10000 && t < 16000 ? "#fffaf0" : undefined }}>{r[2]}</span>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 12.5, color: MUTED }}>Informativo. Fuentes: Estatuto de los Trabajadores y Ley 10/2021 de trabajo a distancia (boe.es).</p>
      </div>
      <div style={{ ...panel, left: 880, top: 120, width: 350, padding: 20, border: `2px solid ${BAD}`, ...pop(inn(t, 16000, 500)) }}>
        <Tag tone="bad">Riesgo de falso autónomo</Tag>
        <p style={{ margin: "10px 0 8px", fontSize: 14, lineHeight: 1.4 }}>Si te contratan como contractor pero te tratan como empleada:</p>
        <div style={{ display: "grid", gap: 8 }}>
          {signs.map((s, i) => (
            <span key={s} style={{ display: "flex", gap: 8, fontSize: 13.5, alignItems: "flex-start", ...rise(inn(t, 17000 + i * 700, 300), 6) }}>
              <b style={{ color: BAD }}>✓</b> {s}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED, lineHeight: 1.4 }}>En Lumora se cumplen dos. Pregunta por la opción EOR.</small>
      </div>
    </div>
  );
}

// ── 08 · Comparador ──────────────────────────────────────
const CMP_TABS = ["Instrucciones", "Comparador", "Cláusulas", "Fechas", "Fuentes"];

function Comparador({ t }: SceneProps) {
  type R = { r: number; k: string; v: string; f?: string; in?: boolean; head?: boolean; grp?: "eor" | "con" | "res" };
  const rows: R[] = [
    { r: 4, k: "Modalidad que revisas", v: "Contractor", in: true },
    { r: 6, k: "EMPLEO (EOR o directo)", v: "", head: true },
    { r: 7, k: "Bruto anual ofrecido", v: "52.000 €", in: true, grp: "eor" },
    { r: 8, k: "Tu cotización (% del bruto)", v: "6,50 %", in: true, grp: "eor" },
    { r: 9, k: "Ingresos comparables", v: es(CASE.eorNet) + " €", f: "=C7*(1-C8)", grp: "eor" },
    { r: 11, k: "CONTRACTOR", v: "", head: true },
    { r: 12, k: "Importe al mes (USD)", v: "4.900", in: true, grp: "con" },
    { r: 13, k: "Tipo de cambio (EUR por USD)", v: "0,9262", in: true, grp: "con" },
    { r: 14, k: "Coste del cambio (%)", v: "0,31 %", in: true, grp: "con" },
    { r: 15, k: "Días laborables sin facturar", v: "30 de 250", in: true, grp: "con" },
    { r: 16, k: "Cuota de autónomos al mes (EJEMPLO)", v: "400 €", in: true, grp: "con" },
    { r: 17, k: "Gastos propios al año", v: "1.920 €", in: true, grp: "con" },
    { r: 18, k: "Ingresos comparables", v: es(CASE.contractorNet) + " €", f: "=C12*12*C13*(1-C14)*(1-C15/250)-C16*12-C17", grp: "con" },
    { r: 20, k: "Diferencia contractor − empleo", v: "−" + es(CASE.eorNet - CASE.contractorNet) + " €", f: "=C18-C9", grp: "res" },
    { r: 21, k: "Importe mensual de equilibrio (USD)", v: es(CASE.breakEvenUsd), f: "=(C9+C16*12+C17)/(12*C13*(1-C14)*(1-C15/250))", grp: "res" },
  ];
  const hl = (g?: string) => (g === "eor" && t >= 4000 && t < 10500) || (g === "con" && t >= 10500 && t < 21000) || (g === "res" && t >= 21000);
  const sel = t < 10500 ? rows[4] : t < 15500 ? rows[8] : t < 21000 ? rows[12] : rows[14];
  const shown = (x: R) => (x.grp === "eor" ? t >= 4000 : x.grp === "con" ? t >= 10500 : x.grp === "res" ? t >= 15500 : true);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={24} w={840} h={620} url="revision-contrato-remoto.xlsx · Comparador" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={CMP_TABS} active="Comparador" cell={`C${sel.r}`} formula={sel.f ?? sel.v} file="revision-contrato-remoto.xlsx">
          <div style={{ display: "grid", gridTemplateColumns: "34px 400px 170px 1fr", fontSize: 13 }}>
            {rows.map((x) => {
              const on = hl(x.grp);
              const val = shown(x) ? x.v : "";
              const isSel = sel.r === x.r;
              return (
                <div key={x.r} style={{ display: "contents" }}>
                  <span style={{ height: 30, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{x.r}</span>
                  <span style={{ height: 30, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, fontWeight: x.head || x.grp === "res" ? 800 : 400, color: x.head ? "#1f4e79" : INK, background: on ? "#fffaf0" : undefined }}>{x.k}</span>
                  <span style={{ height: 30, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: x.head ? "#fff" : x.in ? INPUT_BG : CALC_BG, fontWeight: 700, color: x.grp === "res" && x.r === 20 ? BAD : x.grp === "res" ? XL : INK, boxShadow: isSel ? "inset 0 0 0 2px #107c41" : undefined }}>{val}</span>
                  <span style={{ borderBottom: `1px solid ${LINE}` }} />
                </div>
              );
            })}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 915, top: 84, width: 320, padding: 18, ...rise(inn(t, 4000, 500), 16) }}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 6px" }}>
          <Avatar p={IRENE} size={36} />
          <span>
            <b style={{ fontSize: 17 }}>Irene Sanz</b>
            <br />
            <small style={{ color: MUTED }}>Diseñadora de producto · Valencia</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Lumora Health le ofrece EOR con 52.000 € brutos, o contractor con 4.900 USD al mes.</p>
      </div>
      <div style={{ ...panel, left: 915, top: 262, width: 320, padding: 18, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Ingresos comparables al año</b>
        {[
          ["Empleo EOR", CASE.eorNet, VIOLET, 4000],
          ["Contractor", CASE.contractorNet, "#e08a00", 15800],
        ].map(([k, v, c, at]) => (
          <div key={k as string} style={{ marginTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span>{k}</span>
              <b>{es(v as number)} €</b>
            </div>
            <i style={{ display: "block", height: 14, borderRadius: 5, marginTop: 4, background: c as string, width: `${((v as number) / CASE.eorNet) * 100 * inn(t, at as number, 900)}%` }} />
          </div>
        ))}
        <small style={{ display: "block", marginTop: 12, color: MUTED, lineHeight: 1.4 }}>Antes de IRPF. Cuota de 400 €: ejemplo, pon la tuya.</small>
      </div>
      <div style={{ ...panel, left: 915, top: 515, width: 320, padding: 14, background: "#effaf3", ...pop(inn(t, 21300, 500)) }}>
        <small style={{ color: XL, fontWeight: 800 }}>PARA QUEDAR IGUAL</small>
        <div style={{ fontSize: 40, fontWeight: 800, color: XL, letterSpacing: "-0.02em" }}>{es(count(t, 21500, 23500, 4900, CASE.breakEvenUsd))} USD</div>
        <small style={{ color: MUTED }}>al mes, o negociar días pagados</small>
      </div>
      <Turn t={t} at={23500} min={5} />
    </div>
  );
}

// ── 09 · Anonimiza y privacidad ──────────────────────────
function Privacidad({ t }: SceneProps) {
  const swaps: [string, string, number][] = [
    ["Irene Sanz Ortega", "[YO]", 3800],
    ["NIE Y1234567X (ejemplo)", "[ID]", 4600],
    ["C/ de la Mar 12, Valencia", "[DIRECCIÓN]", 5400],
    ["ES12 3456 7890 1234 5678 9012", "[IBAN]", 6200],
    ["Laura Kim, Head of People", "[RRHH]", 7400],
  ];
  const settingsOn = t >= 14500;
  const toggled = t >= 17500;
  return (
    <div className="axr-vs axr-vs--soft">
      <ContractPage style={{ left: 60, top: 40, width: 640, height: 590, ...rise(inn(t, 0, 600), 24) }}>
        <p style={{ fontSize: 13, lineHeight: 1.7, margin: "0 0 10px" }}>
          This Agreement is entered into between <b>Lumora Health Inc.</b>, a Delaware corporation («Company»), and:
        </p>
        <div style={{ display: "grid", gap: 6, fontFamily: "Inter, system-ui, sans-serif", fontSize: 13 }}>
          {swaps.map(([a, b, at]) => {
            const p = prog(t, at, at + 600);
            return (
              <div key={a} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ textDecoration: p > 0.2 ? "line-through" : undefined, color: p > 0.2 ? "#a3a0b3" : INK, minWidth: 250 }}>{a}</span>
                {p > 0.2 && <b style={{ padding: "2px 10px", borderRadius: 6, background: "#ecebff", color: "#4a3bd6", ...pop(p) }}>{b}</b>}
              </div>
            );
          })}
        </div>
        <div style={{ height: 12 }} />
        <Para t={t} n={4} title="Fees" text={clause("payment").quote} at={9500} l="verde" size={12.5} />
        <Para t={t} n={5} title="Availability" text={clause("hours").quote} at={10500} l="verde" size={12.5} />
        <Filler lines={4} />
      </ContractPage>
      <Rule t={t} at={9500} until={14200} label="Deja" style={{ left: 740, top: 120, bottom: "auto" }}>
        Importes, plazos, monedas, países y el texto de cada cláusula.
      </Rule>
      {settingsOn && (
        <div style={{ ...panel, left: 740, top: 250, width: 480, padding: 22, ...pop(inn(t, 14500, 500)) }}>
          <small style={{ color: MUTED }}>Claude › Configuración › Privacidad</small>
          <b style={{ display: "block", fontSize: 18, margin: "6px 0 12px" }}>Privacidad</b>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, borderRadius: 12, border: `1px solid ${LINE}` }}>
            <span style={{ flex: 1, fontSize: 14, lineHeight: 1.4 }}>
              <b>Ayudar a mejorar Claude</b>
              <br />
              <small style={{ color: MUTED }}>Permitir que tus chats se usen para entrenar y mejorar los modelos.</small>
            </span>
            <span style={{ width: 46, height: 26, borderRadius: 13, background: toggled ? "#c9c6d6" : CLAUDE, position: "relative", flex: "none" }}>
              <i style={{ position: "absolute", top: 3, left: toggled ? 3 : 23, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "none" }} />
            </span>
          </div>
          <small style={{ display: "block", marginTop: 10, color: MUTED, lineHeight: 1.4 }}>Tú decides. Anonimizar el contrato vale en cualquier caso.</small>
        </div>
      )}
      <Cursor t={t} path={[[15500, [900, 600]], [17000, [1180, 362]]]} clicks={[17400]} />
    </div>
  );
}

// ── 10 · Proyecto de Claude ──────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const modal = t >= 1200 && t < 5000;
  const inProject = t >= 5000;
  const lines = PROJECT_INSTRUCTIONS.split("\n");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/projects" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project={inProject}>
          {!inProject ? (
            <div style={{ marginTop: 100, textAlign: "center", color: "#8a877c", fontSize: 24, fontFamily: "Georgia, serif" }}>Proyectos</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 250px", gap: 14, marginTop: 4 }}>
              <div style={{ border: "1px solid #ddd8c9", background: "#fff", borderRadius: 14, padding: 14, height: 470, overflow: "hidden", boxShadow: t >= 5000 ? `0 0 0 2px ${CLAUDE}` : undefined }}>
                <b style={{ fontSize: 14 }}>Instrucciones del proyecto</b>
                <div style={{ fontSize: 10.4, lineHeight: 1.42, color: "#333", marginTop: 6 }}>
                  {lines.map((l, i) => {
                    const at = 5500 + i * 230;
                    if (t < at) return null;
                    const key = (i === 0 && t >= 10500 && t < 16500) || (i >= 9 && i <= 10 && t >= 16500);
                    return (
                      <div key={i} style={{ minHeight: 7, opacity: inn(t, at, 200), background: key ? "#fff4dc" : undefined, fontWeight: key ? 700 : 400 }}>
                        {l}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
                <div style={{ border: "1px solid #ddd8c9", background: "#fff", borderRadius: 14, padding: 14 }}>
                  <b style={{ fontSize: 14 }}>Conocimiento del proyecto</b>
                  <small style={{ display: "block", color: "#8a877c", marginTop: 2 }}>Archivos para todos los chats</small>
                  {t >= 19000 && (
                    <div style={{ marginTop: 10, ...pop(inn(t, 19000, 400)) }}>
                      <Chip ext="DOCX" color="#2b579a" name="guia-9-clausulas-contrato.docx" />
                    </div>
                  )}
                </div>
                <div style={{ border: "1px solid #ddd8c9", background: "#fff", borderRadius: 14, padding: 14, fontSize: 12, color: "#555", lineHeight: 1.45 }}>
                  <b style={{ color: "#1f1e1d", fontSize: 14 }}>Un chat por versión</b>
                  <div style={{ marginTop: 4 }}>v1, v2… Las reglas no cambian entre chats.</div>
                </div>
              </div>
            </div>
          )}
        </ClaudeShell>
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.3)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 460, padding: 22, ...pop(inn(t, 1200, 400)) }}>
              <b style={{ fontSize: 18 }}>Crear un proyecto</b>
              <div style={{ marginTop: 12, fontSize: 12, color: MUTED }}>¿En qué estás trabajando?</div>
              <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 10, border: "2px solid #1f1e1d", fontSize: 15 }}>
                {typed("Contratos remotos", t, 1800, 12)}
                <Caret t={t} color="#1f1e1d" />
              </div>
              <div style={{ textAlign: "right", marginTop: 14 }}>
                <span style={{ padding: "8px 16px", borderRadius: 10, background: "#1f1e1d", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={10500} until={16200} label="Regla 0" style={{ left: 880, bottom: 150 }}>
        No es abogado ni da asesoramiento legal: te ayuda a entender y a preguntar.
      </Rule>
      <Rule t={t} at={16500} until={23500} label="Siempre igual" style={{ left: 880, bottom: 150 }}>
        Las 9 cláusulas, en el mismo orden, con cita literal y semáforo.
      </Rule>
      <Cursor t={t} path={[[200, [700, 500]], [1000, [300, 210]], [3900, [790, 440]]]} clicks={[1100, 4300]} />
    </div>
  );
}

// ── 11 · La revisión ─────────────────────────────────────
function Revision({ t }: SceneProps) {
  const sent = t > 3800;
  const counts = { rojo: 0, ambar: 0, verde: 0 } as Record<Light, number>;
  CLAUSES.forEach((c, i) => {
    if (t >= 6000 + i * 600) counts[c.light] += 1;
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="claude.ai · Contratos remotos" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project input={sent ? "Responde a Claude…" : <span>{typed("Te adjunto mi contrato (anonimizado). Haz la revisión completa según tus instrucciones…", t, 900, 34)}<Caret t={t} /></span>}>
          {sent && (
            <UserMsg>
              <Chip ext="DOCX" color="#2b579a" name="contrato-ejemplo-lumora.docx" />
              <div style={{ marginTop: 6 }}>Haz la revisión completa según tus instrucciones. Tabla + indicios + 3 preguntas.</div>
            </UserMsg>
          )}
          {t > 5000 && (
            <div style={{ fontSize: 12.5, ...rise(inn(t, 5000, 400), 8) }}>
              <div style={{ marginBottom: 6 }}>
                <b>Modalidad:</b> contrato de contractor (mercantil). Las 9 cláusulas, en orden:
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "26px 170px 1fr 92px 1fr", border: "1px solid #ddd8c9", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
                {["Nº", "Cláusula", "Cita", "Semáforo", "Por qué importa"].map((h) => (
                  <span key={h} style={{ padding: "6px 8px", fontWeight: 800, background: "#f2f0e8", fontSize: 11.5 }}>
                    {h}
                  </span>
                ))}
                {CLAUSES.map((c, i) => {
                  const at = 6000 + i * 600;
                  if (t < at) return null;
                  const o = inn(t, at, 300);
                  const cell: CSSProperties = { padding: "5px 8px", borderTop: "1px solid #eee9dc", opacity: o, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: 11.5, background: t >= 11500 && t < 17000 ? LIGHT[c.light].bg + "88" : undefined };
                  return (
                    <div key={c.key} style={{ display: "contents" }}>
                      <span style={cell}>{c.n}</span>
                      <span style={{ ...cell, fontWeight: 700 }}>{c.name}</span>
                      <span style={{ ...cell, fontStyle: "italic", color: "#555" }}>«{c.quote}»</span>
                      <span style={cell}>
                        <LightTag l={c.light} style={{ fontSize: 10.5, padding: "1px 7px" }} />
                      </span>
                      <span style={cell}>{c.why}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {t > 17000 && (
            <div style={{ fontSize: 12.5, padding: "10px 12px", borderRadius: 10, background: "#fdecea", color: "#7a1d16", ...rise(inn(t, 17000, 400), 8) }}>
              <b>Indicios de relación laboral encubierta:</b> horario fijo de 9:00 a 17:00 ET (cláusula 5) y «Contractor shall work exclusively for Company» (cláusula 10). Consúltalo con una persona profesional.
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <div style={{ position: "absolute", right: 60, top: 520, display: "flex", gap: 10, ...pop(inn(t, 11500, 500)) }}>
        {(["rojo", "ambar", "verde"] as Light[]).map((l) => (
          <span key={l} style={{ padding: "10px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.2)", display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 22, color: LIGHT[l].fg }}>
            <Dot l={l} size={16} /> {counts[l]}
          </span>
        ))}
      </div>
      <Keys2 t={t} at={3600} label="↵" x={640} y={560} />
      <Turn t={t} at={22800} min={7} />
    </div>
  );
}

function Keys2({ t, at, label, x, y }: { t: number; at: number; label: string; x: number; y: number }) {
  const p = Math.min(inn(t, at, 200), 1 - prog(t, at + 900, at + 1200));
  if (p <= 0) return null;
  return (
    <div className="axr-vk-keys" style={{ left: x, top: y, opacity: p, transform: `translate(-50%, 0) scale(${0.9 + p * 0.1})` }}>
      <kbd>{label}</kbd>
    </div>
  );
}

// ── Escenas de cláusula: contrato a la izquierda, lectura a la derecha ──
function ClauseCard({ t, c, at, children, style }: { t: number; c: Clause; at: number; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ ...panel, padding: 18, ...rise(inn(t, at, 500), 16), ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 30, height: 30, borderRadius: 9, background: LIGHT[c.light].dot, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{c.n}</span>
        <b style={{ fontSize: 17, flex: 1 }}>{c.name}</b>
        <LightTag l={c.light} />
      </div>
      {children}
    </div>
  );
}

function Line({ t, at, k, children, tone }: { t: number; at: number; k: string; children: ReactNode; tone?: string }) {
  return (
    <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.42, ...rise(inn(t, at, 400), 8) }}>
      <small style={{ display: "block", fontWeight: 800, letterSpacing: ".08em", fontSize: 10.5, color: tone ?? MUTED, textTransform: "uppercase" }}>{k}</small>
      {children}
    </div>
  );
}

function ClausulaIp({ t }: SceneProps) {
  const c = clause("ip");
  return (
    <div className="axr-vs axr-vs--soft">
      <ContractPage style={{ left: 50, top: 40, width: 640, height: 600, ...rise(inn(t, 0, 600), 24) }}>
        <Filler lines={2} />
        <Para t={t} n={1} title="Intellectual Property" text={c.quote} at={3500} l="rojo" strike={{ from: "whether or not during working hours or using Company resources", at: 9500 }} />
        <p style={{ margin: "0 0 10px", fontSize: 13, lineHeight: 1.55 }}>
          <b>Exhibit A – Prior Inventions.</b> <span style={{ color: "#888" }}>{t < 14000 ? "[left blank]" : ""}</span>
        </p>
        {t >= 14000 && (
          <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 12.5, padding: "10px 12px", borderRadius: 8, background: "#effaf7", border: `1px dashed ${OK}`, ...rise(inn(t, 14000, 400), 8) }}>
            <b style={{ color: OK }}>+ Exhibit A</b>
            {["Iconos «Mar» (2024, licencia propia)", "Plantillas Figma de portfolio", "App personal «Ruta» (side project)"].map((x, i) => (
              <div key={x} style={{ ...rise(inn(t, 14600 + i * 500, 300), 6) }}>· {x}</div>
            ))}
          </div>
        )}
        <Filler lines={5} />
      </ContractPage>
      <ClauseCard t={t} c={c} at={3500} style={{ left: 720, top: 60, width: 510 }}>
        <Line t={t} at={4500} k="Qué dice">
          Todo lo que inventes mientras dure el contrato es de Lumora, aunque sea fuera de horario y con tu portátil.
        </Line>
        <Line t={t} at={9500} k="Por qué importa" tone={BAD}>
          {c.why}
        </Line>
        <Line t={t} at={14000} k="Qué pedir" tone={OK}>
          {c.ask}
        </Line>
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 13, fontStyle: "italic", ...rise(inn(t, 16500, 400), 6) }}>«{c.q}»</div>
      </ClauseCard>
      <Rule t={t} at={9500} until={13800} label="Ojo" style={{ left: 760, top: 470, bottom: "auto" }}>
        «whether or not during working hours» es la frase que hay que tachar.
      </Rule>
    </div>
  );
}

function ClausulaNocompete({ t }: SceneProps) {
  const c = clause("nocompete");
  const nc = 24 * (1 - prog(t, 7000, 9500));
  return (
    <div className="axr-vs axr-vs--soft">
      <ContractPage style={{ left: 50, top: 40, width: 640, height: 600, ...rise(inn(t, 0, 600), 24) }}>
        <Filler lines={2} />
        <Para t={t} n={2} title="Non-Competition" text={c.quote} at={500} l="rojo" />
        <Para t={t} n="2.2" title="Non-Solicitation" text="For 12 months after termination, Contractor shall not solicit Company's clients or employees." at={11500} l="verde" />
        <Filler lines={6} />
      </ContractPage>
      <div style={{ ...panel, left: 720, top: 50, width: 510, padding: 20, ...rise(inn(t, 500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lo que te bloquea, en meses</b>
        {[
          ["No competencia · todo el sector · mundial", nc, BAD, 24],
          ["No captación · clientes y equipo", 12, OK, 24],
        ].map(([k, v, col, max], i) => (
          <div key={k as string} style={{ marginTop: 14, opacity: i === 1 ? inn(t, 11500, 400) : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
              <span>{k}</span>
              <b>{Math.round(v as number)} meses</b>
            </div>
            <div style={{ height: 16, borderRadius: 6, background: "#f1f0f6", marginTop: 4, overflow: "hidden" }}>
              <i style={{ display: "block", height: "100%", width: `${((v as number) / (max as number)) * 100}%`, background: col as string, borderRadius: 6 }} />
            </div>
          </div>
        ))}
        <Line t={t} at={7000} k="Qué pedir" tone={OK}>
          {c.ask}
        </Line>
      </div>
      <div style={{ ...panel, left: 720, top: 390, width: 510, padding: 20, ...rise(inn(t, 16500, 500), 16) }}>
        <Tag tone="info">Si tu oferta es EOR en España</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45 }}>
          Estatuto de los Trabajadores, art. 21.2: el pacto de no competencia tras el contrato exige interés industrial o comercial efectivo y <b>compensación adecuada</b>, y no puede pasar de <b>2 años</b> (técnicos) o <b>6 meses</b> (resto).
        </p>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Fuente: boe.es (RDL 2/2015). Informativo.</small>
      </div>
    </div>
  );
}

function ClausulaTerminacion({ t }: SceneProps) {
  const c3 = clause("termination");
  const c9 = clause("probation");
  const fixed = t >= 14500;
  const bar = (label: string, days: number, col: string, at: number) => (
    <div style={{ marginTop: 12, ...rise(inn(t, at, 400), 8) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
        <span>{label}</span>
        <b>{days} días</b>
      </div>
      <div style={{ height: 16, borderRadius: 6, background: "#f1f0f6", marginTop: 4 }}>
        <i style={{ display: "block", height: "100%", width: `${Math.max(2, (days / 60) * 100)}%`, background: col, borderRadius: 6 }} />
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <ContractPage style={{ left: 50, top: 40, width: 640, height: 600, ...rise(inn(t, 0, 600), 24) }}>
        <Para t={t} n={3} title="Termination" text={c3.quote} at={4000} l="rojo" />
        <Filler lines={2} />
        <Para t={t} n={9} title="Trial Period" text={c9.quote} at={9500} l="rojo" />
        <Filler lines={5} />
      </ContractPage>
      <div style={{ ...panel, left: 720, top: 50, width: 510, padding: 20, ...rise(inn(t, 4000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Preaviso</b>
        {bar("Lumora te termina", fixed ? 30 : 0, fixed ? OK : BAD, 4300)}
        {bar("Tú terminas", fixed ? 30 : 60, fixed ? OK : BAD, 4900)}
        {fixed && <Tag tone="ok" style={{ marginTop: 12 }}>Propuesta: 30 días mutuos</Tag>}
      </div>
      <div style={{ ...panel, left: 720, top: 300, width: 510, padding: 20, ...rise(inn(t, 9500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Si terminan el 20 de marzo, durante la prueba</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4, marginTop: 12 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} style={{ height: 22, borderRadius: 4, background: fixed ? "#cdeee6" : "#fbd5d0", display: "grid", placeItems: "center", fontSize: 10.5, fontWeight: 700, color: fixed ? OK : BAD, opacity: inn(t, 10000 + i * 60, 200) }}>
              {i + 1}
            </span>
          ))}
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 14 }}>{fixed ? "Pedimos: se paga cada día trabajado (≈ 3.000 USD)." : "20 días trabajados · «no fees shall accrue» · 0 USD"}</p>
      </div>
    </div>
  );
}

function ClausulaPago({ t }: SceneProps) {
  const c4 = clause("payment");
  const c5 = clause("hours");
  const hoursMode = t >= 13000;
  const hourBand = (zone: string, from: number, to: number, col: string, at: number, ovl?: [number, number]) => (
    <div style={{ marginTop: 10, ...rise(inn(t, at, 400), 6) }}>
      <div style={{ fontSize: 13, fontWeight: 700 }}>{zone}</div>
      <div style={{ position: "relative", height: 22, borderRadius: 6, background: "#f1f0f6", marginTop: 4 }}>
        <i style={{ position: "absolute", left: `${(from / 24) * 100}%`, width: `${((to - from) / 24) * 100}%`, top: 0, bottom: 0, background: col, borderRadius: 6, opacity: ovl ? 0.35 : 1 }} />
        {ovl && <i style={{ position: "absolute", left: `${(ovl[0] / 24) * 100}%`, width: `${((ovl[1] - ovl[0]) / 24) * 100}%`, top: 0, bottom: 0, background: OK, borderRadius: 6 }} />}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: MUTED, marginTop: 2 }}>
        {[0, 6, 12, 18, 24].map((h) => (
          <span key={h}>{h}:00</span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <ContractPage style={{ left: 50, top: 40, width: 640, height: 600, ...rise(inn(t, 0, 600), 24) }}>
        <Para t={t} n={4} title="Fees and Payment" text={c4.quote} at={500} l="ambar" />
        <Filler lines={2} />
        <Para t={t} n={5} title="Availability" text={c5.quote} at={13000} l="ambar" />
        <Filler lines={5} />
      </ContractPage>
      {!hoursMode ? (
        <div style={{ ...panel, left: 720, top: 50, width: 510, padding: 20, ...rise(inn(t, 500, 500), 16) }}>
          <b style={{ fontSize: 16 }}>Un pago de 4.900 USD</b>
          {[
            ["Hoy: Net 45 · SWIFT · comisiones tuyas", "Llega en 45 días + 5–7 días hábiles; intermediarios descuentan una cantidad imprevisible", BAD, 1500],
            ["Propuesta: Net 15 · ACH a tus datos USD", "Recibir por ACH en Wise: gratis. Wire/SWIFT en Wise: 6,11 USD por pago", OK, 7000],
          ].map(([k, v, col, at]) => (
            <div key={k as string} style={{ marginTop: 12, padding: "12px 14px", borderRadius: 12, border: `2px solid ${col}`, ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ color: col as string, fontSize: 14.5 }}>{k}</b>
              <div style={{ fontSize: 13, marginTop: 4, lineHeight: 1.4 }}>{v}</div>
            </div>
          ))}
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Tarifas de Wise publicadas en wise.com/es/pricing/receive, 4 dic. 2026.</small>
        </div>
      ) : (
        <div style={{ ...panel, left: 720, top: 50, width: 510, padding: 20, ...rise(inn(t, 13000, 500), 16) }}>
          <b style={{ fontSize: 16 }}>9:00–17:00 ET, en tu hora</b>
          {hourBand("Nueva York (ET)", 9, 17, "#1f4e79", 13300)}
          {hourBand("Valencia (CET)", 15, 23, BAD, 14300, t >= 18000 ? [15, 18] : undefined)}
          <p style={{ margin: "10px 0 0", fontSize: 14 }}>{t >= 18000 ? "Propuesta: 15:00–18:00 en directo (9–12 ET) y el resto asíncrono." : "De 15:00 a 23:00 en Valencia, cada día."}</p>
        </div>
      )}
    </div>
  );
}

function ClausulaLey({ t }: SceneProps) {
  const cards: { c: Clause; at: number; extra: string }[] = [
    { c: clause("equipment"), at: 0, extra: "Pregunta: qué datos recoge el software, quién los ve y si hay presupuesto de equipo." },
    { c: clause("law"), at: 6000, extra: "Propón arbitraje en línea o tribunales de España. Si no cambia, súmalo al precio." },
    { c: clause("confidentiality"), at: 11500, extra: "5 años y excluye lo público: estándar. Confirma que puedes enseñar trabajo anonimizado." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 40 }}>
        Cláusulas 6, 8 y 7
      </h2>
      {cards.map((x, i) => (
        <ClauseCard key={x.c.key} t={t} c={x.c} at={x.at + 200} style={{ left: 60 + i * 395, top: 130, width: 370, height: 360, ...ring(t >= x.at && t < x.at + 5500) }}>
          <p style={{ margin: "12px 0 0", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 13.5, lineHeight: 1.5, color: "#444" }}>«{x.c.quote}»</p>
          <Line t={t} at={x.at + 1500} k="Por qué importa" tone={LIGHT[x.c.light].fg}>
            {x.c.why}
          </Line>
          <Line t={t} at={x.at + 3000} k="Qué hacer" tone={OK}>
            {x.extra}
          </Line>
        </ClauseCard>
      ))}
      <Turn t={t} at={16000} min={6} />
    </div>
  );
}

// ── 17 · Fechas ──────────────────────────────────────────
function Fechas({ t }: SceneProps) {
  const start = t >= 1500;
  const rows: { r: number; k: string; v: string; f: string; at: number; in?: boolean; tone?: string }[] = [
    { r: 4, k: "Fecha de inicio", v: start ? typed("11/01/2027", t, 1500, 12) : "", f: "11/01/2027", at: 0, in: true },
    { r: 5, k: "Días de prueba del contrato", v: "90", f: "90", at: 0, in: true },
    { r: 6, k: "Fin del periodo de prueba", v: "11/04/2027", f: "=C4+C5", at: 5000 },
    { r: 7, k: "Meses de prueba si es EOR (ejemplo)", v: "3", f: "3", at: 6500, in: true },
    { r: 8, k: "Fin de la prueba si es EOR", v: "11/04/2027", f: "=FECHA.MES(C4;C7)", at: 7500 },
    { r: 10, k: "Hoy (si se avisa hoy)", v: "02/06/2027", f: "02/06/2027", at: 10500, in: true },
    { r: 11, k: "Preaviso que das tú (días)", v: "60", f: "60", at: 10500, in: true },
    { r: 12, k: "Último día si avisas tú", v: "01/08/2027", f: "=C10+C11", at: 11500, tone: BAD },
    { r: 13, k: "Preaviso que te dan (días)", v: "0", f: "0", at: 12500, in: true },
    { r: 14, k: "Último día si avisan ellos", v: "02/06/2027", f: "=C10+C13", at: 13500, tone: BAD },
  ];
  const vis = rows.filter((x) => t >= x.at);
  const sel = vis[vis.length - 1];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={24} w={840} h={560} url="revision-contrato-remoto.xlsx · Fechas" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={CMP_TABS} active="Fechas" cell={`C${sel.r}`} formula={sel.f} file="revision-contrato-remoto.xlsx">
          <div style={{ display: "grid", gridTemplateColumns: "34px 400px 170px 1fr", fontSize: 13.5 }}>
            {rows.map((x) => (
              <div key={x.r} style={{ display: "contents" }}>
                <span style={{ height: 34, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{x.r}</span>
                <span style={{ height: 34, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, opacity: t >= x.at ? 1 : 0.35 }}>{x.k}</span>
                <span style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: x.in ? INPUT_BG : CALC_BG, fontWeight: 700, color: x.tone ?? INK, boxShadow: sel.r === x.r ? "inset 0 0 0 2px #107c41" : undefined }}>{t >= x.at ? x.v : ""}</span>
                <span style={{ borderBottom: `1px solid ${LINE}` }} />
              </div>
            ))}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 915, top: 90, width: 320, padding: 20, ...rise(inn(t, 11500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Si el 2 de junio alguien termina</b>
        {[
          ["Avisas tú", "1 ago.", 60, BAD],
          ["Avisan ellos", "2 jun.", 0, BAD],
        ].map(([k, d, n, col], i) => (
          <div key={k as string} style={{ marginTop: 12, ...rise(inn(t, 11800 + i * 1500, 400), 8) }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
              <span>{k}</span>
              <b>{d}</b>
            </div>
            <div style={{ height: 14, borderRadius: 5, background: "#f1f0f6", marginTop: 4 }}>
              <i style={{ display: "block", height: "100%", width: `${Math.max(3, ((n as number) / 60) * 100)}%`, background: col as string, borderRadius: 5 }} />
            </div>
          </div>
        ))}
      </div>
      <Rule t={t} at={16000} until={21800} label="Truco" style={{ left: 915, top: 330, bottom: "auto" }}>
        Pon estas dos fechas en el email: la asimetría se entiende sola.
      </Rule>
    </div>
  );
}

// ── 18 · El email ────────────────────────────────────────
function Preguntas({ t }: SceneProps) {
  const body = EMAIL_TEMPLATE.replace(/\[Name\]/g, "Laura").replace(/\[Company\]/g, "Lumora").replace(/section \[x\]/g, "s.");
  const shown = typed(body, t, 5000, 95);
  const words = shown.split(/\s+/).filter(Boolean).length;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="claude.ai · Contratos remotos" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project input="Responde a Claude…">
          <UserMsg>Con las preguntas ROJAS y ÁMBAR de la revisión, escribe un email en inglés para Laura, de RR. HH. de Lumora: máximo 5 preguntas, cada una con una alternativa, menos de 220 palabras.</UserMsg>
          {t > 4500 && (
            <div style={{ background: "#fff", border: "1px solid #ddd8c9", borderRadius: 12, padding: "12px 16px", fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap", height: 410, overflow: "hidden" }}>
              {shown.split("\n").map((l, i) => {
                const isQ = /^\d\./.test(l);
                const hlAlt = isQ && t >= 5500 && t < 11000;
                const hlEdge = (/^Thank you|^Could you send/.test(l) && t >= 11000 && t < 17000);
                return (
                  <div key={i} style={{ minHeight: 10, background: hlAlt || hlEdge ? "#fff4dc" : undefined }}>
                    {l}
                  </div>
                );
              })}
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <div style={{ position: "absolute", right: 70, top: 90, ...pop(inn(t, 6000, 400)) }}>
        <Tag tone={words <= 220 ? "ok" : "bad"} style={{ fontSize: 15, padding: "6px 14px" }}>
          {words} palabras · máx. 220
        </Tag>
      </div>
      <Rule t={t} at={5500} until={10800} label="Cada pregunta" style={{ left: "auto", right: 70, bottom: 120 }}>
        Propone una alternativa: «30 days for both parties», no «can we change it?».
      </Rule>
      <Turn t={t} at={17500} min={4} />
    </div>
  );
}

// ── 19 · Comparar versiones ──────────────────────────────
function CompararVersiones({ t }: SceneProps) {
  const diff = t >= 9500;
  const surprise = t >= 15500;
  const del = (s: string, at: number): ReactNode => (diff ? <span style={{ background: t >= at ? "#fde2df" : undefined, color: t >= at ? "#b3261e" : undefined, textDecoration: t >= at ? "line-through" : undefined }}>{s}</span> : s);
  const add = (s: string, at: number): ReactNode => (diff && t >= at ? <span style={{ background: "#d7f5e9", color: "#0b6b4f", fontWeight: 600 }}>{s}</span> : null);
  const pane = (title: string, children: ReactNode, x: number) => (
    <div style={{ position: "absolute", left: x, top: 56, width: 530, bottom: 14, background: "#fff", borderRadius: 8, border: `1px solid ${LINE}`, padding: "16px 20px", fontFamily: "Georgia, serif", fontSize: 12.5, lineHeight: 1.6, overflow: "hidden" }}>
      <div style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 11.5, fontWeight: 800, color: MUTED, marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="draftable.com/compare" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f3f5f9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: `1px solid ${LINE}` }}>
            <Glyph k="draftable" size={22} />
            <b>Draftable</b>
            <span style={{ color: MUTED, fontSize: 13 }}>Online compare</span>
            {diff && (
              <span style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <Tag tone="bad">− 3 eliminados</Tag>
                <Tag tone="ok">+ 3 añadidos</Tag>
              </span>
            )}
          </div>
          {pane(
            "contrato-lumora-v1.docx",
            <>
              <p>
                <b>2. Non-Competition.</b> {del("For 24 months after termination, Contractor shall not provide services to any company in the healthcare technology sector, worldwide.", 10000)}
              </p>
              <p>
                <b>3. Termination.</b> Company may terminate this Agreement {del("at any time without notice", 11500)}. Contractor shall provide {del("sixty (60)", 12000)} days&apos; written notice.
              </p>
              <p>
                <b>4. Fees.</b> USD 4,900 per month, payable {del("Net 45", 15500)} by international wire.
              </p>
            </>,
            16,
          )}
          {pane(
            "contrato-lumora-v2.pdf",
            <>
              <p>
                <b>2. Non-Competition.</b> {add("[Deleted.] Section 2.2 Non-Solicitation (12 months) remains.", 10000) ?? "For 24 months after termination, Contractor shall not provide services to any company in the healthcare technology sector, worldwide."}
              </p>
              <p>
                <b>3. Termination.</b> Either party may terminate this Agreement {add("with thirty (30) days' written notice", 11500) ?? "at any time without notice"}. Contractor shall provide {add("thirty (30)", 12000) ?? "sixty (60)"} days&apos; written notice.
              </p>
              <p style={{ boxShadow: surprise ? "0 0 0 3px #ffb547" : undefined, borderRadius: 4 }}>
                <b>4. Fees.</b> USD 4,900 per month, payable {add("Net 60", 15500) ?? "Net 45"} by international wire.
              </p>
            </>,
            562,
          )}
          {t < 9500 && (
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "rgba(243,245,249,.85)" }}>
              <div style={{ display: "flex", gap: 24 }}>
                {["contrato-lumora-v1.docx", "contrato-lumora-v2.pdf"].map((f, i) => (
                  <div key={f} style={{ ...panel, position: "relative", width: 300, padding: 22, textAlign: "center", ...pop(inn(t, 4200 + i * 900, 400)) }}>
                    <FileIcon ext={i ? "PDF" : "DOCX"} color={i ? BAD : "#2b579a"} />
                    <div style={{ marginTop: 8, fontWeight: 700, fontSize: 13 }}>{f}</div>
                    <small style={{ color: MUTED }}>{i ? "Nuevo" : "Original"}</small>
                  </div>
                ))}
              </div>
              <span style={{ position: "absolute", top: 400, padding: "9px 22px", borderRadius: 8, background: DRAFT, color: "#fff", fontWeight: 800, ...pop(inn(t, 7000, 400)) }}>Compare</span>
            </div>
          )}
        </div>
      </AppWindow>
      <Toast t={t} at={16000} until={21800} x={460} y={560}>
        ⚠ Cambio que no pediste: Net 45 → Net 60
      </Toast>
      <Cursor t={t} path={[[6000, [800, 560]], [7600, [640, 450]]]} clicks={[8200]} />
      <Turn t={t} at={18500} min={2} />
    </div>
  );
}

// ── 20 · Errores ─────────────────────────────────────────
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
        { at: 3000, title: "Firmar el mismo día", fix: "Pide 2–3 días", bad: <p>«Firmo ya, no vaya a ser…»</p>, good: <p style={{ fontSize: 16 }}>«Could I get back to you by Thursday?»</p> },
        { at: 8500, title: "Subirlo con tus datos", fix: "Anonimiza", bad: <p style={{ fontSize: 16 }}>Irene Sanz · NIE · IBAN</p>, good: <p>[YO] · [ID] · [IBAN]</p> },
        { at: 13500, title: "Mirar solo el importe", fix: "Comparador", bad: <p>4.900 &gt; 4.333 €/mes</p>, good: <p style={{ fontSize: 17 }}>41.057 € frente a 48.620 €</p> },
        { at: 18500, title: "La IA como abogada", fix: "Rojos → profesional", bad: <p style={{ fontSize: 16 }}>«Claude dice que es legal»</p>, good: <p style={{ fontSize: 16 }}>Revisión de una abogada laboralista</p> },
      ]}
    />
  );
}

// ── 21 · Qué se negocia ──────────────────────────────────
function Negociar({ t }: SceneProps) {
  const tiers: { at: number; k: string; col: string; w: number; items: string[] }[] = [
    { at: 4000, k: "Fácil", col: OK, w: 92, items: ["Plazo de pago (Net 15)", "Moneda y forma de pago (ACH, Deel)", "Quién paga las comisiones"] },
    { at: 9000, k: "Habitual", col: "#e08a00", w: 64, items: ["Limitar la propiedad intelectual", "Quitar la no competencia", "Preaviso mutuo"] },
    { at: 14000, k: "Difícil", col: BAD, w: 30, items: ["Ley aplicable y tribunales", "Si no cambia: súmalo al precio"] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Qué se suele <em>poder negociar</em>?
      </h2>
      {tiers.map((x, i) => (
        <div key={x.k} style={{ ...panel, left: 110, top: 160 + i * 150, width: 1060, height: 126, padding: "18px 24px", display: "flex", gap: 26, alignItems: "center", ...rise(inn(t, x.at, 500), 20) }}>
          <div style={{ width: 200 }}>
            <b style={{ fontSize: 26, color: x.col }}>{x.k}</b>
            <div style={{ height: 12, borderRadius: 6, background: "#f1f0f6", marginTop: 8 }}>
              <i style={{ display: "block", height: "100%", width: `${x.w * inn(t, x.at + 300, 800)}%`, borderRadius: 6, background: x.col }} />
            </div>
            <small style={{ color: MUTED }}>probabilidad de que acepten</small>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", flex: 1 }}>
            {x.items.map((it, j) => (
              <span key={it} style={{ padding: "10px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 16, fontWeight: 600, ...pop(inn(t, x.at + 500 + j * 300, 400)) }}>
                {it}
              </span>
            ))}
          </div>
        </div>
      ))}
      <small style={{ position: "absolute", left: 110, bottom: 26, color: "#b9b2ff", fontSize: 13 }}>Orientativo, según el tipo de cláusula: no es una estadística.</small>
    </div>
  );
}

// ── 22 · Comprobación ────────────────────────────────────
function Prueba({ t }: SceneProps) {
  const items: [string, string, number][] = [
    ["Modalidad clara", "Contractor · indicios de falso autónomo anotados", 0],
    ["9 cláusulas con semáforo", "4 rojas · 4 ámbar · 1 verde, con cita", 4000],
    ["Importe de equilibrio", "5.676 USD/mes frente a 4.900", 8500],
    ["Email enviado", "5 preguntas · 159 palabras", 12500],
    ["Versión final comparada", "Draftable: el Net 60 detectado", 14000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card" style={rise(inn(t, 0, 600), 24)}>
        <span className="axr-vs__card-kicker">Comprobación final</span>
        <h3>Antes de firmar</h3>
        <ul>
          {items.map(([k, v, at]) => (
            <li key={k} className={t > at + 900 ? "is-done" : undefined} style={rise(inn(t, at, 400), 8)}>
              <span className="axr-vs__check">{t > at + 900 ? "✓" : ""}</span>
              <span>
                <b>{k}</b>
                <small>{v}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Rule t={t} at={16500} until={21800} label="¿Queda algún rojo?" style={{ left: 1010, bottom: 80, maxWidth: 240 }}>
        Revisión de una abogada laboralista o tu gestoría antes de firmar.
      </Rule>
      <Turn t={t} at={16500} min={3} />
    </div>
  );
}

// ── 23 · Cierre ──────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Tu modalidad", "EOR, contractor o directo, y quién paga qué"],
        ["9 cláusulas", "Con semáforo, cita y qué pedir"],
        ["Tus preguntas", "Email enviado y versión comparada"],
      ]}
      next="Cobra en dólares y pierde menos en el cambio"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "tres-modelos": TresModelos,
  "quien-paga": QuienPaga,
  comparador: Comparador,
  privacidad: Privacidad,
  "claude-proyecto": ClaudeProyecto,
  revision: Revision,
  "clausula-ip": ClausulaIp,
  "clausula-nocompete": ClausulaNocompete,
  "clausula-terminacion": ClausulaTerminacion,
  "clausula-pago": ClausulaPago,
  "clausula-ley": ClausulaLey,
  fechas: Fechas,
  preguntas: Preguntas,
  "comparar-versiones": CompararVersiones,
  errores: Errores,
  negociar: Negociar,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes (exportadas: las usa también cobra-multidivisa.tsx)
// ══════════════════════════════════════════════════════════

export const INK = "#161326";
export const MUTED = "#6c6880";
export const LINE = "#ebe9f4";
export const OK = "#0f9d8a";
export const BAD = "#e4462f";
export const VIOLET = "#5b4bf5";
export const XL = "#107c41";
export const INPUT_BG = "#fff4dc";
export const CALC_BG = "#f3f2f8";

export const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

/** Recuadro brillante para decir «ahora mira este panel». */
export const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

export type GlyphKind =
  | "deel"
  | "remote"
  | "oyster"
  | "claude"
  | "chatgpt"
  | "gemini"
  | "draftable"
  | "diffchecker"
  | "gdocs"
  | "sheets"
  | "excel"
  | "numbers"
  | "wise"
  | "revolut"
  | "payoneer"
  | "bank"
  | "calendar"
  | "aeat";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
export function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "deel":
      return tile("#15357a", <><circle cx="17" cy="21" r="7" fill="none" stroke="#fff" strokeWidth="3.4" /><path d="M24 9v19" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /><circle cx="30" cy="28" r="2.4" fill="#ffc24b" /></>);
    case "remote":
      return tile("#eef1ff", <><circle cx="20" cy="20" r="11" fill="none" stroke="#3354ff" strokeWidth="3" /><path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" stroke="#3354ff" strokeWidth="1.8" fill="none" /></>);
    case "oyster":
      return tile("#fff4ec", <><path d="M8 24c0-8 5.4-13 12-13s12 5 12 13z" fill="#ff8a5b" /><circle cx="20" cy="22" r="3.6" fill="#fff" /><path d="M8 24h24" stroke="#c2562d" strokeWidth="2" /></>);
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />);
    case "chatgpt":
      return tile("#1f1f1f", <><path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" /><path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" /></>);
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "draftable":
      return tile("#e8f0ff", <><rect x="8" y="9" width="11" height="22" rx="2" fill="#fff" stroke="#2563eb" strokeWidth="2" /><rect x="21" y="9" width="11" height="22" rx="2" fill="#fff" stroke="#2563eb" strokeWidth="2" /><path d="M11 15h5M24 15h5" stroke="#e4462f" strokeWidth="2.4" /><path d="M11 21h5M24 21h5" stroke="#0f9d8a" strokeWidth="2.4" /></>);
    case "diffchecker":
      return tile("#f2f2f2", <><path d="M10 14h12M10 20h8M10 26h12" stroke="#e4462f" strokeWidth="2.6" strokeLinecap="round" /><path d="M25 11v18M20 20h10" stroke="#0f9d8a" strokeWidth="2.6" strokeLinecap="round" /></>);
    case "gdocs":
      return tile("#e8f0fe", <><path d="M11 6h13l7 7v21H11z" fill="#4285f4" /><path d="M15 19h12M15 24h12M15 29h8" stroke="#fff" strokeWidth="2" /></>);
    case "sheets":
      return tile("#e6f4ea", <><rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" /><path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" /></>);
    case "excel":
      return tile("#e7f3ec", <><rect x="9" y="8" width="22" height="24" rx="3" fill="#107c41" /><path d="M15 14l10 12M25 14L15 26" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" /></>);
    case "numbers":
      return tile("#eaf7ec", <><rect x="10" y="22" width="5" height="10" rx="1.5" fill="#34a853" /><rect x="17.5" y="14" width="5" height="18" rx="1.5" fill="#34a853" /><rect x="25" y="8" width="5" height="24" rx="1.5" fill="#34a853" /></>);
    case "wise":
      return tile("#e2f6d5", <path d="M10 13h9l-4 6h6l-9 10 3-7h-5z" fill="#163300" />);
    case "revolut":
      return tile("#111", <><path d="M14 30V10h8a6 6 0 0 1 0 12h-8" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinejoin="round" /><path d="M21 22l7 8" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></>);
    case "payoneer":
      return tile("#fff1ea", <><circle cx="20" cy="20" r="11" fill="none" stroke="#ff4800" strokeWidth="3" /><circle cx="20" cy="20" r="5" fill="#ff4800" /></>);
    case "bank":
      return tile("#f1f0f6", <><path d="M8 16l12-7 12 7z" fill="#3d3950" /><path d="M11 18v10M17 18v10M23 18v10M29 18v10M8 31h24" stroke="#3d3950" strokeWidth="2.4" /></>);
    case "calendar":
      return tile("#e8f1ff", <><rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#1a73e8" strokeWidth="2.6" /><path d="M8 17h24M14 7v6M26 7v6" stroke="#1a73e8" strokeWidth="2.6" strokeLinecap="round" /><circle cx="20" cy="24.5" r="3" fill="#1a73e8" /></>);
    case "aeat":
      return tile("#fdf0e6", <><path d="M20 7l12 6v3H8v-3z" fill="#a4372a" /><path d="M11 18v10M17 18v10M23 18v10M29 18v10M8 31h24" stroke="#a4372a" strokeWidth="2.4" /></>);
  }
}

export function FileIcon({ ext, color, size = 54 }: { ext: string; color: string; size?: number }) {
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

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
export function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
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
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#cfc8ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Professional
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 52 : 64 }}>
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
export function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** La nota amarilla con una regla corta. */
export function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

export type ToolOpt = { k: GlyphKind; name: string; plan: string };
export type ToolJob = { job: string; at: number; pickAt: number; opts: [ToolOpt, ToolOpt, ToolOpt]; reason: string };

/** Tres trabajos, tres candidatas cada uno y la elegida. */
export function ToolsCompare({ t, jobs }: { t: number; jobs: ToolJob[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {jobs.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 410, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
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

export type AccountRow = { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean };

/** Las pestañas que hay que abrir antes de empezar. */
export function Accounts({ t, title, rows, side }: { t: number; title: string; rows: AccountRow[]; side?: { at: number; title: string; lines: [string, string][]; foot?: string } }) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 470, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>{title}</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 300 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: "#1f5fbf" }}>{r.url}</code>
                </span>
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      {side && (
        <div style={{ ...panel, left: 910, top: 120, width: 320, padding: 20, ...pop(inn(t, side.at, 500)) }}>
          <b style={{ fontSize: 16 }}>{side.title}</b>
          <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 13.5 }}>
            {side.lines.map(([d, x], i) => (
              <div key={d} style={{ display: "flex", gap: 10, ...rise(inn(t, side.at + 400 + i * 500, 400), 8) }}>
                <b style={{ width: 70, flex: "none", color: "#b45309" }}>{d}</b>
                <span>{x}</span>
              </div>
            ))}
          </div>
          {side.foot && <small style={{ display: "block", marginTop: 12, color: MUTED }}>{side.foot}</small>}
        </div>
      )}
    </div>
  );
}

export type KitFile = { ext: string; color: string; file: string; use: string; at: number };

/** El kit de descargables, en una rejilla de 3 × 2. */
export function KitGrid({ t, files }: { t: number; files: KitFile[] }) {
  const cols = files.length > 6 ? 4 : 3;
  const w = cols === 4 ? 280 : 370;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>{files.length} archivos</em> que vas a usar hoy
      </h2>
      {files.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % cols) * (w + 25), top: 170 + Math.floor(i / cols) * 190, width: w, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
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

export type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los errores: cada tarjeta empieza mal y se corrige sola. */
export function ErrorsRow({ t, heading, cards }: { t: number; heading: ReactNode; cards: ErrCard[] }) {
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
export function Closing({ t, items, next }: { t: number; items: [string, string][]; next: string }) {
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#c8bfff" }}>0{i + 1}</span>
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
export function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>{children}</span>;
}

/** Hoja de cálculo (Excel / Google Sheets). */
export function SheetShell({ tabs, active, cell, formula, children, file }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode; file: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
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

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
export function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

/** Formato español de miles (1.284). */
export function es(n: number): string {
  const s = String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${s}` : s;
}

/** Formato español con decimales (2.764,04). */
export function esd(n: number, dec = 2): string {
  const [i, d] = Math.abs(n).toFixed(dec).split(".");
  const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d ? `,${d}` : "");
  return n < 0 ? `−${s}` : s;
}
