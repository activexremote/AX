"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ICP_EXAMPLE } from "@/lib/challenges/videos/primeros-100-leads";

// ══════════════════════════════════════════════════════════
//  Challenge 06 · Consigue tus primeros 100 leads con IA · versión PRO
//  Las 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/primeros-100-leads.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Caso inventado: «Cifra», finanzas a tiempo parcial para startups de
//  software. Personas, empresas y dominios (.example) también son inventados
//  y coinciden con los de cifra-base-100-leads.xlsx.
// ══════════════════════════════════════════════════════════

const APOLLO = "#1d1b3a";
const APOLLO_Y = "#ffd54a";
const CLAY = "#ff7a1a";
const SHEETS = "#1e8e3e";
const ZB = "#d6336c";
const HUB = "#ff7a59";
const HUB_INK = "#33475b";

type Sig = "Ronda ≤ 12 meses" | "Contratando finanzas" | "Contratando (otros)" | "Expansión internacional" | "Sin señal";
type Role = "CEO / Fundador" | "Finanzas" | "Operaciones" | "Otro";
type Zb = "valid" | "catch-all" | "invalid" | "unknown";
type Lead = { n: string; c: string; co: string; web: string; cc: "ES" | "PT"; emp: number; email: string; src: "Apollo" | "Clay"; zb: Zb; sig: Sig; s: string; fit: number; why: string; role: Role };

const SIG_PTS: Record<Sig, number> = { "Ronda ≤ 12 meses": 25, "Contratando finanzas": 25, "Contratando (otros)": 15, "Expansión internacional": 15, "Sin señal": 0 };
const ROLE_PTS: Record<Role, number> = { "CEO / Fundador": 15, Finanzas: 15, Operaciones: 10, Otro: 5 };

// Las mismas filas que la pestaña Leads de cifra-base-100-leads.xlsx.
const LEADS: Lead[] = [
  { n: "Paula Navarro", c: "Co-founder", co: "Brisa Learning", web: "brisalearning.example", cc: "ES", emp: 48, email: "paula.navarro@brisalearning.example", src: "Apollo", zb: "valid", sig: "Ronda ≤ 12 meses", s: "Formación online para empresas; ronda semilla este año.", fit: 4, why: "SaaS 10–50 con ronda reciente", role: "CEO / Fundador" },
  { n: "Teresa Moreira", c: "Founder & CEO", co: "Bambú Tech", web: "bambutech.example", cc: "PT", emp: 42, email: "teresa.moreira@bambutech.example", src: "Clay", zb: "valid", sig: "Contratando finanzas", s: "Reservas para restaurantes; busca un perfil de finanzas.", fit: 4, why: "Encaja y contrata finanzas", role: "CEO / Fundador" },
  { n: "Rubén Rey", c: "Head of Operations", co: "Fresno Tech", web: "fresnotech.example", cc: "ES", emp: 29, email: "ruben.rey@fresnotech.example", src: "Apollo", zb: "valid", sig: "Contratando (otros)", s: "Reservas para restaurantes; ofertas de ventas abiertas.", fit: 5, why: "SaaS 10–50, señal y decisor", role: "Operaciones" },
  { n: "Marta Pastor", c: "CEO & Co-founder", co: "Alba CRM", web: "albacrm.example", cc: "ES", emp: 42, email: "marta.pastor@albacrm.example", src: "Apollo", zb: "valid", sig: "Contratando (otros)", s: "CRM para inmobiliarias; contratando ventas.", fit: 4, why: "Encaja; señal débil", role: "CEO / Fundador" },
  { n: "Rita Ribeiro", c: "Head of Finance", co: "Sílex Data", web: "silexdata.example", cc: "PT", emp: 29, email: "rita.ribeiro@silexdata.example", src: "Clay", zb: "valid", sig: "Contratando (otros)", s: "Analítica para comercios; ofertas de producto.", fit: 4, why: "Encaja; decide finanzas", role: "Finanzas" },
  { n: "Joana Mendes", c: "CEO", co: "Fénix Learning", web: "fenixlearning.example", cc: "PT", emp: 47, email: "joana.mendes@fenixlearning.example", src: "Clay", zb: "valid", sig: "Expansión internacional", s: "Formación online; abre mercado en España.", fit: 4, why: "Encaja; se expande", role: "CEO / Fundador" },
  { n: "Víctor Marín", c: "CEO", co: "Zarza Tech", web: "zarzatech.example", cc: "ES", emp: 47, email: "victor.marin@zarzatech.example", src: "Apollo", zb: "valid", sig: "Sin señal", s: "Sin datos", fit: 4, why: "Encaja en tamaño; sin datos", role: "CEO / Fundador" },
  { n: "Carmen Font", c: "Managing Partner", co: "Vértice Digital", web: "verticedigital.example", cc: "ES", emp: 40, email: "carmen.font@verticedigital.example", src: "Apollo", zb: "valid", sig: "Sin señal", s: "Agencia de marketing para marcas de moda.", fit: 1, why: "Agencia: excluida", role: "CEO / Fundador" },
  { n: "Óscar Ortega", c: "Co-founder & COO", co: "Mosto Ops", web: "mostoops.example", cc: "ES", emp: 49, email: "oscar.ortega@mostoops.example", src: "Clay", zb: "invalid", sig: "Contratando finanzas", s: "Operaciones para agencias; busca finanzas.", fit: 5, why: "Encaja y contrata finanzas", role: "Operaciones" },
  { n: "Elena Herrera", c: "CEO", co: "Nácar Retail", web: "nacarretail.example", cc: "ES", emp: 33, email: "elena.herrera@nacarretail.example", src: "Clay", zb: "catch-all", sig: "Contratando (otros)", s: "Inventario para tiendas; ofertas abiertas.", fit: 5, why: "SaaS 10–50 con señal", role: "CEO / Fundador" },
];

/** La misma cuenta que la columna V de la hoja. */
function score(l: Lead): number {
  if (l.zb === "invalid") return 0;
  return l.fit * 10 + SIG_PTS[l.sig] + ROLE_PTS[l.role] + (l.zb === "valid" ? 10 : l.zb === "catch-all" ? 3 : 0);
}
const qualifies = (l: Lead) => l.zb === "valid" && l.fit >= 3;
const tierOf = (l: Lead) => (!qualifies(l) ? "—" : score(l) >= 90 ? "A" : score(l) >= 70 ? "B" : "C");
const QUAL = LEADS.filter(qualifies).sort((a, b) => score(b) - score(a));

function zbTag(z: Zb) {
  return <Tag tone={z === "valid" ? "ok" : z === "invalid" ? "bad" : "warn"}>{z}</Tag>;
}
function tierTag(x: string) {
  if (x === "—") return <span style={{ color: "#9a96ad" }}>—</span>;
  return <Tag tone={x === "A" ? "ok" : x === "B" ? "info" : "mute"}>Tier {x}</Tag>;
}
function sigTag(s: Sig) {
  return <Tag tone={s === "Sin señal" ? "mute" : s.startsWith("Ronda") || s === "Contratando finanzas" ? "ok" : "info"}>{s}</Tag>;
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Consigue tus primeros 100 leads con IA" />;
}

// ── Recreación de HubSpot ────────────────────────────────
function HubShell({ children, section, crumbs }: { children: ReactNode; section: string; crumbs?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f5f8fa", color: HUB_INK }}>
      <nav style={{ width: 52, background: "#2d3e50", display: "grid", alignContent: "start", justifyItems: "center", gap: 16, paddingTop: 12 }}>
        <Glyph k="hubspot" size={28} />
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ width: 18, height: 18, borderRadius: 5, background: i === 1 ? "#fff" : "rgba(255,255,255,.28)" }} />
        ))}
      </nav>
      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 44, padding: "0 18px", background: "#fff", borderBottom: "1px solid #dfe3eb", fontSize: 13 }}>
          <b style={{ fontSize: 15 }}>{section}</b>
          {crumbs && <span style={{ color: "#7c98b6" }}>{crumbs}</span>}
          <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 4, border: "1px solid #cbd6e2", fontSize: 12 }}>Buscar en HubSpot</span>
          <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#eaf0f6", display: "grid", placeItems: "center", fontSize: 12 }}>⚙</span>
        </div>
        {children}
      </main>
    </div>
  );
}

const HUB_COLS: GridCol[] = [
  { h: "Nombre", w: 140 },
  { h: "Empresa", w: 132 },
  { h: "Correo", w: 250 },
  { h: "Señal de compra", w: 270 },
  { h: "Puntuación ICP", w: 110, align: "center" },
  { h: "Tier ICP", w: 84, align: "center" },
  { h: "Estado del lead", w: 110 },
];
function hubRow(l: Lead): ReactNode[] {
  return [
    <b key="n" style={{ color: "#0091ae" }}>{l.n}</b>,
    l.co,
    <span key="e">
      {l.email} <span style={{ color: OK }}>✓</span>
    </span>,
    <span key="s" style={{ color: l.s === "Sin datos" ? "#9a96ad" : HUB_INK }}>{l.s}</span>,
    <b key="p">{score(l)}</b>,
    tierTag(tierOf(l)),
    "Nuevo",
  ];
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const funnel = [
    ["Lista de Apollo", 130],
    ["Con email", 126],
    ["Email valid", 111],
    ["Encaje ≥ 3", 104],
    ["Cualificados", 100],
  ] as const;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5000, [640, 360, 1]],
          [6200, [600, 330, 1.35]],
          [10000, [600, 330, 1.35]],
          [11000, [860, 330, 1.35]],
          [14800, [860, 330, 1.35]],
          [15800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={30} y={40} w={1220} h={560} url="app.hubspot.com/contacts · Contactos" style={rise(inn(t, 0, 700), 40)}>
          <HubShell section="Contactos" crumbs="100 registros">
            <div style={{ display: "flex", gap: 8, padding: "10px 18px" }}>
              {["Todos los contactos", "Tier A · esta semana", "Mis contactos"].map((v, i) => (
                <span key={v} style={{ padding: "6px 12px", borderRadius: 4, fontSize: 12.5, fontWeight: 600, background: i === 1 ? "#fff" : "transparent", border: i === 1 ? "1px solid #cbd6e2" : "1px solid transparent", borderBottom: i === 1 ? `2px solid ${HUB}` : undefined }}>
                  {v}
                </span>
              ))}
            </div>
            <Grid cols={HUB_COLS} rows={QUAL.map(hubRow)} t={t} at={800} every={170} rowH={44} head="#eaf0f6" style={{ margin: "0 18px", background: "#fff" }} rowStyle={(i) => (tierOf(QUAL[i]) === "A" ? { background: "#f0fbf4" } : undefined)} />
          </HubShell>
        </AppWindow>
        <Spot t={t} at={5600} until={10300} x={608} y={150} w={270} h={270} r={8} />
        <Spot t={t} at={10700} until={15000} x={878} y={150} w={194} h={270} r={8} />
      </Camera>
      <div style={{ ...panel, left: 860, top: 330, width: 380, padding: 20, ...rise(inn(t, 15600, 600), 24) }}>
        <small style={{ color: MUTED, fontWeight: 800, fontSize: 11.5 }}>Dashboard · cifra-base-100-leads.xlsx</small>
        {funnel.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "120px 1fr 40px", alignItems: "center", gap: 10, marginTop: 9, fontSize: 13.5 }}>
            <span>{k}</span>
            <span style={{ height: 14, borderRadius: 7, background: "#f1f0f6" }}>
              <i style={{ display: "block", height: "100%", borderRadius: 7, width: `${(v / 130) * 100 * inn(t, 16200 + i * 450, 600)}%`, background: i === 4 ? OK : "#8d7dff" }} />
            </span>
            <b style={{ textAlign: "right" }}>{v}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 03 · El sistema ───────────────────────────────────────
function Sistema({ t }: SceneProps) {
  const steps: { k: GlyphKind; name: string; role: string; out: string; at: number }[] = [
    { k: "page", name: "ICP", role: "A quién buscas", out: "6 líneas", at: 4500 },
    { k: "apollo", name: "Apollo", role: "Buscar personas", out: "48.210 → 130", at: 6500 },
    { k: "clay", name: "Clay", role: "Emails + IA", out: "126 con email", at: 10000 },
    { k: "zerobounce", name: "ZeroBounce", role: "Verificar", out: "111 valid", at: 15000 },
    { k: "sheets", name: "La hoja", role: "Puntuar 0–100", out: "100 cualifican", at: 16600 },
    { k: "hubspot", name: "HubSpot", role: "Tu CRM", out: "30 A · 50 B · 20 C", at: 18200 },
  ];
  const w = 172;
  const gap = 22;
  const x0 = (1280 - (steps.length * w + (steps.length - 1) * gap)) / 2;
  const flow = prog(t, 4800, 19000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        6 pasos · <em>cada uno filtra al anterior</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path d={`M${x0 + w / 2} 360 L${x0 + 5 * (w + gap) + w / 2} 360`} stroke="rgba(255,180,160,.5)" strokeWidth="3" fill="none" strokeDasharray="10 10" strokeDashoffset={-t / 30} style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }} />
      </svg>
      {steps.map((s, i) => (
        <div key={s.name} className="axr-vs__tool" style={{ left: x0 + i * (w + gap), width: w, top: 250, ...pop(inn(t, s.at, 600)) }}>
          <span style={{ position: "absolute", left: 12, top: 10, fontSize: 12, fontWeight: 800, color: "#8d7dff", padding: 0 }}>0{i + 1}</span>
          <Glyph k={s.k} size={54} />
          <b>{s.name}</b>
          <span>{s.role}</span>
          <small style={{ background: i === 5 ? "#e7f6f3" : "#ecebff", color: i === 5 ? "#0b7a6b" : "#4a3bd6" }}>{s.out}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 140, right: 140, top: 500, display: "flex", justifyContent: "center", gap: 14, ...rise(inn(t, 19500, 600), 20) }}>
        {["Apollo Free · 75 créditos", "Clay Free · 100 + 500", "ZeroBounce · 100/mes", "HubSpot Free · 1.000 contactos"].map((x) => (
          <span key={x} style={{ padding: "8px 14px", borderRadius: 999, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", color: "#e4e0ff", fontSize: 14, fontWeight: 600 }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 04 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  const rows: { at: number; job: string; pick: [GlyphKind, string, string]; alts: [string, string][] }[] = [
    { at: 5500, job: "Buscar", pick: ["apollo", "Apollo", "Filtra por ronda y empleo · exporta CSV gratis"], alts: [["Sales Navigator", "No exporta listas · 119,99 US$/mes"], ["Lusha", "40 créditos/mes en Free"]] },
    { at: 12500, job: "Enriquecer + IA", pick: ["clay", "Clay", "Cascada de proveedores + IA con web en una tabla"], alts: [["Databar", "150 créditos/mes · menos proveedores"], ["Bitscale", "200 créditos · Growth 349 US$/mes"]] },
    { at: 19000, job: "Verificar", pick: ["zerobounce", "ZeroBounce", "100 validaciones gratis cada mes · separa catch-all"], alts: [["MillionVerifier", "100 de bienvenida · barato a volumen"], ["NeverBounce", "Desde 8 US$ / 1.000 · sin cupo mensual"]] },
    { at: 23000, job: "CRM", pick: ["hubspot", "HubSpot", "Free: 1.000 contactos · base legal del RGPD al importar"], alts: [["Attio", "Free generoso · base legal a mano"], ["folk", "Desde 24 US$ · prueba 14 días"]] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, right: 60, display: "flex", alignItems: "baseline", gap: 16, ...rise(inn(t, 0, 500), 16) }}>
        <b style={{ fontSize: 34, letterSpacing: "-.03em", color: INK }}>3 herramientas por trabajo</b>
        <span style={{ color: MUTED, fontSize: 17 }}>elegimos la mejor para este caso y la usamos de ejemplo</span>
      </div>
      <div style={{ ...panel, left: 60, top: 110, width: 1160, padding: "10px 0", ...rise(inn(t, 300, 600), 24) }}>
        <div style={{ display: "grid", gridTemplateColumns: "160px 430px 1fr 1fr", padding: "8px 20px", fontSize: 12.5, fontWeight: 800, color: MUTED, letterSpacing: ".06em" }}>
          <span>TRABAJO</span>
          <span>LA ELEGIDA</span>
          <span>ALTERNATIVA 1</span>
          <span>ALTERNATIVA 2</span>
        </div>
        {rows.map((r, i) => {
          const on = t >= r.at;
          const live = on && (i === rows.length - 1 || t < rows[i + 1].at);
          return (
            <div key={r.job} style={{ display: "grid", gridTemplateColumns: "160px 430px 1fr 1fr", alignItems: "center", padding: "16px 20px", borderTop: `1px solid ${LINE}`, background: live ? "#fbfaff" : "#fff", opacity: on ? 1 : 0.35, transition: "opacity .3s" }}>
              <b style={{ fontSize: 18 }}>{r.job}</b>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 12, border: `2px solid ${on ? OK : LINE}`, background: on ? "#f1fbf8" : "#fff", marginRight: 16 }}>
                <Glyph k={r.pick[0]} size={34} />
                <span style={{ display: "grid" }}>
                  <b style={{ fontSize: 16 }}>
                    {r.pick[1]} <Tag tone="ok" style={{ marginLeft: 4, opacity: inn(t, r.at + 400, 300) }}>✓ Elegida</Tag>
                  </b>
                  <small style={{ fontSize: 12.5, color: "#3d3950" }}>{r.pick[2]}</small>
                </span>
              </div>
              {r.alts.map(([n, d], j) => (
                <div key={n} style={{ padding: "8px 12px", marginRight: 10, borderRadius: 10, background: "#f7f6fb", fontSize: 13, ...rise(inn(t, r.at + 900 + j * 500, 400), 8) }}>
                  <b style={{ display: "block", fontSize: 14 }}>{n}</b>
                  <span style={{ color: MUTED }}>{d}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <Rule t={t} at={25500} until={28000} label="Precios" style={{ left: 60, bottom: 40 }}>
        Comprobados el 2/12/2026. Cambian: míralos en su web.
      </Rule>
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "apollo", name: "Apollo", url: "apollo.io/sign-up", plan: "Free · 75 créditos/mes", at: 8000 },
    { k: "clay", name: "Clay", url: "app.clay.com/signup", plan: "Free · 100 data credits + 500 actions", at: 11000 },
    { k: "zerobounce", name: "ZeroBounce", url: "zerobounce.net/members/signup", plan: "Freemium · 100 validaciones/mes", at: 14000 },
    { k: "hubspot", name: "HubSpot CRM", url: "app.hubspot.com/signup-hubspot/crm", plan: "Free · 1.000 contactos", at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 90, top: 70, width: 760, padding: "26px 30px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "6px 0 18px", fontSize: 30, letterSpacing: "-.03em" }}>Abre estas 4 cuentas</h3>
        {items.map((it) => {
          const done = t > it.at + 900;
          return (
            <div key={it.name} style={{ display: "grid", gridTemplateColumns: "34px 40px 1fr auto", alignItems: "center", gap: 14, padding: "12px 14px", marginTop: 10, borderRadius: 14, border: `1px solid ${done ? "#bfe7dd" : LINE}`, background: done ? "#f1fbf8" : "#fff", ...rise(inn(t, 500 + items.indexOf(it) * 250), 10) }}>
              <span className="axr-vs__check" style={done ? { background: OK, borderColor: OK } : undefined}>
                {done ? "✓" : ""}
              </span>
              <Glyph k={it.k} size={36} />
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 17 }}>{it.name}</b>
                <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 14, color: "#4a3bd6", background: t > it.at - 200 && t < it.at + 2600 ? "#ecebff" : undefined, borderRadius: 4 }}>
                  https://{it.url}
                </span>
              </span>
              <Tag tone="mute">{it.plan}</Tag>
            </div>
          );
        })}
      </div>
      <div style={{ ...panel, left: 890, top: 90, width: 320, padding: 20, background: "#fff4dc", boxShadow: "none", ...pop(inn(t, 3800, 500)) }}>
        <b style={{ fontSize: 15, color: "#8a5a00" }}>Con email de empresa</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5a4300" }}>Con un Gmail o un Hotmail, Apollo te da menos créditos y ZeroBounce no regala las 100 validaciones mensuales.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 300, width: 320, padding: 20, ...pop(inn(t, 19000, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>DEBAJO DEL VÍDEO</small>
        <b style={{ display: "block", fontSize: 17, margin: "6px 0" }}>Ficha de herramientas</b>
        <p style={{ margin: 0, fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Enlace exacto de alta, plan, precio y programas para startups de las 12 herramientas comparadas.</p>
      </div>
      <Cursor t={t} path={[[7000, [700, 640]], [7800, [420, 222]], [10800, [440, 300]], [13800, [480, 378]], [16300, [520, 456]], [18800, [1120, 560]]]} clicks={[8000, 11000, 14000, 16500]} />
    </div>
  );
}

// ── 06 · El cliente ideal ─────────────────────────────────
function Icp({ t }: SceneProps) {
  const map = [
    ["Sector", "Industry & Keywords"],
    ["Tamaño", "# Employees"],
    ["Zona", "Contact location"],
    ["Quién decide", "Job Titles"],
    ["Señal", "Funding · Job Postings"],
    ["A quién NO", "Exclude keywords"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Cifra · cliente ideal" sub="Caso de ejemplo (inventado)" rows={ICP_EXAMPLE} starts={[5200, 6600, 7800, 8800, 15500, 18000]} color={CLAY} keyWidth={210} style={{ left: 50, top: 80, width: 760 }} />
      <div style={{ ...panel, left: 840, top: 80, width: 390, padding: 20, ...rise(inn(t, 9500, 600), 20) }}>
        <small style={{ color: CLAY, fontWeight: 800, letterSpacing: ".08em" }}>CADA LÍNEA = UN FILTRO DE APOLLO</small>
        {map.map(([a, b], i) => (
          <div key={a} style={{ display: "grid", gridTemplateColumns: "110px 18px 1fr", alignItems: "center", gap: 6, marginTop: 10, fontSize: 14, ...rise(inn(t, 10000 + i * 450, 400), 8) }}>
            <b>{a}</b>
            <span style={{ color: MUTED }}>→</span>
            <span style={{ padding: "4px 8px", borderRadius: 6, background: i === 4 ? "#e7f6f3" : i === 5 ? "#fdecea" : "#ecebff", color: i === 4 ? "#0b7a6b" : i === 5 ? "#b3261e" : "#3b2fb8", fontWeight: 700, fontSize: 13 }}>{b}</span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 840, top: 430, width: 390, padding: 18, background: "#1d1b3a", color: "#fff", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ color: APOLLO_Y, fontSize: 14 }}>La señal es el «por qué ahora»</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#e4e0ff" }}>Una startup que acaba de levantar ronda o busca a alguien de finanzas tiene el problema hoy, no algún día.</p>
      </div>
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── Recreación de Apollo ─────────────────────────────────
function ApolloShell({ children, side, count: n, credits = 0 }: { children: ReactNode; side: ReactNode; count: string; credits?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f6f9", color: INK }}>
      <nav style={{ width: 54, background: APOLLO, display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 14 }}>
        <span style={{ width: 26, height: 26, borderRadius: 8, background: APOLLO_Y }} />
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={{ width: 20, height: 20, borderRadius: 6, background: i === 0 ? "#fff" : "rgba(255,255,255,.25)" }} />
        ))}
      </nav>
      <aside style={{ width: 290, background: "#fff", borderRight: `1px solid ${LINE}`, padding: "14px 14px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <b style={{ fontSize: 16 }}>People</b>
          <small style={{ color: MUTED }}>Filters</small>
        </div>
        {side}
      </aside>
      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "#fff", borderBottom: `1px solid ${LINE}` }}>
          <b>Total</b>
          <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 800, fontSize: 18 }}>{n}</span>
          <span style={{ marginLeft: 14, fontSize: 12, color: MUTED }}>Credits used</span>
          <b style={{ fontSize: 13, color: credits > 0 ? "#8a5a00" : OK, fontVariantNumeric: "tabular-nums" }}>{credits} / 75</b>
          <span style={{ marginLeft: "auto", padding: "6px 12px", border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 12.5 }}>Save search</span>
          <span style={{ padding: "6px 12px", border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 12.5 }}>Add to list</span>
          <span style={{ padding: "6px 12px", border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 12.5 }}>Export</span>
        </div>
        {children}
      </main>
    </div>
  );
}

function FilterBlock({ t, label, chips, at, every = 500, neg }: { t: number; label: string; chips: string[]; at: number; every?: number; neg?: boolean }) {
  const open = t >= at - 300;
  return (
    <div style={{ borderTop: `1px solid ${LINE}`, padding: "9px 2px", background: open && t < at + chips.length * every + 900 ? "#fffbe8" : undefined }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 13 }}>
        <span>{label}</span>
        <span style={{ color: MUTED }}>{open ? "▴" : "▾"}</span>
      </div>
      {open && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
          {chips.map((c, i) => {
            const p = inn(t, at + i * every, 300);
            if (p <= 0) return null;
            return (
              <span key={c} style={{ ...pop(p), padding: "3px 8px", borderRadius: 6, fontSize: 12, fontWeight: 600, background: neg ? "#fdecea" : "#ecebff", color: neg ? "#b3261e" : "#3b2fb8" }}>
                {neg ? "– " : ""}
                {c} ×
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

const APOLLO_COLS: GridCol[] = [
  { h: "", w: 30, align: "center" },
  { h: "Name", w: 136 },
  { h: "Title", w: 150 },
  { h: "Company", w: 128 },
  { h: "Location", w: 100 },
  { h: "Employees", w: 78, align: "center" },
  { h: "Email", w: 160 },
];

function check(on: boolean) {
  return <span style={{ width: 14, height: 14, borderRadius: 4, border: `2px solid ${on ? "#4a3bd6" : "#cfcbe3"}`, background: on ? "#4a3bd6" : "#fff", color: "#fff", fontSize: 10, display: "inline-grid", placeItems: "center", boxSizing: "border-box" }}>{on ? "✓" : ""}</span>;
}

function apolloRows(t: number, opts: { checkAt?: number; revealAt?: number } = {}): ReactNode[][] {
  return LEADS.map((l, i) => {
    const on = opts.checkAt !== undefined && t > opts.checkAt + i * 120;
    const revealed = opts.revealAt !== undefined && l.src === "Apollo" && t > opts.revealAt + i * 260;
    return [
      check(on),
      <b key="n">{l.n}</b>,
      l.c,
      l.co,
      l.cc === "PT" ? "Lisboa, PT" : i % 2 ? "Madrid, ES" : "Barcelona, ES",
      l.emp,
      revealed ? <span key="e" style={{ fontSize: 11.5, color: OK }}>✓ {l.email.split("@")[0]}@…</span> : <span key="e" style={{ padding: "2px 8px", borderRadius: 6, background: "#f1f0f6", fontSize: 11.5 }}>Access email</span>,
    ];
  });
}

// ── 07 · Filtros en Apollo ────────────────────────────────
function ApolloFiltros({ t }: SceneProps) {
  const steps: [number, number, number][] = [
    [5200, 9000, 3950],
    [10200, 11600, 1284],
    [12800, 14400, 612],
    [15800, 17000, 362],
    [18400, 19800, 241],
    [21400, 22600, 214],
  ];
  let n = 48210;
  for (let i = 0; i < steps.length; i++) {
    const [a, b, v] = steps[i];
    if (t >= a) n = count(t, a, b, i === 0 ? 48210 : steps[i - 1][2], v);
  }
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4000, [640, 360, 1]],
          [5000, [380, 330, 1.4]],
          [23200, [380, 330, 1.4]],
          [24400, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="app.apollo.io/#/people" style={rise(inn(t, 0, 600), 30)}>
          <ApolloShell
            count={es(n)}
            side={
              <>
                <FilterBlock t={t} label="Job Titles" chips={["CEO", "Founder", "Co-founder", "Head of Finance", "COO"]} at={5200} every={600} />
                <FilterBlock t={t} label="Contact location" chips={["Spain", "Portugal"]} at={10200} every={700} />
                <FilterBlock t={t} label="# Employees" chips={["11–20", "21–50"]} at={12800} every={700} />
                <FilterBlock t={t} label="Industry & Keywords" chips={["Computer Software", "SaaS"]} at={15800} every={600} />
                <FilterBlock t={t} label="Exclude keywords" chips={["agency", "consulting", "outsourcing"]} at={18400} every={450} neg />
                <FilterBlock t={t} label="Email Status" chips={["Verified"]} at={21400} />
              </>
            }
          >
            <div style={{ opacity: t < 5000 ? 0.4 : 1 }}>
              <Grid cols={APOLLO_COLS} rows={apolloRows(t)} t={t} at={t < 21000 ? 400 : 21800} every={70} rowH={44} head="#fafafc" />
            </div>
          </ApolloShell>
        </AppWindow>
      </Camera>
      <Toast t={t} at={24000} until={27800} x={470} y={650} tone="ok">
        De 48.210 a 214 personas · 0 créditos gastados
      </Toast>
      <Cursor t={t} path={[[600, [700, 500]], [4400, [700, 400]]]} hidden={t > 4600} />
    </div>
  );
}

// ── 08 · Señales en Apollo ────────────────────────────────
function ApolloSenales({ t }: SceneProps) {
  const n = t < 4200 ? 214 : t < 8800 ? count(t, 4400, 5600, 214, 38) : count(t, 9000, 10200, 38, 71);
  const modal = t >= 13000 && t < 18000;
  const cols: GridCol[] = [
    { h: "Name", w: 140 },
    { h: "Company", w: 140 },
    { h: "Last funding", w: 150 },
    { h: "Job postings", w: 150 },
    { h: "", w: 120 },
  ];
  const rows = LEADS.filter((l) => l.sig !== "Sin señal").map((l) => [
    <b key="n">{l.n}</b>,
    l.co,
    l.sig === "Ronda ≤ 12 meses" ? <Tag key="f" tone="ok">Seed · hace 4 meses</Tag> : <span key="f" style={{ color: MUTED }}>—</span>,
    l.sig.startsWith("Contratando") ? <Tag key="j" tone={l.sig === "Contratando finanzas" ? "ok" : "info"}>{l.sig === "Contratando finanzas" ? "Finance · 1" : "Sales · 2"}</Tag> : <span key="j" style={{ color: MUTED }}>—</span>,
    t > 18000 ? <Tag key="s" tone="warn">⚡ Con señal</Tag> : "",
  ]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.apollo.io/#/people">
        <ApolloShell
          count={String(n)}
          side={
            <>
              <div style={{ display: "grid", gap: 6, marginBottom: 8 }}>
                {["Job Titles · 5", "Location · 2", "# Employees · 2", "Industry · 2", "Exclude · 3", "Email Status · 1"].map((f) => (
                  <span key={f} style={{ padding: "6px 10px", borderRadius: 8, background: "#f7f6fb", fontSize: 12.5, color: MUTED }}>
                    {f}
                  </span>
                ))}
              </div>
              <FilterBlock t={t} label="Funding" chips={["Last round: < 12 months"]} at={4400} />
              <FilterBlock t={t} label="Job Postings" chips={["finance", "controller"]} at={9000} every={600} />
              {t > 9000 && <div style={{ marginTop: 8, fontSize: 12, color: MUTED, ...rise(inn(t, 10400, 400), 6) }}>Cualquiera de las dos (OR)</div>}
            </>
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={t < 4200 ? -1000 : 5000} every={110} rowH={46} head="#fafafc" />
        </ApolloShell>
      </AppWindow>
      {modal && (
        <div style={{ ...panel, left: 460, top: 170, width: 420, padding: 22, ...pop(inn(t, 13000, 400)) }}>
          <b style={{ fontSize: 17 }}>Save search</b>
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 8, border: "2px solid #4a3bd6", fontSize: 15 }}>
            {typed("Cifra · ICP con señal", t, 13600, 18)}
            <Caret t={t} color="#4a3bd6" />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, fontSize: 14 }}>
            <span>Email me new results · weekly</span>
            <span style={{ width: 36, height: 20, borderRadius: 10, background: t > 15200 ? OK : "#d6d3e6", position: "relative" }}>
              <i style={{ position: "absolute", top: 2, left: t > 15200 ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
            </span>
          </div>
          <div style={{ marginTop: 14, textAlign: "right" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: APOLLO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Save</span>
          </div>
        </div>
      )}
      <Spot t={t} at={4300} until={8400} x={115} y={318} w={290} h={60} r={8} />
      <Spot t={t} at={8900} until={12600} x={115} y={380} w={290} h={60} r={8} />
      <Cursor t={t} path={[[3500, [600, 500]], [4300, [240, 345]], [8600, [240, 345]], [9000, [240, 405]], [12400, [700, 300]], [12900, [1000, 75]], [15000, [800, 250]], [15200, [845, 262]], [16800, [820, 320]], [17200, [820, 320]]]} clicks={[4400, 9000, 13000, 15200, 17200]} />
    </div>
  );
}

// ── 09 · Lista, créditos y exportación ────────────────────
function ApolloLista({ t }: SceneProps) {
  const modal = t >= 1500 && t < 5600;
  const credits = t < 11000 ? 0 : count(t, 11000, 15500, 0, 75);
  const exportMenu = t >= 16500 && t < 21000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.apollo.io/#/lists · Cifra · Primeros 100">
        <ApolloShell
          count="130"
          credits={credits}
          side={
            <div style={{ color: MUTED, fontSize: 12.5, display: "grid", gap: 8 }}>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#fffbe8", color: INK, fontWeight: 700 }}>⚡ Cifra · ICP con señal · 71</span>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f7f6fb" }}>Cifra · ICP · 214</span>
              <span style={{ marginTop: 10, color: INK, fontWeight: 700 }}>Seleccionadas: {t > 700 ? count(t, 700, 1400, 0, 130) : 0}</span>
              <div style={{ marginTop: 14, padding: 12, borderRadius: 10, border: `1px solid ${LINE}`, background: "#fff", color: INK, ...rise(inn(t, 6000, 500), 10) }}>
                <b style={{ fontSize: 13 }}>Coste en créditos</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 4, marginTop: 6 }}>
                  <span>Ver email</span>
                  <b>1</b>
                  <span style={{ color: BAD }}>Ver móvil</span>
                  <b style={{ color: BAD }}>8</b>
                  <span>Buscar y filtrar</span>
                  <b style={{ color: OK }}>0</b>
                </div>
              </div>
            </div>
          }
        >
          <Grid cols={APOLLO_COLS} rows={apolloRows(t, { checkAt: 200, revealAt: 11200 })} t={t} at={-1000} rowH={44} head="#fafafc" />
        </ApolloShell>
      </AppWindow>
      {modal && (
        <div style={{ ...panel, left: 470, top: 180, width: 380, padding: 22, ...pop(inn(t, 1500, 400)) }}>
          <b style={{ fontSize: 17 }}>Add to list</b>
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 8, border: "2px solid #4a3bd6", fontSize: 15 }}>
            {typed("Cifra · Primeros 100", t, 2200, 16)}
            <Caret t={t} color="#4a3bd6" />
          </div>
          <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: APOLLO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Save 130</span>
          </div>
        </div>
      )}
      <Toast t={t} at={5000} until={7000} x={460} y={60} tone="ok">
        130 personas en «Cifra · Primeros 100» · 0 créditos
      </Toast>
      <Rule t={t} at={11200} until={16200} label="Ni un móvil" style={{ left: 820, top: 470, bottom: "auto" }}>
        75 emails = 75 créditos. Un solo móvil se come 8.
      </Rule>
      {exportMenu && (
        <div style={{ ...panel, left: 760, top: 110, width: 420, padding: 20, ...pop(inn(t, 16500, 400)) }}>
          <b style={{ fontSize: 16 }}>Export · 130 contacts</b>
          <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, border: `2px solid ${OK}`, background: "#f1fbf8", fontSize: 13 }}>
            <b>CSV</b> · nombre, cargo, empresa, dominio, email si lo has revelado
          </div>
          <div style={{ marginTop: 12, textAlign: "right" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: APOLLO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Export CSV</span>
          </div>
        </div>
      )}
      {t > 18500 && (
        <div style={{ position: "absolute", left: 760, top: 300, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.2)", ...rise(inn(t, 18500, 500), 14) }}>
          <FileIcon ext="CSV" color={SHEETS} />
          <span style={{ fontSize: 14 }}>
            <b>cifra-primeros-100.csv</b>
            <br />
            <small style={{ color: MUTED }}>75 con email · 55 sin email → Clay</small>
          </span>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [0, [300, 150]],
          [600, [140, 520]],
          [1300, [1080, 75]],
          [4200, [760, 300]],
          [4700, [800, 290]],
          [10400, [1000, 230]],
          [11100, [1040, 236]],
          [16000, [1150, 75]],
          [17800, [1100, 230]],
          [18200, [1110, 236]],
        ]}
        clicks={[1400, 4800, 11200, 16300, 18200]}
      />
      <Turn t={t} at={21500} min={8} />
    </div>
  );
}

// ── Recreación de Clay ───────────────────────────────────
function ClayShell({ children, panelBody, rows, credits = 0, actions = 0 }: { children: ReactNode; panelBody?: ReactNode; rows: number; credits?: number; actions?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderBottom: `1px solid ${LINE}` }}>
        <Glyph k="clay" size={26} />
        <b>Cifra · Primeros 100</b>
        <Tag tone="mute">{rows} / 200 rows</Tag>
        <span style={{ marginLeft: "auto", fontSize: 12, color: MUTED }}>Data credits</span>
        <b style={{ fontSize: 12.5, fontVariantNumeric: "tabular-nums" }}>{credits} / 100</b>
        <span style={{ width: 90, height: 8, borderRadius: 4, background: "#f1f0f6", overflow: "hidden" }}>
          <i style={{ display: "block", width: `${credits}%`, height: "100%", background: CLAY }} />
        </span>
        <span style={{ fontSize: 12, color: MUTED, marginLeft: 8 }}>Actions</span>
        <b style={{ fontSize: 12.5, fontVariantNumeric: "tabular-nums" }}>{actions} / 500</b>
      </div>
      <div style={{ position: "absolute", left: 0, top: 50, bottom: 0, right: panelBody ? 380 : 0, overflow: "hidden" }}>{children}</div>
      {panelBody && <aside style={{ position: "absolute", right: 0, top: 50, bottom: 0, width: 380, borderLeft: `1px solid ${LINE}`, background: "#fcfbff", padding: 18, overflow: "hidden" }}>{panelBody}</aside>}
    </div>
  );
}

function Spinner({ t }: { t: number }) {
  return <i style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: `2px solid ${CLAY}`, borderRightColor: "transparent", transform: `rotate(${t / 2}deg)` }} />;
}

function Field({ label, children, hl }: { label: string; children: ReactNode; hl?: boolean }) {
  return (
    <div style={{ marginTop: 10 }}>
      <small style={{ color: MUTED, fontWeight: 700, fontSize: 11.5 }}>{label}</small>
      <div style={{ marginTop: 4, padding: "8px 10px", borderRadius: 8, border: `1px solid ${hl ? CLAY : LINE}`, background: hl ? "#fff7f0" : "#fff", fontSize: 13, boxShadow: hl ? "0 0 0 3px rgba(255,122,26,.15)" : undefined }}>{children}</div>
    </div>
  );
}

// ── 10 · Importar en Clay ─────────────────────────────────
function ClayImportar({ t }: SceneProps) {
  const fileX = track(t, [
    [1000, 1100],
    [3200, 560],
  ]);
  const dropped = t > 3800;
  const menu = t > 18300;
  const cols: GridCol[] = [
    { h: "First Name", w: 100 },
    { h: "Last Name", w: 100 },
    { h: "Title", w: 150 },
    { h: "Company Name", w: 130 },
    { h: "Domain", w: 170 },
    { h: "Email", w: 150 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables" style={rise(inn(t, 0, 600), 30)}>
        <ClayShell rows={dropped ? 130 : 0}>
          {!dropped ? (
            <div style={{ position: "absolute", inset: 40, border: `2px dashed ${t > 2400 ? CLAY : "#d6d3e6"}`, borderRadius: 16, display: "grid", placeItems: "center", color: MUTED, background: t > 2400 ? "#fff7f0" : "#fff" }}>
              <div style={{ textAlign: "center" }}>
                <b style={{ fontSize: 20, color: INK }}>Import CSV</b>
                <p style={{ margin: "6px 0 0" }}>New › Table › Import CSV · suelta el archivo de Apollo</p>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex" }}>
              <Grid
                cols={cols}
                rows={LEADS.map((l) => {
                  const [f, ...rest] = l.n.split(" ");
                  return [f, rest.join(" "), l.c, l.co, l.web, l.src === "Apollo" ? <span key="e" style={{ fontSize: 11.5 }}>{l.email.split("@")[0]}@…</span> : <span key="e" style={{ color: "#c9c5da" }}>vacío</span>];
                })}
                t={t}
                at={4000}
                every={110}
                numbers
                rowH={40}
              />
              <div style={{ width: 170, borderLeft: `1px solid ${LINE}`, padding: 8 }}>
                <span style={{ display: "block", padding: "6px 10px", borderRadius: 8, fontSize: 12.5, fontWeight: 700, color: CLAY, border: `1px dashed ${CLAY}`, boxShadow: t > 14500 && t < 19000 ? `0 0 0 ${3 + Math.sin(t / 180) * 2}px rgba(255,122,26,.25)` : undefined }}>＋ Add column</span>
                {menu && (
                  <div style={{ marginTop: 6, ...panel, position: "relative", padding: 6, fontSize: 12.5, ...pop(inn(t, 18300, 300)) }}>
                    {["Add enrichment", "Use AI", "Formula", "Text"].map((m, i) => (
                      <div key={m} style={{ padding: "7px 8px", borderRadius: 6, background: i === 0 && t > 19500 ? "#fff1e2" : undefined, fontWeight: i < 2 ? 700 : 500 }}>
                        {m}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </ClayShell>
      </AppWindow>
      {!dropped && t > 1000 && (
        <div style={{ position: "absolute", left: fileX, top: 300, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.25)", zIndex: 30 }}>
          <FileIcon ext="CSV" color={SHEETS} />
          <b style={{ fontSize: 14 }}>cifra-primeros-100.csv</b>
        </div>
      )}
      <Spot t={t} at={4800} until={8800} x={95} y={80} w={830} h={30} r={6} />
      <div style={{ ...panel, left: 840, top: 420, width: 340, padding: 18, ...pop(inn(t, 9000, 500)), opacity: window_(t, 9000, 14300) }}>
        <b style={{ fontSize: 14 }}>Plan Free de Clay</b>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 13 }}>
          <span style={{ width: 70 }}>Filas</span>
          <span style={{ flex: 1, height: 10, borderRadius: 5, background: "#f1f0f6" }}>
            <i style={{ display: "block", height: "100%", borderRadius: 5, width: `${65 * inn(t, 9400, 800)}%`, background: CLAY }} />
          </span>
          <b>130 / 200</b>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>100 data credits y 500 actions al mes</small>
      </div>
      <Cursor
        t={t}
        path={[
          [1000, [1140, 320]],
          [3200, [600, 320]],
          [4200, [700, 420]],
          [17800, [1010, 99]],
          [19300, [1010, 140]],
          [21500, [1000, 150]],
        ]}
        clicks={[3300, 18300, 19500]}
      />
    </div>
  );
}

// ── 11 · Email en cascada ─────────────────────────────────
function ClayEmail({ t }: SceneProps) {
  const providers = ["Proveedor 1", "Proveedor 2", "Proveedor 3", "Proveedor 4"];
  const prov = Math.min(4, Math.floor(prog(t, 1500, 6000) * 4));
  const cond = t > 11000;
  const credits = t < 16500 ? 0 : count(t, 16500, 22000, 0, 55);
  const cols: GridCol[] = [
    { h: "Name", w: 130 },
    { h: "Company", w: 124 },
    { h: "Email (Apollo)", w: 130 },
    { h: <span style={{ color: CLAY }}>Find work email</span>, w: 270 },
  ];
  const rows = LEADS.map((l, i) => {
    const has = l.src === "Apollo";
    const at = 16800 + i * 420;
    return [
      l.n,
      l.co,
      has ? <span key="a" style={{ fontSize: 11.5 }}>✓ {l.email.split("@")[0]}…</span> : <span key="a" style={{ color: "#c9c5da" }}>vacío</span>,
      t < 16500 ? "" : has ? <span key="w" style={{ color: "#9a96ad", fontStyle: "italic" }}>omitida · ya tenía email</span> : t < at ? <Spinner key="s" t={t} /> : <span key="w">{l.email}</span>,
    ];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables">
        <ClayShell
          rows={130}
          credits={credits}
          panelBody={
            <div>
              <small style={{ color: MUTED, fontWeight: 700 }}>ADD ENRICHMENT</small>
              <b style={{ display: "block", fontSize: 17, margin: "4px 0 8px" }}>Find work email · waterfall</b>
              {providers.map((p, i) => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", marginBottom: 5, borderRadius: 8, border: `1px solid ${i === prov ? CLAY : LINE}`, background: i < prov ? "#fff7f0" : "#fff", fontSize: 12.5 }}>
                  <span style={{ width: 18, height: 18, borderRadius: "50%", background: i < prov ? CLAY : "#f1f0f6", color: "#fff", fontSize: 11, display: "grid", placeItems: "center" }}>{i + 1}</span>
                  {p}
                  <span style={{ marginLeft: "auto", color: MUTED, fontSize: 11.5 }}>si el anterior no lo encuentra ↓</span>
                </div>
              ))}
              <Field label="Inputs" hl={t > 6500 && t < 11000}>
                <Tag tone="info">/First Name</Tag> <Tag tone="info">/Last Name</Tag> <Tag tone="info">/Domain</Tag>
              </Field>
              <Field label="Run settings · Only run if" hl={t > 11000 && t < 16000}>
                {cond ? (
                  <span>
                    <Tag tone="info">/Email</Tag> <b>is empty</b>
                  </span>
                ) : (
                  <span style={{ color: "#9a96ad" }}>Siempre</span>
                )}
              </Field>
              <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, ...pop(inn(t, 20500, 500)) }}>
                <small style={{ color: MUTED }}>Encontrados</small>
                <div style={{ fontSize: 30, fontWeight: 800 }}>
                  {t > 20500 ? count(t, 20500, 21800, 0, 51) : 0}
                  <small style={{ fontSize: 14, color: MUTED }}> / 55 buscados · 4 sin email</small>
                </div>
              </div>
            </div>
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={-1000} numbers rowH={42} />
        </ClayShell>
      </AppWindow>
      <Rule t={t} at={11200} until={16200} label="Te ahorra la mitad" style={{ left: 80, bottom: 120 }}>
        Sin la condición, Clay buscaría también los 75 que ya trajiste de Apollo.
      </Rule>
      <Cursor t={t} path={[[10000, [600, 400]], [10900, [990, 448]], [12500, [990, 448]], [14500, [700, 400]]]} clicks={[11000]} />
    </div>
  );
}

// ── 12 · La columna de IA «Señal» ─────────────────────────
function ClayIa({ t }: SceneProps) {
  const prompt = "Investiga {{Company Name}} ({{Domain}}). Consulta SOLO su web, su página de empleo y notas de prensa. categoria: exactamente una de 5. frase: < 20 palabras. Si no encuentras nada fiable: «Sin datos». No inventes.";
  const run = t > 22000;
  const actions = run ? count(t, 22000, 25500, 0, 10) : 0;
  const cols: GridCol[] = [
    { h: "Company", w: 124 },
    { h: <span style={{ color: CLAY }}>Señal · categoria</span>, w: 170 },
    { h: <span style={{ color: CLAY }}>Señal · frase</span>, w: 300 },
  ];
  const rows = LEADS.map((l, i) => {
    const at = 22400 + i * 300;
    return [
      l.co,
      !run ? "" : t < at ? <Spinner key="s" t={t} /> : sigTag(l.sig),
      !run || t < at ? "" : <span key="v" style={{ color: l.s === "Sin datos" ? "#9a96ad" : INK, fontStyle: l.s === "Sin datos" ? "italic" : undefined }}>{l.s}</span>,
    ];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables">
        <ClayShell
          rows={130}
          credits={55}
          actions={actions}
          panelBody={
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small style={{ color: MUTED, fontWeight: 700 }}>USE AI · Señal</small>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  Web research
                  <span style={{ width: 30, height: 16, borderRadius: 8, background: t > 2500 ? OK : "#d6d3e6", position: "relative" }}>
                    <i style={{ position: "absolute", top: 2, left: t > 2500 ? 16 : 2, width: 12, height: 12, borderRadius: "50%", background: "#fff" }} />
                  </span>
                </span>
              </div>
              <div style={{ marginTop: 8, padding: 10, borderRadius: 10, border: `1px solid ${t > 4500 && t < 10500 ? CLAY : LINE}`, background: "#fff", fontSize: 12.5, lineHeight: 1.45, minHeight: 116 }}>
                {typed(prompt, t, 4800, 42)}
                {t > 4800 && !typingDone(prompt, t, 4800, 42) && <Caret t={t} color={CLAY} />}
              </div>
              <Field label="Define outputs" hl={t > 10500 && t < 16300}>
                <div style={{ display: "grid", gap: 4 }}>
                  <span>
                    <b>categoria</b> · <span style={{ color: MUTED }}>una de: Ronda ≤ 12 meses · Contratando finanzas · Contratando (otros) · Expansión · Sin señal</span>
                  </span>
                  <span>
                    <b>frase</b> · <span style={{ color: MUTED }}>texto</span>
                  </span>
                  <span>
                    <b>fuente_url</b> · <span style={{ color: MUTED }}>url</span>
                  </span>
                </div>
              </Field>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <span style={{ padding: "7px 12px", borderRadius: 8, border: `2px solid ${run ? CLAY : LINE}`, fontSize: 12.5, fontWeight: 700 }}>Run 10 rows</span>
                <span style={{ padding: "7px 12px", borderRadius: 8, background: "#f1f0f6", color: MUTED, fontWeight: 700, fontSize: 12.5 }}>Run all</span>
              </div>
            </div>
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={-1000} numbers rowH={42} hl={t > 24500 ? [6] : undefined} />
        </ClayShell>
      </AppWindow>
      <Rule t={t} at={16500} until={21800} label="Nada de inventar" style={{ left: 80, bottom: 110 }}>
        «Sin datos» no es un error: es la IA diciendo que no lo sabe.
      </Rule>
      <Cursor t={t} path={[[1500, [800, 300]], [2400, [1180, 100]], [4000, [1000, 170]], [20800, [960, 470]], [21900, [962, 478]]]} clicks={[2500, 22000]} />
    </div>
  );
}

// ── 13 · Encaje y Run all ─────────────────────────────────
function ClayEncaje({ t }: SceneProps) {
  const all = t > 11500;
  const progress = all ? count(t, 11500, 14800, 10, 130) : 10;
  const filtered = t > 15200;
  const shown = filtered ? LEADS.filter((l) => l.email) : LEADS;
  const cols: GridCol[] = [
    { h: "Company", w: 130 },
    { h: "Title", w: 140 },
    { h: <span style={{ color: CLAY }}>Encaje</span>, w: 140 },
    { h: <span style={{ color: CLAY }}>Motivo</span>, w: 250 },
    { h: "Email", w: 90, align: "center" },
  ];
  const rows = shown.map((l, i) => {
    const at = 1000 + i * 260;
    return [
      l.co,
      l.c,
      t < at ? <Spinner key="s" t={t} /> : (
        <span key="f" style={{ display: "flex", gap: 3, alignItems: "center" }}>
          {[1, 2, 3, 4, 5].map((k) => (
            <i key={k} style={{ width: 12, height: 12, borderRadius: 3, background: k <= l.fit ? (l.fit >= 3 ? CLAY : "#b3261e") : "#f1f0f6" }} />
          ))}
          <b style={{ marginLeft: 6 }}>{l.fit}</b>
        </span>
      ),
      t < at ? "" : <span key="m" style={{ color: l.fit < 3 ? "#b3261e" : INK }}>{l.why}</span>,
      <span key="e" style={{ color: OK }}>✓</span>,
    ];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables">
        <ClayShell
          rows={filtered ? 126 : 130}
          credits={55}
          actions={all ? 10 + count(t, 11500, 14800, 0, 250) : 20}
          panelBody={
            <div>
              <small style={{ color: MUTED, fontWeight: 700 }}>USE AI · Encaje</small>
              <div style={{ marginTop: 8, padding: 10, borderRadius: 10, border: `1px solid ${LINE}`, background: "#fff", fontSize: 12.5, lineHeight: 1.5 }}>
                Este es mi ICP: <Tag tone="info">ICP de 6 líneas</Tag> Empresa <Tag tone="info">/Company</Tag> · Empleados <Tag tone="info">/Employees</Tag> · Cargo <Tag tone="info">/Title</Tag> · Lo que sabemos <Tag tone="info">/Señal.frase</Tag>. Puntúa de 1 a 5…
              </div>
              <Field label="Define outputs">
                <b>encaje</b> · número · <b>motivo</b> · texto
              </Field>
              <div style={{ marginTop: 14, fontSize: 12.5 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Filas procesadas</span>
                  <b>{progress} / 130</b>
                </div>
                <span style={{ display: "block", marginTop: 6, height: 8, borderRadius: 4, background: "#f1f0f6" }}>
                  <i style={{ display: "block", height: "100%", borderRadius: 4, width: `${(progress / 130) * 100}%`, background: CLAY }} />
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <span style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }}>Run 10 rows</span>
                <span style={{ padding: "7px 12px", borderRadius: 8, background: all ? CLAY : "#fff", border: `2px solid ${CLAY}`, color: all ? "#fff" : CLAY, fontWeight: 700, fontSize: 12.5 }}>Run all</span>
              </div>
              {filtered && (
                <div style={{ marginTop: 16, padding: 12, borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, fontSize: 13, ...pop(inn(t, 15200, 400)) }}>
                  <b>Filter</b> · <Tag tone="info">Email</Tag> is not empty
                  <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: MUTED }}>126 rows</span>
                    <span style={{ padding: "6px 12px", borderRadius: 8, background: INK, color: "#fff", fontWeight: 700, fontSize: 12 }}>Export › CSV</span>
                  </div>
                </div>
              )}
            </div>
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={-1000} numbers rowH={42} rowStyle={(i) => (shown[i].fit < 3 && t > 6000 ? { background: "#fdf3f2" } : undefined)} />
        </ClayShell>
      </AppWindow>
      <Spot t={t} at={6000} until={10800} x={100} y={384} w={780} h={42} r={6} />
      <Cursor t={t} path={[[9500, [700, 500]], [11300, [1060, 400]], [13500, [900, 450]], [17000, [1150, 470]], [17400, [1155, 476]]]} clicks={[11500, 17400]} />
      <Turn t={t} at={19500} min={9} />
    </div>
  );
}

// ── 14 · Verificar en ZeroBounce ──────────────────────────
function ZeroBounce({ t }: SceneProps) {
  const prog1 = prog(t, 8000, 10000);
  const done = t > 10000;
  const stats: [Zb, number, string][] = [
    ["valid", 111, "Cualifica"],
    ["invalid", 8, "Rebotaría: fuera"],
    ["catch-all", 6, "No se puede confirmar"],
    ["unknown", 1, "Repite en 24–48 h"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="zerobounce.net/members/validate" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f7f7fb", color: INK }}>
          <nav style={{ width: 200, background: "#fff", borderRight: `1px solid ${LINE}`, padding: 16, display: "grid", alignContent: "start", gap: 6, fontSize: 13.5 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Glyph k="zerobounce" size={26} />
              <b>ZeroBounce</b>
            </span>
            {["Validate", "Results", "Email finder", "Credits"].map((m, i) => (
              <span key={m} style={{ padding: "8px 10px", borderRadius: 8, background: i === 0 ? "#fdeef3" : undefined, color: i === 0 ? ZB : INK, fontWeight: i === 0 ? 700 : 500 }}>
                {m}
              </span>
            ))}
            <div style={{ marginTop: 18, padding: 10, borderRadius: 10, background: "#f7f6fb", fontSize: 12 }}>
              <span style={{ color: MUTED }}>Créditos gratis este mes</span>
              <b style={{ display: "block", fontSize: 18 }}>{done ? 0 : 100} / 100</b>
            </div>
          </nav>
          <main style={{ flex: 1, padding: 24, position: "relative" }}>
            <b style={{ fontSize: 20 }}>Bulk validation</b>
            <div style={{ marginTop: 14, padding: 18, borderRadius: 14, border: `2px dashed ${t > 1500 ? ZB : "#d6d3e6"}`, background: "#fff", display: "flex", alignItems: "center", gap: 14 }}>
              <FileIcon ext="CSV" color={SHEETS} />
              <span style={{ display: "grid" }}>
                <b>{t > 2000 ? "cifra-clay-export.csv · 126 filas" : "Upload file"}</b>
                <small style={{ color: MUTED }}>{t > 2000 ? "100 con el cupo gratis de ZeroBounce · 26 con los créditos de bienvenida de MillionVerifier" : "CSV o XLSX"}</small>
              </span>
              {t > 5500 && (
                <span style={{ marginLeft: "auto", fontSize: 13, ...pop(inn(t, 5500, 300)) }}>
                  Email column: <Tag tone="info">Email ▾</Tag>
                </span>
              )}
            </div>
            <div style={{ marginTop: 14, height: 10, borderRadius: 5, background: "#eceaf6" }}>
              <i style={{ display: "block", height: "100%", borderRadius: 5, width: `${prog1 * 100}%`, background: ZB }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 20 }}>
              {stats.map(([k, v, d], i) => (
                <div key={k} style={{ padding: 16, borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, ...pop(inn(t, 10000 + (i === 0 ? 0 : i === 1 ? 600 : 4500 + (i - 2) * 600), 500)) }}>
                  {zbTag(k)}
                  <div style={{ fontSize: 34, fontWeight: 800, marginTop: 6 }}>{v}</div>
                  <small style={{ color: MUTED }}>{d}</small>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 6, alignItems: "center", fontSize: 12.5, color: MUTED, ...rise(inn(t, 16000, 500), 8) }}>
              Total de las dos herramientas · 126 validados · 0 €
              <span style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 8, background: ZB, color: "#fff", fontWeight: 700 }}>Download results</span>
            </div>
            {t > 12000 && (
              <Grid
                cols={[{ h: "Email", w: 330 }, { h: "ZB Status", w: 110 }, { h: "ZB Sub status", w: 170 }, { h: "Free email", w: 100, align: "center" }]}
                rows={[LEADS[4], LEADS[6], LEADS[8], LEADS[9]].map((l) => [l.email, zbTag(l.zb), l.zb === "invalid" ? "mailbox_not_found" : l.zb === "catch-all" ? "—" : "—", "false"])}
                t={t}
                at={12200}
                every={140}
                rowH={32}
                font={12}
                style={{ marginTop: 14, background: "#fff", border: `1px solid ${LINE}`, borderRadius: 10, overflow: "hidden" }}
              />
            )}
          </main>
        </div>
      </AppWindow>
      <Rule t={t} at={14500} until={19800} label="Catch-all ≠ válido" style={{ left: 80, bottom: 70 }}>
        El servidor acepta cualquier dirección: nadie puede confirmar que el buzón exista.
      </Rule>
      <Cursor t={t} path={[[800, [900, 500]], [1600, [520, 175]], [5000, [900, 175]], [5600, [1080, 178]], [7500, [800, 400]]]} clicks={[1800, 5700]} />
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── Recreación de Google Sheets (la plantilla) ───────────
const TABS = ["Instrucciones", "Dashboard", "Leads", "Supuestos", "Supresión", "Créditos"];
function SheetsShell({ cellRef, formula, children, tab }: { cellRef: string; formula: ReactNode; children: ReactNode; tab: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 4px" }}>
        <Glyph k="sheets" size={28} />
        <div>
          <b style={{ fontSize: 15 }}>cifra-base-100-leads</b>
          <div style={{ display: "flex", gap: 14, color: "#444", fontSize: 12.5, marginTop: 2 }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Extensiones"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 999, background: "#c2e7ff", fontWeight: 700, fontSize: 12.5 }}>Compartir</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "6px 12px", padding: "5px 10px", borderRadius: 999, background: "#f0f4f9", fontSize: 12, overflow: "hidden", whiteSpace: "nowrap" }}>
        <b style={{ width: 34, color: "#444", flex: "none" }}>{cellRef}</b>
        <span style={{ color: "#888", fontStyle: "italic", flex: "none" }}>fx</span>
        <span style={{ fontFamily: "ui-monospace, monospace", overflow: "hidden", textOverflow: "ellipsis" }}>{formula}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 92, bottom: 36, overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 36, display: "flex", alignItems: "center", gap: 2, padding: "0 12px", background: "#f8f9fa", borderTop: "1px solid #e0e0e0", fontSize: 12.5 }}>
        <span style={{ marginRight: 10, color: "#666" }}>＋ ≡</span>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "6px 14px", borderRadius: "0 0 6px 6px", background: x === tab ? "#e1ecfa" : undefined, color: x === tab ? "#0b57d0" : "#444", fontWeight: x === tab ? 700 : 500 }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 15 · Puntuación ───────────────────────────────────────
function SheetsPuntuacion({ t }: SceneProps) {
  const dupRow: Lead = { ...LEADS[3] };
  const rowsData = [...LEADS.slice(0, 8), dupRow];
  const filled = (i: number) => t > 2400 + i * 140;
  const cols: GridCol[] = [
    { h: "B · Nombre", w: 112 },
    { h: "F · Empresa", w: 116 },
    { h: "E · Cargo", w: 108 },
    { h: "L · ZeroBounce", w: 98 },
    { h: "M · Señal", w: 160 },
    { h: "O · Encaje", w: 76, align: "center" },
    { h: "T · Dup.", w: 64, align: "center" },
    { h: "V · Puntos", w: 80, align: "center" },
    { h: "W · Cualifica", w: 88, align: "center" },
    { h: "X · Tier", w: 70, align: "center" },
  ];
  const hlCol = t > 5500 && t < 11000 ? 5 : t > 11000 && t < 17000 ? 4 : -1;
  const rows = rowsData.map((l, i) => {
    const dup = i === rowsData.length - 1;
    const sc = dup ? 0 : score(l);
    const q = !dup && qualifies(l);
    const cell = (j: number, v: ReactNode) => <span key={j} style={{ display: "block", width: "100%", textAlign: "inherit", background: j === hlCol ? "rgba(91,75,245,.08)" : undefined }}>{v}</span>;
    return [
      l.n,
      l.co,
      <span key="r" style={{ fontSize: 11.5 }}>{l.role}</span>,
      zbTag(l.zb),
      cell(4, sigTag(l.sig)),
      cell(5, <b>{l.fit}</b>),
      dup ? <Tag key="d" tone="bad">Sí</Tag> : "No",
      filled(i) ? <b key="p" style={{ color: sc >= 90 ? SHEETS : INK }}>{sc}</b> : "",
      filled(i) ? (q ? "Sí" : <span style={{ color: "#9a96ad" }}>No</span>) : "",
      filled(i) ? tierTag(dup ? "—" : tierOf(l)) : "",
    ];
  });
  const terms: [string, string, number, number][] = [
    ["O2 × Supuestos!C5", "Encaje × 10 · hasta 50", 50, 5500],
    ["VLOOKUP(M2, señales)", "Señal · hasta 25", 25, 11000],
    ["VLOOKUP(E2, cargos)", "Cargo · hasta 15", 15, 13000],
    ["IF(L2=\"valid\", C6…)", "Email valid · 10", 10, 15000],
  ];
  const supuestos = t > 17000 && t < 21800;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={480} url="docs.google.com/spreadsheets · cifra-base-100-leads" style={rise(inn(t, 0, 600), 30)}>
        <SheetsShell cellRef="V2" tab={supuestos ? "Supuestos" : "Leads"} formula={'=IF(OR(T2="Sí",U2="Sí",L2="invalid"),0,O2*Supuestos!$C$5+IFERROR(VLOOKUP(M2,Supuestos!$B$19:$C$23,2,FALSE),0)+IFERROR(VLOOKUP(E2,Supuestos!$B$13:$C$16,2,FALSE),0)+IF(L2="valid",Supuestos!$C$6,…))'}>
          {supuestos ? (
            <div style={{ padding: 20, display: "flex", gap: 30, ...rise(inn(t, 17000, 400), 10) }}>
              {[
                ["Parámetro", "Valor", [["Puntos por punto de encaje", "10"], ["Si email = valid", "10"], ["Si email = catch-all", "3"], ["Encaje mínimo", "3"], ["Umbral tier A", "90"], ["Umbral tier B", "70"]]],
                ["Señal de compra", "Puntos", [["Ronda ≤ 12 meses", "25"], ["Contratando finanzas", "25"], ["Contratando (otros)", "15"], ["Expansión internacional", "15"], ["Sin señal", "0"]]],
              ].map(([h1, h2, list]) => (
                <div key={h1 as string} style={{ width: 360 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 70px", background: "#efedfb", fontWeight: 700, padding: "6px 10px" }}>
                    <span>{h1 as string}</span>
                    <span>{h2 as string}</span>
                  </div>
                  {(list as string[][]).map(([k, v]) => (
                    <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr 70px", padding: "6px 10px", borderBottom: `1px solid ${LINE}` }}>
                      <span>{k}</span>
                      <span style={{ background: "#fff4c2", textAlign: "center", fontWeight: 700 }}>{k === "Puntos por punto de encaje" && t > 19500 ? "12" : v}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <Grid cols={cols} rows={rows} t={t} at={600} every={90} numbers rowH={28} font={12} rowStyle={(i) => (i === rowsData.length - 1 && t > 22000 ? { background: "#fdecea" } : undefined)} />
          )}
        </SheetsShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 520, width: 1200, padding: "14px 20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, ...rise(inn(t, 5200, 500), 16) }}>
        {terms.map(([f, d, v, at]) => {
          const on = t >= at;
          return (
            <div key={f} style={{ opacity: on ? 1 : 0.35 }}>
              <code style={{ fontSize: 12, color: "#4a3bd6" }}>{f}</code>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{d}</div>
              <span style={{ display: "block", marginTop: 6, height: 8, borderRadius: 4, background: "#f1f0f6" }}>
                <i style={{ display: "block", height: "100%", borderRadius: 4, width: `${v * 2 * inn(t, at, 700)}%`, background: CLAY }} />
              </span>
            </div>
          );
        })}
      </div>
      <Toast t={t} at={19700} until={21600} x={500} y={440}>
        Cambias un peso · las 126 filas se recalculan
      </Toast>
      <Rule t={t} at={22200} until={28000} label="Se detecta solo" style={{ left: 860, top: 612, bottom: "auto", maxWidth: 380 }}>
        Marta Pastor estaba dos veces: la segunda fila puntúa 0.
      </Rule>
    </div>
  );
}

// ── 16 · Dashboard ────────────────────────────────────────
function SheetsDashboard({ t }: SceneProps) {
  const funnel: [string, number, number][] = [
    ["Importados de Clay", 126, 3800],
    ["Email valid", 111, 5200],
    ["…y encaje ≥ 3", 104, 6600],
    ["CUALIFICAN", 100, 9000],
  ];
  const tiers: [string, number, string][] = [
    ["A", 30, SHEETS],
    ["B", 50, "#5b4bf5"],
    ["C", 20, "#9a96ad"],
  ];
  const drop: [string, number][] = [
    ["Email invalid", 8],
    ["Catch-all / unknown", 7],
    ["Encaje bajo", 7],
    ["Duplicados", 2],
    ["En supresión", 2],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={640} url="docs.google.com/spreadsheets · cifra-base-100-leads" style={rise(inn(t, 0, 600), 30)}>
        <SheetsShell cellRef="C8" tab="Dashboard" formula={'=COUNTIF(Leads!$W$2:$W$127,"Sí")'}>
          <div style={{ padding: "16px 24px", display: "grid", gridTemplateColumns: "560px 1fr", gap: 30 }}>
            <div>
              <b style={{ fontSize: 16 }}>Embudo</b>
              {funnel.map(([k, v, at], i) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "170px 1fr 50px", alignItems: "center", gap: 12, marginTop: 12, ...rise(inn(t, at, 400), 8) }}>
                  <span style={{ fontWeight: i === 3 ? 800 : 500 }}>{k}</span>
                  <span style={{ height: 20, borderRadius: 4, background: "#f1f0f6" }}>
                    <i style={{ display: "block", height: "100%", borderRadius: 4, width: `${(v / 126) * 100 * inn(t, at, 700)}%`, background: i === 3 ? SHEETS : "#8d7dff" }} />
                  </span>
                  <b style={{ fontSize: i === 3 ? 20 : 15, color: i === 3 ? SHEETS : INK, textAlign: "right" }}>{t >= at ? count(t, at, at + 700, 0, v) : 0}</b>
                </div>
              ))}
              <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 8, background: "#e6f4ea", color: "#0d652d", fontWeight: 700, ...pop(inn(t, 10000, 400)) }}>✓ Objetivo cumplido · 100 de 100</div>
              <b style={{ display: "block", fontSize: 16, marginTop: 20 }}>Motivos de descarte</b>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginTop: 10 }}>
                {drop.map(([k, v], i) => (
                  <div key={k} style={{ padding: "10px 8px", borderRadius: 10, background: "#fdf3f2", textAlign: "center", ...pop(inn(t, 14500 + i * 250, 400)) }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#b3261e" }}>{v}</div>
                    <small style={{ fontSize: 11, color: "#5a2420" }}>{k}</small>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <b style={{ fontSize: 16 }}>Leads cualificados por tier</b>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 30, height: 260, marginTop: 14, padding: "0 20px", borderBottom: "2px solid #e0e0e0" }}>
                {tiers.map(([k, v, c], i) => {
                  const p = inn(t, 9200 + i * 400, 700);
                  return (
                    <div key={k} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 6 }}>
                      <b style={{ opacity: p }}>{v}</b>
                      <i style={{ display: "block", width: "100%", height: v * 4.4 * p, borderRadius: "6px 6px 0 0", background: c }} />
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 30, padding: "8px 20px 0" }}>
                {tiers.map(([k]) => (
                  <span key={k} style={{ flex: 1, textAlign: "center", fontWeight: 700 }}>
                    Tier {k}
                  </span>
                ))}
              </div>
              <small style={{ display: "block", marginTop: 12, color: MUTED }}>A ≥ 90 · B ≥ 70 · C el resto (umbrales en Supuestos)</small>
            </div>
          </div>
        </SheetsShell>
      </AppWindow>
      <Turn t={t} at={18500} min={6} />
    </div>
  );
}

// ── 17 · Importar en HubSpot ──────────────────────────────
function HubspotImport({ t }: SceneProps) {
  const stage = t < 6500 ? 0 : t < 12000 ? 1 : t < 17000 ? 2 : t < 22000 ? 3 : 4;
  const props = ["Puntuación ICP · Número", "Tier ICP · Desplegable (A, B, C)", "Señal de compra · Texto", "Fuente del dato · Texto"];
  const map: [string, string][] = [
    ["First Name", "Nombre"],
    ["Email", "Correo"],
    ["Job Title", "Cargo"],
    ["Company Name", "Nombre de la empresa"],
    ["Puntuacion ICP", "Puntuación ICP"],
    ["Tier ICP", "Tier ICP"],
    ["Legal basis…", "Base legal para tratar los datos"],
  ];
  const crumbs = ["Configuración › Privacidad y consentimiento", "Configuración › Propiedades", "Importar › Iniciar una importación", "Importar › Asignar columnas", "Importar › Detalles"][stage];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/settings · import" style={rise(inn(t, 0, 600), 30)}>
        <HubShell section={stage < 2 ? "Configuración" : "Importaciones"} crumbs={crumbs}>
          <div style={{ padding: 24 }}>
            {stage === 0 && (
              <div style={{ ...rise(inn(t, 300, 400), 8) }}>
                <b style={{ fontSize: 20 }}>Privacidad y consentimiento</b>
                <div style={{ marginTop: 16, padding: 18, borderRadius: 8, background: "#fff", border: "1px solid #dfe3eb", display: "flex", alignItems: "center", gap: 16, maxWidth: 760 }}>
                  <span style={{ display: "grid", flex: 1 }}>
                    <b>Activar las funciones del RGPD</b>
                    <small style={{ color: "#516f90" }}>Añade la base legal a cada contacto, en formularios e importaciones.</small>
                  </span>
                  <span style={{ width: 40, height: 22, borderRadius: 11, background: t > 3000 ? "#00bda5" : "#cbd6e2", position: "relative" }}>
                    <i style={{ position: "absolute", top: 2, left: t > 3000 ? 20 : 2, width: 18, height: 18, borderRadius: "50%", background: "#fff" }} />
                  </span>
                </div>
              </div>
            )}
            {stage === 1 && (
              <div>
                <b style={{ fontSize: 20 }}>Propiedades de contacto</b>
                <span style={{ float: "right", padding: "8px 14px", borderRadius: 4, background: HUB, color: "#fff", fontWeight: 700, fontSize: 13 }}>Crear propiedad</span>
                <div style={{ marginTop: 18, maxWidth: 760 }}>
                  {props.map((p, i) => (
                    <div key={p} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#fff", border: "1px solid #dfe3eb", marginTop: -1, ...rise(inn(t, 7200 + i * 900, 400), 8) }}>
                      <span style={{ color: "#00bda5", fontWeight: 800 }}>＋</span>
                      <b>{p.split(" · ")[0]}</b>
                      <span style={{ marginLeft: "auto", color: "#516f90", fontSize: 12.5 }}>{p.split(" · ")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {stage === 2 && (
              <div style={{ display: "grid", gap: 14, maxWidth: 820 }}>
                {[
                  ["¿Qué quieres importar?", "Archivo de tu equipo", 12300],
                  ["¿Cuántos archivos?", "Un archivo", 13500],
                  ["¿Cuántos objetos?", "Un objeto", 14500],
                  ["¿Qué objeto?", "Contactos", 15500],
                ].map(([q, a, at]) => (
                  <div key={q as string} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 6, background: "#fff", border: `1px solid ${t > (at as number) ? "#00bda5" : "#dfe3eb"}`, ...rise(inn(t, (at as number) - 300, 300), 6) }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", border: `5px solid ${t > (at as number) ? "#00bda5" : "#cbd6e2"}` }} />
                    <span style={{ color: "#516f90", width: 220 }}>{q}</span>
                    <b>{a}</b>
                  </div>
                ))}
              </div>
            )}
            {stage === 3 && (
              <div>
                <b style={{ fontSize: 18 }}>Asigna las columnas del archivo a las propiedades</b>
                <span style={{ marginLeft: 12, color: "#516f90", fontSize: 13 }}>hubspot-importar-100-leads.csv</span>
                <div style={{ marginTop: 12, background: "#fff", border: "1px solid #dfe3eb", maxWidth: 860 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1fr 120px", padding: "8px 14px", background: "#eaf0f6", fontWeight: 700, fontSize: 12.5 }}>
                    <span>Columna del archivo</span>
                    <span />
                    <span>Propiedad de HubSpot</span>
                    <span>Estado</span>
                  </div>
                  {map.map(([a, b], i) => (
                    <div key={a} style={{ display: "grid", gridTemplateColumns: "1fr 30px 1fr 120px", padding: "8px 14px", borderTop: "1px solid #eaf0f6", fontSize: 13, ...rise(inn(t, 17300 + i * 330, 300), 6) }}>
                      <span style={{ fontFamily: "ui-monospace, monospace" }}>{a}</span>
                      <span style={{ color: "#516f90" }}>→</span>
                      <b>{b}</b>
                      <Tag tone="ok">✓ Asignada</Tag>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {stage === 4 && (
              <div style={{ maxWidth: 760, ...rise(inn(t, 22000, 400), 8) }}>
                <b style={{ fontSize: 18 }}>Detalles de la importación</b>
                <div style={{ marginTop: 14, padding: 16, background: "#fff", border: "1px solid #dfe3eb", borderRadius: 6 }}>
                  <small style={{ color: "#516f90" }}>Base legal para tratar los datos de los contactos</small>
                  <div style={{ marginTop: 6, padding: "9px 12px", border: `2px solid ${t > 23500 ? "#00bda5" : "#cbd6e2"}`, borderRadius: 4, fontWeight: 700 }}>{t > 23500 ? "Interés legítimo – cliente potencial/lead ▾" : "Selecciona ▾"}</div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                    <span style={{ width: 16, height: 16, borderRadius: 3, background: t > 25000 ? "#00bda5" : "#fff", border: "2px solid #00bda5", color: "#fff", fontSize: 10, display: "grid", placeItems: "center" }}>{t > 25000 ? "✓" : ""}</span>
                    Acepto que estos contactos esperan recibir comunicación de mi organización y que la base legal está documentada.
                  </div>
                </div>
                <span style={{ display: "inline-block", marginTop: 14, padding: "9px 18px", borderRadius: 4, background: HUB, color: "#fff", fontWeight: 700 }}>Finalizar importación</span>
              </div>
            )}
          </div>
        </HubShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [1500, [700, 500]],
          [2800, [968, 192]],
          [5500, [900, 300]],
          [6800, [1150, 145]],
          [11000, [800, 400]],
          [12200, [420, 152]],
          [13400, [420, 210]],
          [14400, [420, 268]],
          [15400, [420, 326]],
          [16800, [700, 420]],
          [23200, [400, 238]],
          [24800, [138, 282]],
          [26300, [220, 345]],
        ]}
        clicks={[3000, 7000, 12300, 13500, 14500, 15500, 23500, 25000, 26500]}
      />
    </div>
  );
}

// ── 18 · La vista «Tier A» ────────────────────────────────
function HubspotVista({ t }: SceneProps) {
  const filtered = t > 4800;
  const list = filtered ? QUAL.filter((l) => tierOf(l) === "A") : QUAL;
  const status = (i: number) => (i === 0 && t > 10500 ? "Intento de contacto" : "Nuevo");
  const cols = HUB_COLS.map((c, i) => (i === 6 ? { ...c, w: 150 } : c));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={600} url="app.hubspot.com/contacts · Contactos">
        <HubShell section="Contactos" crumbs={filtered ? "30 registros" : "100 registros"}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 18px" }}>
            {["Todos los contactos", filtered ? "Tier A · esta semana" : "+ Añadir vista"].map((v, i) => (
              <span key={v} style={{ padding: "6px 12px", borderRadius: 4, fontSize: 12.5, fontWeight: 600, border: "1px solid #cbd6e2", background: i === 1 && filtered ? "#fff" : "transparent", borderBottom: i === 1 && filtered ? `2px solid ${HUB}` : undefined }}>
                {v}
              </span>
            ))}
            {filtered && (
              <span style={{ marginLeft: 10, ...pop(inn(t, 4800, 300)) }}>
                <Tag tone="info">Tier ICP es A ×</Tag> <Tag tone="mute">Ordenar: Puntuación ICP ↓</Tag>
              </span>
            )}
            {t > 13500 && <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 4, background: HUB, color: "#fff", fontWeight: 700, fontSize: 12.5, ...pop(inn(t, 13500, 300)) }}>Guardar vista</span>}
          </div>
          <Grid cols={cols} rows={list.map((l, i) => { const r = hubRow(l); r[6] = <Tag key="st" tone={status(i) === "Nuevo" ? "mute" : "warn"}>{status(i)} ▾</Tag>; return r; })} t={t} at={filtered ? 5000 : -1000} every={160} rowH={46} head="#eaf0f6" style={{ margin: "0 18px", background: "#fff" }} />
          {filtered && <div style={{ padding: "10px 18px", color: "#516f90", fontSize: 12.5 }}>… y 28 más en tier A en el ejemplo completo (30 en total)</div>}
        </HubShell>
      </AppWindow>
      <Toast t={t} at={300} until={4200} x={440} y={60} tone="ok">
        Importación completada · 100 contactos nuevos · 0 errores
      </Toast>
      <Cursor t={t} path={[[3600, [700, 500]], [4500, [310, 108]], [9000, [800, 400]], [10200, [1130, 182]], [13000, [1000, 300]], [13800, [1170, 106]]]} clicks={[4600, 10400, 14000]} />
      <Turn t={t} at={17500} min={5} />
    </div>
  );
}

// ── 19 · RGPD y canal ─────────────────────────────────────
function Rgpd({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 60, width: 380, padding: 20, ...rise(inn(t, 4000, 600), 24) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <FileIcon ext="DOCX" color="#2b579a" />
          <b style={{ fontSize: 15 }}>rgpd-interes-legitimo-b2b.docx</b>
        </span>
        {[
          ["1 · Finalidad", "Captar clientes empresa: interés lícito y concreto (considerando 47)."],
          ["2 · Necesidad", "Sólo cargos que deciden, sólo datos profesionales, 100 personas."],
          ["3 · Ponderación", "Impacto bajo, baja inmediata, conservación 12 meses."],
        ].map(([h, p], i) => (
          <div key={h} style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", ...rise(inn(t, 4600 + i * 700, 400), 8) }}>
            <b style={{ fontSize: 14 }}>
              <span style={{ color: OK }}>✓</span> {h}
            </b>
            <div style={{ fontSize: 13, color: "#3d3950", marginTop: 2 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 460, top: 60, width: 420, padding: 20, ...rise(inn(t, 10000, 600), 24) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>PRIMER MENSAJE · ART. 14 RGPD</small>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.55 }}>
          Hola, Paula: te escribo porque tu perfil como Co-founder en Brisa Learning encaja con lo que hacemos.{" "}
          <mark style={{ background: t > 11500 ? "#fff4c2" : "transparent", padding: "0 2px" }}>Obtuve tus datos profesionales de Apollo.io el 2/12. Responsable: Cifra. Base: interés legítimo.</mark>{" "}
          <mark style={{ background: t > 13500 ? "#e7f6f3" : "transparent", padding: "0 2px" }}>Si prefieres que no te escriba, responde «baja» y borro tus datos.</mark>
        </p>
      </div>
      <div style={{ ...panel, left: 910, top: 60, width: 320, padding: 20, ...rise(inn(t, 16500, 600), 24) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>EL CANAL TIENE SU LEY</small>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: "#fdecea" }}>
          <b style={{ fontSize: 14, color: "#b3261e" }}>España · LSSI art. 21</b>
          <div style={{ fontSize: 13, color: "#5a2420", marginTop: 4 }}>Prohíbe el email comercial no solicitado ni autorizado.</div>
        </div>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: "#e7f6f3", ...rise(inn(t, 22500, 400), 8) }}>
          <b style={{ fontSize: 14, color: "#0b7a6b" }}>Cifra empieza por</b>
          <div style={{ fontSize: 13, color: "#0b4f45", marginTop: 4 }}>Invitación en LinkedIn o llamada a la empresa. Email sólo a quien lo pide.</div>
        </div>
        <div style={{ marginTop: 10, fontSize: 12.5, color: MUTED }}>Portugal y otros países: confirma su norma.</div>
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 420, display: "flex", gap: 14, ...rise(inn(t, 1200, 600), 12) }}>
        {["Sólo datos profesionales", "Fuente y fecha en cada fila", "Lista de supresión", "Nada de listas compradas ni scraping prohibido"].map((x) => (
          <span key={x} style={{ flex: 1, padding: "14px 16px", borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, fontSize: 14.5, fontWeight: 700, textAlign: "center" }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 510, textAlign: "center", fontSize: 14, color: MUTED, ...rise(inn(t, 23500, 500), 8) }}>Guía práctica, no asesoría legal. Confírmalo con un profesional antes de escribir.</div>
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
          4 errores · <em>y su arreglo</em>
        </>
      }
      cards={[
        { at: 3500, title: "Revelar móviles", fix: "Sólo emails", bad: <MiniStat k="Créditos" v="75 → 9 móviles" bad />, good: <MiniStat k="Créditos" v="75 emails" /> },
        { at: 8500, title: "IA en toda la tabla", fix: "10 filas primero", bad: <MiniStat k="Run all" v="130 sin revisar" bad />, good: <MiniStat k="Run 10 rows" v="10 revisadas a mano" /> },
        { at: 13500, title: "Catch-all como válido", fix: "Sólo «valid»", bad: <MiniStat k="Cualificados" v="106 (con 6 catch-all)" bad />, good: <MiniStat k="Cualificados" v="100 · todos valid" /> },
        { at: 18000, title: "Borrar la baja", fix: "Pestaña Supresión", bad: <MiniStat k="Próxima importación" v="Vuelve a aparecer" bad />, good: <MiniStat k="Supresión" v="Bloqueada para siempre" /> },
      ]}
    />
  );
}

function MiniStat({ k, v, bad }: { k: string; v: string; bad?: boolean }) {
  return (
    <div style={{ textAlign: "center" }}>
      <small style={{ color: MUTED }}>{k}</small>
      <div style={{ fontSize: 18, fontWeight: 800, color: bad ? "#b3261e" : "#0b7a6b", marginTop: 4 }}>{v}</div>
    </div>
  );
}

// ── 21 · Escalar ──────────────────────────────────────────
function Escalar({ t }: SceneProps) {
  const rows: [string, string, string, number][] = [
    ["Apollo · ver emails", "75", "1.000", 75 / 1000],
    ["Clay · data credits", "100", "≈ 450", 100 / 450],
    ["ZeroBounce · validar", "100", "1.000", 100 / 1000],
    ["HubSpot · contactos", "1.000 en total", "+1.000/mes", 1],
  ];
  const deals: [GlyphKind, string, string, number][] = [
    ["apollo", "Apollo for Startups", "50 % en Basic o Professional, 1 año", 9000],
    ["hubspot", "HubSpot for Startups", "Hasta 90 % el primer año (seed y serie A)", 14000],
    ["clay", "Clay · prueba", "14 días de Launch o Growth · anual −10 %", 15800],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        De 100 a <em>1.000 leads al mes</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 640, padding: 20, ...rise(inn(t, 3500, 600), 20) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>PESTAÑA CRÉDITOS · GRATIS VS. NECESARIO</small>
        <div style={{ display: "grid", gridTemplateColumns: "200px 110px 110px 1fr", gap: 8, marginTop: 12, fontSize: 12.5, fontWeight: 700, color: MUTED }}>
          <span>Herramienta</span>
          <span>Gratis/mes</span>
          <span>Necesitas</span>
          <span>Cubre</span>
        </div>
        {rows.map(([k, a, b, c], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "200px 110px 110px 1fr", gap: 8, alignItems: "center", padding: "9px 0", borderTop: `1px solid ${LINE}`, fontSize: 14, ...rise(inn(t, 4000 + i * 400, 400), 8) }}>
            <b>{k}</b>
            <span>{a}</span>
            <span>{b}</span>
            <span style={{ height: 10, borderRadius: 5, background: "#f1f0f6" }}>
              <i style={{ display: "block", height: "100%", borderRadius: 5, width: `${c * 100 * inn(t, 4600 + i * 400, 700)}%`, background: c < 0.5 ? BAD : OK }} />
            </span>
          </div>
        ))}
      </div>
      {deals.map(([k, n, d, at], i) => (
        <div key={n} style={{ ...panel, left: 740, top: 150 + i * 120, width: 480, padding: 18, display: "flex", gap: 14, alignItems: "center", ...pop(inn(t, at, 500)) }}>
          <Glyph k={k} size={40} />
          <span style={{ display: "grid" }}>
            <b style={{ fontSize: 16 }}>{n}</b>
            <span style={{ fontSize: 13.5, color: "#3d3950" }}>{d}</span>
          </span>
        </div>
      ))}
      <Rule t={t} at={18500} until={22000} label="Ojo" style={{ left: 740, top: 520, bottom: "auto" }}>
        Cada programa tiene requisitos. Compruébalos en su web oficial.
      </Rule>
    </div>
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: [string, string, number][] = [
    ["Volumen", "100 cualificados", 4500],
    ["Rebotes", "100 % valid", 6000],
    ["Supresión", "0 en supresión", 7500],
    ["IA", "5 de 5 correctas", 15000],
    ["Trazabilidad", "Fuente, fecha y base legal", 16500],
  ];
  const sample = QUAL.slice(0, 5);
  const cur = Math.min(4, Math.floor(prog(t, 9800, 14800) * 5));
  const l = sample[cur];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 430, padding: 22, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker">Playbook · control de calidad</span>
        {checks.map(([k, v, at]) => {
          const done = t > at;
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: `1px solid ${LINE}`, marginTop: 6 }}>
              <span className="axr-vs__check" style={done ? { background: OK, borderColor: OK } : undefined}>
                {done ? "✓" : ""}
              </span>
              <b style={{ width: 110 }}>{k}</b>
              <span style={{ color: done ? INK : "#9a96ad" }}>{v}</span>
            </div>
          );
        })}
      </div>
      {t > 9500 && (
        <>
          <div style={{ ...panel, left: 530, top: 70, width: 690, padding: 18, ...rise(inn(t, 9500, 500), 20) }}>
            <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>FILA AL AZAR · {cur + 1} DE 5</small>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <b style={{ fontSize: 18 }}>
                {l.n} · {l.co}
              </b>
              {tierTag(tierOf(l))}
            </div>
            <div style={{ marginTop: 8, padding: "10px 12px", borderRadius: 10, background: "#fff7f0", fontSize: 14 }}>
              <small style={{ color: CLAY, fontWeight: 800 }}>IA · </small>
              {l.s}
            </div>
          </div>
          <AppWindow x={530} y={260} w={690} h={330} url={`${l.web} · Empleo`}>
            <div style={{ padding: 22, color: INK }}>
              <b style={{ fontSize: 22 }}>{l.co}</b>
              <p style={{ margin: "8px 0 14px", color: MUTED }}>{l.s.split(";")[0]}.</p>
              <div style={{ display: "grid", gap: 8 }}>
                {(l.sig === "Ronda ≤ 12 meses" ? ["Nota de prensa: cerramos nuestra ronda semilla", "Ofertas abiertas: Customer Success"] : l.sig === "Contratando finanzas" ? ["Oferta: Responsable de Administración y Finanzas", "Oferta: Account Executive"] : ["Oferta: Account Executive", "Oferta: Product Designer"]).map((x) => (
                  <span key={x} style={{ padding: "10px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 14 }}>
                    {x}
                  </span>
                ))}
              </div>
              <span style={{ display: "inline-block", marginTop: 14 }}>
                <Tag tone="ok">✓ Coincide con la IA</Tag>
              </span>
            </div>
          </AppWindow>
        </>
      )}
      <Toast t={t} at={19500} until={24000} x={60} y={560} tone="ok">
        Tu base está lista para vender
      </Toast>
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Hoja de puntuación", "Dashboard, tiers y supresión"],
        ["CSV de HubSpot", "100 leads con base legal"],
        ["Prompts de Clay", "Señal, encaje y QA"],
        ["Interés legítimo", "Plantilla RGPD en Word"],
        ["Playbook", "SOP en PDF"],
      ]}
      next="Crea tu primer sistema de ventas automatizado"
    />
  );
}

function FileIcon({ ext, color }: { ext: string; color: string }) {
  return (
    <span style={{ width: 34, height: 40, borderRadius: 6, background: `${color}18`, border: `1px solid ${color}55`, display: "grid", placeItems: "center", fontSize: 9, fontWeight: 800, color, flex: "none" }}>
      {ext}
    </span>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  sistema: Sistema,
  comparativa: Comparativa,
  cuentas: Cuentas,
  icp: Icp,
  "apollo-filtros": ApolloFiltros,
  "apollo-senales": ApolloSenales,
  "apollo-lista": ApolloLista,
  "clay-importar": ClayImportar,
  "clay-email": ClayEmail,
  "clay-ia": ClayIa,
  "clay-encaje": ClayEncaje,
  zerobounce: ZeroBounce,
  "sheets-puntuacion": SheetsPuntuacion,
  "sheets-dashboard": SheetsDashboard,
  "hubspot-import": HubspotImport,
  "hubspot-vista": HubspotVista,
  rgpd: Rgpd,
  errores: Errores,
  escalar: Escalar,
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
  | "zerobounce";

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
    case "zerobounce":
      return tile(
        "#fdeef3",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#d6336c" strokeWidth="3.2" />
          <path d="M14.5 20.5l4 4 7-8.5" fill="none" stroke="#d6336c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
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
        const w = cards.length > 3 ? 270 : 340;
        const x0 = (1280 - (cards.length * w + (cards.length - 1) * 24)) / 2;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: x0 + i * (w + 24), width: w, ...pop(inn(t, c.at, 600)) }}>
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
          <div key={k} className="axr-vs__take" style={{ left: 110 + i * (items.length > 3 ? 216 : 360), width: items.length > 3 ? 196 : undefined, padding: items.length > 3 ? 18 : undefined, ...pop(inn(t, 600 + i * 400, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffb4a0" }}>0{i + 1}</span>
            <b style={items.length > 3 ? { fontSize: 19 } : undefined}>{k}</b>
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
