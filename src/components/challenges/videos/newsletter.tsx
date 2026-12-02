"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { PROMISE_EXAMPLE } from "@/lib/challenges/videos/newsletter";

// ══════════════════════════════════════════════════════════
//  Challenge 10 · Crea una newsletter profesional desde cero
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/newsletter.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Huso», newsletter semanal para quien trabaja en remoto.
//  Las empresas de las ofertas también son inventadas.
// ══════════════════════════════════════════════════════════

const BH = "#ffcf33";
const BH_INK = "#1b1b1f";
const HUSO = "#12324a";
const HUSO_ACC = "#ff8a5c";

const SUBJECT = "3 ofertas en remoto y un truco para tus husos";
const PREVIEW = "Y la herramienta que uso para no perder reuniones.";

const SECTIONS = [
  { h: "1 · La idea", b: "Escribe tus horas de solape en la firma del email. Quien te escribe desde otro huso sabe cuándo contestas, y tú dejas de mirar el móvil a medianoche." },
  { h: "2 · La herramienta", b: "Un conversor de husos dentro de tu calendario: propones tres horas y cada persona las ve en la suya." },
  { h: "3 · Tres ofertas", b: "Product Designer · Brezo Labs · UTC−1 a UTC+3 — Data Analyst · Cumbre Pay · 100 % remoto — Customer Success · Delta Norte · Europa" },
  { h: "4 · El recurso", b: "Una guía de dos páginas para pedir horario flexible sin que suene a favor." },
];

// ── La cabecera de Huso ──────────────────────────────────
function HusoHeader({ w, built = 1, style }: { w: number; built?: number; style?: CSSProperties }) {
  const s = w / 600;
  const step = (i: number) => prog(built, i * 0.25, i * 0.25 + 0.35);
  return (
    <div style={{ position: "relative", width: w, height: w / 3, overflow: "hidden", background: HUSO, color: "#fff", borderRadius: 4 * s, ...style }}>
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

// ── Recreación de Beehiiv ────────────────────────────────
function BeeShell({ section, children }: { section: string; children: ReactNode }) {
  const nav = ["Inicio", "Publicaciones", "Audiencia", "Crecimiento", "Ajustes"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fafaf7", color: BH_INK, fontSize: 13 }}>
      <aside style={{ width: 210, background: "#fff", borderRight: "1px solid #ebe9e1", padding: 14, display: "grid", alignContent: "start", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Glyph k="beehiiv" size={26} />
          <b>Huso</b>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "8px 10px", borderRadius: 8, background: n === section ? "#fff6d6" : undefined, fontWeight: n === section ? 700 : 500 }}>
            {n}
          </span>
        ))}
        <span style={{ marginTop: 14, padding: "9px 10px", borderRadius: 8, background: BH_INK, color: "#fff", fontWeight: 700, textAlign: "center" }}>＋ Empezar a escribir</span>
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: 22 }}>{children}</div>
    </div>
  );
}

function BField({ k, v, on, hint }: { k: string; v: ReactNode; on?: boolean; hint?: string }) {
  return (
    <div style={{ marginTop: 12 }}>
      <small style={{ fontWeight: 700 }}>{k}</small>
      <div style={{ marginTop: 4, padding: "9px 12px", borderRadius: 8, border: `${on ? 2 : 1}px solid ${on ? BH_INK : "#dedbd0"}`, background: "#fff", minHeight: 38 }}>{v}</div>
      {hint && <small style={{ color: MUTED }}>{hint}</small>}
    </div>
  );
}

function Toggle({ on, label }: { on: boolean; label: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 10, background: "#fff", border: "1px solid #dedbd0" }}>
      <i style={{ width: 38, height: 20, borderRadius: 10, background: on ? OK : "#cfcbe3", position: "relative", flex: "none" }}>
        <i style={{ position: "absolute", top: 2, left: on ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
      </i>
      <span>{label}</span>
    </div>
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
        <small style={{ display: "block", marginTop: 10, color: "#9a96ad", fontSize: compact ? 9.5 : 11 }}>Huso · Calle Ejemplo 1, Barcelona · Darse de baja</small>
      </div>
    </div>
  );
}

function Phone({ x, y, children, style }: { x: number; y: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 290, height: 590, padding: 12, borderRadius: 44, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.5), inset 0 0 0 2px #3a3555", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 34, background: "#fff", color: INK }}>{children}</div>
    </div>
  );
}

function InboxList({ t, at, items }: { t: number; at: number; items: { f: string; s: string; p: string; on?: boolean }[] }) {
  return (
    <div style={{ fontSize: 12 }}>
      <div style={{ padding: "16px 14px 8px", fontWeight: 800, fontSize: 18 }}>Recibidos</div>
      {items.map((m, i) => (
        <div key={i} style={{ padding: "10px 14px", borderBottom: `1px solid ${LINE}`, background: m.on ? "#fffbea" : "#fff", ...(i === 0 ? rise(inn(t, at, 400), -14) : {}) }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <b>{m.f}</b>
            <small style={{ color: MUTED }}>{i === 0 ? "ahora" : "ayer"}</small>
          </div>
          <div style={{ fontWeight: m.on ? 700 : 500 }}>{m.s}</div>
          <div style={{ color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.p}</div>
        </div>
      ))}
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Crea una newsletter profesional desde cero" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const open = t > 4800;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={110} y={60} style={rise(inn(t, 0, 700), 50)}>
        {!open ? (
          <InboxList
            t={t}
            at={1200}
            items={[
              { f: "Huso", s: SUBJECT, p: PREVIEW, on: true },
              { f: "Equipo", s: "Notas del lunes", p: "Te dejo el resumen de…" },
              { f: "Facturas", s: "Tu factura de noviembre", p: "Adjuntamos…" },
            ]}
          />
        ) : (
          <div style={{ transform: `translateY(${-track(t, [[6000, 0], [9000, 160]])}px)` }}>
            <IssueBody t={t} w={266} compact />
          </div>
        )}
      </Phone>
      <div style={{ position: "absolute", left: 470, top: 70, ...rise(inn(t, 5000, 600), 20) }}>
        <HusoHeader w={360} />
      </div>
      <div style={{ ...panel, left: 470, top: 210, width: 360, padding: 18, ...rise(inn(t, 6500, 600), 16) }}>
        <small style={{ color: MUTED }}>Formato fijo · cada martes</small>
        <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
          {SECTIONS.map((s, i) => (
            <span key={s.h} style={{ padding: "7px 10px", borderRadius: 8, background: "#f4f7fa", fontWeight: 700, color: HUSO, ...rise(inn(t, 6800 + i * 350, 300), 6) }}>
              {s.h}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 70, width: 320, padding: 20, ...rise(inn(t, 10000, 600), 20) }}>
        <small style={{ color: MUTED }}>huso.beehiiv.com</small>
        <b style={{ display: "block", fontSize: 22, marginTop: 6 }}>Huso</b>
        <p style={{ margin: "4px 0 10px", fontSize: 13.5, color: "#3d3950" }}>Cinco minutos cada martes que te ahorran horas.</p>
        <div style={{ display: "flex", gap: 6 }}>
          <span style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: "1px solid #ddd", color: "#999", fontSize: 13 }}>tu@email.com</span>
          <span style={{ padding: "8px 12px", borderRadius: 8, background: HUSO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Suscribirme</span>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED, fontSize: 11.5 }}>Te escribo los martes. Te das de baja con un clic.</small>
      </div>
      <div style={{ ...panel, left: 870, top: 300, width: 320, padding: 18, ...rise(inn(t, 15000, 600), 16) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="beehiiv" size={28} />
          <span>
            <b>Número 1 · programado</b>
            <br />
            <small style={{ color: MUTED }}>Martes · 8:00 (Madrid)</small>
          </span>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>
            ✓
          </Tag>
        </div>
      </div>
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
          2 herramientas · <em>0 € para empezar</em>
        </>
      }
      tools={[
        { k: "beehiiv", name: "Beehiiv", role: "Escribir, captar y enviar", at: 3500 },
        { k: "canva", name: "Canva", role: "La cabecera", at: 8500 },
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
      title="Abre estas cuentas"
      items={[
        { k: "beehiiv", title: "Beehiiv (plan gratuito)", detail: "Con el email desde el que vas a escribir", at: 3000 },
        { k: "canva", title: "Canva (plan gratuito)", detail: "canva.com", at: 7500 },
        { k: "card", title: "Tu logotipo o tus colores", detail: "Si aún no tienes, elige dos colores y una tipografía", at: 10000 },
      ]}
    />
  );
}

// ── 05 · La promesa ───────────────────────────────────────
function Promesa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi promesa" sub="5 líneas · 4 minutos" rows={PROMISE_EXAMPLE} starts={[9500, 11200, 13500, 15200, 18000]} color={HUSO} keyWidth={210} style={{ left: 60, top: 110, width: 820 }} />
      <div style={{ ...panel, left: 920, top: 110, width: 300, padding: 22, ...rise(inn(t, 4500, 600), 20) }}>
        <small style={{ color: HUSO_ACC, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ margin: "10px 0 8px" }}>
          <HusoHeader w={256} />
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Newsletter semanal para quien trabaja en remoto desde cualquier país.</p>
      </div>
      <Rule t={t} at={13800} until={18000} label="El atajo" style={{ left: 920, top: 400, bottom: "auto", width: 260 }}>
        Un formato fijo: cada semana sólo rellenas huecos.
      </Rule>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 06 · La publicación ───────────────────────────────────
function BeehiivPublicacion({ t }: SceneProps) {
  const settings = t > 8800;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={settings ? "app.beehiiv.com/settings/publication" : "app.beehiiv.com/onboarding"} style={rise(inn(t, 0, 600), 30)}>
        {!settings ? (
          <div style={{ position: "absolute", inset: 0, background: "#fafaf7", display: "grid", placeItems: "center", color: BH_INK }}>
            <div style={{ ...panel, position: "relative", width: 560, padding: 30 }}>
              <Glyph k="beehiiv" size={36} />
              <b style={{ display: "block", fontSize: 22, marginTop: 10 }}>Crea tu publicación</b>
              <BField k="Nombre de la publicación" on={t < 4000} v={<>{typed("Huso", t, 1200, 8)}{t < 4000 && <Caret t={t} />}</>} />
              <BField k="Descripción" on={t > 4000} v={<>{typed("Cinco minutos cada martes que te ahorran horas si trabajas en remoto.", t, 4400, 30)}{t > 4000 && <Caret t={t} />}</>} hint="Tu promesa en una frase" />
              <BField k="Categoría" v={t > 7200 ? "Trabajo y carrera" : ""} />
            </div>
          </div>
        ) : (
          <BeeShell section="Ajustes">
            <b style={{ fontSize: 20 }}>Ajustes de la publicación</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 820 }}>
              <div>
                <BField k="Nombre del remitente" on={t > 9000 && t < 13500} v={typed("Huso · Equipo editorial", t, 9600, 18)} hint="Siempre el mismo: es lo primero que se lee" />
                <BField k="Email de respuesta" on={t > 13500 && t < 17500} v={typed("hola@huso.email", t, 14000, 16)} hint="Uno que leas de verdad" />
              </div>
              <div>
                <BField k="Dirección postal (pie del email)" on={t > 17500} v={typed("Calle Ejemplo 1, 08001 Barcelona", t, 18000, 18)} hint="La piden las normas antispam" />
                <div style={{ marginTop: 18, padding: 12, borderRadius: 10, background: "#fff6d6", fontSize: 12.5, opacity: inn(t, 20000, 400) }}>
                  Vista del pie: <b>Huso · Calle Ejemplo 1, Barcelona · Darse de baja</b>
                </div>
              </div>
            </div>
          </BeeShell>
        )}
      </AppWindow>
      <Toast t={t} at={21500} until={23800} x={470} y={570} tone="ok">
        ✓ Ajustes guardados
      </Toast>
    </div>
  );
}

// ── 07 · La captación ─────────────────────────────────────
function BeehiivCaptacion({ t }: SceneProps) {
  const stage = t < 10000 ? 0 : t < 16500 ? 1 : 2;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={stage === 1 ? "huso.beehiiv.com" : "app.beehiiv.com/settings/subscribe"}>
        {stage === 0 && (
          <BeeShell section="Ajustes">
            <b style={{ fontSize: 20 }}>Suscripción</b>
            <div style={{ display: "grid", gap: 10, marginTop: 14, maxWidth: 560 }}>
              <Toggle on={t > 1600} label={<><b>Doble confirmación (double opt-in)</b><br /><small style={{ color: MUTED }}>Quien se suscribe confirma desde su email</small></>} />
              <Toggle on label={<><b>Enlace de baja en cada email</b><br /><small style={{ color: MUTED }}>Siempre activo</small></>} />
            </div>
            <div style={{ position: "absolute", right: 30, top: 70, width: 330, ...rise(inn(t, 4500, 500), 14) }}>
              <small style={{ color: MUTED }}>Lo que recibe al suscribirse</small>
              <div style={{ ...panel, position: "relative", marginTop: 6, padding: 16 }}>
                <b>Confirma tu suscripción a Huso</b>
                <p style={{ fontSize: 13, color: "#3d3950" }}>Pulsa el botón para empezar a recibir Huso cada martes.</p>
                <span style={{ display: "inline-block", padding: "8px 14px", borderRadius: 8, background: HUSO, color: "#fff", fontWeight: 700, boxShadow: t > 7000 ? `0 0 0 ${3 + Math.sin(t / 200) * 2}px ${HUSO_ACC}66` : undefined }}>Confirmar</span>
              </div>
              <small style={{ display: "block", marginTop: 10, color: OK, fontWeight: 700, opacity: inn(t, 7600, 400) }}>Permiso real: sabes que esa persona lo quiere.</small>
            </div>
          </BeeShell>
        )}
        {stage === 1 && (
          <div style={{ position: "absolute", inset: 0, background: "#f4f7fa", display: "grid", placeItems: "center", color: INK }}>
            <div style={{ width: 600, textAlign: "center" }}>
              <HusoHeader w={600} />
              <p style={{ fontSize: 17, margin: "20px 0 14px" }}>Cinco minutos cada martes que te ahorran horas si trabajas en remoto.</p>
              <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                <span style={{ width: 320, padding: "12px 14px", borderRadius: 10, border: "1px solid #ccc", background: "#fff", color: "#999", textAlign: "left" }}>tu@email.com</span>
                <span style={{ padding: "12px 18px", borderRadius: 10, background: HUSO, color: "#fff", fontWeight: 800 }}>Suscribirme</span>
              </div>
              <p style={{ margin: "14px auto 0", maxWidth: 460, fontSize: 13.5, color: "#3d3950", lineHeight: 1.5, padding: "10px 12px", borderRadius: 10, background: t > 11000 ? "#fff6d6" : "transparent" }}>
                {typed("Te escribiré los martes a las 8:00 con ideas y ofertas para trabajar en remoto. Puedes darte de baja con un clic en cualquier email. ", t, 10800, 50)}
                {t > 14200 && <u style={{ color: HUSO }}>Política de privacidad</u>}
              </p>
            </div>
          </div>
        )}
        {stage === 2 && (
          <BeeShell section="Ajustes">
            <b style={{ fontSize: 20 }}>Email de bienvenida</b>
            <BField k="Asunto" v="Ya estás dentro. Esto es lo que llega cada martes" />
            <div style={{ marginTop: 12, padding: 16, borderRadius: 10, background: "#fff", border: "1px solid #dedbd0", fontSize: 14, lineHeight: 1.55, maxWidth: 760 }}>
              <p style={{ margin: 0 }}>Hola:</p>
              <p style={{ margin: "6px 0" }}>Gracias por suscribirte a Huso. Cada martes a las 8:00 te llega: una idea, una herramienta, tres ofertas y un recurso.</p>
              <p style={{ margin: "6px 0", background: t > 18000 ? "#fff6d6" : undefined, borderRadius: 6, padding: t > 18000 ? "4px 6px" : 0 }}>{typed("Una cosa: respóndeme a este email con una línea contándome a qué te dedicas. Así sé qué contarte, y tu correo aprende que mis emails no son spam.", t, 17200, 40)}</p>
            </div>
          </BeeShell>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [1400, [352, 156]],
          [4000, [700, 400]],
          [7000, [960, 252]],
          [9000, [800, 400]],
        ]}
        clicks={[1600]}
        hidden={t > 9800}
      />
      <Turn t={t} at={22000} min={8} />
    </div>
  );
}

// ── 08 · La cabecera en Canva ─────────────────────────────
function CanvaCabecera({ t }: SceneProps) {
  const built = prog(t, 3000, 13500);
  const exported = t > 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="canva.com/design · Cabecera de email 1200 × 400" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#ebecf0", color: INK }}>
          <nav style={{ width: 70, background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 16, padding: "14px 0", justifyItems: "center", fontSize: 10.5, color: MUTED }}>
            {["Diseño", "Elementos", "Texto", "Marca", "Subidos"].map((x, i) => (
              <span key={x} style={{ display: "grid", justifyItems: "center", gap: 4, color: (i === 2 && t > 5000 && t < 10000) || (i === 3 && t > 10000 && t < 15000) ? "#7d2ae8" : MUTED }}>
                <i style={{ width: 22, height: 22, borderRadius: 6, background: "#f1f0f6" }} />
                {x}
              </span>
            ))}
          </nav>
          <aside style={{ width: 240, background: "#fff", borderRight: `1px solid ${LINE}`, padding: 14 }}>
            <b style={{ fontSize: 13 }}>{t < 10000 ? "Texto" : "Colores"}</b>
            {t < 10000 ? (
              <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                {["Añadir un título", "Añadir un subtítulo", "Añadir texto"].map((x, i) => (
                  <span key={x} style={{ padding: "10px 12px", borderRadius: 8, background: "#f4f4f7", fontWeight: i === 0 ? 800 : 500, fontSize: i === 0 ? 15 : 13 }}>
                    {x}
                  </span>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                {[HUSO, HUSO_ACC, "#cfe3f2", "#ffffff", "#1b1b1f"].map((c) => (
                  <i key={c} style={{ width: 34, height: 34, borderRadius: "50%", background: c, border: "1px solid #ddd", boxShadow: c === HUSO_ACC && t > 11500 ? "0 0 0 3px #7d2ae8" : undefined }} />
                ))}
              </div>
            )}
          </aside>
          <div style={{ flex: 1, display: "grid", placeItems: "center", position: "relative" }}>
            <div style={{ boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}>
              <HusoHeader w={720} built={built} />
            </div>
            <small style={{ position: "absolute", bottom: 20, color: MUTED }}>1200 × 400 px · se verá a 600 px de ancho en el email</small>
            <span style={{ position: "absolute", top: 12, right: 14, padding: "7px 14px", borderRadius: 8, background: "#7d2ae8", color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Compartir · Descargar</span>
          </div>
        </div>
      </AppWindow>
      {exported && (
        <div style={{ position: "absolute", left: track(t, [[15000, 900], [17500, 640]]), top: track(t, [[15000, 80], [17500, 520]]), display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.25)", zIndex: 30, opacity: 1 - prog(t, 20500, 21500) }}>
          <span style={{ width: 34, height: 26, borderRadius: 4, background: HUSO }} />
          <b style={{ fontSize: 14 }}>huso-cabecera.png</b>
          <Glyph k="beehiiv" size={24} />
        </div>
      )}
      <Rule t={t} at={10200} until={14800} label="El detalle" style={{ left: 60, bottom: 110 }}>
        Algo que se reconozca cada semana: aquí, las tres horas.
      </Rule>
    </div>
  );
}

// ── Editor de Beehiiv ────────────────────────────────────
function PostEditor({ t, children, right }: { t: number; children: ReactNode; right?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: BH_INK, fontSize: 13 }}>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderBottom: "1px solid #ebe9e1" }}>
          <Glyph k="beehiiv" size={22} />
          <b>Nueva publicación</b>
          <small style={{ color: MUTED }}>Borrador · guardado</small>
          <span style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: 8, border: "1px solid #dedbd0" }}>Vista previa</span>
          <span style={{ padding: "6px 14px", borderRadius: 8, background: BH_INK, color: "#fff", fontWeight: 700 }}>Continuar</span>
        </div>
        <div style={{ padding: "18px 60px", opacity: 0.4 + inn(t, 0, 400) * 0.6 }}>{children}</div>
      </div>
      {right && <aside style={{ width: 330, borderLeft: "1px solid #ebe9e1", background: "#fafaf7", padding: 18 }}>{right}</aside>}
    </div>
  );
}

// ── 09 · La plantilla ─────────────────────────────────────
function Plantilla({ t }: SceneProps) {
  const blocks = [
    { at: 8800, h: "1 · La idea", ph: "Un párrafo. Una sola idea, con un ejemplo." },
    { at: 10200, h: "2 · La herramienta", ph: "Nombre — para qué sirve — enlace" },
    { at: 11600, h: "3 · Tres ofertas", ph: "Puesto · Empresa · Zona horaria — enlace (×3)" },
    { at: 13000, h: "4 · El recurso", ph: "Un enlace que merezca la pena guardar, y por qué" },
  ];
  const slash = t > 8000 && t < 9000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.beehiiv.com/posts/new" style={rise(inn(t, 0, 600), 30)}>
        <PostEditor t={t}>
          <div style={{ transform: `translateY(${-track(t, [[0, 0], [12500, 0], [14500, 120]])}px)` }}>
            <div style={{ ...pop(inn(t, 4500, 500)) }}>
              <HusoHeader w={560} />
            </div>
            <p style={{ fontSize: 15, margin: "14px 0 0", opacity: inn(t, 6200, 400) }}>
              Hola: <span style={{ color: "#aaa" }}>[dos frases: de qué va este número y por qué te importa esta semana]</span>
            </p>
            {slash && (
              <div style={{ ...panel, position: "relative", width: 240, marginTop: 10, padding: 6, borderRadius: 10 }}>
                {["Encabezado", "Texto", "Imagen", "Botón", "Separador"].map((x, i) => (
                  <div key={x} style={{ padding: "6px 10px", borderRadius: 6, background: i === 0 ? "#fff6d6" : undefined }}>
                    {x}
                  </div>
                ))}
              </div>
            )}
            {blocks.map((b) => {
              const p = inn(t, b.at, 400);
              if (p <= 0) return null;
              return (
                <div key={b.h} style={{ marginTop: 14, ...rise(p, 8) }}>
                  <b style={{ fontSize: 17, color: HUSO }}>{b.h}</b>
                  <div style={{ color: "#aaa", fontSize: 14 }}>{b.ph}</div>
                </div>
              );
            })}
            {t > 15000 && (
              <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 10, background: "#fff1ea", color: HUSO, fontWeight: 700, ...rise(inn(t, 15000, 400), 8) }}>¿Te ha servido? Respóndeme y cuéntame qué quieres en el siguiente.</div>
            )}
          </div>
        </PostEditor>
      </AppWindow>
      <Rule t={t} at={15400} until={19400} label="Una sola acción" style={{ left: 60, bottom: 110 }}>
        Que te respondan. Nada más.
      </Rule>
      <div style={{ position: "absolute", right: 70, top: 120, width: 260, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.18)", ...pop(inn(t, 19500, 500)) }}>
        <b style={{ fontSize: 15 }}>Cada martes</b>
        <div style={{ marginTop: 8, fontSize: 13.5, color: "#3d3950" }}>Sólo rellenas los huecos grises. La estructura ya está.</div>
      </div>
      <Cursor
        t={t}
        path={[
          [3600, [700, 500]],
          [4300, [500, 180]],
          [7600, [260, 330]],
          [8800, [300, 360]],
          [14000, [600, 450]],
        ]}
        clicks={[4400, 7800, 8700]}
      />
      <Turn t={t} at={22500} min={9} />
    </div>
  );
}

// ── 10 · El primer número ─────────────────────────────────
function PrimerNumero({ t }: SceneProps) {
  const subj = typed(SUBJECT, t, 5000, 16);
  const prev = typed(PREVIEW, t, 11000, 18);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.beehiiv.com/posts/huso-1">
        <PostEditor
          t={t}
          right={
            <div>
              <b style={{ fontSize: 15 }}>Email</b>
              <BField k="Asunto" on={t > 4500 && t < 10500} v={<>{subj}{t > 4500 && t < 10500 && <Caret t={t} />}</>} />
              <small style={{ color: subj.length <= 50 ? "#0b7a6b" : BAD, fontWeight: 700 }}>{subj.length} / 50 caracteres</small>
              <BField k="Texto de vista previa" on={t > 10500 && t < 15500} v={<>{prev}{t > 10500 && t < 15500 && <Caret t={t} />}</>} />
              <div style={{ marginTop: 16, ...rise(inn(t, 12500, 400), 8) }}>
                <small style={{ color: MUTED }}>Así se ve en la bandeja</small>
                <div style={{ marginTop: 4, padding: 10, borderRadius: 8, background: "#fff", border: "1px solid #dedbd0", fontSize: 12 }}>
                  <b>Huso</b>
                  <div style={{ fontWeight: 700 }}>{subj}</div>
                  <div style={{ color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{prev}</div>
                </div>
              </div>
            </div>
          }
        >
          <div style={{ transform: `translateY(${-track(t, [[0, 0], [15500, 0], [19000, 260]])}px)`, fontSize: 14, lineHeight: 1.5 }}>
            <HusoHeader w={440} />
            <p style={{ margin: "12px 0 0" }}>Hola:</p>
            <p style={{ margin: "4px 0 0" }}>{typed("Esta semana, un truco para que tus husos trabajen a tu favor, y tres ofertas que aceptan tu zona horaria.", t, 900, 50)}</p>
            {SECTIONS.map((s, i) => (
              <div key={s.h} style={{ marginTop: 10 }}>
                <b style={{ color: HUSO }}>{s.h}</b>
                <div style={{ color: "#3d3950" }}>{t > 15500 + i * 900 ? typed(s.b, t, 15500 + i * 900, 140) : <span style={{ color: "#bbb" }}>…</span>}</div>
              </div>
            ))}
          </div>
        </PostEditor>
      </AppWindow>
      <Rule t={t} at={21000} until={25800} label="La promesa" style={{ left: 60, bottom: 110 }}>
        Cinco minutos de lectura. Ni uno más.
      </Rule>
    </div>
  );
}

// ── 11 · Prueba y programación ────────────────────────────
function Envio({ t }: SceneProps) {
  const phone = t > 4500 && t < 10000;
  const sched = t > 10000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={phone ? 760 : 1160} h={600} url="app.beehiiv.com/posts/huso-1 · Enviar">
        <BeeShell section="Publicaciones">
          <b style={{ fontSize: 20 }}>Número 1 · listo para enviar</b>
          <div style={{ display: "grid", gap: 10, marginTop: 14, maxWidth: 520 }}>
            <div style={{ padding: 14, borderRadius: 10, background: "#fff", border: `1px solid ${t < 4500 ? BH_INK : "#dedbd0"}` }}>
              <b>Enviar email de prueba</b>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <span style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: "1px solid #dedbd0" }}>{typed("hola@huso.email", t, 800, 18)}</span>
                <span style={{ padding: "8px 12px", borderRadius: 8, background: BH_INK, color: "#fff", fontWeight: 700 }}>Enviar prueba</span>
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 10, background: "#fff", border: `1px solid ${sched ? BH_INK : "#dedbd0"}` }}>
              <b>Cuándo</b>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {["Ahora", "Programar"].map((o) => (
                  <span key={o} style={{ padding: "8px 14px", borderRadius: 8, border: `2px solid ${o === "Programar" && sched ? BH_INK : "#dedbd0"}`, fontWeight: 700 }}>
                    {o}
                  </span>
                ))}
              </div>
              {sched && (
                <div style={{ display: "flex", gap: 8, marginTop: 10, ...rise(inn(t, 10400, 400), 8) }}>
                  <span style={{ padding: "8px 12px", borderRadius: 8, background: "#fff6d6", fontWeight: 700 }}>Martes, 8 dic.</span>
                  <span style={{ padding: "8px 12px", borderRadius: 8, background: "#fff6d6", fontWeight: 700 }}>08:00 · Europa/Madrid</span>
                </div>
              )}
            </div>
            {t > 13500 && (
              <span style={{ justifySelf: "start", padding: "10px 18px", borderRadius: 8, background: OK, color: "#fff", fontWeight: 800, ...pop(inn(t, 13500, 400)) }}>✓ Programado</span>
            )}
          </div>
        </BeeShell>
      </AppWindow>
      <Toast t={t} at={2600} until={4400} x={500} y={570}>
        Email de prueba enviado a hola@huso.email
      </Toast>
      {phone && (
        <Phone x={880} y={60} style={rise(inn(t, 4500, 500), 40)}>
          <div style={{ transform: `translateY(${-track(t, [[5500, 0], [9000, 380]])}px)` }}>
            <div style={{ padding: "10px 12px", fontSize: 11, background: "#fffbea" }}>
              <b>[Prueba]</b> {SUBJECT}
            </div>
            <IssueBody t={t} w={266} compact />
          </div>
          <span style={{ position: "absolute", left: 10, bottom: 14, right: 10, display: "flex", gap: 6, justifyContent: "center" }}>
            {["Cabecera ✓", "Enlaces ✓", "Baja ✓"].map((x, i) => (
              <Tag key={x} tone="ok" style={pop(inn(t, 5600 + i * 1100, 300))}>
                {x}
              </Tag>
            ))}
          </span>
        </Phone>
      )}
      <Rule t={t} at={14200} until={17500} label="Siempre igual" style={{ left: 60, bottom: 110 }}>
        Mismo día y misma hora. Así te esperan.
      </Rule>
      <Turn t={t} at={17500} min={10} />
    </div>
  );
}

// ── 12 · Buenas prácticas ─────────────────────────────────
function BuenasPracticas({ t }: SceneProps) {
  const weeks = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 buenas <em>prácticas</em>
      </h2>
      <div style={{ ...panel, left: 90, top: 160, width: 520, padding: 22, ...pop(inn(t, 3000, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>01 · Cumple tu calendario</span>
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {weeks.map((w, i) => (
            <div key={w} style={{ flex: 1, textAlign: "center" }}>
              <i style={{ display: "block", height: 34, borderRadius: 8, background: OK, opacity: inn(t, 3600 + i * 250, 300) }} />
              <small style={{ color: MUTED, fontSize: 11 }}>{w}</small>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Cada martes, a las 8:00. Constancia antes que perfección.</small>
      </div>
      <div style={{ ...panel, left: 650, top: 160, width: 540, padding: 22, ...pop(inn(t, 8000, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>02 · Un asunto concreto</span>
        <div style={{ display: "grid", gap: 6, marginTop: 12, fontSize: 14 }}>
          <span style={{ color: MUTED, textDecoration: t > 9800 ? "line-through" : undefined }}>Newsletter de diciembre</span>
          <b style={{ opacity: inn(t, 9800, 400) }}>{SUBJECT}</b>
        </div>
      </div>
      <div style={{ ...panel, left: 90, top: 360, width: 520, padding: 22, ...pop(inn(t, 12500, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>03 · Una sola acción</span>
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#fff1ea", color: HUSO, fontWeight: 700, fontSize: 14 }}>Respóndeme y cuéntame qué quieres en el siguiente.</div>
      </div>
      <div style={{ ...panel, left: 650, top: 360, width: 540, padding: 22, ...pop(inn(t, 17000, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>04 · Pide respuestas</span>
        <div style={{ display: "flex", gap: 10, marginTop: 12, alignItems: "center", fontSize: 14 }}>
          <Glyph k="mail" size={30} />
          <span>Una respuesta le dice a su correo que tus emails son conversación, no publicidad.</span>
        </div>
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
        {
          at: 3500,
          title: "Importar sin permiso",
          fix: "Sólo quien se suscribe",
          bad: <span style={{ color: MUTED }}>contactos-de-linkedin.csv · 1.200 emails sin consentimiento</span>,
          good: (
            <div style={{ display: "grid", gap: 6 }}>
              <Tag tone="ok">Doble confirmación</Tag>
              <Tag tone="ok">Consentimiento registrado</Tag>
            </div>
          ),
        },
        { at: 8500, title: "Asunto genérico", fix: "El beneficio, en el asunto", bad: <span style={{ color: MUTED }}>Newsletter número 1</span>, good: <b style={{ fontSize: 15 }}>{SUBJECT}</b> },
        { at: 12500, title: "Hablar de ti", fix: "Escribe para quien lee", bad: <span style={{ color: MUTED }}>«Este mes en Huso hemos estado muy ocupados con…»</span>, good: <span>«Esta semana, un truco para que tus husos trabajen a tu favor.»</span> },
      ]}
    />
  );
}

// ── 14 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const stage = t < 4500 ? 0 : t < 10000 ? 1 : 2;
  const confirmed = t > 6800;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={120} y={60}>
        {stage === 0 && (
          <div style={{ padding: 18, textAlign: "center" }}>
            <HusoHeader w={242} />
            <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 8, border: "1px solid #ccc", textAlign: "left", fontSize: 13 }}>{typed("alex.prueba@correo.test", t, 800, 16) || <span style={{ color: "#aaa" }}>tu@email.com</span>}</div>
            <span style={{ display: "block", marginTop: 10, padding: "10px", borderRadius: 8, background: t > 3000 ? OK : HUSO, color: "#fff", fontWeight: 800 }}>{t > 3000 ? "✓ Revisa tu correo" : "Suscribirme"}</span>
          </div>
        )}
        {stage >= 1 && (
          <InboxList
            t={t}
            at={confirmed ? 7600 : 4600}
            items={
              confirmed
                ? [
                    { f: "Huso", s: "Ya estás dentro. Esto es lo que llega cada martes", p: "Gracias por suscribirte a Huso…", on: true },
                    { f: "Huso", s: "Confirma tu suscripción a Huso", p: "Pulsa el botón para empezar…" },
                  ]
                : [{ f: "Huso", s: "Confirma tu suscripción a Huso", p: "Pulsa el botón para empezar…", on: true }]
            }
          />
        )}
        {stage === 1 && t > 5600 && t < 6800 && (
          <div style={{ position: "absolute", left: 20, right: 20, top: 200, padding: 16, borderRadius: 14, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", textAlign: "center" }}>
            <span style={{ display: "inline-block", padding: "10px 16px", borderRadius: 8, background: HUSO, color: "#fff", fontWeight: 800 }}>Confirmar</span>
          </div>
        )}
      </Phone>
      <div style={{ ...panel, left: 480, top: 70, width: 700, padding: 0, overflow: "hidden", ...rise(inn(t, 10000, 600), 20) }}>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${LINE}`, display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="beehiiv" size={22} />
          <b>Audiencia · Suscriptores</b>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>
            {t > 10500 ? 1 : 0} activo
          </Tag>
        </div>
        <Grid
          cols={[
            { h: "Email", w: 250 },
            { h: "Estado", w: 140 },
            { h: "Origen", w: 150 },
            { h: "Fecha", w: 120 },
          ]}
          rows={[["alex.prueba@correo.test", <Tag key="s" tone="ok">Activo · confirmado</Tag>, "Página de Huso", "Hoy"]]}
          t={t}
          at={10600}
          rowH={44}
          font={13.5}
        />
      </div>
      <div style={{ ...panel, left: 480, top: 250, width: 700, padding: 20, display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 13500, 600), 20) }}>
        <HusoHeader w={180} />
        <span>
          <b style={{ fontSize: 18 }}>Número 1 · programado</b>
          <br />
          <span style={{ color: MUTED }}>Martes, 8 dic. · 08:00 Europa/Madrid</span>
          <br />
          <small style={{ color: MUTED }}>{SUBJECT}</small>
        </span>
        <Tag tone="ok" style={{ marginLeft: "auto" }}>
          ✓ Listo
        </Tag>
      </div>
      <Turn t={t} at={18000} min={4} />
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Newsletter con captación legal y su primer número programado"],
        ["Plantilla", "Promesa, plantilla de cada número y email de bienvenida"],
        ["Checklist", "Remitente, consentimiento, bienvenida, cabecera y envío"],
      ]}
      next="Construye tu primer agente de IA para tu negocio"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  promesa: Promesa,
  "beehiiv-publicacion": BeehiivPublicacion,
  "beehiiv-captacion": BeehiivCaptacion,
  "canva-cabecera": CanvaCabecera,
  plantilla: Plantilla,
  "primer-numero": PrimerNumero,
  envio: Envio,
  "buenas-practicas": BuenasPracticas,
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
