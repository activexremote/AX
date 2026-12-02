"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { POSITION_EXAMPLE, SEQUENCE_EXAMPLE } from "@/lib/challenges/videos/linkedin-b2b";

// ══════════════════════════════════════════════════════════
//  Challenge 09 · LinkedIn B2B: consigue tus primeros 20 clientes potenciales
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/linkedin-b2b.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Puente» y su fundador, Alex Ferrer. Las personas y
//  empresas de la búsqueda también son inventadas.
// ══════════════════════════════════════════════════════════

const LI = "#0a66c2";
const LI_BG = "#f4f2ee";
const NAV = "#0b3b6f";
const GPT = "#10a37f";

const HEADLINES = [
  "Consultor de onboarding y RR. HH.",
  "Ayudo a startups tecnológicas que contratan en remoto a que cada persona nueva rinda desde la semana 1 | Onboarding en 30 días",
  "Onboarding remoto para equipos tecnológicos | 12 equipos acompañados",
  "Ayudo a equipos remotos a incorporar mejor | Procesos, plantillas y acompañamiento",
  "Fundador de Puente · Onboarding · Remote work",
];
const HEADLINE = HEADLINES[1];

const ABOUT =
  "¿Contratas en remoto y la persona nueva tarda meses en arrancar? No es falta de talento: es que nadie le ha preparado el camino. En Puente diseño contigo un plan de 30 días, con plantillas y acompañamiento, para que cada incorporación rinda desde la primera semana. Desde 2023 he acompañado a 12 equipos. No es para ti si contratas una vez al año. Si contratas este trimestre, te reviso tu onboarding gratis.";

type Person = { n: string; c: string; co: string; emp: number; why: string; ini: string; col: string };
const PEOPLE: Person[] = [
  { n: "Nuria Campos", c: "Head of People", co: "Rumbo Tech", emp: 120, why: "Publicó sobre su primera contratación en Lisboa", ini: "NC", col: "#7c4dff" },
  { n: "Marc Vidal", c: "COO", co: "Lince Software", emp: 85, why: "Tiene 6 ofertas en remoto abiertas", ini: "MV", col: "#00897b" },
  { n: "Elena Ortiz", c: "Talent Lead", co: "Ola Payments", emp: 160, why: "Cambió de empresa hace 2 meses", ini: "EO", col: "#e65100" },
  { n: "Javier Roca", c: "VP People", co: "Kubo Data", emp: 140, why: "Comentó un artículo sobre rotación", ini: "JR", col: "#3949ab" },
  { n: "Paula Ibáñez", c: "Head of Operations", co: "Atlas Learning", emp: 70, why: "Publicó que abren equipo en México", ini: "PI", col: "#c2185b" },
  { n: "Sergio Lara", c: "People Partner", co: "Nébula Apps", emp: 190, why: "Busca un «onboarding buddy» en una oferta", ini: "SL", col: "#5d4037" },
];

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ALEX = { ini: "AF", col: "#1f4e79" };

// ── Recreación de un chat con IA ─────────────────────────
function ChatShell({ input, children, focus }: { input: ReactNode; children: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0d0d0d", fontSize: 14 }}>
      <aside style={{ width: 220, background: "#f9f9f9", padding: 14, display: "grid", alignContent: "start", gap: 10 }}>
        <span style={{ padding: "8px 10px", borderRadius: 8, background: "#ececec", fontWeight: 600, fontSize: 13 }}>＋ Nuevo chat</span>
        <small style={{ color: "#8e8e8e", marginTop: 6 }}>Hoy</small>
        {[80, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", height: 10, width: `${w}%`, borderRadius: 5, background: "#e5e5e5" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 20px", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="chatgpt" size={22} /> ChatGPT
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 70px", display: "grid", alignContent: "start", gap: 14 }}>{children}</div>
        <div style={{ margin: "0 70px 18px", padding: "14px 18px", borderRadius: 24, border: `1px solid ${focus ? "#bdbdbd" : "#e5e5e5"}`, boxShadow: "0 2px 10px rgba(0,0,0,.05)", minHeight: 52, fontSize: 13.5, color: "#555" }}>{input}</div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "75%", padding: "10px 14px", borderRadius: 18, background: "#f1f1f1", fontSize: 13.5, lineHeight: 1.45, ...style }}>{children}</div>;
}

// ── Recreación del perfil de LinkedIn ────────────────────
function LiTop() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
      <Glyph k="linkedin" size={26} />
      <span style={{ width: 220, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12.5, color: "#666" }}>Buscar</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 22, fontSize: 11.5, color: "#666" }}>
        {["Inicio", "Mi red", "Empleos", "Mensajes", "Yo"].map((x) => (
          <span key={x} style={{ display: "grid", justifyItems: "center", gap: 2 }}>
            <i style={{ width: 18, height: 18, borderRadius: 5, background: "#cfd8e3" }} />
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

function Profile({ t, headline, about, featured, url, editing }: { t: number; headline: ReactNode; about?: ReactNode; featured?: boolean; url?: string; editing?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919", fontSize: 14, overflow: "hidden" }}>
      <LiTop />
      <div style={{ display: "flex", gap: 18, padding: "16px 40px" }}>
        <div style={{ flex: 1, display: "grid", gap: 12, alignContent: "start" }}>
          <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid #e0dfdc" }}>
            <div style={{ height: 110, background: "linear-gradient(110deg,#1f4e79,#4f8cc9)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20, letterSpacing: "-0.01em" }}>
              <span style={{ opacity: 0.9 }}>Que cada persona nueva rinda desde la semana 1</span>
            </div>
            <div style={{ padding: "0 22px 18px", position: "relative" }}>
              <div style={{ marginTop: -46, width: 96, height: 96, borderRadius: "50%", border: "4px solid #fff", overflow: "hidden" }}>
                <Avatar p={ALEX} size={88} />
              </div>
              <b style={{ display: "block", fontSize: 22, marginTop: 8 }}>Alex Ferrer</b>
              <div style={{ fontSize: 15, lineHeight: 1.4, marginTop: 2, maxWidth: 620 }}>{headline}</div>
              <small style={{ color: "#666" }}>Barcelona · Puente · {url ?? "linkedin.com/in/alex-ferrer-48213b"}</small>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <span style={{ padding: "6px 14px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700, fontSize: 13 }}>Abierto a</span>
                <span style={{ padding: "6px 14px", borderRadius: 999, border: `1px solid ${LI}`, color: LI, fontWeight: 700, fontSize: 13 }}>Añadir sección</span>
              </div>
            </div>
          </div>
          {about !== undefined && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "16px 22px" }}>
              <b style={{ fontSize: 17 }}>Acerca de</b>
              <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.5 }}>{about}</p>
            </div>
          )}
          {featured && (
            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: "16px 22px", ...rise(inn(t, 16000, 500), 10) }}>
              <b style={{ fontSize: 17 }}>Destacado</b>
              <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                <div style={{ width: 230, borderRadius: 8, border: "1px solid #e0dfdc", overflow: "hidden" }}>
                  <div style={{ height: 70, background: "#e8f1fb", display: "grid", placeItems: "center", color: LI, fontWeight: 800 }}>PLANTILLA</div>
                  <div style={{ padding: 10, fontSize: 12.5 }}>
                    <b>Onboarding remoto en 30 días</b>
                    <br />
                    <small style={{ color: "#666" }}>Documento · gratis</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <aside style={{ width: 250, display: "grid", gap: 12, alignContent: "start" }}>
          <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 14, fontSize: 12.5 }}>
            <b>Perfil público y URL</b>
            <div style={{ color: "#666", marginTop: 4 }}>{url ?? "linkedin.com/in/alex-ferrer-48213b"}</div>
          </div>
        </aside>
      </div>
      {editing}
    </div>
  );
}

// ── Recreación de Sales Navigator ────────────────────────
function NavShell({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f3f6f8", color: "#1d2226", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 18px", background: NAV, color: "#fff" }}>
        <Glyph k="navigator" size={24} />
        <b>Sales Navigator</b>
        <span style={{ marginLeft: 20, fontSize: 12.5, opacity: 0.85 }}>Inicio · Cuentas · Leads · Listas</span>
        <span style={{ marginLeft: "auto", padding: "5px 10px", borderRadius: 4, background: "rgba(255,255,255,.15)", fontSize: 12 }}>Prueba · termina el 2 ene.</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 44, bottom: 0, width: 330, background: "#fff", borderRight: "1px solid #e0e0e0", padding: 14, overflow: "hidden" }}>{side}</div>
      <div style={{ position: "absolute", left: 330, right: 0, top: 44, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function NavFilter({ t, label, value, at }: { t: number; label: string; value: string; at: number }) {
  const on = t >= at;
  const active = t >= at - 400 && t < at + 1800;
  return (
    <div style={{ padding: "10px 4px", borderBottom: "1px solid #eee", background: active ? "#eef6ff" : undefined }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
        <span>{label}</span>
        <span style={{ color: LI }}>{on ? "✓" : "＋"}</span>
      </div>
      {on && <span style={{ display: "inline-block", marginTop: 6, padding: "3px 10px", borderRadius: 999, background: "#e8f1fb", color: LI, fontWeight: 700, fontSize: 12, ...pop(inn(t, at, 300)) }}>{value}</span>}
    </div>
  );
}

function LeadCard({ p, t, savedAt, why }: { p: Person; t: number; savedAt?: number; why?: boolean }) {
  const saved = savedAt !== undefined && t > savedAt;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "#fff", borderBottom: "1px solid #eee" }}>
      <Avatar p={p} size={42} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <b style={{ color: LI }}>{p.n}</b> <small style={{ color: "#666" }}>· 2.º</small>
        <br />
        <span>
          {p.c} · {p.co}
        </span>
        <br />
        {why ? <small style={{ color: "#b45309", fontWeight: 600 }}>Motivo: {p.why}</small> : <small style={{ color: "#666" }}>{p.emp} empleados · España</small>}
      </span>
      <span style={{ padding: "6px 14px", borderRadius: 999, border: `1px solid ${saved ? OK : LI}`, color: saved ? OK : LI, fontWeight: 700, fontSize: 12.5, background: saved ? "#f1fbf8" : "#fff" }}>{saved ? "✓ Guardado" : "Guardar"}</span>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="LinkedIn B2B: tus primeros 20 clientes potenciales" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 60, width: 460, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 700), 30), boxShadow: t < 5500 ? "0 0 0 3px #ffb547, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <div style={{ height: 70, background: "linear-gradient(110deg,#1f4e79,#4f8cc9)" }} />
        <div style={{ padding: "0 20px 18px" }}>
          <div style={{ marginTop: -34, width: 72, height: 72, borderRadius: "50%", border: "4px solid #fff", overflow: "hidden" }}>
            <Avatar p={ALEX} size={64} />
          </div>
          <b style={{ display: "block", fontSize: 19, marginTop: 6 }}>Alex Ferrer</b>
          <div style={{ fontSize: 14, lineHeight: 1.4 }}>{HEADLINE}</div>
        </div>
      </div>
      <div style={{ ...panel, left: 560, top: 60, width: 660, padding: 0, overflow: "hidden", ...rise(inn(t, 5500, 600), 30), boxShadow: t > 5500 && t < 11000 ? "0 0 0 3px #ffb547, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <div style={{ padding: "12px 16px", background: NAV, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="navigator" size={20} />
          <b>Lista · Primeros 20</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>{count(t, 5800, 9000, 0, 20)} leads</span>
        </div>
        {PEOPLE.slice(0, 4).map((p, i) => (
          <div key={p.n} style={{ ...rise(inn(t, 6000 + i * 350, 400), 8) }}>
            <LeadCard p={p} t={t} savedAt={0} why />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 330, width: 460, display: "grid", gap: 8 }}>
        {SEQUENCE_EXAMPLE.slice(0, 5).map((s, i) => (
          <div key={s.d} style={{ display: "flex", gap: 10, alignItems: "center", padding: "9px 14px", borderRadius: 12, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...rise(inn(t, 11000 + i * 500, 500), 12) }}>
            <b style={{ width: 56, color: "#ffb4a0", fontSize: 13 }}>{s.d}</b>
            <span style={{ fontSize: 14.5 }}>{s.k}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 560, top: 470, width: 660, padding: "18px 24px", borderRadius: 18, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 24, textAlign: "center", ...pop(inn(t, 16000, 600)) }}>Todo a mano. Sin robots y sin spam.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsRow
      t={t}
      heading={
        <>
          3 herramientas · <em>una de pago, con prueba</em>
        </>
      }
      tools={[
        { k: "linkedin", name: "LinkedIn", role: "Tu escaparate", at: 3000 },
        { k: "navigator", name: "Sales Navigator", role: "Encontrar a quien decide", at: 6800, plan: "De pago · con prueba", paid: true },
        { k: "chatgpt", name: "ChatGPT", role: "Escribir más rápido", at: 11500 },
      ]}
    />
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsCard
      t={t}
      kicker="Preparación · 1 de 2"
      title="Ten esto listo"
      items={[
        { k: "linkedin", title: "Tu cuenta de LinkedIn", detail: "Con foto y puesto actual", at: 3000 },
        { k: "navigator", title: "Sales Navigator (opcional)", detail: "Si activas la prueba, apunta cuándo termina", at: 6500 },
        { k: "chatgpt", title: "ChatGPT (plan gratuito)", detail: "chatgpt.com", at: 14000 },
      ]}
      note={{
        at: 10500,
        text: (
          <>
            <b>Sin Sales Navigator</b> La búsqueda normal de LinkedIn también sirve, con menos filtros.
          </>
        ),
      }}
    />
  );
}

// ── 05 · El posicionamiento ───────────────────────────────
function Oferta({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi posicionamiento" sub="5 líneas · 4 minutos" rows={POSITION_EXAMPLE} starts={[9500, 10900, 12300, 14000, 15800]} color={LI} keyWidth={250} style={{ left: 60, top: 110, width: 820 }} />
      <div style={{ ...panel, left: 920, top: 110, width: 300, padding: 22, ...rise(inn(t, 4000, 600), 20) }}>
        <small style={{ color: LI, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 8px" }}>
          <Avatar p={ALEX} size={38} />
          <b style={{ fontSize: 20 }}>Puente</b>
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Onboarding para empresas tecnológicas que contratan en remoto. Lo dirige Alex Ferrer.</p>
      </div>
      <Rule t={t} at={14200} until={19400} label="La prueba" style={{ left: 920, top: 380, bottom: "auto", width: 260 }}>
        Pequeña y real vale más que grande e inventada.
      </Rule>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 06 · El titular ───────────────────────────────────────
function PerfilTitular({ t }: SceneProps) {
  const prompt = "Actúa como especialista en marca personal en LinkedIn. Con estos datos, escribe 5 titulares de perfil de menos de 220 caracteres. Fórmula: Ayudo a [quién] a [resultado] | [cómo o prueba]…";
  const sent = t > 5200;
  const picked = t > 12400;
  const inLinkedIn = t > 17200;
  const typedHead = typed(HEADLINE, t, 18600, 60);
  return (
    <div className="axr-vs axr-vs--soft">
      {!inLinkedIn ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
          <ChatShell
            focus={!sent}
            input={
              sent ? (
                "Pregunta lo que quieras"
              ) : (
                <span>
                  {typed(prompt, t, 800, 52)}
                  <Caret t={t} color="#0d0d0d" />
                </span>
              )
            }
          >
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 5300, 400), 8)}>Actúa como especialista en marca personal en LinkedIn… MIS DATOS: startups tecnológicas que contratan en remoto…</UserMsg>
                <div style={{ display: "grid", gap: 6, ...rise(inn(t, 6000, 400), 8) }}>
                  {HEADLINES.map((h, i) => {
                    const at = 6400 + i * 900;
                    if (t < at) return null;
                    const sel = picked && i === 1;
                    return (
                      <div key={h} style={{ display: "flex", gap: 10, padding: "9px 12px", borderRadius: 10, border: `1px solid ${sel ? GPT : "#eee"}`, background: sel ? "#e9f8f3" : "#fff", opacity: picked && !sel ? 0.4 : 1, fontSize: 13.5, ...rise(inn(t, at, 300), 6) }}>
                        <b style={{ color: "#8e8e8e" }}>{i + 1}</b>
                        <span>{typed(h, t, at, 120)}</span>
                        {sel && <b style={{ marginLeft: "auto", color: GPT, whiteSpace: "nowrap" }}>Elegido ✓</b>}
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
            t={t}
            headline={HEADLINES[0]}
            editing={
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", display: "grid", placeItems: "center" }}>
                <div style={{ ...panel, position: "relative", width: 600, padding: 22, ...pop(inn(t, 17300, 400)) }}>
                  <b style={{ fontSize: 18 }}>Editar introducción</b>
                  <small style={{ display: "block", marginTop: 14, color: "#666" }}>Titular *</small>
                  <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 6, border: `2px solid ${LI}`, minHeight: 64, fontSize: 14, lineHeight: 1.4 }}>
                    {typedHead || HEADLINES[0]}
                    <Caret t={t} color={LI} />
                  </div>
                  <small style={{ display: "block", textAlign: "right", color: "#666", marginTop: 4 }}>{(typedHead || HEADLINES[0]).length} / 220</small>
                  <div style={{ textAlign: "right", marginTop: 10 }}>
                    <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Guardar</span>
                  </div>
                </div>
              </div>
            }
          />
        </AppWindow>
      )}
      <Rule t={t} at={12400} until={17000} label="Cómo elegir" style={{ left: 60, bottom: 110 }}>
        El que entendería alguien que no te conoce.
      </Rule>
      <Rule t={t} at={22000} until={26000} label="Dónde sale" style={{ left: 60, bottom: 110 }}>
        Junto a tu nombre, en cada comentario y cada invitación.
      </Rule>
      <Cursor
        t={t}
        path={[
          [4300, [800, 560]],
          [5000, [1150, 590]],
          [11800, [700, 300]],
          [12300, [640, 260]],
          [16000, [700, 400]],
        ]}
        clicks={[5000, 12400]}
        hidden={t > 17000}
      />
    </div>
  );
}

// ── 07 · Acerca de y Destacado ────────────────────────────
function PerfilAcerca({ t }: SceneProps) {
  const inChat = t < 5200;
  const about = typed(ABOUT, t, 5600, 70);
  const url = t > 18500 ? "linkedin.com/in/alexferrer" : undefined;
  const parts = [
    { at: 5500, until: 11500, k: "Problema", c: "#7c4dff" },
    { at: 7300, until: 11500, k: "Qué hago", c: LI },
    { at: 9000, until: 11500, k: "Prueba real", c: OK },
    { at: 10300, until: 11500, k: "Para quién no", c: BAD },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {inChat ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com" style={rise(inn(t, 0, 500), 20)}>
          <ChatShell input="Pregunta lo que quieras">
            <UserMsg style={rise(inn(t, 600, 400), 8)}>Escribe la sección «Acerca de» de mi perfil de LinkedIn, entre 1.200 y 1.500 caracteres… 3. Una prueba pequeña y real (no inventes cifras: usa sólo las que te doy).</UserMsg>
            <div style={{ fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 1800, 400), 8) }}>{typed(ABOUT, t, 2000, 160)}</div>
          </ChatShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url={url ?? "linkedin.com/in/alex-ferrer-48213b"}>
          <Profile t={t} headline={HEADLINE} about={about} featured={t > 16000} url={url} />
        </AppWindow>
      )}
      <div style={{ position: "absolute", left: 960, top: 300, display: "grid", gap: 8 }}>
        {parts.map((p) => {
          const o = window_(t, p.at, p.until + 400);
          if (o <= 0) return null;
          return (
            <span key={p.k} style={{ padding: "8px 14px", borderRadius: 999, background: p.c, color: "#fff", fontWeight: 700, fontSize: 14, opacity: o, transform: `translateX(${(1 - o) * 20}px)` }}>
              {p.k}
            </span>
          );
        })}
      </div>
      <Rule t={t} at={11500} until={16000} label="Nada inventado" style={{ left: 60, bottom: 110 }}>
        Le prohibimos inventar cifras: sólo usa las que le damos.
      </Rule>
      <Toast t={t} at={19000} until={21400} x={460} y={570} tone="ok">
        ✓ URL personalizada: linkedin.com/in/alexferrer
      </Toast>
      <Turn t={t} at={21500} min={9} />
    </div>
  );
}

// ── 08 · Filtros de Sales Navigator ───────────────────────
function NavigatorFiltros({ t }: SceneProps) {
  const n =
    t < 4500 ? "—" : t < 9500 ? es(count(t, 4800, 6500, 0, 186400)) : t < 14000 ? es(count(t, 9800, 11000, 186400, 9850)) : t < 19000 ? es(count(t, 14300, 15500, 9850, 1140)) : es(count(t, 19300, 20600, 1140, 212));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/sales/search/people" style={rise(inn(t, 0, 600), 30)}>
        <NavShell
          side={
            <>
              <b style={{ fontSize: 15 }}>Filtros de lead</b>
              <NavFilter t={t} label="Geografía" value="España" at={4800} />
              <NavFilter t={t} label="Sector" value="Software · Tecnología" at={6600} />
              <NavFilter t={t} label="Plantilla de la empresa" value="51–200" at={9800} />
              <NavFilter t={t} label="Función" value="Recursos humanos · Operaciones" at={14300} />
              <NavFilter t={t} label="Nivel de responsabilidad" value="Director · Vicepresidente" at={16000} />
              <div style={{ padding: "12px 4px", display: "flex", alignItems: "center", gap: 10, background: t > 18800 && t < 22500 ? "#fff4dc" : undefined }}>
                <i style={{ width: 34, height: 18, borderRadius: 9, background: t > 19300 ? OK : "#cfcbe3", position: "relative", flex: "none" }}>
                  <i style={{ position: "absolute", top: 2, left: t > 19300 ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
                </i>
                <span style={{ fontWeight: 700 }}>Ha publicado en LinkedIn en los últimos 30 días</span>
              </div>
            </>
          }
        >
          <div style={{ padding: "12px 16px", display: "flex", alignItems: "baseline", gap: 8, background: "#fff", borderBottom: "1px solid #eee" }}>
            <b style={{ fontSize: 22, fontVariantNumeric: "tabular-nums" }}>{n}</b>
            <span style={{ color: "#666" }}>resultados</span>
          </div>
          <div style={{ opacity: t < 4500 ? 0.35 : 1 }}>
            {PEOPLE.map((p) => (
              <LeadCard key={p.n} p={p} t={t} />
            ))}
          </div>
        </NavShell>
      </AppWindow>
      <Rule t={t} at={21000} until={25800} label="La señal" style={{ left: 60, bottom: 110 }}>
        Quien ha publicado hace poco está mirando LinkedIn.
      </Rule>
    </div>
  );
}

// ── 09 · La lista de 20 ───────────────────────────────────
function NavigatorLista({ t }: SceneProps) {
  const saved = count(t, 11000, 14000, 0, 20);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/sales/lists/people · Primeros 20">
        <NavShell
          side={
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 15 }}>Lista: Primeros 20</b>
              <div style={{ padding: 14, borderRadius: 10, background: "#f3f6f8" }}>
                <div style={{ fontSize: 40, fontWeight: 800 }}>
                  {saved}
                  <small style={{ fontSize: 15, color: "#666" }}> / 20</small>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: "#dde5ec", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${saved * 5}%`, background: LI }} />
                </div>
              </div>
              <small style={{ color: "#666", lineHeight: 1.45 }}>Abre cada perfil antes de guardarlo. Si no encuentras un motivo para escribirle, pasa al siguiente.</small>
            </div>
          }
        >
          {PEOPLE.map((p, i) => (
            <div key={p.n} style={{ position: "relative" }}>
              <LeadCard p={p} t={t} savedAt={11000 + i * 400} why={t > 5000 + i * 700} />
              {t > 5000 + i * 700 && t < 5000 + i * 700 + 900 && <span style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 2px #ffb547", pointerEvents: "none" }} />}
            </div>
          ))}
        </NavShell>
      </AppWindow>
      {t > 800 && t < 4800 && (
        <div style={{ ...panel, left: 760, top: 110, width: 430, padding: 18, ...pop(inn(t, 800, 400)) }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar p={PEOPLE[0]} size={44} />
            <span>
              <b>{PEOPLE[0].n}</b>
              <br />
              <small style={{ color: "#666" }}>
                {PEOPLE[0].c} · {PEOPLE[0].co}
              </small>
            </span>
          </div>
          <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#f3f6f8", fontSize: 13, lineHeight: 1.45 }}>
            <small style={{ color: "#666" }}>Actividad reciente</small>
            <br />
            «Esta semana hemos incorporado a nuestra primera persona en Lisboa. Lo más difícil no fue el contrato: fue el primer día en remoto.»
          </div>
        </div>
      )}
      <Rule t={t} at={15000} until={19400} label="La regla" style={{ left: 60, bottom: 110 }}>
        Sin motivo para escribirle, todavía no es el momento.
      </Rule>
      <Turn t={t} at={19500} min={9} />
    </div>
  );
}

// ── 10 · La secuencia ─────────────────────────────────────
function Secuencia({ t }: SceneProps) {
  const marks = [6000, 11500, 15500, 17800, 20000];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={700} h={600} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell input="Pregunta lo que quieras">
          <UserMsg style={rise(inn(t, 800, 400), 8)}>Escribe una secuencia de prospección en LinkedIn, manual, de 4 toques, para Head of People de startups tecnológicas…</UserMsg>
          <div style={{ display: "grid", gap: 8, fontSize: 12.5, lineHeight: 1.4 }}>
            {SEQUENCE_EXAMPLE.map((s, i) => {
              const at = 2600 + i * 700;
              if (t < at) return null;
              return (
                <div key={s.d} style={{ ...rise(inn(t, at, 300), 6) }}>
                  <b>
                    {s.d} · {s.k}
                  </b>
                  <div style={{ color: "#444" }}>{typed(s.txt, t, at, 140)}</div>
                </div>
              );
            })}
          </div>
        </ChatShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 800, top: 40, width: 420, height: 580 }}>
        <div style={{ position: "absolute", left: 30, top: 20, bottom: 20, width: 3, background: "#d6d3e6" }} />
        {SEQUENCE_EXAMPLE.map((s, i) => {
          const on = t >= marks[i];
          return (
            <div key={s.d} style={{ position: "absolute", left: 0, top: 10 + i * 112, width: 420, display: "flex", gap: 14, ...rise(inn(t, marks[i], 500), 14), opacity: on ? 1 : 0.15 }}>
              <span style={{ flex: "none", width: 62, height: 62, borderRadius: "50%", background: on ? LI : "#cfcbe3", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, textAlign: "center", lineHeight: 1.1 }}>{s.d}</span>
              <div style={{ ...panel, position: "relative", flex: 1, padding: "10px 14px" }}>
                <b style={{ fontSize: 15 }}>{s.k}</b>
                <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.35 }}>{i === 0 ? "Un comentario útil en su publicación" : i === 1 ? "Sin vender nada" : i === 2 ? "Algo útil, sin pedir" : i === 3 ? "Una pregunta concreta" : "Propuesta suave + salida amable"}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── 11 · Personalizar y enviar ────────────────────────────
function Personaliza({ t }: SceneProps) {
  const base = "Hola, Nuria: leí tu publicación sobre ";
  const topic = t < 5200 ? "[tema]" : typed("tu primera contratación en Lisboa", t, 5400, 22);
  const rest = ". Trabajo con equipos que contratan en remoto y me encantaría seguirte. Un saludo.";
  const note = base + (topic || "") + rest;
  const sent = t > 17200;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/in/nuria-campos">
        <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#191919" }}>
          <LiTop />
          <div style={{ margin: "16px 40px", background: "#fff", borderRadius: 10, border: "1px solid #e0dfdc", padding: 22, display: "flex", gap: 16 }}>
            <Avatar p={PEOPLE[0]} size={80} />
            <div>
              <b style={{ fontSize: 22 }}>{PEOPLE[0].n}</b>
              <div>
                {PEOPLE[0].c} en {PEOPLE[0].co}
              </div>
              <small style={{ color: "#666" }}>Madrid · 500+ contactos</small>
            </div>
            <span style={{ marginLeft: "auto", alignSelf: "start", padding: "6px 16px", borderRadius: 999, background: sent ? "#e0dfdc" : LI, color: sent ? "#666" : "#fff", fontWeight: 700 }}>{sent ? "Pendiente" : "Conectar"}</span>
          </div>
        </div>
        {!sent && t > 1000 && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.4)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 620, padding: 22, ...pop(inn(t, 1000, 400)) }}>
              <b style={{ fontSize: 18 }}>Añade una nota a tu invitación</b>
              <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 8, border: `2px solid ${LI}`, minHeight: 96, fontSize: 15, lineHeight: 1.45 }}>
                {base}
                <span style={{ background: t > 5200 ? "#fff4dc" : "#fdecea", borderRadius: 4, padding: "0 2px" }}>{topic}</span>
                {rest}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <small style={{ color: note.length <= 200 ? "#0b7a6b" : BAD, fontWeight: 700, boxShadow: t > 10500 && t < 16500 ? "0 0 0 3px #ffb54788" : undefined, borderRadius: 4, padding: "2px 4px" }}>
                  {note.length} / 200
                </small>
                <span style={{ padding: "8px 18px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700 }}>Enviar</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={11000} until={16800} label="Cuentas gratuitas" style={{ left: 60, bottom: 110 }}>
        Las notas personalizadas son limitadas al mes. Úsalas en tus 20.
      </Rule>
      <Toast t={t} at={17300} until={20200} x={470} y={560} tone="ok">
        ✓ Invitación enviada · 1 de 5 hoy
      </Toast>
      <Cursor
        t={t}
        path={[
          [3800, [700, 500]],
          [4800, [640, 330]],
          [16400, [880, 430]],
          [17000, [880, 432]],
          [19000, [800, 500]],
        ]}
        clicks={[5000, 17000]}
      />
      <Turn t={t} at={20500} min={9} />
    </div>
  );
}

// ── 12 · Las reglas ───────────────────────────────────────
function Limites({ t }: SceneProps) {
  const rules = [
    { at: 3500, h: "Todo a mano", p: "Las extensiones que automatizan invitaciones incumplen las condiciones de LinkedIn y pueden restringir tu cuenta." },
    { at: 10000, h: "5–10 invitaciones al día", p: "LinkedIn limita las invitaciones semanales. Calidad antes que volumen." },
    { at: 13500, h: "En la invitación no se vende", p: "Primero, conectar. La conversación viene después." },
    { at: 17000, h: "Un «no» es un no", p: "Tres mensajes sin respuesta también cierran la conversación." },
  ];
  const days = ["L", "M", "X", "J", "V"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 reglas para <em>no ser spam</em>
      </h2>
      <div style={{ position: "absolute", left: 90, top: 160, width: 640, display: "grid", gap: 12 }}>
        {rules.map((r, i) => (
          <div key={r.h} style={{ display: "flex", gap: 14, padding: "14px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", color: "#fff", ...rise(inn(t, r.at, 500), 16) }}>
            <span style={{ flex: "none", width: 30, height: 30, borderRadius: 9, background: "#ffb547", color: INK, display: "grid", placeItems: "center", fontWeight: 800 }}>{i + 1}</span>
            <span>
              <b style={{ fontSize: 18 }}>{r.h}</b>
              <br />
              <small style={{ fontSize: 14.5, color: "#d4cffa" }}>{r.p}</small>
            </span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 790, top: 180, width: 400, padding: 22, ...rise(inn(t, 10000, 600), 20) }}>
        <b style={{ fontSize: 16 }}>Tu semana de invitaciones</b>
        <div style={{ display: "flex", gap: 10, marginTop: 16, alignItems: "flex-end", height: 140 }}>
          {days.map((d, i) => {
            const h = [5, 5, 5, 5, 0][i];
            return (
              <div key={d} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ height: 120, display: "flex", alignItems: "flex-end" }}>
                  <i style={{ display: "block", width: "100%", height: `${h * 10 * inn(t, 10500 + i * 250, 500)}%`, borderRadius: 6, background: LI }} />
                </div>
                <small style={{ color: MUTED }}>{d}</small>
              </div>
            );
          })}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>5 al día de lunes a jueves = tus 20, sin prisa.</small>
      </div>
    </div>
  );
}

// ── 13 · Errores ──────────────────────────────────────────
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
        { at: 3500, title: "Titular = cargo", fix: "Lo que consigue tu cliente", bad: <span style={{ color: MUTED }}>Consultor de onboarding y RR. HH.</span>, good: <span style={{ fontSize: 14 }}>Ayudo a startups que contratan en remoto a que cada persona nueva rinda desde la semana 1</span> },
        { at: 8000, title: "Vender al conectar", fix: "Conecta primero", bad: <span style={{ color: MUTED, fontSize: 14 }}>«Hola, ofrecemos servicios de onboarding con un 20 % de descuento este mes…»</span>, good: <span style={{ fontSize: 14 }}>«Leí tu publicación sobre tu primera contratación en Lisboa. Me encantaría seguirte.»</span> },
        {
          at: 12500,
          title: "100 sin motivo",
          fix: "20 con motivo",
          bad: <b style={{ fontSize: 42, color: BAD }}>100</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 42, color: OK }}>20</b>
              <div style={{ fontSize: 13, color: MUTED }}>cada uno con su porqué</div>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 14 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const table = t > 8000;
  const cols: GridCol[] = [
    { h: "Nombre", w: 130 },
    { h: "Empresa", w: 130 },
    { h: "Motivo", w: 330 },
    { h: "Invitación", w: 110 },
    { h: "Aceptó", w: 80 },
    { h: "Estado", w: 110 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {!table ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="linkedin.com/in/alexferrer · vista pública" style={rise(inn(t, 0, 500), 20)}>
          <Profile t={t} headline={HEADLINE} about={ABOUT.slice(0, 220) + "…"} url="linkedin.com/in/alexferrer" />
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="Seguimiento · Primeros 20" style={rise(inn(t, 8000, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, padding: 18, background: "#fff" }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <Tag tone="info">20 leads</Tag>
              <Tag tone="ok" style={pop(inn(t, 13000, 400))}>
                {count(t, 13000, 15500, 0, 5)} invitaciones hoy
              </Tag>
              <Tag tone="mute" style={{ ...pop(inn(t, 16000, 400)), marginLeft: "auto" }}>
                Mañana: las siguientes 5
              </Tag>
            </div>
            <Grid
              cols={cols}
              rows={PEOPLE.map((p, i) => [<b key="n">{p.n}</b>, p.co, p.why, t > 13000 + i * 450 && i < 5 ? <Tag key="i" tone="ok">Enviada · hoy</Tag> : "—", "—", <Tag key="e" tone={i < 5 && t > 13000 + i * 450 ? "info" : "mute"}>{i < 5 && t > 13000 + i * 450 ? "Invitado" : "Por contactar"}</Tag>])}
              t={t}
              at={8600}
              every={200}
              numbers
              rowH={44}
            />
          </div>
        </AppWindow>
      )}
      <Spot t={t} at={5000} until={7800} x={100} y={240} w={680} h={110} r={10} />
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Perfil listo, 20 decisores y la secuencia en marcha"],
        ["Plantilla", "Posicionamiento, secuencia de 4 toques y seguimiento"],
        ["Checklist", "Titular, Acerca de, lista, secuencia y primeras 5"],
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
  oferta: Oferta,
  "perfil-titular": PerfilTitular,
  "perfil-acerca": PerfilAcerca,
  "navigator-filtros": NavigatorFiltros,
  "navigator-lista": NavigatorLista,
  secuencia: Secuencia,
  personaliza: Personaliza,
  limites: Limites,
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
  | "page";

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
