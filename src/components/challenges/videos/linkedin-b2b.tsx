"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BOOLEAN_TITLE, HEADLINE, PROJECT_INSTRUCTIONS, SEQUENCE_EXAMPLE } from "@/lib/challenges/videos/linkedin-b2b";

// ══════════════════════════════════════════════════════════
//  Challenge 09 · LinkedIn B2B: consigue tus primeros 20 clientes potenciales
//  Versión PRO · 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/linkedin-b2b.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Puente» y su fundador, Alex Ferrer. Las personas y
//  empresas son las mismas, también inventadas, que las de la hoja de
//  prospección del kit (scripts/challenges/linkedin-b2b/build.py).
// ══════════════════════════════════════════════════════════

const LI = "#0a66c2";
const LI_BG = "#f4f2ee";
const NAV = "#0b3b6f";
const GPT = "#10a37f";
const HS = "#ff5c35";
const HS_NAV = "#213343";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

type Person = { n: string; c: string; co: string; emp: number; sec: string; rol: boolean; pub: boolean; cam: boolean; ofe: number; com: boolean; why: string; icp: number; sig: number; ini: string; col: string };

// Mismo orden y mismos datos que la pestaña Prospectos del kit.
const PEOPLE: Person[] = [
  { n: "Nuria Campos", c: "Head of People", co: "Rumbo Tech", emp: 120, sec: "SaaS", rol: true, pub: true, cam: false, ofe: 4, com: true, why: "Publicó sobre su primera contratación en Lisboa", icp: 50, sig: 35, ini: "NC", col: "#7c4dff" },
  { n: "Marc Vidal", c: "COO", co: "Lince Software", emp: 85, sec: "SaaS", rol: true, pub: false, cam: false, ofe: 6, com: false, why: "Tiene 6 ofertas en remoto abiertas", icp: 50, sig: 15, ini: "MV", col: "#00897b" },
  { n: "Elena Ortiz", c: "Talent & People Lead", co: "Ola Payments", emp: 160, sec: "Fintech", rol: true, pub: true, cam: true, ofe: 3, com: false, why: "Se incorporó hace 2 meses y lo contó en un post", icp: 50, sig: 45, ini: "EO", col: "#e65100" },
  { n: "Javier Roca", c: "VP People", co: "Kubo Data", emp: 140, sec: "SaaS", rol: true, pub: true, cam: false, ofe: 2, com: true, why: "Comentó un artículo sobre rotación", icp: 50, sig: 20, ini: "JR", col: "#3949ab" },
  { n: "Paula Ibáñez", c: "Head of Operations", co: "Atlas Learning", emp: 70, sec: "Edtech", rol: true, pub: true, cam: false, ofe: 3, com: false, why: "Anunció que abren equipo en México", icp: 50, sig: 30, ini: "PI", col: "#c2185b" },
  { n: "Sergio Lara", c: "People Partner", co: "Nébula Apps", emp: 190, sec: "SaaS", rol: false, pub: false, cam: false, ofe: 5, com: false, why: "Busca un «onboarding buddy» en una oferta", icp: 35, sig: 15, ini: "SL", col: "#5d4037" },
  { n: "Lucía Méndez", c: "Chief People Officer", co: "Cobalto Fintech", emp: 180, sec: "Fintech", rol: true, pub: false, cam: true, ofe: 7, com: false, why: "Nueva CPO: llegó hace 6 semanas", icp: 50, sig: 30, ini: "LM", col: "#00838f" },
  { n: "Tomás Herrero", c: "CTO", co: "Tarsio AI", emp: 55, sec: "SaaS", rol: true, pub: true, cam: false, ofe: 4, com: false, why: "Escribió que integrar en remoto «no es fácil»", icp: 50, sig: 30, ini: "TH", col: "#6d4c41" },
  { n: "Inês Carvalho", c: "Head of People", co: "Faro Health", emp: 110, sec: "Healthtech", rol: true, pub: false, cam: false, ofe: 3, com: true, why: "Contacto en común: una clienta de Puente", icp: 50, sig: 20, ini: "IC", col: "#ad1457" },
  { n: "Raúl Navarro", c: "Director de Personas", co: "Brisa Logistics", emp: 240, sec: "Logística", rol: true, pub: true, cam: false, ofe: 2, com: false, why: "Publicó la memoria de su programa de bienvenida", icp: 35, sig: 15, ini: "RN", col: "#283593" },
  { n: "Sara Domínguez", c: "Head of People Ops", co: "Ancla Insurtech", emp: 125, sec: "Fintech", rol: true, pub: true, cam: false, ofe: 4, com: true, why: "Publicó que duplican plantilla en 2027", icp: 50, sig: 35, ini: "SD", col: "#2e7d32" },
  { n: "Pedro Almeida", c: "VP Operations", co: "Sendero Travel Tech", emp: 150, sec: "SaaS", rol: true, pub: false, cam: true, ofe: 4, com: false, why: "Cambió de empresa hace 5 semanas", icp: 50, sig: 30, ini: "PA", col: "#ef6c00" },
];
const score = (p: Person) => p.icp + p.sig;
const prio = (p: Person) => (score(p) >= 70 ? "A" : score(p) >= 50 ? "B" : "C");
const BY_SCORE = [...PEOPLE].sort((a, b) => score(b) - score(a));
const NURIA = PEOPLE[0];
const ALEX = { ini: "AF", col: "#1f4e79" };

const HEADLINES = [
  HEADLINE,
  "Onboarding remoto para equipos tech: cada persona nueva rinde desde la semana 1 | Plan de 30 días | 12 equipos acompañados",
  "Que cada persona nueva rinda desde la semana 1 | Onboarding remoto para startups tech en España y Portugal",
  "Ayudo a Head of People de scale-ups tech a integrar talento remoto en 30 días | Plantillas y acompañamiento | 12 equipos",
  "Onboarding remoto en 30 días para equipos tech",
];

const ABOUT_LINES = [
  "¿Contratas en remoto y la persona nueva tarda meses en arrancar?",
  "No es falta de talento: nadie le ha preparado el camino.",
  "Y cada mes sin rendir le cuesta a tu equipo tiempo y ganas.",
];
const ABOUT_REST = " En Puente diseño contigo un plan de 30 días, con plantillas y acompañamiento, para que cada incorporación rinda desde la primera semana. Desde 2023 he acompañado a 12 equipos…";

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

// ── ChatGPT con un proyecto ──────────────────────────────
function ChatShell({ input, children, focus, project, newProject }: { input: ReactNode; children: ReactNode; focus?: boolean; project?: boolean; newProject?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0d0d0d", fontSize: 14 }}>
      <aside style={{ width: 230, background: "#f9f9f9", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ padding: "8px 10px", borderRadius: 8, fontWeight: 600 }}>✎ Nuevo chat</span>
        <span style={{ padding: "6px 10px", color: "#555" }}>⌕ Buscar chats</span>
        <small style={{ color: "#8e8e8e", marginTop: 8 }}>Proyectos</small>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: newProject ? "#ececec" : undefined, fontWeight: 600 }}>＋ Nuevo proyecto</span>
        {project && (
          <span style={{ padding: "7px 10px", borderRadius: 8, background: "#ececec", fontWeight: 600, display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ color: LI }}>▣</span> Prospección LinkedIn
          </span>
        )}
        <small style={{ color: "#8e8e8e", marginTop: 8 }}>Chats</small>
        {[78, 62, 70, 55].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e5e5e5", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 20px", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          ChatGPT <span style={{ color: "#8e8e8e", fontWeight: 500 }}>›</span> {project ? <span style={{ fontWeight: 600 }}>Prospección LinkedIn</span> : null}
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 56px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 56px 18px", padding: "13px 18px", borderRadius: 24, border: `1px solid ${focus ? "#bdbdbd" : "#e5e5e5"}`, boxShadow: "0 2px 10px rgba(0,0,0,.05)", minHeight: 48, fontSize: 13, color: "#555", overflow: "hidden", maxHeight: 92 }}>{input}</div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "78%", padding: "10px 14px", borderRadius: 18, background: "#f1f1f1", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}

// ── LinkedIn ─────────────────────────────────────────────
function LiTop() {
  return (
    <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
      <Glyph k="linkedin" size={26} />
      <span style={{ width: 220, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12.5, color: "#666" }}>⌕ Buscar</span>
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
    <div style={{ position: "relative", height: h, background: on > 0 ? "linear-gradient(90deg,#1f4e79,#4f8cc9)" : "#a0b4c8", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "#a0b4c8", opacity: 1 - on }} />
      <div style={{ position: "absolute", left: "30%", top: "20%", color: "#fff", opacity: on }}>
        <small style={{ display: "block", color: "#ffb547", fontWeight: 800, letterSpacing: ".08em", fontSize: h * 0.075 }}>PUENTE · ONBOARDING REMOTO</small>
        <b style={{ display: "block", fontSize: h * 0.16, lineHeight: 1.1 }}>Que cada persona nueva</b>
        <b style={{ display: "block", fontSize: h * 0.16, lineHeight: 1.1 }}>rinda desde la semana 1</b>
      </div>
      <svg style={{ position: "absolute", right: 10, bottom: 0, opacity: on }} width={h * 1.6} height={h * 0.8} viewBox="0 0 160 80" aria-hidden>
        <path d="M5 78 Q80 -10 155 78" stroke="#ffb547" strokeWidth="4" fill="none" />
        <path d="M0 60h160" stroke="#fff" strokeWidth="2.5" />
        {[25, 45, 65, 85, 105, 125].map((x) => (
          <path key={x} d={`M${x} 60V${30 + Math.abs(80 - x) / 3}`} stroke="#dceaf7" strokeWidth="1.6" />
        ))}
      </svg>
    </div>
  );
}

function Profile({ headline, about, featured, url, banner = 1, editing, services, scroll = 0 }: { headline: ReactNode; about?: ReactNode; featured?: CSSProperties; url?: string; banner?: number; editing?: ReactNode; services?: CSSProperties; scroll?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919", fontSize: 14, overflow: "hidden" }}>
      <LiTop />
      <div style={{ display: "flex", gap: 18, padding: "14px 36px", transform: `translateY(${-scroll}px)` }}>
        <div style={{ flex: 1, display: "grid", gap: 10, alignContent: "start" }}>
          <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid #e0dfdc" }}>
            <Banner h={120} on={banner} />
            <div style={{ padding: "0 22px 14px", position: "relative" }}>
              <div style={{ marginTop: -46, width: 96, height: 96, borderRadius: "50%", border: "4px solid #fff", overflow: "hidden", position: "relative" }}>
                <Avatar p={ALEX} size={88} />
              </div>
              <b style={{ display: "block", fontSize: 21, marginTop: 6 }}>Alex Ferrer</b>
              <div style={{ fontSize: 14, lineHeight: 1.4, marginTop: 2, maxWidth: 640 }}>{headline}</div>
              <small style={{ color: "#666" }}>Barcelona, Cataluña · Puente · Información de contacto</small>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <span style={{ padding: "5px 14px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700, fontSize: 13 }}>Abierto a</span>
                <span style={{ padding: "5px 14px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700, fontSize: 13 }}>Añadir sección del perfil</span>
              </div>
            </div>
          </div>
          {services && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "10px 22px", fontSize: 13, ...services }}>
              <b>Servicios</b> · Consultoría de RR. HH. · Formación · Coaching de equipos <span style={{ color: LI, fontWeight: 700 }}>Ver página de servicios →</span>
            </div>
          )}
          {about !== undefined && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "12px 22px" }}>
              <b style={{ fontSize: 16 }}>Acerca de</b>
              <div style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.5 }}>{about}</div>
            </div>
          )}
          {featured && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "12px 22px", ...featured }}>
              <b style={{ fontSize: 16 }}>Destacado</b>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                {[
                  ["PLANTILLA", "Onboarding remoto en 30 días", "Documento · PDF"],
                  ["CHECKLIST", "Semana 1 en remoto: 24 puntos", "Enlace"],
                ].map(([k, h, s]) => (
                  <div key={h} style={{ width: 220, borderRadius: 8, border: "1px solid #e0dfdc", overflow: "hidden" }}>
                    <div style={{ height: 46, background: "#e8f1fb", display: "grid", placeItems: "center", color: LI, fontWeight: 800, fontSize: 12 }}>{k}</div>
                    <div style={{ padding: 8, fontSize: 12 }}>
                      <b>{h}</b>
                      <br />
                      <small style={{ color: "#666" }}>{s}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside style={{ width: 240, display: "grid", gap: 10, alignContent: "start" }}>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 14, fontSize: 12.5 }}>
            <b>Perfil público y URL</b>
            <div style={{ color: "#666", marginTop: 4, wordBreak: "break-all" }}>{url ?? "linkedin.com/in/alex-ferrer-48213b"}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 14, fontSize: 12.5, color: "#666" }}>
            <b style={{ color: "#191919" }}>Recursos</b>
            <div style={{ marginTop: 4 }}>Panel · Análisis · SSI</div>
          </div>
        </aside>
      </div>
      {editing}
    </div>
  );
}

// ── Sales Navigator ──────────────────────────────────────
function NavShell({ children, side, tab = "Leads" }: { children: ReactNode; side?: ReactNode; tab?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f3f6f8", color: "#1d2226", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 18px", background: NAV, color: "#fff" }}>
        <Glyph k="navigator" size={24} />
        <b>Sales Navigator</b>
        <span style={{ marginLeft: 20, display: "flex", gap: 16, fontSize: 12.5 }}>
          {["Inicio", "Cuentas", "Leads", "Listas", "Mensajes"].map((x) => (
            <span key={x} style={{ opacity: x === tab ? 1 : 0.7, fontWeight: x === tab ? 700 : 400, borderBottom: x === tab ? "2px solid #fff" : undefined, paddingBottom: 2 }}>
              {x}
            </span>
          ))}
        </span>
        <span style={{ marginLeft: "auto", padding: "5px 10px", borderRadius: 4, background: "rgba(255,255,255,.15)", fontSize: 12 }}>Prueba de Core · termina el 1 ene.</span>
      </div>
      {side ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 44, bottom: 0, width: 340, background: "#fff", borderRight: "1px solid #e0e0e0", padding: 14, overflow: "hidden" }}>{side}</div>
          <div style={{ position: "absolute", left: 340, right: 0, top: 44, bottom: 0, overflow: "hidden" }}>{children}</div>
        </>
      ) : (
        <div style={{ position: "absolute", left: 0, right: 0, top: 44, bottom: 0, overflow: "hidden" }}>{children}</div>
      )}
    </div>
  );
}

function NavFilter({ t, label, value, at, children }: { t: number; label: string; value?: string; at: number; children?: ReactNode }) {
  const on = t >= at;
  const active = t >= at - 500 && t < at + 2000;
  return (
    <div style={{ padding: "8px 6px", borderBottom: "1px solid #eee", background: active ? "#eef6ff" : undefined }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
        <span>{label}</span>
        <span style={{ color: LI }}>{on ? "✓" : "＋"}</span>
      </div>
      {on && value && (
        <span style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 5 }}>
          {value.split(" · ").map((v, i) => (
            <span key={v} style={{ padding: "2px 9px", borderRadius: 999, background: "#e8f1fb", color: LI, fontWeight: 700, fontSize: 11.5, ...pop(inn(t, at + i * 200, 300)) }}>
              {v} ✕
            </span>
          ))}
        </span>
      )}
      {children}
    </div>
  );
}

function LeadCard({ p, t, savedAt, why, showScore }: { p: Person; t: number; savedAt?: number; why?: boolean; showScore?: boolean }) {
  const saved = savedAt !== undefined && t > savedAt;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #eee" }}>
      <Avatar p={p} size={40} />
      <span style={{ flex: 1, minWidth: 0, lineHeight: 1.35 }}>
        <b style={{ color: LI }}>{p.n}</b> <small style={{ color: "#666" }}>· 2.º</small>
        {p.pub && <small style={{ marginLeft: 6, color: "#0b7a6b", fontWeight: 700 }}>● Publicó hace poco</small>}
        <br />
        <span>
          {p.c} · {p.co}
        </span>
        <br />
        {why ? <small style={{ color: "#b45309", fontWeight: 600 }}>Nota: {p.why}</small> : <small style={{ color: "#666" }}>{p.emp} empleados · {p.sec}</small>}
      </span>
      {showScore && <Tag tone={prio(p) === "A" ? "ok" : "warn"}>{score(p)} · {prio(p)}</Tag>}
      <span style={{ padding: "5px 14px", borderRadius: 999, border: `1px solid ${saved ? OK : LI}`, color: saved ? OK : LI, fontWeight: 700, fontSize: 12.5, background: saved ? "#f1fbf8" : "#fff", whiteSpace: "nowrap" }}>{saved ? "✓ Guardado" : "Guardar"}</span>
    </div>
  );
}

// ── Hoja de cálculo (Excel / Google Sheets) ──────────────
function SheetShell({ tabs, active, cell, formula, children, file = "prospeccion-linkedin-b2b.xlsx" }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode; file?: string }) {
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
      <div style={{ display: "flex", alignItems: "center", gap: 0, borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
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
const TABS = ["Instrucciones", "Supuestos", "Prospectos", "Embudo", "Escenarios"];

// ── HubSpot ──────────────────────────────────────────────
function HsShell({ children, crumb }: { children: ReactNode; crumb: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f8fa", color: "#33475b", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 18px", height: 42, background: HS_NAV, color: "#fff" }}>
        <Glyph k="hubspot" size={24} />
        {["CRM", "Marketing", "Ventas", "Servicio", "Automatización", "Informes"].map((x) => (
          <span key={x} style={{ fontSize: 12.5, opacity: x === "CRM" ? 1 : 0.75, fontWeight: x === "CRM" ? 700 : 400 }}>
            {x} ▾
          </span>
        ))}
        <span style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: 4, background: "rgba(255,255,255,.12)", fontSize: 12 }}>⌕ Buscar en HubSpot</span>
      </div>
      <div style={{ padding: "10px 22px 0", color: "#516f90", fontSize: 12 }}>{crumb}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function HsBtn({ children, primary, style }: { children: ReactNode; primary?: boolean; style?: CSSProperties }) {
  return <span style={{ display: "inline-block", padding: "7px 14px", borderRadius: 3, background: primary ? HS : "#fff", color: primary ? "#fff" : HS, border: `1px solid ${HS}`, fontWeight: 700, fontSize: 12.5, ...style }}>{children}</span>;
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="LinkedIn B2B: tus primeros 20 clientes potenciales" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <Banner h={70} />
        <div style={{ padding: "0 18px" }}>
          <div style={{ marginTop: -30, width: 64, height: 64, borderRadius: "50%", border: "4px solid #fff", overflow: "hidden", position: "relative" }}>
            <Avatar p={ALEX} size={56} />
          </div>
          <b style={{ display: "block", fontSize: 17, marginTop: 4 }}>Alex Ferrer</b>
          <div style={{ fontSize: 13, lineHeight: 1.4 }}>{HEADLINE}</div>
          <small style={{ color: MUTED }}>linkedin.com/in/alexferrer · Servicios: Consultoría de RR. HH.</small>
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: NAV, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="navigator" size={20} />
          <b>Lista · Primeros 20</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>{count(t, 5800, 9000, 0, 20)} leads</span>
        </div>
        {BY_SCORE.slice(0, 4).map((p, i) => (
          <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 6000 + i * 350, 400), 8) }}>
            <Avatar p={p} size={30} />
            <span style={{ flex: 1, minWidth: 0, fontSize: 12.5, lineHeight: 1.3 }}>
              <b>{p.n}</b> · {p.c}
              <br />
              <small style={{ color: "#b45309" }}>{p.why}</small>
            </span>
            <Tag tone="ok">{score(p)} · A</Tag>
          </div>
        ))}
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", background: HS_NAV, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="hubspot" size={20} />
          <b>Contactos · Prospección LinkedIn</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>20 registros</span>
        </div>
        <Grid
          t={t}
          at={11200}
          every={250}
          rowH={36}
          font={12}
          cols={[
            { h: "Nombre", w: 140 },
            { h: "Estado del lead", w: 170 },
            { h: "Próxima tarea", w: 248 },
          ]}
          rows={BY_SCORE.slice(0, 5).map((p, i) => [<b key="n">{p.n}</b>, <Tag key="s" tone={i < 5 ? "info" : "mute"}>Intentando contactar</Tag>, i === 0 ? "M1 · cuando acepte (+3 lab.)" : "Esperar aceptación"])}
        />
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Hoja · Embudo</b>
        </div>
        <div style={{ display: "flex", gap: 18, padding: 18, alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <b style={{ fontSize: 64, color: XL, lineHeight: 1 }}>{count(t, 16600, 18200, 0, 5)}</b>
            <div style={{ color: MUTED, fontSize: 13 }}>invitaciones hoy</div>
          </div>
          <div style={{ flex: 1, display: "grid", gap: 6, fontSize: 12.5 }}>
            {[
              ["Prospectos", 20],
              ["Prioridad A", 10],
              ["Interactuados", 8],
              ["Invitados", 5],
            ].map(([k, v], i) => (
              <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 96 }}>{k}</span>
                <i style={{ display: "block", height: 14, borderRadius: 4, background: XL, opacity: 0.85, width: `${(Number(v) / 20) * 100 * inn(t, 16800 + i * 250, 500)}%` }} />
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 578, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>A mano, sin robots y sin spam.</div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Encontrar a quien decide",
    at: 4500,
    pickAt: 9000,
    opts: [
      { k: "navigator", name: "Sales Navigator Core", plan: "Prueba · luego 120,99 €/mes" },
      { k: "apollo", name: "Apollo.io", plan: "Gratis · Basic 49 $/mes" },
      { k: "lusha", name: "Lusha", plan: "Gratis 40 créditos · 37,45 $/mes" },
    ],
    reason: "Ve la actividad en LinkedIn: quién publicó y quién cambió de empleo.",
  },
  {
    job: "Escribir perfil y mensajes",
    at: 15000,
    pickAt: 16800,
    opts: [
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Proyectos con instrucciones y archivos, también gratis.",
  },
  {
    job: "Seguimiento y agenda",
    at: 20500,
    pickAt: 22200,
    opts: [
      { k: "hubspot", name: "HubSpot CRM", plan: "Gratis sin caducidad" },
      { k: "pipedrive", name: "Pipedrive", plan: "Prueba 14 días · desde 14 $/mes" },
      { k: "folk", name: "folk", plan: "Prueba 14 días · 24 $/mes" },
    ],
    reason: "Importa CSV, tareas con fecha y enlace de reuniones, gratis.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 400, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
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

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean }[] = [
    { k: "linkedin", name: "Tu perfil de LinkedIn", url: "linkedin.com/public-profile/settings", plan: "Gratis", at: 4000 },
    { k: "navigator", name: "Sales Navigator Core · prueba", url: "linkedin.com/premium/products/?utype=sales_ss", plan: "Prueba · luego 120,99 €/mes + IVA", at: 8000, paid: true },
    { k: "chatgpt", name: "ChatGPT", url: "chatgpt.com/auth/login", plan: "Gratis (Proyectos incluidos)", at: 16500 },
    { k: "hubspot", name: "HubSpot CRM", url: "app.hubspot.com/signup-hubspot/crm", plan: "Gratis · sin tarjeta", at: 18800 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 470, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 4 pestañas</h3>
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
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 12500, 500)) }}>
        <b style={{ fontSize: 16 }}>La prueba de Sales Navigator</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["Hoy", "Activas Core · pide tarjeta"],
            ["Día −7", "LinkedIn te avisa por email"],
            ["Día −2", "Tu recordatorio: ¿sigues o cancelas?"],
          ].map(([d, x], i) => (
            <div key={d} style={{ display: "flex", gap: 10, ...rise(inn(t, 13000 + i * 500, 400), 8) }}>
              <b style={{ width: 56, color: "#b45309" }}>{d}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Sólo si no has tenido otra prueba en 365 días.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [3000, [700, 640]],
          [3800, [600, 235]],
          [7800, [600, 320]],
          [16200, [600, 405]],
          [18600, [600, 490]],
          [20500, [700, 600]],
        ]}
        clicks={[4000, 8000, 16500, 18800]}
      />
    </div>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "prospeccion-linkedin-b2b.xlsx", use: "Puntúa, calcula las fechas y mide el embudo. 5 pestañas.", at: 4500 },
  { ext: "DOCX", color: "#2b579a", file: "playbook-prospeccion-linkedin.docx", use: "ICP, búsquedas, señal → mensaje, objeciones y normas.", at: 9000 },
  { ext: "MD", color: "#3d3950", file: "prompts-proyecto-chatgpt.md", use: "Instrucciones del proyecto y 6 prompts.", at: 11000 },
  { ext: "CSV", color: HS, file: "hubspot-import-prospectos.csv", use: "Tus 20, listos para importar en HubSpot.", at: 14000 },
  { ext: "CSV", color: "#00897b", file: "calendario-contenido-20-dias.csv", use: "20 publicaciones para que te vean antes de invitar.", at: 15500 },
  { ext: "PNG", color: "#7c4dff", file: "portada-linkedin-1584x396.png", use: "Portada de ejemplo, a la medida exacta.", at: 17000 },
];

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

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>6 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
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

// ── 06 · ICP y pesos (pestaña Supuestos) ──────────────────
function Icp({ t }: SceneProps) {
  const rows: { r: number; k: string; v: string; grp?: "icp" | "sig" | "prio" | "size" }[] = [
    { r: 4, k: "Pesos del ICP (máx. 50)", v: "" },
    { r: 5, k: "Plantilla dentro del rango", v: "15", grp: "icp" },
    { r: 6, k: "Sector objetivo", v: "10", grp: "icp" },
    { r: 7, k: "Rol decisor", v: "15", grp: "icp" },
    { r: 8, k: "País objetivo", v: "10", grp: "icp" },
    { r: 9, k: "Pesos de la señal (máx. 50)", v: "" },
    { r: 10, k: "Ha publicado en los últimos 30 días", v: "15", grp: "sig" },
    { r: 11, k: "Ha cambiado de empleo en 90 días", v: "15", grp: "sig" },
    { r: 12, k: "Ofertas en remoto ≥ umbral", v: "15", grp: "sig" },
    { r: 13, k: "Contacto en común", v: "5", grp: "sig" },
    { r: 14, k: "Umbral de ofertas en remoto", v: "3" },
    { r: 15, k: "Plantilla mínima", v: t < 6500 ? typed("51", t, 5600, 4) || "1" : "51", grp: "size" },
    { r: 16, k: "Plantilla máxima", v: t < 8000 ? typed("200", t, 7000, 5) || "10000" : "200", grp: "size" },
    { r: 17, k: "Prioridad A si puntuación ≥", v: "70", grp: "prio" },
    { r: 18, k: "Prioridad B si puntuación ≥", v: "50" },
  ];
  const hl = (g?: string) => (g === "size" && t > 5000 && t < 11000) || (g === "icp" && t >= 11000 && t < 16500) || (g === "sig" && t >= 16500 && t < 22000) || (g === "prio" && t >= 22000);
  const cell = t < 11000 ? (t < 7000 ? "C15" : "C16") : t < 16500 ? "C5" : t < 22000 ? "C10" : "C17";
  const fx = t < 11000 ? (t < 7000 ? "51" : "200") : t < 16500 ? "15" : t < 22000 ? "15" : "70";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={600} url="prospeccion-linkedin-b2b.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={TABS} active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 380px 90px 1fr", fontSize: 13 }}>
            {rows.map((x) => {
              const head = x.v === "";
              const on = hl(x.grp);
              return (
                <div key={x.r} style={{ display: "contents" }}>
                  <span style={{ height: 28, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{x.r}</span>
                  <span style={{ height: 28, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, fontWeight: head ? 800 : 400, color: head ? "#1f4e79" : INK, background: on ? "#fffaf0" : undefined }}>{x.k}</span>
                  <span style={{ height: 28, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: head ? "#fff" : INPUT_BG, fontWeight: 700, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{x.v}</span>
                  <span style={{ borderBottom: `1px solid ${LINE}` }} />
                </div>
              );
            })}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 100, width: 330, padding: 20, ...rise(inn(t, 5000, 500), 16) }}>
        <small style={{ color: LI, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 6px" }}>
          <Avatar p={ALEX} size={36} />
          <b style={{ fontSize: 19 }}>Puente</b>
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Onboarding remoto para tecnológicas de 51–200 personas en España y Portugal. Decide: Head of People o COO.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 310, width: 330, padding: 20, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Puntuación de 0 a 100</b>
        <div style={{ display: "flex", height: 34, borderRadius: 8, overflow: "hidden", marginTop: 12, fontWeight: 800, fontSize: 13, color: "#fff" }}>
          <span style={{ flex: 1, background: "#1f4e79", display: "grid", placeItems: "center", opacity: t < 16500 ? 1 : 0.5 }}>Encaje · 50</span>
          <span style={{ flex: 1, background: "#e08a00", display: "grid", placeItems: "center", opacity: t >= 16500 ? 1 : 0.35 }}>Señal · 50</span>
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 14, fontSize: 13 }}>
          {[
            ["A", "≥ 70 · esta semana", "ok"],
            ["B", "50–69 · la siguiente", "warn"],
            ["C", "< 50 · sólo contenido", "mute"],
          ].map(([k, v, tone]) => (
            <span key={k} style={{ display: "flex", gap: 8, alignItems: "center", opacity: t >= 22000 || k !== "A" ? 1 : 0.6 }}>
              <Tag tone={tone as "ok"}>{k}</Tag> {v}
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 07 · El proyecto de ChatGPT ───────────────────────────
function GptProyecto({ t }: SceneProps) {
  const modal = t >= 5000 && t < 9800;
  const inProject = t >= 9800;
  const lines = PROJECT_INSTRUCTIONS.split("\n");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com/g/proyecto" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell input="Nuevo chat en Prospección LinkedIn" project={inProject} newProject={t > 3000 && !inProject}>
          {!inProject ? (
            <div style={{ marginTop: 120, textAlign: "center", color: "#8e8e8e", fontSize: 26, fontWeight: 600 }}>¿En qué puedo ayudarte?</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 16, marginTop: 6 }}>
              <div style={{ border: "1px solid #e5e5e5", borderRadius: 14, padding: 14, height: 400, overflow: "hidden", boxShadow: t >= 10000 && t < 21000 ? `0 0 0 2px ${GPT}` : undefined }}>
                <b style={{ fontSize: 14 }}>Instrucciones</b>
                <small style={{ display: "block", color: "#8e8e8e", marginBottom: 6 }}>Cómo debe responder ChatGPT en este proyecto</small>
                <div style={{ fontSize: 10.5, lineHeight: 1.42, color: "#333" }}>
                  {lines.map((l, i) => {
                    const at = 10400 + i * 230;
                    if (t < at) return null;
                    const key = (i === 11 || i === 15) && t >= 16000;
                    return (
                      <div key={i} style={{ minHeight: 8, opacity: inn(t, at, 200), background: key ? "#fff4dc" : undefined, fontWeight: key ? 700 : 400 }}>
                        {l}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <div style={{ border: "1px solid #e5e5e5", borderRadius: 14, padding: 14, boxShadow: t >= 21000 ? `0 0 0 2px ${GPT}` : undefined }}>
                  <b style={{ fontSize: 14 }}>Archivos</b>
                  <small style={{ display: "block", color: "#8e8e8e" }}>Contexto para todos los chats</small>
                  {t >= 21800 && (
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10, padding: 8, borderRadius: 10, background: "#f4f4f4", ...pop(inn(t, 21800, 400)) }}>
                      <FileIcon ext="DOCX" color="#2b579a" size={24} />
                      <span style={{ fontSize: 11.5, wordBreak: "break-all" }}>playbook-prospeccion-linkedin.docx</span>
                    </div>
                  )}
                  <span style={{ display: "inline-block", marginTop: 10, padding: "5px 10px", borderRadius: 999, border: "1px solid #ddd", fontSize: 12 }}>＋ Añadir archivos</span>
                </div>
                <div style={{ border: "1px solid #e5e5e5", borderRadius: 14, padding: 14, fontSize: 12, color: "#555" }}>
                  <b style={{ color: "#0d0d0d", fontSize: 14 }}>Memoria</b>
                  <div style={{ marginTop: 4 }}>Sólo del proyecto: no se mezcla con tus otros chats.</div>
                </div>
              </div>
            </div>
          )}
        </ChatShell>
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 460, padding: 22, ...pop(inn(t, 5000, 400)) }}>
              <b style={{ fontSize: 18 }}>Nombre del proyecto</b>
              <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, border: "2px solid #0d0d0d", fontSize: 15 }}>
                {typed("Prospección LinkedIn", t, 5800, 14)}
                <Caret t={t} color="#0d0d0d" />
              </div>
              <small style={{ display: "block", marginTop: 8, color: "#8e8e8e" }}>Los proyectos guardan chats, archivos e instrucciones en un mismo lugar.</small>
              <div style={{ textAlign: "right", marginTop: 14 }}>
                <span style={{ padding: "8px 16px", borderRadius: 999, background: "#0d0d0d", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={16000} until={20800} label="Regla 1" style={{ left: 880, bottom: 140 }}>
        Nunca inventes cifras. Si falta un dato, [CORCHETES].
      </Rule>
      <Toast t={t} at={22200} until={25600} x={500} y={566} tone="ok">
        ✓ Archivo añadido al proyecto
      </Toast>
      <Cursor
        t={t}
        path={[
          [1500, [600, 400]],
          [2800, [180, 210]],
          [8200, [700, 420]],
          [9300, [780, 445]],
          [20500, [1080, 300]],
          [21500, [1060, 335]],
        ]}
        clicks={[3000, 9400, 21600]}
      />
    </div>
  );
}

// ── 08 · El titular ───────────────────────────────────────
function PerfilTitular({ t }: SceneProps) {
  const prompt = "Escribe 5 titulares de perfil de LinkedIn de menos de 220 caracteres. Fórmula: Ayudo a [quién] a [resultado medible] | [cómo] | [prueba real]…";
  const sent = t > 3800;
  const picked = t > 10500;
  const inLinkedIn = t > 16300;
  const typedHead = typed(HEADLINE, t, 17400, 70);
  return (
    <div className="axr-vs axr-vs--soft">
      {!inLinkedIn ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com · Prospección LinkedIn" style={rise(inn(t, 0, 600), 30)}>
          <ChatShell
            project
            focus={!sent}
            input={
              sent ? (
                "Pregunta lo que quieras"
              ) : (
                <span>
                  {typed(prompt, t, 600, 56)}
                  <Caret t={t} color="#0d0d0d" />
                </span>
              )
            }
          >
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 3900, 400), 8)}>Escribe 5 titulares de perfil de LinkedIn de menos de 220 caracteres. Fórmula: Ayudo a [quién] a [resultado medible] | [cómo] | [prueba real]…</UserMsg>
                <div style={{ display: "grid", gap: 6 }}>
                  {HEADLINES.map((h, i) => {
                    const at = 4800 + i * 900;
                    if (t < at) return null;
                    const sel = picked && i === 0;
                    return (
                      <div key={h} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 12px", borderRadius: 10, border: `1px solid ${sel ? GPT : "#eee"}`, background: sel ? "#e9f8f3" : "#fff", opacity: picked && !sel ? 0.4 : 1, fontSize: 13, ...rise(inn(t, at, 300), 6) }}>
                        <b style={{ color: "#8e8e8e" }}>{i + 1}</b>
                        <span style={{ flex: 1 }}>{typed(h, t, at, 140)}</span>
                        <small style={{ color: "#8e8e8e", whiteSpace: "nowrap" }}>({h.length})</small>
                        {sel && <b style={{ color: GPT, whiteSpace: "nowrap" }}>Elegido ✓</b>}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </ChatShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/in/alex-ferrer-48213b">
          <Profile
            headline="Consultor de onboarding y RR. HH."
            banner={0}
            editing={
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", display: "grid", placeItems: "center" }}>
                <div style={{ ...panel, position: "relative", width: 640, padding: 22, ...pop(inn(t, 16400, 400)) }}>
                  <b style={{ fontSize: 18 }}>Editar introducción</b>
                  <small style={{ display: "block", marginTop: 12, color: "#666" }}>Nombre *</small>
                  <div style={{ marginTop: 4, padding: "8px 12px", borderRadius: 6, border: "1px solid #8c8c8c", fontSize: 14 }}>Alex</div>
                  <small style={{ display: "block", marginTop: 10, color: "#666" }}>Titular *</small>
                  <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 6, border: `2px solid ${LI}`, minHeight: 64, fontSize: 14, lineHeight: 1.4 }}>
                    {typedHead || "Consultor de onboarding y RR. HH."}
                    <Caret t={t} color={LI} />
                  </div>
                  <small style={{ display: "block", textAlign: "right", color: "#666", marginTop: 4 }}>{(typedHead || "Consultor de onboarding y RR. HH.").length}/220</small>
                  <div style={{ textAlign: "right", marginTop: 8 }}>
                    <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Guardar</span>
                  </div>
                </div>
              </div>
            }
          />
        </AppWindow>
      )}
      <Rule t={t} at={10800} until={16000} label="Cómo elegir" style={{ left: 880, bottom: 140 }}>
        El que entendería alguien que no te conoce. 131 de 220.
      </Rule>
      <Rule t={t} at={21500} until={26000} label="Dónde sale" style={{ left: 80, bottom: 110 }}>
        Junto a tu nombre, en cada comentario y cada invitación.
      </Rule>
      <Cursor
        t={t}
        path={[
          [2600, [800, 560]],
          [3500, [1150, 588]],
          [9800, [700, 300]],
          [10400, [640, 205]],
          [15000, [700, 420]],
        ]}
        clicks={[3600, 10500]}
        hidden={t > 16000}
      />
    </div>
  );
}

// ── 09 · Portada, Acerca de, Destacado y servicios ────────
function PerfilAcerca({ t }: SceneProps) {
  const url = t > 22200 ? "linkedin.com/in/alexferrer" : undefined;
  const banner = inn(t, 11800, 900);
  const parts = [
    { at: 6000, k: "1 · Problema", c: "#7c4dff" },
    { at: 7000, k: "2 · Qué hago y cómo", c: LI },
    { at: 8000, k: "3 · Prueba real", c: OK },
    { at: 9000, k: "4 · Para quién no es", c: BAD },
    { at: 10000, k: "5 · Invitación", c: "#e08a00" },
  ];
  const about = (
    <>
      {ABOUT_LINES.map((l) => (
        <span key={l} style={{ display: "block", background: t < 6000 ? "#fff4dc" : undefined }}>
          {l}
        </span>
      ))}
      <span style={{ color: "#666" }}>
        {t < 6000 ? "" : ABOUT_REST.slice(0, 90)}
        <b style={{ color: "#666" }}> … ver más</b>
      </span>
    </>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={url ?? "linkedin.com/in/alex-ferrer-48213b"} style={rise(inn(t, 0, 500), 20)}>
        <Profile headline={HEADLINE} about={about} banner={banner} featured={t > 16500 ? rise(inn(t, 16600, 500), 10) : undefined} services={t > 18500 ? rise(inn(t, 18600, 500), 10) : undefined} url={url} scroll={260 * ease.inOut(prog(t, 16300, 17300)) * (1 - ease.inOut(prog(t, 21600, 22400)))} />
      </AppWindow>
      <div style={{ position: "absolute", left: 990, top: 360, display: "grid", gap: 6 }}>
        {parts.map((p) => {
          const o = window_(t, p.at, 11600);
          if (o <= 0) return null;
          return (
            <span key={p.k} style={{ padding: "7px 14px", borderRadius: 999, background: p.c, color: "#fff", fontWeight: 700, fontSize: 13.5, opacity: o, transform: `translateX(${(1 - o) * 20}px)` }}>
              {p.k}
            </span>
          );
        })}
      </div>
      <Spot t={t} at={300} until={5800} x={136} y={512} w={640} h={70} r={8} />
      <Toast t={t} at={12600} until={16000} x={420} y={70} tone="ok">
        ✓ Portada 1584 × 396 px · el texto empieza a la derecha de la foto
      </Toast>
      <Toast t={t} at={22300} until={27500} x={430} y={566} tone="ok">
        ✓ URL personalizada: linkedin.com/in/alexferrer
      </Toast>
      <Turn t={t} at={23000} min={9} />
    </div>
  );
}

// ── 10 · Filtros y booleana en Sales Navigator ────────────
function NavigatorFiltros({ t }: SceneProps) {
  const n =
    t < 4800 ? "Más de 1 M" : t < 7800 ? es(count(t, 4800, 6000, 1240000, 186400)) : t < 10300 ? es(count(t, 7800, 8800, 186400, 9850)) : t < 12800 ? es(count(t, 10300, 11300, 9850, 3120)) : t < 20000 ? es(count(t, 12800, 13800, 3120, 2130)) : es(count(t, 20000, 21200, 2130, 840));
  const bool = typed(BOOLEAN_TITLE, t, 16200, 40);
  const words = bool.split(/(\s+|\(|\))/);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/sales/search/people" style={rise(inn(t, 0, 600), 30)}>
        <NavShell
          side={
            <>
              <b style={{ fontSize: 15 }}>Todos los filtros · Leads</b>
              <NavFilter t={t} label="Geografía" value="España · Portugal" at={4800} />
              <NavFilter t={t} label="Plantilla de la empresa" value="51–200" at={7800} />
              <NavFilter t={t} label="Función" value="Recursos humanos · Operaciones" at={10300} />
              <NavFilter t={t} label="Nivel de responsabilidad" value="Director · Vicepresidente · CXO" at={12800} />
              <NavFilter t={t} label="Cargo actual" at={15800}>
                {t >= 15800 && (
                  <div style={{ marginTop: 6, padding: 8, borderRadius: 6, border: `2px solid ${LI}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 10.5, lineHeight: 1.45, minHeight: 60, background: "#fff" }}>
                    {words.map((w, i) => (
                      <span key={i} style={{ color: /^(OR|NOT|AND)$/.test(w) ? "#b3261e" : w.startsWith('"') ? LI : INK, fontWeight: /^(OR|NOT|AND)$/.test(w) ? 800 : 400 }}>
                        {w}
                      </span>
                    ))}
                    {t < 20000 && <Caret t={t} color={LI} />}
                  </div>
                )}
              </NavFilter>
            </>
          }
        >
          <div style={{ padding: "12px 16px", display: "flex", alignItems: "baseline", gap: 8, background: "#fff", borderBottom: "1px solid #eee" }}>
            <b style={{ fontSize: 22, fontVariantNumeric: "tabular-nums" }}>{n}</b>
            <span style={{ color: "#666" }}>resultados</span>
            <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700, fontSize: 12 }}>Guardar búsqueda</span>
          </div>
          <div style={{ opacity: t < 4800 ? 0.35 : 1 }}>
            {PEOPLE.slice(0, 7).map((p) => (
              <LeadCard key={p.n} p={p} t={t} />
            ))}
          </div>
        </NavShell>
      </AppWindow>
      <Rule t={t} at={20500} until={27500} label="Booleana" style={{ left: 880, bottom: 140 }}>
        Comillas para frases exactas, OR y NOT en mayúsculas, paréntesis para agrupar.
      </Rule>
    </div>
  );
}

// ── 11 · Señales y búsqueda guardada ──────────────────────
function NavigatorSenales({ t }: SceneProps) {
  const n = t < 5000 ? "840" : es(count(t, 5000, 6200, 840, 212));
  const modal = t >= 9500 && t < 13500;
  const toggle = (on: boolean, hlOn: boolean, label: string) => (
    <div style={{ padding: "11px 6px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #eee", background: hlOn ? "#fff4dc" : undefined }}>
      <i style={{ width: 34, height: 18, borderRadius: 9, background: on ? OK : "#cfcbe3", position: "relative", flex: "none" }}>
        <i style={{ position: "absolute", top: 2, left: on ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
      </i>
      <span style={{ fontWeight: 700, fontSize: 12.5 }}>{label}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/sales/search/people · señales">
        <NavShell
          side={
            <>
              <b style={{ fontSize: 15 }}>Filtros aplicados (5)</b>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, margin: "8px 0 12px" }}>
                {["España · Portugal", "51–200", "RR. HH. · Operaciones", "Director+", "Cargo: booleana"].map((x) => (
                  <Tag key={x} tone="info">
                    {x}
                  </Tag>
                ))}
              </div>
              <b style={{ fontSize: 13, color: MUTED }}>SEÑALES</b>
              {toggle(t >= 15000, t >= 15000 && t < 19500, "Ha cambiado de empleo recientemente")}
              {toggle(t >= 4500 && t < 15000, t >= 4000 && t < 9000, "Ha publicado en LinkedIn en los últimos 30 días")}
              {toggle(false, false, "Mencionado en las noticias (30 días)")}
              <small style={{ display: "block", marginTop: 10, color: MUTED, lineHeight: 1.45 }}>Una señal por búsqueda guardada: así sabes por qué escribes a cada persona.</small>
            </>
          }
        >
          <div style={{ padding: "12px 16px", display: "flex", alignItems: "baseline", gap: 8, background: "#fff", borderBottom: "1px solid #eee" }}>
            <b style={{ fontSize: 22, fontVariantNumeric: "tabular-nums" }}>{t >= 15000 ? "96" : n}</b>
            <span style={{ color: "#666" }}>resultados</span>
            <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 999, background: t > 9000 && t < 9800 ? LI : "#fff", border: `1px solid ${LI}`, color: t > 9000 && t < 9800 ? "#fff" : LI, fontWeight: 700, fontSize: 12 }}>Guardar búsqueda</span>
          </div>
          {(t >= 15000 ? PEOPLE.filter((p) => p.cam) : PEOPLE.filter((p) => p.pub || t < 5000)).slice(0, 6).map((p) => (
            <LeadCard key={p.n} p={p} t={t} />
          ))}
        </NavShell>
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 480, padding: 22, ...pop(inn(t, 9500, 400)) }}>
              <b style={{ fontSize: 18 }}>Guardar búsqueda</b>
              <small style={{ display: "block", marginTop: 12, color: "#666" }}>Nombre</small>
              <div style={{ marginTop: 4, padding: "9px 12px", borderRadius: 6, border: `2px solid ${LI}`, fontSize: 14 }}>
                {typed("ICP Puente · publicó 30 d", t, 10000, 20)}
                <Caret t={t} color={LI} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 13.5 }}>
                <span style={{ width: 18, height: 18, borderRadius: 4, background: LI, color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>✓</span>
                Recibir alertas de nuevos resultados · <b>Semanal</b>
              </div>
              <div style={{ textAlign: "right", marginTop: 14 }}>
                <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Guardar</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Toast t={t} at={13600} until={16200} x={480} y={566} tone="ok">
        ✓ Búsqueda guardada · alertas semanales
      </Toast>
      {t >= 16500 && (
        <div style={{ ...panel, left: 760, top: 430, width: 430, padding: 18, ...pop(inn(t, 16500, 400)) }}>
          <b style={{ fontSize: 15 }}>Búsquedas guardadas</b>
          {[
            ["ICP Puente · publicó 30 d", "212", "14 nuevos", 16700],
            ["ICP Puente · cambio de empleo", "96", "6 nuevos", 17600],
          ].map(([a, b, c, at]) => (
            <div key={a as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, at as number, 400), 8) }}>
              <span style={{ flex: 1 }}>{a}</span>
              <span style={{ color: MUTED }}>{b}</span>
              <Tag tone="ok">{c}</Tag>
            </div>
          ))}
        </div>
      )}
      <Rule t={t} at={20000} until={24500} label="Sin buscar" style={{ left: 80, bottom: 110 }}>
        Las alertas te traen cada semana a quien encaja y acaba de dar una señal.
      </Rule>
    </div>
  );
}

// ── 12 · Guardar en la lista con nota ─────────────────────
function NavigatorLista({ t }: SceneProps) {
  const saved = Math.max(t >= 11200 ? 1 : 0, count(t, 20000, 23000, 1, 20));
  const dropdown = t >= 10500 && t < 12200;
  const note = typed("Motivo: publicó sobre su primera contratación en Lisboa (28 nov). Score 85 · prioridad A.", t, 12600, 30);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/sales/lead/nuria-campos" style={rise(inn(t, 0, 500), 20)}>
        <NavShell tab="Leads">
          <div style={{ display: "flex", gap: 16, padding: 16 }}>
            <div style={{ width: 380, display: "grid", gap: 12, alignContent: "start" }}>
              <div style={{ background: "#fff", borderRadius: 8, padding: 16, border: "1px solid #e0e0e0" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Avatar p={NURIA} size={56} />
                  <span>
                    <b style={{ fontSize: 18 }}>{NURIA.n}</b> <small style={{ color: "#666" }}>· 2.º</small>
                    <br />
                    <span>
                      {NURIA.c} · {NURIA.co}
                    </span>
                    <br />
                    <small style={{ color: "#666" }}>Madrid · 120 empleados · SaaS</small>
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <span style={{ padding: "6px 14px", borderRadius: 999, background: t >= 11200 ? OK : LI, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>{t >= 11200 ? "✓ Guardado en 1 lista" : "Guardar ▾"}</span>
                  <span style={{ padding: "6px 14px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700, fontSize: 12.5 }}>Mensaje</span>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 8, padding: 14, border: `1px solid ${t >= 12200 ? LI : "#e0e0e0"}` }}>
                <b>Notas</b>
                <div style={{ marginTop: 6, minHeight: 66, padding: 8, borderRadius: 6, background: "#f3f6f8", fontSize: 12.5, lineHeight: 1.45 }}>
                  {note}
                  {t >= 12600 && t < 16500 && <Caret t={t} color={LI} />}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 8, padding: 14, border: "1px solid #e0e0e0", fontSize: 12.5 }}>
                <b>Lista · Primeros 20</b>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                  <b style={{ fontSize: 26 }}>{saved}</b>
                  <span style={{ color: "#666" }}>/ 20</span>
                  <div style={{ flex: 1, height: 8, borderRadius: 4, background: "#dde5ec", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${saved * 5}%`, background: LI }} />
                  </div>
                </div>
              </div>
            </div>
            <div style={{ flex: 1, display: "grid", gap: 12, alignContent: "start" }}>
              <div style={{ background: "#fff", borderRadius: 8, padding: 16, border: "1px solid #e0e0e0", boxShadow: t >= 5000 && t < 10300 ? "0 0 0 3px #ffb547" : undefined }}>
                <small style={{ color: "#666" }}>Actividad reciente · publicación · hace 4 días</small>
                <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.5 }}>Esta semana hemos incorporado a nuestra primera persona en Lisboa. Lo más difícil no fue el contrato: fue el primer día en remoto. ¿Cómo lo hacéis vosotros?</p>
                <small style={{ display: "block", marginTop: 8, color: "#666" }}>48 recomendaciones · 17 comentarios</small>
              </div>
              <div style={{ background: "#fff", borderRadius: 8, padding: 16, border: "1px solid #e0e0e0", fontSize: 13 }}>
                <b>Rumbo Tech</b> · Software · 120 empleados
                <div style={{ display: "flex", gap: 18, marginTop: 8, color: "#444" }}>
                  <span>Crecimiento de plantilla (1 año): <b style={{ color: OK }}>+24 %</b></span>
                  <span>Ofertas abiertas: <b>4 en remoto</b></span>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 8, padding: 16, border: "1px solid #e0e0e0", fontSize: 13, color: "#444" }}>
                <b style={{ color: INK }}>Contactos en común</b> · 1 · Marta R., cliente de Puente
              </div>
            </div>
          </div>
        </NavShell>
        {dropdown && (
          <div style={{ ...panel, left: 30, top: 200, width: 280, padding: 10, borderRadius: 10, ...pop(inn(t, 10500, 300)) }}>
            <small style={{ color: MUTED, padding: "4px 8px", display: "block" }}>Guardar en lista</small>
            <div style={{ padding: "8px", borderRadius: 6, color: LI, fontWeight: 700 }}>＋ Crear lista</div>
            <div style={{ padding: "8px", borderRadius: 6, background: t >= 11000 ? "#e8f1fb" : undefined, fontWeight: 700 }}>Primeros 20 {t >= 11000 ? "✓" : ""}</div>
            <div style={{ padding: "8px", borderRadius: 6, color: MUTED }}>Nutrir con contenido</div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={16000} until={20000} label="La regla" style={{ left: 880, bottom: 140 }}>
        Sin motivo para escribirle, todavía no es el momento.
      </Rule>
      <Cursor
        t={t}
        path={[
          [9200, [400, 360]],
          [10300, [175, 232]],
          [10800, [175, 232]],
          [11000, [175, 312]],
          [12000, [250, 400]],
        ]}
        clicks={[10400, 11000, 12200]}
      />
    </div>
  );
}

// ── 13 · Puntuación en la hoja ────────────────────────────
const FX_ICP = '=SI(Y(G4>=Supuestos!$C$15;G4<=Supuestos!$C$16);Supuestos!$C$5;0)+SI(CONTAR.SI(Supuestos!$E$5:$E$12;F4)>0;Supuestos!$C$6;0)+SI(I4="Sí";Supuestos!$C$7;0)+SI(CONTAR.SI(Supuestos!$G$5:$G$8;H4)>0;Supuestos!$C$8;0)';

function Puntuacion({ t }: SceneProps) {
  const sorted = t >= 15500;
  const list = sorted ? BY_SCORE.slice(0, 11) : PEOPLE.slice(0, 11);
  const yesNo = (b: boolean) => <span style={{ color: b ? OK : "#9a96ad", fontWeight: 700 }}>{b ? "Sí" : "No"}</span>;
  const inCol = t >= 5000 && t < 10000;
  const calcCol = t >= 10000 && t < 15500;
  const ib = (on: boolean): CSSProperties => ({ background: on ? INPUT_BG : undefined });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="prospeccion-linkedin-b2b.xlsx · Prospectos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={TABS} active="Prospectos" cell={t >= 10000 && t < 15500 ? "O4" : sorted ? "Q3" : "G4"} formula={t >= 10000 && t < 15500 ? FX_ICP : sorted ? "Score  ▼ Ordenar de mayor a menor" : "120"}>
          <Grid
            t={t}
            at={sorted ? 15600 : 300}
            every={sorted ? 70 : 150}
            numbers
            firstRow={4}
            rowH={36}
            font={12}
            hl={sorted ? [0, 1, 2] : undefined}
            cols={[
              { h: "Nombre", w: 128 },
              { h: "Empresa", w: 136 },
              { h: "Empl.", w: 58, align: "right" },
              { h: "Sector", w: 88 },
              { h: "Rol", w: 48, align: "center" },
              { h: "Publicó", w: 62, align: "center" },
              { h: "Cambio", w: 62, align: "center" },
              { h: "Ofertas", w: 62, align: "right" },
              { h: "Común", w: 58, align: "center" },
              { h: "ICP", w: 56, align: "right" },
              { h: "Señal", w: 60, align: "right" },
              { h: "Score", w: 70, align: "right" },
              { h: "Prio", w: 56, align: "center" },
            ]}
            rows={list.map((p) => [
              <b key="n">{p.n}</b>,
              p.co,
              <span key="e" style={{ ...ib(inCol), padding: "0 4px" }}>{p.emp}</span>,
              <span key="s" style={{ ...ib(inCol), padding: "0 4px" }}>{p.sec}</span>,
              yesNo(p.rol),
              yesNo(p.pub),
              yesNo(p.cam),
              <span key="o" style={{ ...ib(inCol), padding: "0 4px" }}>{p.ofe}</span>,
              yesNo(p.com),
              <span key="i" style={{ background: calcCol ? "#e8f1fb" : CALC_BG, padding: "0 4px", fontWeight: calcCol ? 800 : 400 }}>{p.icp}</span>,
              <span key="g" style={{ background: CALC_BG, padding: "0 4px" }}>{p.sig}</span>,
              <b key="sc" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <i style={{ display: "inline-block", width: score(p) * 0.3, height: 8, borderRadius: 3, background: "#5b9bd5" }} />
                {score(p)}
              </b>,
              <Tag key="p" tone={prio(p) === "A" ? "ok" : prio(p) === "B" ? "warn" : "mute"}>
                {prio(p)}
              </Tag>,
            ])}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={5200} until={9800} label="Amarillo" style={{ left: 880, bottom: 140 }}>
        Lo rellenas tú. Gris: fórmula, no la toques.
      </Rule>
      <Toast t={t} at={21000} until={26000} x={430} y={566} tone="ok">
        Prioridad A: 10 · B: 6 · C: 4 (de 20)
      </Toast>
      <Turn t={t} at={21500} min={9} />
    </div>
  );
}

// ── 14 · La secuencia, con fechas calculadas ──────────────
function Secuencia({ t }: SceneProps) {
  const nodes = [
    { at: 4500, k: "Día 0", sub: "mar 1 dic", txt: "Comentas su post", c: "#7c4dff" },
    { at: 9500, k: "Invitación", sub: "mié 2 dic", txt: "Sin vender nada", c: LI },
    { at: 13500, k: "Acepta", sub: "jue 3 dic", txt: "Fecha en «Aceptó»", c: OK },
    { at: 14500, k: "M1 · +3", sub: "mié 9 dic", txt: "Algo útil", c: "#e08a00" },
    { at: 15500, k: "M2 · +5", sub: "mié 16 dic", txt: "Una pregunta", c: "#e08a00" },
    { at: 16500, k: "M3 · +7", sub: "lun 28 dic", txt: "Propuesta suave", c: "#e08a00" },
  ];
  const fx = t < 14500 ? '=SI(S4="";"";DIA.LAB(S4;1;Supuestos!$K$5:$K$20))' : '=SI(V4="";"";DIA.LAB(V4;3;Supuestos!$K$5:$K$20))';
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, width: 1160, height: 170 }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 34, height: 4, borderRadius: 2, background: "#d6d3e6" }} />
        <div style={{ position: "absolute", left: 40, top: 34, height: 4, borderRadius: 2, background: LI, width: `${prog(t, 4500, 17000) * 1080}px` }} />
        {nodes.map((n, i) => (
          <div key={n.k} style={{ position: "absolute", left: 40 + i * 216 - 60, top: 0, width: 120, textAlign: "center", ...rise(inn(t, n.at, 500), 14), opacity: t >= n.at ? 1 : 0.18 }}>
            <span style={{ display: "grid", placeItems: "center", margin: "0 auto", width: 78, height: 78, borderRadius: "50%", background: n.c, color: "#fff", fontWeight: 800, fontSize: 11.5, lineHeight: 1.1, border: "4px solid #f4f3fb" }}>{n.k}</span>
            <b style={{ display: "block", marginTop: 6, fontSize: 14 }}>{n.sub}</b>
            <small style={{ color: MUTED, fontSize: 12.5 }}>{n.txt}</small>
          </div>
        ))}
      </div>
      <AppWindow x={60} y={236} w={700} h={210} url="prospeccion-linkedin-b2b.xlsx · Prospectos" style={rise(inn(t, 9000, 500), 20)}>
        <SheetShell tabs={["Prospectos"]} active="Prospectos" cell={t < 14500 ? "T4" : "W4"} formula={fx}>
          <Grid
            t={t}
            at={9300}
            numbers
            firstRow={4}
            rowH={36}
            font={12}
            cols={[
              { h: "Nombre", w: 110 },
              { h: "Día 0", w: 80 },
              { h: "Invitar el", w: 80 },
              { h: "Aceptó", w: 80 },
              { h: "M1", w: 80 },
              { h: "M2", w: 80 },
              { h: "M3", w: 80 },
            ]}
            rows={[
              [
                <b key="n">Nuria Campos</b>,
                <span key="d" style={{ background: INPUT_BG, padding: "0 4px" }}>01/12/2026</span>,
                <span key="i" style={{ background: CALC_BG, padding: "0 4px" }}>{t >= 9800 ? "02/12/2026" : ""}</span>,
                <span key="a" style={{ background: INPUT_BG, padding: "0 4px" }}>{t >= 13700 ? "03/12/2026" : ""}</span>,
                <b key="1" style={{ background: t >= 14500 ? "#e8f1fb" : CALC_BG, padding: "0 4px" }}>{t >= 14500 ? "09/12/2026" : ""}</b>,
                <b key="2" style={{ background: CALC_BG, padding: "0 4px" }}>{t >= 15500 ? "16/12/2026" : ""}</b>,
                <b key="3" style={{ background: CALC_BG, padding: "0 4px" }}>{t >= 16500 ? "28/12/2026" : ""}</b>,
              ],
            ]}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 790, top: 236, width: 430, padding: 18, ...pop(inn(t, 14800, 500)) }}>
        <b style={{ fontSize: 15 }}>Festivos fuera</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>
          Sin la lista de festivos, el M1 caería el <s>8 dic</s> y el M3 el <s>24 dic</s>. La hoja los salta con la pestaña Supuestos, columna K.
        </p>
      </div>
      {SEQUENCE_EXAMPLE.slice(2).map((s, i) => (
        <div key={s.k} style={{ ...panel, left: 60 + i * 395, top: 470, width: 370, height: 150, padding: 14, fontSize: 12.5, lineHeight: 1.45, ...rise(inn(t, 18500 + i * 1300, 500), 16) }}>
          <b style={{ color: "#e08a00" }}>{s.k}</b> <small style={{ color: MUTED }}>{s.d}</small>
          <div style={{ marginTop: 4, color: "#3d3950" }}>{s.txt}</div>
        </div>
      ))}
    </div>
  );
}

// ── 15 · Personalizar y enviar ────────────────────────────
function Personaliza({ t }: SceneProps) {
  const inChat = t < 16800;
  const inv = SEQUENCE_EXAMPLE[1].txt;
  const sent = t > 20200;
  const pasted = t >= 18000;
  return (
    <div className="axr-vs axr-vs--soft">
      {inChat ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com · Prospección LinkedIn" style={rise(inn(t, 0, 500), 20)}>
          <ChatShell project input="Pregunta lo que quieras">
            <UserMsg style={rise(inn(t, 600, 400), 8)}>Prospecto: Nuria Campos, Head of People en Rumbo Tech (120 personas, SaaS, Madrid). Señal: publicó hace 4 días sobre su primera contratación en Lisboa: «lo más difícil fue el primer día en remoto»…</UserMsg>
            <div style={{ display: "grid", gap: 8, fontSize: 13, lineHeight: 1.45 }}>
              {[
                { at: 6000, k: "A) Comentario", v: "Lo del primer día da para mucho. Lo que más nos ha funcionado: que la persona tenga su primer entregable pequeño el día 2 y un buddy fuera de su equipo. ¿Le asignasteis alguien en Lisboa?" },
                { at: 8500, k: "B) Invitación", v: `${inv} (${inv.length})` },
                { at: 10500, k: "C) M1 · M2 · M3", v: "Gracias por conectar, Nuria. Te dejo la plantilla de 30 días… · Una pregunta, Nuria: ¿cuánto tarda ahora… · Si te apetece, reviso vuestro onboarding en 20 minutos…" },
              ].map((b) =>
                t >= b.at ? (
                  <div key={b.k} style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${b.k.startsWith("B") && t >= 11500 ? GPT : "#eee"}`, background: b.k.startsWith("B") && t >= 11500 ? "#e9f8f3" : "#fff", ...rise(inn(t, b.at, 300), 6) }}>
                    <b>{b.k}</b>
                    <div style={{ color: "#333" }}>{typed(b.v, t, b.at, 160)}</div>
                  </div>
                ) : null,
              )}
            </div>
          </ChatShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/in/nuria-campos">
          <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919" }}>
            <LiTop />
            <div style={{ margin: "16px 40px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 22, display: "flex", gap: 16 }}>
              <Avatar p={NURIA} size={80} />
              <div>
                <b style={{ fontSize: 22 }}>{NURIA.n}</b>
                <div>
                  {NURIA.c} en {NURIA.co}
                </div>
                <small style={{ color: "#666" }}>Madrid · 500+ contactos · 1 contacto en común</small>
              </div>
              <span style={{ marginLeft: "auto", alignSelf: "start", padding: "6px 16px", borderRadius: 999, background: sent ? "#e0dfdc" : LI, color: sent ? "#666" : "#fff", fontWeight: 700 }}>{sent ? "⏱ Pendiente" : "＋ Conectar"}</span>
            </div>
          </div>
          {!sent && t > 17200 && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", display: "grid", placeItems: "center" }}>
              <div style={{ ...panel, position: "relative", width: 640, padding: 22, ...pop(inn(t, 17200, 400)) }}>
                <b style={{ fontSize: 18 }}>Añade una nota a tu invitación</b>
                <small style={{ display: "block", marginTop: 4, color: "#666" }}>Las notas personalizadas son limitadas en cuentas gratuitas.</small>
                <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 8, border: `2px solid ${LI}`, minHeight: 96, fontSize: 15, lineHeight: 1.45 }}>{pasted ? inv : <Caret t={t} color={LI} />}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                  <small style={{ color: "#0b7a6b", fontWeight: 700 }}>{pasted ? inv.length : 0}/200</small>
                  <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Enviar</span>
                </div>
              </div>
            </div>
          )}
        </AppWindow>
      )}
      <Rule t={t} at={11700} until={16600} label="Revisa" style={{ left: 880, bottom: 140 }}>
        175 de 200 caracteres. Sin enlaces ni oferta. Y el dato de su post, correcto.
      </Rule>
      <Toast t={t} at={20300} until={23400} x={470} y={566} tone="ok">
        ✓ Invitación enviada · 1 de 5 hoy
      </Toast>
      <Cursor
        t={t}
        path={[
          [17400, [700, 520]],
          [17900, [640, 400]],
          [19400, [880, 455]],
          [20000, [880, 457]],
        ]}
        clicks={[18000, 20000]}
        hidden={inChat}
      />
      <Turn t={t} at={22000} min={8} />
    </div>
  );
}

// ── 16 · Importar en HubSpot ──────────────────────────────
function HubspotImport({ t }: SceneProps) {
  const phase = t < 5500 ? 0 : t < 11000 ? 1 : t < 17000 ? 2 : 3;
  const map = [
    ["First Name", "Nuria", "Nombre", 0],
    ["Last Name", "Campos", "Apellidos", 0],
    ["Job Title", "Head of People", "Cargo", 0],
    ["Company Name", "Rumbo Tech", "Nombre de la empresa", 0],
    ["Lead Status", "ATTEMPTED_TO_CONTACT", "Estado del lead", 0],
    ["URL de LinkedIn", "—", "URL de LinkedIn (nueva)", 12800],
    ["Puntuacion ICP", "85", "Puntuación ICP (nueva · número)", 13800],
    ["Prioridad", "A", "Prioridad (nueva · desplegable)", 14800],
    ["Motivo (senal)", "Publicó sobre su primera…", "Motivo (nueva · texto)", 15800],
  ] as const;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={phase === 0 ? "app.hubspot.com/contacts" : phase < 3 ? "app.hubspot.com/import" : "app.hubspot.com/contacts · Prospección LinkedIn"} style={rise(inn(t, 0, 500), 20)}>
        <HsShell crumb={phase === 0 || phase === 3 ? "CRM › Contactos" : "Importar › Nueva importación"}>
          {phase === 0 && (
            <div style={{ padding: "6px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <b style={{ fontSize: 22, color: HS_NAV }}>Contactos</b>
                <small style={{ color: "#516f90" }}>0 registros</small>
                <span style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                  <HsBtn style={t > 3600 ? { background: "#fff1ec" } : undefined}>Importar</HsBtn>
                  <HsBtn primary>Crear contacto</HsBtn>
                </span>
              </div>
              <div style={{ marginTop: 16, height: 300, borderRadius: 4, border: "1px dashed #cbd6e2", display: "grid", placeItems: "center", color: "#516f90" }}>Todavía no hay contactos. Importa un archivo para empezar.</div>
            </div>
          )}
          {phase === 1 && (
            <div style={{ padding: "6px 22px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {[
                ["1", "¿Qué quieres importar?", "Archivo de tu ordenador", 6000],
                ["2", "¿Cuántos archivos?", "Un archivo", 7300],
                ["3", "¿Cuántos objetos?", "Un objeto", 8500],
                ["4", "¿Qué objeto?", "Contactos", 9700],
              ].map(([n, q, a, at]) => {
                const on = t >= (at as number);
                return (
                  <div key={n as string} style={{ background: "#fff", borderRadius: 6, border: `2px solid ${on ? HS : "#cbd6e2"}`, padding: 16, minHeight: 190, ...rise(inn(t, (at as number) - 500, 400), 10) }}>
                    <small style={{ color: "#516f90" }}>Paso {n}</small>
                    <b style={{ display: "block", margin: "4px 0 14px", fontSize: 15, color: HS_NAV }}>{q}</b>
                    <div style={{ padding: "12px", borderRadius: 4, background: on ? "#fff1ec" : "#f5f8fa", border: `1px solid ${on ? HS : "#dfe3eb"}`, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${HS}`, background: on ? HS : "#fff", flex: "none" }} />
                      {a}
                    </div>
                  </div>
                );
              })}
              {t >= 10300 && (
                <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 6, background: "#fff", border: "1px solid #cbd6e2", ...pop(inn(t, 10300, 400)) }}>
                  <FileIcon ext="CSV" color={HS} size={26} />
                  <b>hubspot-import-prospectos.csv</b>
                  <span style={{ color: "#516f90" }}>· 20 filas · 13 columnas</span>
                  <HsBtn primary style={{ marginLeft: "auto" }}>Siguiente</HsBtn>
                </div>
              )}
            </div>
          )}
          {phase === 2 && (
            <div style={{ padding: "6px 22px" }}>
              <b style={{ fontSize: 17, color: HS_NAV }}>Asigna las columnas de tu archivo a las propiedades de contacto</b>
              <div style={{ marginTop: 10, background: "#fff", border: "1px solid #cbd6e2", borderRadius: 4 }}>
                <Grid
                  t={t}
                  at={11200}
                  every={120}
                  rowH={38}
                  font={12.5}
                  head="#f5f8fa"
                  cols={[
                    { h: "Columna del archivo", w: 210 },
                    { h: "Vista previa", w: 250 },
                    { h: "Propiedad de HubSpot", w: 340 },
                    { h: "", w: 120 },
                  ]}
                  rows={map.map(([col, prev, prop, at]) => {
                    const isNew = at > 0;
                    const done = !isNew || t >= at;
                    return [
                      <b key="c">{col}</b>,
                      <span key="p" style={{ color: "#516f90" }}>{prev}</span>,
                      done ? <span key="h" style={{ fontWeight: 700, color: isNew ? "#0b7a6b" : HS_NAV }}>{prop}</span> : <span key="h" style={{ color: HS, fontWeight: 700 }}>＋ Crear nueva propiedad</span>,
                      done ? <Tag key="s" tone="ok">✓ Asignada</Tag> : <Tag key="s" tone="warn">Sin asignar</Tag>,
                    ];
                  })}
                />
              </div>
            </div>
          )}
          {phase === 3 && (
            <div style={{ padding: "6px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <b style={{ fontSize: 22, color: HS_NAV }}>Contactos</b>
                <small style={{ color: "#516f90" }}>20 registros</small>
              </div>
              <div style={{ display: "flex", gap: 2, marginTop: 10, borderBottom: "1px solid #cbd6e2" }}>
                {["Todos los contactos", "Mis contactos", "Prospección LinkedIn"].map((x, i) => (
                  <span key={x} style={{ padding: "8px 14px", fontWeight: 700, fontSize: 12.5, background: i === 2 && t >= 18500 ? "#fff" : undefined, borderTop: i === 2 && t >= 18500 ? `3px solid ${HS}` : "3px solid transparent", color: i === 2 && t >= 18500 ? HS_NAV : "#516f90" }}>
                    {x}
                  </span>
                ))}
              </div>
              <div style={{ background: "#fff", border: "1px solid #cbd6e2", borderTop: 0 }}>
                <Grid
                  t={t}
                  at={17200}
                  every={120}
                  rowH={36}
                  font={12.5}
                  head="#f5f8fa"
                  cols={[
                    { h: "Nombre", w: 170 },
                    { h: "Cargo", w: 190 },
                    { h: "Empresa", w: 170 },
                    { h: "Puntuación ICP", w: 120, align: "right" },
                    { h: "Prioridad", w: 90, align: "center" },
                    { h: "Estado del lead", w: 180 },
                  ]}
                  rows={BY_SCORE.slice(0, 8).map((p, i) => [
                    <b key="n" style={{ color: "#0091ae" }}>{p.n}</b>,
                    p.c,
                    p.co,
                    score(p),
                    <Tag key="p" tone={prio(p) === "A" ? "ok" : "warn"}>{prio(p)}</Tag>,
                    <Tag key="s" tone={i < 5 ? "info" : "mute"}>{i < 5 ? "Intentando contactar" : "Nuevo"}</Tag>,
                  ])}
                />
              </div>
            </div>
          )}
        </HsShell>
        {t >= 21600 && (
          <div style={{ ...panel, left: 720, top: 90, width: 400, padding: 18, borderRadius: 8, ...rise(inn(t, 21600, 500), 16) }}>
            <b style={{ fontSize: 15, color: HS_NAV }}>Crear tarea</b>
            {[
              ["Título", "Enviar M1 a Nuria Campos (LinkedIn)"],
              ["Tipo", "Tarea pendiente"],
              ["Fecha de vencimiento", "09/12/2026 · 09:20"],
              ["Asociada a", "Nuria Campos · Rumbo Tech"],
            ].map(([k, v]) => (
              <div key={k} style={{ marginTop: 10 }}>
                <small style={{ display: "block", color: "#516f90", fontSize: 12, marginBottom: 3 }}>{k}</small>
                <div style={{ padding: "7px 10px", border: "1px solid #cbd6e2", borderRadius: 3, fontSize: 13 }}>{v}</div>
              </div>
            ))}
          </div>
        )}
      </AppWindow>
      <Toast t={t} at={17300} until={20500} x={470} y={566} tone="ok">
        ✓ Importación completada · 20 contactos creados
      </Toast>
      <Cursor
        t={t}
        path={[
          [2400, [800, 400]],
          [3500, [990, 145]],
          [5800, [300, 300]],
          [7200, [560, 300]],
          [8400, [830, 300]],
          [9600, [1100, 300]],
          [12500, [800, 330]],
          [16000, [800, 450]],
          [18200, [560, 168]],
        ]}
        clicks={[3600, 6000, 7300, 8500, 9700, 12800, 13800, 14800, 15800, 18400]}
        hidden={t > 21000}
      />
      <Turn t={t} at={22500} min={5} />
    </div>
  );
}

// ── 17 · El ritmo y los límites ───────────────────────────
function Ritmo({ t }: SceneProps) {
  const blocks = [
    { k: "09:00 · Comentar", m: 10, c: "#7c4dff" },
    { k: "09:10 · Invitar", m: 10, c: LI },
    { k: "09:20 · Mensajes", m: 5, c: "#e08a00" },
  ];
  const pend = [
    ["Laura Esteve", "hace 4 semanas"],
    ["Hugo Martín", "hace 3 semanas"],
    ["Iván Castro", "hace 3 semanas"],
    ["Raúl Navarro", "hace 6 días"],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        25 minutos al día · <em>a mano</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 560, height: 200, padding: 20, ...rise(inn(t, 600, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Tu bloque diario</b>
        <div style={{ display: "flex", gap: 6, marginTop: 18, height: 64 }}>
          {blocks.map((b, i) => (
            <div key={b.k} style={{ flex: b.m, borderRadius: 10, background: b.c, color: "#fff", padding: "10px 12px", fontWeight: 700, fontSize: 13.5, ...pop(inn(t, 4500 + i * 900, 500)) }}>
              {b.k}
              <br />
              <small style={{ opacity: 0.85 }}>{b.m} min</small>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 14, color: MUTED }}>Ordena la hoja por «Próxima acción» y sigue la lista.</small>
      </div>
      <div style={{ ...panel, left: 60, top: 370, width: 560, height: 220, padding: 20, ...rise(inn(t, 10500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Invitaciones por día laborable</b>
        <div style={{ display: "flex", gap: 12, marginTop: 14, alignItems: "flex-end", height: 110 }}>
          {["L", "M", "X", "J", "V"].map((d, i) => {
            const v = i < 4 ? 5 : 0;
            return (
              <div key={d} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ height: 90, display: "flex", alignItems: "flex-end" }}>
                  <i style={{ display: "block", width: "100%", height: `${v * 16 * inn(t, 11000 + i * 250, 500)}%`, borderRadius: 6, background: v ? LI : "#e6e4ee" }} />
                </div>
                <small style={{ color: MUTED }}>
                  {d} · {v || "retirar"}
                </small>
              </div>
            );
          })}
        </div>
        <small style={{ display: "block", marginTop: 6, color: MUTED }}>LinkedIn limita las invitaciones semanales y no publica la cifra.</small>
      </div>
      <div style={{ ...panel, left: 660, top: 140, width: 560, height: 450, padding: 0, overflow: "hidden", ...rise(inn(t, 15500, 500), 16) }}>
        <div style={{ padding: "12px 18px", borderBottom: `1px solid ${LINE}` }}>
          <small style={{ color: MUTED }}>Mi red › Gestionar › </small>
          <b>Enviadas (4)</b>
        </div>
        {pend.map(([n, ago], i) => {
          const old = i < 3;
          const gone = old && t > 17200 + i * 500;
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: `1px solid ${LINE}`, opacity: gone ? 0.35 : 1 }}>
              <Avatar p={{ ini: n.split(" ").map((x) => x[0]).join(""), col: ["#00897b", "#283593", "#6d4c41", "#ad1457"][i] }} size={36} />
              <span style={{ flex: 1 }}>
                <b>{n}</b>
                <br />
                <small style={{ color: old ? BAD : MUTED, fontWeight: old ? 700 : 400 }}>Enviada {ago}</small>
              </span>
              <span style={{ padding: "5px 12px", borderRadius: 999, border: `1px solid ${gone ? "#ccc" : MUTED}`, color: gone ? "#999" : INK, fontWeight: 700, fontSize: 12.5 }}>{gone ? "Retirada" : "Retirar"}</span>
            </div>
          );
        })}
        <div style={{ margin: 18, padding: "14px 16px", borderRadius: 12, background: "#fdecea", color: "#8c1d18", fontSize: 14, lineHeight: 1.45, ...pop(inn(t, 20500, 500)) }}>
          <b>Ojo:</b> a quien le retiras una invitación no puedes volver a invitarle durante hasta 3 semanas. Retira sólo a quien no vas a perseguir.
        </div>
      </div>
    </div>
  );
}

// ── 18 · Embudo y escenarios ──────────────────────────────
function Embudo({ t }: SceneProps) {
  const scen = t >= 15000;
  const stages: [string, number, string, string][] = [
    ["Prospectos en la lista", 80, "", ""],
    ["Interactuados (Día 0)", 70, "", ""],
    ["Invitaciones enviadas", 85, "", ""],
    ["Aceptadas", 24, "28 %", "35 %"],
    ["Respuestas", 6, "25 %", "25 %"],
    ["Llamadas agendadas", 2, "33 %", "40 %"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={`prospeccion-linkedin-b2b.xlsx · ${scen ? "Escenarios" : "Embudo"}`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={TABS} active={scen ? "Escenarios" : "Embudo"} cell={scen ? "D14" : "D8"} formula={scen ? "=D13*D8" : "=SI(C7=0;0;C8/C7)"}>
          {!scen ? (
            <div style={{ display: "flex", gap: 20, padding: 18 }}>
              <div style={{ width: 560 }}>
                <Tag tone="warn">Ejemplo ilustrativo · semana 4</Tag>
                <div style={{ marginTop: 10 }}>
                  <Grid
                    t={t}
                    at={300}
                    every={180}
                    rowH={40}
                    font={13}
                    hl={t >= 10000 ? [3] : undefined}
                    cols={[
                      { h: "Etapa", w: 230 },
                      { h: "Real", w: 90, align: "right" },
                      { h: "Tasa real", w: 110, align: "right" },
                      { h: "Objetivo", w: 110, align: "right" },
                    ]}
                    rows={stages.map(([k, v, r, g]) => [k, <b key="v">{v}</b>, r ? <b key="r" style={{ color: r === "28 %" ? BAD : r === "33 %" ? "#b45309" : OK }}>{r}</b> : "", g])}
                  />
                </div>
                <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 10, background: "#fdecea", color: "#8c1d18", fontSize: 13.5, lineHeight: 1.45, ...rise(inn(t, 10200, 400), 8) }}>
                  <b>Aceptación 28 % &lt; 35 %.</b> Revisa el titular, la foto y la primera línea de la nota. Cambia una cosa y mide otra semana.
                </div>
              </div>
              <div style={{ flex: 1, paddingTop: 34 }}>
                <b style={{ fontSize: 14 }}>Embudo de prospección</b>
                <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                  {stages.map(([k, v], i) => (
                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                      <span style={{ width: 150, color: MUTED }}>{k}</span>
                      <i style={{ display: "block", height: 22, borderRadius: 4, background: i === 3 && t >= 10000 ? BAD : "#5b9bd5", width: `${(v / 85) * 230 * inn(t, 4500 + i * 200, 600)}px` }} />
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: 18 }}>
              <Tag tone="warn">Tasas de ejemplo: pon las tuyas a las 4 semanas</Tag>
              <div style={{ marginTop: 10 }}>
                <Grid
                  t={t}
                  at={15200}
                  every={120}
                  rowH={34}
                  font={13}
                  hl={[8]}
                  cols={[
                    { h: "Concepto", w: 360 },
                    { h: "Prudente", w: 150, align: "right" },
                    { h: "Base", w: 150, align: "right" },
                    { h: "Ambicioso", w: 150, align: "right" },
                  ]}
                  rows={[
                    ["Invitaciones por semana", "10", "20", "40"],
                    ["Tasa de aceptación", "25 %", "35 %", "40 %"],
                    ["Tasa de respuesta", "20 %", "25 %", "30 %"],
                    ["Llamadas sobre respuestas", "40 %", "40 %", "40 %"],
                    ["Clientes sobre llamadas", "20 %", "20 %", "20 %"],
                    ["Invitaciones al mes", "43", "87", "173"],
                    ["Conexiones nuevas al mes", "10,8", "30,3", "69,3"],
                    ["Conversaciones al mes", "2,2", "7,6", "20,8"],
                    [<b key="l">Llamadas al mes</b>, <b key="a">0,9</b>, <b key="b">3,0</b>, <b key="c">8,3</b>],
                    ["Ingresos potenciales al mes (ticket 4.900 €)", "849 €", "2.970 €", "8.147 €"],
                  ]}
                />
              </div>
            </div>
          )}
        </SheetShell>
      </AppWindow>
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
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "Titular = cargo", fix: "El resultado del cliente", bad: <span style={{ color: MUTED }}>Consultor de onboarding y RR. HH.</span>, good: <span style={{ fontSize: 13.5 }}>Ayudo a startups tech que contratan en remoto a que cada persona nueva rinda desde la semana 1</span> },
        { at: 8500, title: "Vender al conectar", fix: "El motivo y nada más", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Hola, ofrecemos onboarding con un 20 % de descuento este mes…»</span>, good: <span style={{ fontSize: 13.5 }}>«Leí tu post sobre tu primera contratación en Lisboa. Me encantaría seguirte.»</span> },
        { at: 13500, title: "Extensiones que automatizan", fix: "Todo a mano", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Auto-invitar: 100/día · Auto-mensaje · Visitar perfiles»</span>, good: <span style={{ fontSize: 13.5 }}>5 invitaciones al día, escritas y enviadas por ti. La cuenta, a salvo.</span> },
        {
          at: 19000,
          title: "100 sin motivo",
          fix: "20 puntuados",
          bad: <b style={{ fontSize: 42, color: BAD }}>100</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 42, color: OK }}>20</b>
              <div style={{ fontSize: 13, color: MUTED }}>con score y su porqué</div>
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
    { at: 0, x: 60, y: 110, title: "Perfil público", body: <span style={{ fontSize: 13 }}>{HEADLINE}</span>, k: "linkedin" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Sales Navigator · Primeros 20", body: <span><b style={{ fontSize: 34 }}>20</b> / 20 leads · 20 con nota de motivo</span>, k: "navigator" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "HubSpot · Prospección LinkedIn", body: <span>20 contactos · <Tag tone="info">5 Intentando contactar</Tag> · vista guardada</span>, k: "hubspot" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Hoja · Próxima acción", body: <span>5 «Esperar aceptación» · 3 «Invitar el 02/12» · 12 «Interactuar (Día 0)»</span>, k: "sheets" as GlyphKind },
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

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Perfil listo, 20 decisores puntuados y 5 invitaciones enviadas"],
        ["El kit", "Hoja, playbook, prompts, CSV, calendario y portada"],
        ["Checklist", "Perfil, búsquedas, lista, secuencia, CRM y rutina"],
      ]}
      next="Crea una newsletter profesional desde cero"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  icp: Icp,
  "gpt-proyecto": GptProyecto,
  "perfil-titular": PerfilTitular,
  "perfil-acerca": PerfilAcerca,
  "navigator-filtros": NavigatorFiltros,
  "navigator-senales": NavigatorSenales,
  "navigator-lista": NavigatorLista,
  puntuacion: Puntuacion,
  secuencia: Secuencia,
  personaliza: Personaliza,
  "hubspot-import": HubspotImport,
  ritmo: Ritmo,
  embudo: Embudo,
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
  | "lusha"
  | "claude"
  | "gemini"
  | "pipedrive"
  | "folk";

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
    case "lusha":
      return tile(
        "#ecebff",
        <>
          <path d="M12 10v20h16" stroke="#5b4bf5" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="27" cy="14" r="3.4" fill="#ff6a7a" />
        </>,
      );
    case "claude":
      return tile(
        "#f6efe6",
        <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />,
      );
    case "gemini":
      return tile(
        "#eef3ff",
        <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />,
      );
    case "pipedrive":
      return tile(
        "#e8f6ee",
        <>
          <circle cx="21" cy="17" r="6.5" fill="none" stroke="#1a7f4b" strokeWidth="3.4" />
          <path d="M14.5 15v18" stroke="#1a7f4b" strokeWidth="3.4" strokeLinecap="round" />
        </>,
      );
    case "folk":
      return tile(
        "#fff0f6",
        <>
          <circle cx="15" cy="16" r="4" fill="#e5487f" />
          <circle cx="25" cy="16" r="4" fill="#f59ab9" />
          <path d="M9 29c1-4 3.4-6 6-6s5 2 6 6M19 29c1-4 3.4-6 6-6s5 2 6 6" stroke="#e5487f" strokeWidth="2" fill="none" />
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

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
