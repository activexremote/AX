"use client";

import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { PUESTO_EXAMPLE } from "@/lib/challenges/videos/talento-internacional";

// ══════════════════════════════════════════════════════════
//  Challenge 17 · Contrata talento internacional sin abrir una oficina
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/talento-internacional.ts.
//
//  Deel se dibuja como una aplicación genérica de contratación con trazo
//  propio: sin su logotipo, sin sus colores y sin capturas. Las personas y
//  las cifras son inventadas e ilustrativas.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const TEAL = "#0f9d8a";
const APP = "#3f4ab8";

function n0(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ── Iconos propios ────────────────────────────────────────
function HireGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#eef0ff" stroke={APP} strokeWidth="2" />
      <circle cx="16" cy="16" r="5" fill="none" stroke={APP} strokeWidth="2" />
      <path d="M8 30c1.5-5 4.5-7 8-7s6.5 2 8 7" fill="none" stroke={APP} strokeWidth="2" strokeLinecap="round" />
      <circle cx="28" cy="15" r="5.5" fill="none" stroke={AMBER} strokeWidth="1.8" />
      <path d="M22.5 15h11M28 9.5c-2 2-2 9 0 11M28 9.5c2 2 2 9 0 11" stroke={AMBER} strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function DocGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="8" y="4" width="24" height="32" rx="4" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
      <path d="M13 13h14M13 19h14M13 25h9" stroke={AMBER} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Avatar({ name, color, size = 34 }: { name: string; color: string; size?: number }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: size, height: size, borderRadius: "50%", background: color, color: "#fff", fontWeight: 800, fontSize: size * 0.38, flex: "none" }}>
      {name
        .split(" ")
        .map((w) => w[0])
        .join("")}
    </span>
  );
}

function Chip({ tone, children }: { tone: string; children: ReactNode }) {
  return <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 12 }}>{children}</span>;
}

// ── La aplicación de contratación (recreación genérica) ───
function HireShell({ active, children, title }: { active: string; children: ReactNode; title: string }) {
  const nav = ["Inicio", "Personas", "Contratos", "Pagos", "Documentos"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f6fa", color: INK, fontSize: 14 }}>
      <aside style={{ width: 190, flex: "none", padding: "18px 14px", background: "#fff", borderRight: "1px solid #e6e5ee", display: "grid", alignContent: "start", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <HireGlyph size={26} />
          <b style={{ fontSize: 13 }}>Marea Cerámica</b>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "8px 10px", borderRadius: 8, background: n === active ? "#eef0ff" : undefined, color: n === active ? APP : "#55546a", fontWeight: n === active ? 700 : 500 }}>
            {n}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, padding: "20px 28px", position: "relative", overflow: "hidden" }}>
        <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{title}</b>
        <div style={{ marginTop: 16 }}>{children}</div>
      </div>
    </div>
  );
}

const PEOPLE = [
  { name: "Valentina R.", role: "Marketing de contenidos", country: "Argentina", mod: "Contractor", tone: TEAL, color: "#7b5cff" },
  { name: "Tomás F.", role: "Operaciones y atención", country: "Portugal", mod: "EOR", tone: AMBER, color: "#e4462f" },
];

function PeopleTable({ t, statusAt, rowsAt = [700, 1100], pulse }: { t: number; statusAt: number; rowsAt?: number[]; pulse?: boolean }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e6e5ee", overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2.2fr 1.2fr 1.2fr 1.4fr", padding: "10px 18px", background: "#fafafe", color: "#6c6880", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        <span>Persona</span>
        <span>País</span>
        <span>Modalidad</span>
        <span>Estado</span>
      </div>
      {PEOPLE.map((p, i) => {
        const ok = t > statusAt + i * 500;
        return (
          <div key={p.name} style={{ display: "grid", gridTemplateColumns: "2.2fr 1.2fr 1.2fr 1.4fr", alignItems: "center", padding: "14px 18px", borderTop: "1px solid #efeef5", ...rise(inn(t, rowsAt[i], 400), 10) }}>
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar name={p.name} color={p.color} />
              <span style={{ display: "grid" }}>
                <b>{p.name}</b>
                <small style={{ color: "#6c6880" }}>{p.role}</small>
              </span>
            </span>
            <span>{p.country}</span>
            <span style={{ transform: pulse ? `scale(${1 + Math.sin(t / 200) * 0.05})` : undefined, transformOrigin: "left center" }}>
              <Chip tone={p.tone}>{p.mod}</Chip>
            </span>
            <span>{ok ? <Chip tone={TEAL}>✓ Contrato listo</Chip> : <Chip tone="#6c6880">Borrador</Chip>}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Contrata talento internacional sin abrir una oficina".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ti-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ti-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffcf7a" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote
        </span>
        <h1 style={{ fontSize: 56 }}>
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

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const plan = ["Antes del día 1", "Día 1", "Semana 1", "Mes 1"];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={50} w={800} h={470} url="app.deel.com" style={rise(inn(t, 0, 700), 40)}>
        <HireShell active="Personas" title="Personas">
          <PeopleTable t={t} statusAt={11000} pulse={t > 5500 && t < 10500} />
          <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
            {[
              ["2", "personas"],
              ["2", "países"],
              ["0", "oficinas"],
            ].map(([n, k], i) => (
              <div key={k} style={{ flex: 1, padding: "14px 16px", borderRadius: 12, background: "#fff", border: "1px solid #e6e5ee", ...rise(inn(t, 2000 + i * 300, 400), 10) }}>
                <b style={{ fontSize: 28 }}>{n}</b> <span style={{ color: "#6c6880" }}>{k}</span>
              </div>
            ))}
          </div>
        </HireShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 900, top: 80, width: 320, padding: "22px 24px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.35)", display: "grid", gap: 10, ...rise(inn(t, 15000, 600), 30) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <DocGlyph size={30} />
          <b style={{ fontSize: 18 }}>Plan de 30 días</b>
        </span>
        {plan.map((p, i) => (
          <div key={p} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, background: "#f7f6fb", ...rise(inn(t, 15600 + i * 400, 400), 8) }}>
            <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 6, background: TEAL, color: "#fff", fontSize: 12, fontWeight: 800 }}>✓</span>
            {p}
          </div>
        ))}
      </div>
      <Spot t={t} at={5500} until={10500} x={480} y={270} w={140} h={120} r={10} />
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const feats = ["Contratos", "Incorporación", "Pagos"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Una plataforma · <em>un proceso</em>
      </h2>
      <div className="axr-vs__tool" style={{ left: 290, width: 300, top: 220, ...pop(inn(t, 600, 600)) }}>
        <HireGlyph size={64} />
        <b>Deel</b>
        <span>Contratar, incorporar y pagar en otros países</span>
        <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
          {feats.map((f, i) => (
            <span key={f} style={{ padding: "3px 10px", borderRadius: 999, background: "#eef0ff", color: APP, fontWeight: 700, fontSize: 12, ...pop(inn(t, 2200 + i * 500, 400)) }}>
              {f}
            </span>
          ))}
        </div>
      </div>
      <div className="axr-vs__tool" style={{ left: 690, width: 300, top: 220, ...pop(inn(t, 11000, 600)) }}>
        <DocGlyph size={64} />
        <b>Tu plantilla</b>
        <span>Para decidir la modalidad e incorporar bien</span>
        <small>Incluida en el challenge</small>
      </div>
      <div style={{ position: "absolute", left: 290, top: 520, width: 300, padding: "10px 14px", borderRadius: 12, background: "rgba(255,181,71,.14)", border: "1px solid rgba(255,181,71,.4)", color: "#ffcf7a", fontSize: 14, fontWeight: 600, textAlign: "center", ...rise(inn(t, 6000, 500)) }}>
        Condiciones de cada servicio: revísalas con Deel
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <HireGlyph size={34} />, title: "Cuenta de empresa en Deel", detail: "Con tu email de trabajo", at: 3000 },
    { icon: <DocGlyph size={34} />, title: "Datos legales de tu empresa", detail: "Razón social, número fiscal y dirección", at: 7000 },
    { icon: <DocGlyph size={34} />, title: "La descripción de cada puesto", detail: "La rellenamos ahora con la ficha", at: 11500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Prepara tres cosas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Cursor
        t={t}
        path={[
          [1200, [900, 620]],
          [2800, [392, 268]],
          [6700, [392, 268]],
          [7200, [392, 356]],
          [11200, [392, 356]],
          [11700, [392, 444]],
          [14500, [620, 560]],
        ]}
        clicks={[3000, 7200, 11700]}
      />
    </div>
  );
}

// ── 05 · La ficha del puesto ──────────────────────────────
function Puesto({ t }: SceneProps) {
  const rows = PUESTO_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    const [a, b] = v.join(":").split("·").map((s) => s.trim());
    return { k, a, b };
  });
  const starts = [5600, 7000, 8400, 9800, 11800, 14000];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 60, width: 1100, padding: "24px 30px", borderRadius: 22, background: "#fffdf5", border: "1px solid #f0e9cf", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
          <span style={{ fontSize: 24, fontWeight: 800 }}>Ficha del puesto · Marea Cerámica</span>
          <small style={{ color: "#8a8597" }}>empresa y personas inventadas</small>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 1fr", gap: 0 }}>
          <span />
          {PEOPLE.map((p, i) => (
            <span key={p.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", ...rise(inn(t, 5000 + i * 400, 400), 8) }}>
              <Avatar name={p.name} color={p.color} size={28} />
              <b>{p.name}</b>
            </span>
          ))}
          {rows.map((r, i) => {
            const hl = i === 4 && t > 11500 && t < 17000;
            const cell = (txt: string, at: number) => (
              <span style={{ padding: "11px 12px", borderTop: "1px dashed #e6dfc4", fontSize: 16, background: hl ? "#fff4dc" : undefined }}>
                {typed(txt, t, at, 46)}
                {t > at && !typingDone(txt, t, at, 46) && <Caret t={t} color={AMBER} />}
              </span>
            );
            return (
              <div key={r.k} style={{ display: "contents" }}>
                <b style={{ padding: "11px 0", borderTop: "1px dashed #e6dfc4", color: "#6a5f2e", opacity: t > starts[i] ? 1 : 0.45, background: hl ? "#fff4dc" : undefined }}>{r.k}</b>
                {cell(r.a, starts[i])}
                {cell(r.b, starts[i] + 600)}
              </div>
            );
          })}
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 760, bottom: 110, ...rise(inn(t, 12200, 500)) }}>
        <b>La fila que decide</b>
        Cómo se dirige el trabajo marcará la modalidad.
      </div>
      <Turn t={t} at={17500} min={4} />
    </div>
  );
}

// ── 06 · Las tres opciones ────────────────────────────────
function Node({ x, y, label, tone, p }: { x: number; y: number; label: string; tone: string; p: number }) {
  return (
    <g opacity={p}>
      <rect x={x - 52} y={y - 18} width="104" height="36" rx="10" fill={`${tone}1c`} stroke={tone} strokeWidth="1.6" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={INK}>
        {label}
      </text>
    </g>
  );
}

function Opciones({ t }: SceneProps) {
  const cards = [
    { title: "Contractor", at: 5000, tone: TEAL, body: "Trabaja por su cuenta y te factura.", nodes: ["Tu empresa", "Persona"], mid: null as string | null, arrow: "factura" },
    { title: "EOR", at: 10000, tone: AMBER, body: "Un proveedor la emplea en su país. Tú diriges el trabajo.", nodes: ["Tu empresa", "Persona"], mid: "Proveedor EOR", arrow: "contrato laboral" },
    { title: "Entidad propia", at: 16000, tone: "#7b5cff", body: "Abres una sociedad allí y haces tú la nómina.", nodes: ["Tu empresa", "Persona"], mid: "Tu filial", arrow: "nómina local" },
  ];
  const start = t > 20500;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        Tres caminos <em>sin oficina propia</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const flow = prog(t, c.at + 600, c.at + 2200);
        const dim = start && i === 2 ? 0.45 : 1;
        return (
          <div key={c.title} style={{ position: "absolute", left: 70 + i * 390, top: 150, width: 360, height: 380, padding: "22px 24px", borderRadius: 22, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.35)", display: "grid", alignContent: "start", gap: 12, ...pop(p), opacity: Math.min(1, p * 1.6) * dim }}>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Chip tone={c.tone}>{c.title}</Chip>
              {start && i < 2 && <span style={{ padding: "3px 10px", borderRadius: 999, background: INK, color: "#fff", fontSize: 12, fontWeight: 700, ...pop(inn(t, 20600 + i * 300, 400)) }}>Para empezar</span>}
            </span>
            <b style={{ fontSize: 20, lineHeight: 1.3, letterSpacing: "-0.01em" }}>{c.body}</b>
            <svg width="312" height="200" viewBox="0 0 312 200" aria-hidden>
              <Node x={70} y={40} label={c.nodes[0]} tone={c.tone} p={1} />
              {c.mid ? (
                <>
                  <Node x={240} y={40} label={c.mid} tone={c.tone} p={inn(t, c.at + 600, 400)} />
                  <path d="M122 40 H188" stroke={c.tone} strokeWidth="2" strokeDasharray="70" strokeDashoffset={70 * (1 - flow)} />
                  <path d="M240 58 V140 H160" stroke={c.tone} strokeWidth="2" fill="none" strokeDasharray="180" strokeDashoffset={180 * (1 - prog(t, c.at + 1400, c.at + 2600))} />
                  <text x="200" y="128" fontSize="11" fill="#6c6880" opacity={inn(t, c.at + 2400, 400)}>
                    {c.arrow}
                  </text>
                </>
              ) : (
                <>
                  <path d="M70 58 V140" stroke={c.tone} strokeWidth="2" strokeDasharray="82" strokeDashoffset={82 * (1 - flow)} />
                  <text x="80" y="105" fontSize="11" fill="#6c6880" opacity={inn(t, c.at + 1800, 400)}>
                    {c.arrow} ↑
                  </text>
                </>
              )}
              <Node x={c.mid ? 108 : 70} y={158} label={c.nodes[1]} tone={c.tone} p={inn(t, c.at + 1200, 400)} />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · El árbol de decisión ─────────────────────────────
function Decision({ t }: SceneProps) {
  const q1 = inn(t, 3500, 600);
  const q2 = inn(t, 9000, 600);
  const go = ease.inOut(prog(t, 14500, 17000));
  const box = (x: number, y: number, w: number, text: string, p: number, tone = "#fff", color = INK) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "14px 18px", borderRadius: 16, background: tone, color, fontSize: 17, fontWeight: 600, lineHeight: 1.35, boxShadow: "0 18px 50px rgba(41,29,112,.16)", ...pop(p) }}>{text}</div>
  );
  // Fichas que bajan por el árbol.
  const v = PEOPLE[0];
  const tm = PEOPLE[1];
  const vx = 140 + (190 - 140) * go;
  const vy = 120 + (500 - 120) * go;
  const tx = 140 + (870 - 140) * go;
  const ty = 120 + (500 - 120) * go;
  return (
    <div className="axr-vs axr-vs--soft">
      {box(380, 60, 520, "¿Trabaja por entregables, con autonomía y fecha de fin?", q1)}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M640 160 C 640 260, 300 300, 300 420" stroke={TEAL} strokeWidth="3" fill="none" strokeDasharray="420" strokeDashoffset={420 * (1 - prog(t, 4200, 6000))} />
        <path d="M640 160 C 640 220, 820 220, 820 250" stroke={AMBER} strokeWidth="3" fill="none" strokeDasharray="260" strokeDashoffset={260 * (1 - prog(t, 9000, 10200))} />
        <path d="M820 350 L 980 420" stroke={AMBER} strokeWidth="3" fill="none" strokeDasharray="180" strokeDashoffset={180 * (1 - prog(t, 10800, 12000))} />
        <text x="420" y="270" fill={TEAL} fontSize="15" fontWeight="800" opacity={inn(t, 5000, 400)}>
          Sí
        </text>
        <text x="740" y="210" fill={AMBER} fontSize="15" fontWeight="800" opacity={inn(t, 9400, 400)}>
          No
        </text>
      </svg>
      {box(600, 250, 440, "¿Relación estable, con horario y dirección diaria?", q2)}
      {box(170, 420, 260, "Contractor", inn(t, 6000, 600), "#e7f6f3", "#0b7a6b")}
      {box(850, 420, 260, "Se parece a un empleo: EOR", inn(t, 12000, 600), "#fff4dc", "#8a5300")}
      {t > 14500 && (
        <>
          <span style={{ position: "absolute", left: vx, top: vy, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 6px", borderRadius: 999, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", fontWeight: 700, zIndex: 10 }}>
            <Avatar name={v.name} color={v.color} size={28} /> Marketing · Argentina
          </span>
          <span style={{ position: "absolute", left: tx, top: ty, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 6px", borderRadius: 999, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", fontWeight: 700, zIndex: 10 }}>
            <Avatar name={tm.name} color={tm.color} size={28} /> Operaciones · Portugal
          </span>
        </>
      )}
      <div style={{ position: "absolute", left: 260, right: 260, top: 590, padding: "10px 16px", borderRadius: 12, background: INK, color: "#fff", textAlign: "center", fontWeight: 600, ...rise(inn(t, 19500, 500)) }}>
        Confírmalo con Deel o con una asesoría del país. No es asesoramiento legal.
      </div>
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── Asistente de contrato ─────────────────────────────────
function Stepper({ steps, cur }: { steps: string[]; cur: number }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
      {steps.map((s, i) => (
        <span key={s} style={{ flex: 1, display: "grid", gap: 6 }}>
          <i style={{ display: "block", height: 4, borderRadius: 4, background: i <= cur ? APP : "#dcdbe8", transition: "background .3s" }} />
          <small style={{ color: i === cur ? APP : "#8a8597", fontWeight: i === cur ? 800 : 500 }}>
            {i + 1} · {s}
          </small>
        </span>
      ))}
    </div>
  );
}

function Field({ t, label, value, at, w }: { t: number; label: string; value: string; at: number; w?: number }) {
  const typing = t > at && !typingDone(value, t, at, 34);
  return (
    <label style={{ display: "grid", gap: 6, fontSize: 12.5, color: "#55546a", width: w }}>
      {label}
      <span style={{ padding: "11px 13px", border: `1.5px solid ${typing ? APP : "#d6d6e0"}`, borderRadius: 10, fontSize: 15, color: INK, background: "#fff", minHeight: 20 }}>
        {typed(value, t, at, 34)}
        {typing && <Caret t={t} color={APP} />}
      </span>
    </label>
  );
}

function Option({ title, detail, on }: { title: string; detail: string; on: boolean }) {
  return (
    <div style={{ padding: "16px 18px", borderRadius: 14, border: `2px solid ${on ? APP : "#e1e0ea"}`, background: on ? "#eef0ff" : "#fff", display: "grid", gap: 4, transition: "all .2s" }}>
      <b style={{ fontSize: 16 }}>{title}</b>
      <small style={{ color: "#6c6880" }}>{detail}</small>
    </div>
  );
}

function ContratoContractor({ t }: SceneProps) {
  const at = [0, 5500, 11000, 16500, 21000];
  const cur = at.reduce((k, a, i) => (t >= a ? i : k), 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={36} w={1120} h={560} url="app.deel.com" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Contratos" title="Nuevo contrato · Valentina R.">
          <Stepper steps={["Tipo", "Pago", "Trabajo", "Importe", "Revisar"]} cur={cur} />
          {cur === 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, ...rise(inn(t, 300, 400), 10) }}>
              <Option title="Contratista independiente" detail="Factura su trabajo" on={t > 2600} />
              <Option title="Empleo vía EOR" detail="El proveedor la emplea en su país" on={false} />
              <Option title="Nómina con entidad propia" detail="Necesitas sociedad en el país" on={false} />
            </div>
          )}
          {cur === 1 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, ...rise(inn(t, 5600, 400), 10) }}>
              <Option title="Tarifa fija" detail="El mismo importe cada periodo" on={t > 8200} />
              <Option title="Por horas" detail="Según las horas que registre" on={false} />
              <Option title="Por hitos" detail="Pagas al entregar cada hito" on={false} />
            </div>
          )}
          {cur === 2 && (
            <div style={{ display: "grid", gap: 14, maxWidth: 640, ...rise(inn(t, 11100, 400), 10) }}>
              <Field t={t} label="Cargo" value="Marketing de contenidos" at={11600} />
              <Field t={t} label="Alcance del trabajo" value="Calendario editorial mensual: 8 artículos y 12 publicaciones al mes" at={13000} />
              <Field t={t} label="Fecha de inicio" value="12 ene. 2027" at={15400} w={240} />
            </div>
          )}
          {cur === 3 && (
            <div style={{ display: "flex", gap: 16, ...rise(inn(t, 16600, 400), 10) }}>
              <Field t={t} label="Importe (ejemplo)" value="1.800" at={17000} w={200} />
              <Field t={t} label="Moneda" value="USD" at={18000} w={140} />
              <Field t={t} label="Frecuencia" value="Mensual" at={18800} w={200} />
            </div>
          )}
          {cur === 4 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 22, ...rise(inn(t, 21100, 400), 10) }}>
              <div style={{ padding: "18px 22px", borderRadius: 14, background: "#fff", border: "1px solid #e1e0ea", display: "grid", gap: 8 }}>
                <b>Contrato de prestación de servicios</b>
                {["Partes", "Alcance del trabajo", "Pago: 1.800 USD al mes", "Propiedad intelectual", "Confidencialidad", "Terminación"].map((s, i) => (
                  <div key={s} style={{ display: "flex", gap: 10, alignItems: "center", padding: "6px 8px", borderRadius: 8, background: (i === 3 || i === 4) && t > 22600 ? "#fff4dc" : undefined }}>
                    <span style={{ color: TEAL, fontWeight: 800 }}>{t > 21400 + i * 250 ? "✓" : "·"}</span>
                    {s}
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", alignContent: "start", gap: 10 }}>
                <span style={{ padding: "12px 18px", borderRadius: 10, background: APP, color: "#fff", fontWeight: 700, textAlign: "center" }}>Revisar y firmar</span>
                <small style={{ color: "#6c6880" }}>Lee las cláusulas resaltadas antes de firmar.</small>
              </div>
            </div>
          )}
        </HireShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 90, top: 604, padding: "6px 12px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontSize: 13, fontWeight: 700 }}>
        Recreación simplificada · los menús reales pueden variar
      </div>
      <Cursor
        t={t}
        path={[
          [1200, [900, 620]],
          [2400, [400, 250]],
          [7800, [400, 250]],
          [8100, [400, 250]],
          [10500, [800, 500]],
          [20500, [800, 500]],
          [24000, [1050, 250]],
        ]}
        clicks={[2600, 8200, 24300]}
      />
    </div>
  );
}

// ── 09 · EOR ──────────────────────────────────────────────
function ContratoEor({ t }: SceneProps) {
  const est = inn(t, 10000, 600);
  const parts: [string, number, string][] = [
    ["Salario bruto", 30000, APP],
    ["Cargas del empleador (ej.)", 7000, AMBER],
    ["Otros costes (ej.)", 900, "#9a98ad"],
  ];
  const total = parts.reduce((a, p) => a + p[1], 0);
  const review = t > 16000;
  const ready = t > 18500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={36} w={1120} h={560} url="app.deel.com" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Contratos" title="Nuevo contrato EOR · Tomás F.">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <Field t={t} label="País de empleo" value="Portugal" at={4200} />
              <Field t={t} label="Cargo" value="Operaciones y atención al cliente" at={5200} />
              <div style={{ display: "flex", gap: 12 }}>
                <Field t={t} label="Jornada" value="Completa" at={6900} w={180} />
                <Field t={t} label="Fecha de inicio" value="1 feb. 2027" at={7700} w={200} />
              </div>
              <Field t={t} label="Salario bruto anual (ejemplo)" value="30.000 €" at={8700} />
            </div>
            <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <div style={{ padding: "18px 20px", borderRadius: 14, background: "#fff", border: "1px solid #e1e0ea", ...rise(est, 14) }}>
                <small style={{ color: APP, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Coste estimado del empleador</small>
                <div style={{ display: "flex", height: 18, borderRadius: 999, overflow: "hidden", margin: "14px 0" }}>
                  {parts.map(([k, v, c], i) => (
                    <i key={k} style={{ display: "block", width: `${(v / total) * 100 * ease.out(prog(t, 10400 + i * 500, 11400 + i * 500))}%`, background: c }} />
                  ))}
                </div>
                {parts.map(([k, v, c], i) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", opacity: inn(t, 10400 + i * 500, 400) }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <i style={{ width: 10, height: 10, borderRadius: 3, background: c }} />
                      {k}
                    </span>
                    <b>{n0(v)} €</b>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid #ecebf3", marginTop: 6 }}>
                  <b>Total al año</b>
                  <b style={{ fontSize: 22 }}>{n0(total * ease.out(prog(t, 11800, 13400)))} €</b>
                </div>
                <small style={{ display: "inline-block", marginTop: 8, padding: "3px 10px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontWeight: 700 }}>Cifra de ejemplo · no es la tuya</small>
              </div>
              {review && (
                <div style={{ display: "grid", gap: 8, ...rise(inn(t, 16000, 400), 10) }}>
                  {[
                    ["Revisión de cumplimiento local", 16000],
                    ["Oferta preparada", 18500],
                  ].map(([k, a]) => {
                    const ok = t > (a as number) + 1400;
                    return (
                      <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: ok ? "#e7f6f3" : "#fff", border: "1px solid #e1e0ea" }}>
                        <span style={{ width: 18, height: 18, borderRadius: "50%", border: `3px solid ${ok ? TEAL : APP}`, borderTopColor: ok ? TEAL : "transparent", transform: ok ? undefined : `rotate(${t / 3}deg)`, display: "grid", placeItems: "center", color: TEAL, fontSize: 10 }} />
                        <b style={{ color: ok ? "#0b7a6b" : INK }}>{k}</b>
                        {ok && <span style={{ marginLeft: "auto", color: TEAL, fontWeight: 800 }}>✓</span>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </HireShell>
      </AppWindow>
      {ready && (
        <div style={{ position: "absolute", left: 470, top: 610, padding: "10px 20px", borderRadius: 999, background: INK, color: "#fff", fontWeight: 800, fontSize: 17, ...pop(inn(t, 20500, 500)) }}>
          Oficinas abiertas en Portugal: 0
        </div>
      )}
    </div>
  );
}

// ── 10 · La invitación ────────────────────────────────────
function Invitacion({ t }: SceneProps) {
  const steps = [
    { k: "Crear su cuenta", at: 3500 },
    { k: "Datos personales", at: 5500 },
    { k: "Documentos", at: 8000 },
    { k: "Método de cobro", at: 10000 },
    { k: "Firmar el contrato", at: 12500 },
  ];
  const doneN = steps.filter((s) => t > s.at + 900).length;
  const active = t > 14500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 70, top: 90, width: 560, padding: "24px 26px", borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", display: "grid", gap: 12, ...rise(inn(t, 0, 600), 24) }}>
        <b style={{ fontSize: 20 }}>Invitar a Valentina R.</b>
        <div style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #e1e0ea" }}>
          <small style={{ color: "#6c6880" }}>Email</small>
          <div>{typed("valentina@ejemplo.com", t, 600, 30)}</div>
        </div>
        <span style={{ justifySelf: "start", padding: "10px 20px", borderRadius: 10, background: APP, color: "#fff", fontWeight: 700, transform: `scale(${t > 2400 && t < 2600 ? 0.93 : 1})` }}>Enviar invitación</span>
        <div style={{ marginTop: 10, paddingTop: 14, borderTop: "1px solid #ecebf3", display: "grid", gap: 10 }}>
          <small style={{ color: "#6c6880", fontWeight: 700 }}>Firmas</small>
          {[
            ["Marea Cerámica", t > 13200],
            ["Valentina R.", t > 13800],
          ].map(([k, ok]) => (
            <div key={k as string} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: ok ? "#e7f6f3" : "#f7f6fb" }}>
              <span>{k}</span>
              <b style={{ color: ok ? "#0b7a6b" : "#8a8597" }}>{ok ? "✓ Firmado" : "Pendiente"}</b>
            </div>
          ))}
          {active && (
            <div style={{ padding: "12px 14px", borderRadius: 12, background: TEAL, color: "#fff", fontWeight: 800, textAlign: "center", ...pop(inn(t, 14500, 500)) }}>
              Contrato activo
            </div>
          )}
        </div>
      </div>
      <div style={{ position: "absolute", left: 790, top: 40, width: 300, height: 600, padding: 14, borderRadius: 44, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.35)", ...rise(inn(t, 3000, 600), 30) }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 32, background: "#fff", overflow: "hidden", padding: "40px 18px 18px", display: "grid", alignContent: "start", gap: 10 }}>
          <small style={{ color: APP, fontWeight: 800 }}>Tu incorporación</small>
          <b style={{ fontSize: 18 }}>Hola, Valentina</b>
          <div style={{ height: 8, borderRadius: 8, background: "#ecebf3", overflow: "hidden" }}>
            <i style={{ display: "block", height: "100%", width: `${(doneN / steps.length) * 100}%`, background: TEAL, transition: "width .4s" }} />
          </div>
          {steps.map((s, i) => {
            const ok = t > s.at + 900;
            const cur = !ok && t > s.at;
            return (
              <div key={s.k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 12px", borderRadius: 12, border: `1.5px solid ${cur ? APP : "#ecebf3"}`, background: ok ? "#f1fbf8" : "#fff", ...rise(inn(t, 3300 + i * 150, 300), 8) }}>
                <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: ok ? TEAL : "#ecebf3", color: "#fff", fontSize: 12, fontWeight: 800 }}>{ok ? "✓" : i + 1}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{s.k}</span>
              </div>
            );
          })}
        </div>
      </div>
      <Toast t={t} at={2700} until={5200} x={180} y={40} tone="ok">
        ✓ Invitación enviada
      </Toast>
      <Turn t={t} at={17500} min={12} />
    </div>
  );
}

// ── 11 · Plan de 30 días ──────────────────────────────────
function PlanOnboarding({ t }: SceneProps) {
  const cols = [
    { k: "Antes del día 1", items: ["Accesos: correo, chat, tareas", "Equipo o presupuesto", "Mensaje de bienvenida"], at: 4500 },
    { k: "Día 1", items: ["Llamada en su horario", "Persona de referencia", "Manual de cómo trabajamos"], at: 9500 },
    { k: "Semana 1", items: ["Un entregable pequeño", "1:1 el viernes"], at: 14000 },
    { k: "Mes 1", items: ["Objetivos de 90 días", "Revisión de los 30 días"], at: 16200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ color: INK, top: 40, ...rise(inn(t, 0)) }}>
        Plan de incorporación · <em>30 días</em>
      </h2>
      <div style={{ position: "absolute", left: 70, right: 70, top: 160, height: 4, borderRadius: 4, background: "#dcdbe8" }}>
        <i style={{ display: "block", height: "100%", width: `${ease.inOut(prog(t, 4000, 18000)) * 100}%`, background: AMBER, borderRadius: 4 }} />
      </div>
      {cols.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 70 + i * 290, top: 190, width: 270, display: "grid", gap: 10 }}>
          <b style={{ fontSize: 18, ...rise(inn(t, c.at - 400, 400), 8) }}>{c.k}</b>
          {c.items.map((it, j) => {
            const p = inn(t, c.at + j * 700, 500);
            return (
              <div key={it} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", fontSize: 15, fontWeight: 600, borderLeft: `4px solid ${AMBER}`, opacity: p, transform: `translateY(${(1 - p) * -40}px)` }}>
                {it}
              </div>
            );
          })}
        </div>
      ))}
      <Turn t={t} at={19500} min={6} />
    </div>
  );
}

// ── 12 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Contractor por precio", bad: "«Sale más barato»", good: "Según cómo trabaja", fix: "Las tres preguntas" },
    { at: 8000, title: "Propiedad intelectual", bad: "Sin leer", good: "Cláusula revisada", fix: "Lo que se hace es tuyo" },
    { at: 12500, title: "Firma y silencio", bad: "Contrato y nada más", good: "Plan de 30 días", fix: "Incorporación de verdad" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2400, c.at + 3200);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              <p style={{ color: fixed > 0.5 ? INK : "#8a8597" }}>{fixed > 0.5 ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 580, textAlign: "center", color: "#d4cffa", fontSize: 18, fontWeight: 600, ...rise(inn(t, 17000, 500)) }}>
        Los tres se evitan con tu plantilla.
      </div>
    </div>
  );
}

// ── 13 · Revisión de cumplimiento ─────────────────────────
function Cumplimiento({ t }: SceneProps) {
  const items = [
    { k: "Propiedad intelectual", d: "El trabajo hecho para ti es de tu empresa", at: 3000 },
    { k: "Confidencialidad y datos", d: "Información de clientes y del negocio", at: 4600 },
    { k: "Vacaciones, festivos y preaviso", d: "Si es empleo: los del país", at: 7000 },
    { k: "Permiso de trabajo", d: "Si la persona lo necesita, antes de empezar", at: 12500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 110, top: 80, width: 620, padding: "26px 30px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Antes de enviar</span>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Revisión del contrato</h3>
        {items.map((it) => {
          const ok = t > it.at + 1200;
          return (
            <div key={it.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 14px", marginBottom: 8, borderRadius: 14, border: `1px solid ${ok ? "#bfe7dd" : "#ebe9f4"}`, background: ok ? "#f1fbf8" : "#fff", ...rise(inn(t, it.at, 400), 10) }}>
              <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: 8, border: `2px solid ${ok ? TEAL : "#cfcbe3"}`, background: ok ? TEAL : "#fff", color: "#fff", fontWeight: 800 }}>{ok ? "✓" : ""}</span>
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 17 }}>{it.k}</b>
                <small style={{ color: "#6c6880" }}>{it.d}</small>
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 790, top: 150, width: 380, padding: "20px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", display: "grid", gap: 10, ...rise(inn(t, 7600, 600), 24) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <HireGlyph size={28} />
          <b>Guía de país · Portugal</b>
        </span>
        {["Vacaciones", "Festivos", "Periodo de prueba", "Preaviso"].map((k, i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: "#f7f6fb", ...rise(inn(t, 8200 + i * 300, 300), 6) }}>
            <span>{k}</span>
            <i style={{ display: "block", width: 90, height: 10, borderRadius: 6, background: "#dcdbe8", alignSelf: "center" }} />
          </div>
        ))}
        <small style={{ color: "#6c6880" }}>Consulta los datos reales en la guía de país y confírmalos con Deel o una asesoría.</small>
      </div>
      <Turn t={t} at={16000} min={4} />
    </div>
  );
}

// ── 14 · Prueba final ─────────────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { k: "Contrato firmado", at: 3500 },
    { k: "Perfil completo", at: 5000 },
    { k: "Accesos creados", at: 8000 },
    { k: "Bienvenida enviada", at: 9500 },
    { k: "Llamada del día 1", at: 12500 },
  ];
  const zones = [
    { city: "Buenos Aires", time: "11:00" },
    { city: "Lisboa", time: "14:00" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {PEOPLE.map((p, i) => (
        <div key={p.name} style={{ position: "absolute", left: 90 + i * 560, top: 70, width: 520, padding: "22px 24px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, i * 300, 600), 24) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <Avatar name={p.name} color={p.color} size={44} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 20 }}>{p.name}</b>
              <small style={{ color: "#6c6880" }}>
                {p.role} · {p.country}
              </small>
            </span>
            <span style={{ marginLeft: "auto" }}>
              <Chip tone={p.tone}>{p.mod}</Chip>
            </span>
          </div>
          {checks.map((c) => {
            const ok = t > c.at + i * 400 + 600;
            return (
              <div key={c.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", marginBottom: 6, borderRadius: 12, background: ok ? "#f1fbf8" : "#f7f6fb", transition: "background .3s" }}>
                <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 7, background: ok ? TEAL : "#dcdbe8", color: "#fff", fontWeight: 800, fontSize: 12 }}>{ok ? "✓" : ""}</span>
                <span style={{ fontWeight: 600 }}>{c.k}</span>
                {c.at === 12500 && ok && (
                  <span style={{ marginLeft: "auto", fontSize: 13, color: "#6c6880" }}>
                    15:00 Bilbao = <b style={{ color: INK }}>{zones[i].time} {zones[i].city}</b>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "grid", justifyItems: "center" }}>
        <span style={{ padding: "14px 28px", borderRadius: 999, background: INK, color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", ...pop(inn(t, 17000, 600)) }}>2 países · 0 oficinas</span>
      </div>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu contratación internacional preparada en Deel" },
    { n: "02", k: "Plantilla", v: "Ficha, tres preguntas, pasos en Deel y plan de 30 días" },
    { n: "03", k: "Checklist", v: "Modalidad, contrato, invitación, plan y bienvenida" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 13400, 14200);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>{it.n}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5200 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 10000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Construye tu primer equipo remoto: roles, salarios y estructura →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14000 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 15600, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  puesto: Puesto,
  opciones: Opciones,
  decision: Decision,
  "contrato-contractor": ContratoContractor,
  "contrato-eor": ContratoEor,
  invitacion: Invitacion,
  "plan-onboarding": PlanOnboarding,
  errores: Errores,
  cumplimiento: Cumplimiento,
  prueba: Prueba,
  cierre: Cierre,
};
