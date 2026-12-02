"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";

// ══════════════════════════════════════════════════════════
//  Challenge 20 · Crea tu sistema de gestión de una empresa remota
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/gestion-empresa-remota.ts.
//
//  Notion y Slack se dibujan con trazo propio y genérico: sin logotipos,
//  sin sus colores de marca y sin capturas. «Ruta Norte» y su equipo son
//  inventados.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const TEAL = "#0f9d8a";
const SIDE = "#25223a";

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ── Iconos propios ────────────────────────────────────────
function PagesGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="6" y="4" width="28" height="32" rx="5" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <path d="M12 12h16M12 18h16M12 24h10" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="22" y="23" width="8" height="8" rx="2" fill={AMBER} />
    </svg>
  );
}

function ChatRoomGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="10" fill={SIDE} />
      <path d="M16 11l-3 18M26 11l-3 18M11 17h18M10 24h18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Avatar({ name, color, size = 26 }: { name: string; color: string; size?: number }) {
  return (
    <span style={{ display: "inline-grid", placeItems: "center", width: size, height: size, borderRadius: "50%", background: color, color: "#fff", fontWeight: 800, fontSize: size * 0.4, flex: "none" }}>
      {name[0]}
    </span>
  );
}

const TEAM = [
  { name: "Ana", city: "Madrid", color: "#7b5cff" },
  { name: "Sara", city: "Madrid", color: "#e4462f" },
  { name: "João", city: "Lisboa", color: "#0f9d8a" },
  { name: "Camila", city: "Bogotá", color: AMBER },
  { name: "Diego", city: "Ciudad de México", color: "#1a73e8" },
  { name: "Iker", city: "Bogotá", color: "#9334e6" },
];
const who = (n: string) => TEAM.find((p) => p.name === n)!;

// ── Notion (recreación genérica) ──────────────────────────
function PagesShell({ crumb, active, children }: { crumb: string; active: string; children: ReactNode }) {
  const pages = ["Ruta Norte OS", "Tareas", "Cómo trabajamos", "Reuniones", "Objetivos"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 14 }}>
      <aside style={{ width: 200, flex: "none", padding: "14px 10px", background: "#f7f7f5", display: "grid", alignContent: "start", gap: 4 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", fontWeight: 700 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: INK, color: "#fff", display: "grid", placeItems: "center", fontSize: 11 }}>R</span>
          Ruta Norte
        </span>
        <small style={{ color: "#8a8597", padding: "10px 8px 4px" }}>Espacio del equipo</small>
        {pages.map((p, i) => (
          <span key={p} style={{ padding: "6px 8px", paddingLeft: i === 0 ? 8 : 22, borderRadius: 6, background: p === active ? "#ebebea" : undefined, fontWeight: p === active ? 700 : 500, color: "#37352f" }}>
            {i === 0 ? "▾ " : ""}
            {p}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ height: 40, display: "flex", alignItems: "center", padding: "0 20px", color: "#8a8597", fontSize: 13 }}>{crumb}</div>
        <div style={{ padding: "6px 54px 0" }}>{children}</div>
      </div>
    </div>
  );
}

function PageTitle({ children }: { children: ReactNode }) {
  return <h1 style={{ margin: "6px 0 14px", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>{children}</h1>;
}

type Task = { k: string; who: string; due: string; col: 0 | 1 | 2 };
const TASKS: Task[] = [
  { k: "Propuesta ruta Islandia", who: "Camila", due: "12 dic.", col: 1 },
  { k: "Contrato hotel Reikiavik", who: "João", due: "15 dic.", col: 0 },
  { k: "Newsletter de enero", who: "Sara", due: "20 dic.", col: 0 },
  { k: "Itinerario Japón · v2", who: "Diego", due: "10 dic.", col: 2 },
  { k: "Revisar seguros de viaje", who: "Iker", due: "18 dic.", col: 1 },
];
const COLS = ["Por hacer", "En curso", "Hecho"];
const COL_TONE = ["#9a98ad", AMBER, TEAL];

function TaskCard({ task, style, hl }: { task: Task; style?: CSSProperties; hl?: boolean }) {
  const p = who(task.who);
  return (
    <div style={{ padding: "10px 12px", borderRadius: 8, background: "#fff", border: `1px solid ${hl ? AMBER : "#e9e9e7"}`, boxShadow: hl ? `0 0 0 3px ${AMBER}44` : "0 1px 2px rgba(0,0,0,.06)", display: "grid", gap: 6, fontSize: 13, ...style }}>
      <b>{task.k}</b>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#6c6880", fontSize: 12 }}>
        <Avatar name={p.name} color={p.color} size={18} /> {p.name} · {task.due}
      </span>
    </div>
  );
}

function Board({ t, tasks, appear = 0, colW = 220, extra }: { t: number; tasks: Task[]; appear?: number; colW?: number; extra?: ReactNode }) {
  return (
    <div style={{ position: "relative", display: "flex", gap: 14 }}>
      {COLS.map((c, ci) => (
        <div key={c} style={{ width: colW, display: "grid", alignContent: "start", gap: 8 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700 }}>
            <i style={{ width: 8, height: 8, borderRadius: "50%", background: COL_TONE[ci] }} />
            {c}
            <small style={{ color: "#8a8597", fontWeight: 500 }}>{tasks.filter((x) => x.col === ci).length}</small>
          </span>
          {tasks
            .filter((x) => x.col === ci)
            .map((x, i) => (
              <TaskCard key={x.k} task={x} style={rise(inn(t, appear + (ci * 2 + i) * 250, 400), 10)} />
            ))}
        </div>
      ))}
      {extra}
    </div>
  );
}

// ── Slack (recreación genérica) ───────────────────────────
function ChatShell({ channels, active, children, shown = 99 }: { channels: string[]; active: string; children: ReactNode; shown?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 14 }}>
      <aside style={{ width: 200, flex: "none", padding: "14px 10px", background: SIDE, color: "#d6d3e6", display: "grid", alignContent: "start", gap: 2 }}>
        <b style={{ color: "#fff", padding: "4px 8px 12px" }}>Ruta Norte</b>
        <small style={{ padding: "4px 8px", color: "#a19dba" }}>Canales</small>
        {channels.slice(0, shown).map((c) => (
          <span key={c} style={{ padding: "5px 8px", borderRadius: 6, background: c === active ? "#4b45a0" : undefined, color: c === active ? "#fff" : undefined, fontWeight: c === active ? 700 : 500 }}>
            # {c}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", padding: "0 18px", borderBottom: "1px solid #ececf0", fontWeight: 800 }}># {active}</div>
        <div style={{ flex: 1, padding: "14px 18px", display: "grid", alignContent: "start", gap: 12, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

function Msg({ name, color, time, children, style }: { name: string; color: string; time: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, ...style }}>
      <Avatar name={name} color={color} size={32} />
      <div style={{ display: "grid", gap: 2 }}>
        <span>
          <b>{name}</b> <small style={{ color: "#8a8597" }}>{time}</small>
        </span>
        <div style={{ lineHeight: 1.45 }}>{children}</div>
      </div>
    </div>
  );
}

const CHANNELS = ["anuncios", "general", "proy-islandia", "proy-japon", "ayuda", "cafe"];

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Crea tu sistema de gestión de una empresa remota".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ge-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ge-ring" x1="0" x2="1">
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
function Tile({ title, children, p }: { title: string; children: ReactNode; p: number }) {
  return (
    <div style={{ padding: "14px 16px", borderRadius: 12, border: "1px solid #e9e9e7", background: "#fff", display: "grid", gap: 8, alignContent: "start", ...rise(p, 12) }}>
      <b style={{ fontSize: 15 }}>{title}</b>
      {children}
    </div>
  );
}

function Resultado({ t }: SceneProps) {
  const split = ease.inOut(prog(t, 10800, 12200));
  const objs = [0.4, 0.65, 0.2];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={40} w={1180 - split * 420} h={560} url="notion.so · Ruta Norte OS" style={rise(inn(t, 0, 700), 40)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS" active="Ruta Norte OS">
          <PageTitle>Ruta Norte OS</PageTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Tile title="Tareas" p={inn(t, 5000, 500)}>
              {COLS.map((c, i) => (
                <span key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                  <i style={{ width: 8, height: 8, borderRadius: "50%", background: COL_TONE[i] }} />
                  {c}
                  <b style={{ marginLeft: "auto" }}>{TASKS.filter((x) => x.col === i).length}</b>
                </span>
              ))}
            </Tile>
            <Tile title="Objetivos · T1" p={inn(t, 6200, 500)}>
              {objs.map((o, i) => (
                <div key={i} style={{ height: 8, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${o * 100 * ease.out(prog(t, 6600 + i * 300, 8000 + i * 300))}%`, background: TEAL }} />
                </div>
              ))}
            </Tile>
            <Tile title="Cómo trabajamos" p={inn(t, 7400, 500)}>
              <small style={{ color: "#6c6880" }}>Solape · canales · ausencias</small>
            </Tile>
            <Tile title="Reuniones" p={inn(t, 8400, 500)}>
              <small style={{ color: "#6c6880" }}>Semanal · lunes 16:00 (Madrid)</small>
            </Tile>
          </div>
        </PagesShell>
      </AppWindow>
      {split > 0 && (
        <AppWindow x={800} y={40} w={430} h={560} url="slack.com · Ruta Norte" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
          <ChatShell channels={CHANNELS} active="general">
            <Msg name="Recordatorio" color="#8a8597" time="lun 9:00">
              Actualización semanal: responde en el hilo.
            </Msg>
            <div style={{ marginLeft: 42, display: "flex", gap: 4, ...rise(inn(t, 13000, 400), 6) }}>
              {TEAM.map((p) => (
                <Avatar key={p.name} name={p.name} color={p.color} size={20} />
              ))}
              <small style={{ color: "#4b45a0", fontWeight: 700, marginLeft: 6 }}>6 respuestas</small>
            </div>
          </ChatShell>
        </AppWindow>
      )}
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que queda · <em>y lo que se habla</em>
      </h2>
      <div className="axr-vs__tool" style={{ left: 330, width: 240, ...pop(inn(t, 3500, 600)) }}>
        <PagesGlyph size={64} />
        <b>Notion</b>
        <span>Tareas, documentos, reuniones y objetivos</span>
        <small>Plan gratuito</small>
      </div>
      <div className="axr-vs__tool" style={{ left: 710, width: 240, ...pop(inn(t, 9000, 600)) }}>
        <ChatRoomGlyph size={64} />
        <b>Slack</b>
        <span>Conversación, avisos y rituales</span>
        <small>Plan gratuito</small>
      </div>
      <div style={{ position: "absolute", left: 330, right: 330, top: 540, textAlign: "center", padding: "10px 14px", borderRadius: 12, background: "rgba(255,181,71,.14)", border: "1px solid rgba(255,181,71,.4)", color: "#ffcf7a", fontWeight: 700, ...rise(inn(t, 11000, 500)) }}>
        Revisa los límites de cada plan gratuito antes de invitar al equipo
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <PagesGlyph size={34} />, title: "Espacio de trabajo en Notion", detail: "notion.so · regístrate con tu email de trabajo", at: 3000 },
    { icon: <ChatRoomGlyph size={34} />, title: "Espacio de trabajo en Slack", detail: "slack.com · crea un espacio nuevo", at: 6000 },
    {
      icon: (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <circle cx="17" cy="17" r="13" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <path d="M17 9v8l5 4" stroke={AMBER} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      ),
      title: "Tu equipo y sus zonas horarias",
      detail: "Quién está en cada ciudad",
      at: 9000,
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Abre esto</h3>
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
          [5700, [392, 268]],
          [6200, [392, 356]],
          [8700, [392, 356]],
          [9200, [392, 444]],
          [12500, [620, 560]],
        ]}
        clicks={[3000, 6200, 9200]}
      />
    </div>
  );
}

// ── 05 · El mapa ──────────────────────────────────────────
function Mapa({ t }: SceneProps) {
  const pieces = ["Tareas", "Responsables", "Documentación", "Reuniones", "Objetivos"];
  const cx = 640;
  const cy = 330;
  const cities = [
    { k: "Madrid", n: 2 },
    { k: "Lisboa", n: 1 },
    { k: "Bogotá", n: 2 },
    { k: "Ciudad de México", n: 1 },
  ];
  const fade = 1 - prog(t, 5200, 5800);
  return (
    <div className="axr-vs axr-vs--soft">
      {fade > 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", gap: 18, opacity: fade }}>
          {cities.map((c, i) => (
            <div key={c.k} style={{ padding: "18px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", display: "grid", gap: 8, justifyItems: "center", ...pop(inn(t, 600 + i * 400, 500)) }}>
              <b style={{ fontSize: 18 }}>{c.k}</b>
              <span style={{ display: "flex", gap: 4 }}>
                {TEAM.filter((p) => p.city === c.k).map((p) => (
                  <Avatar key={p.name} name={p.name} color={p.color} size={30} />
                ))}
              </span>
              <small style={{ color: "#6c6880" }}>{c.n === 1 ? "1 persona" : `${c.n} personas`}</small>
            </div>
          ))}
        </div>
      )}
      {t > 5600 && (
        <>
          <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
            {pieces.map((_, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
              const x = cx + Math.cos(a) * 220;
              const y = cy + Math.sin(a) * 190;
              const k = ease.inOut(prog(t, 6200 + i * 700, 7000 + i * 700));
              return <line key={i} x1={cx} y1={cy} x2={cx + (x - cx) * k} y2={cy + (y - cy) * k} stroke="#b9b5cf" strokeWidth="2.5" />;
            })}
            <path d={`M${cx + 80} ${cy + 10} C 960 ${cy + 40}, 1000 ${cy + 120}, 1040 ${cy + 150}`} stroke={AMBER} strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity={inn(t, 12000, 500)} />
          </svg>
          <div style={{ position: "absolute", left: cx - 90, top: cy - 34, width: 180, height: 68, borderRadius: 16, background: INK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 18, ...pop(inn(t, 5700, 500)) }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <PagesGlyph size={22} /> Ruta Norte OS
            </span>
          </div>
          {pieces.map((p, i) => {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
            const x = cx + Math.cos(a) * 220;
            const y = cy + Math.sin(a) * 190;
            return (
              <div key={p} style={{ position: "absolute", left: x - 80, top: y - 24, width: 160, height: 48, borderRadius: 12, background: "#fff", border: "2px solid #e1def0", display: "grid", placeItems: "center", fontWeight: 700, boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...pop(inn(t, 6800 + i * 700, 500)) }}>
                {p}
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 980, top: cy + 140, padding: "12px 16px", borderRadius: 14, background: SIDE, color: "#fff", display: "flex", alignItems: "center", gap: 10, fontWeight: 700, ...pop(inn(t, 12200, 500)) }}>
            <ChatRoomGlyph size={26} /> Slack · conversación
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "grid", justifyItems: "center" }}>
            <span style={{ padding: "12px 24px", borderRadius: 999, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 20, ...pop(inn(t, 12800, 500)) }}>En Slack se habla; en Notion queda.</span>
          </div>
        </>
      )}
      <Turn t={t} at={17000} min={3} />
    </div>
  );
}

// ── 06 · La base de tareas ────────────────────────────────
function NotionTareas({ t }: SceneProps) {
  const title = typed("Ruta Norte OS", t, 600, 18);
  const menu = t > 5000 && t < 6800;
  const db = t > 6800;
  const props = [
    { k: "Estado", icon: "◐", at: 9200 },
    { k: "Responsable", icon: "◉", at: 10600 },
    { k: "Fecha límite", icon: "▦", at: 12000 },
    { k: "Proyecto", icon: "≡", at: 13400 },
  ];
  const board = t > 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="notion.so" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS" active="Ruta Norte OS">
          <PageTitle>
            {title || <span style={{ color: "#c4c3c0" }}>Sin título</span>}
            {t > 600 && !typingDone("Ruta Norte OS", t, 600, 18) && <Caret t={t} />}
          </PageTitle>
          {t > 4600 && !db && (
            <div style={{ color: "#37352f", fontSize: 15 }}>
              {typed("/base de datos", t, 4700, 20)}
              <Caret t={t} />
            </div>
          )}
          {menu && (
            <div style={{ position: "absolute", left: 60, top: 140, width: 300, padding: 8, borderRadius: 10, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.15)", display: "grid", gap: 2, zIndex: 5, ...rise(inn(t, 5200, 300), 8) }}>
              {["Base de datos: tabla", "Base de datos: tablero", "Base de datos: lista"].map((o, i) => (
                <span key={o} style={{ padding: "8px 10px", borderRadius: 6, background: i === 0 ? "#efefed" : undefined }}>
                  {o}
                </span>
              ))}
            </div>
          )}
          {db && (
            <div style={rise(inn(t, 6800, 400), 10)}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                <b style={{ fontSize: 20 }}>Tareas</b>
                <span style={{ padding: "3px 10px", borderRadius: 6, background: !board ? "#efefed" : undefined, fontSize: 13 }}>Tabla</span>
                <span style={{ padding: "3px 10px", borderRadius: 6, background: board ? "#efefed" : undefined, fontSize: 13, fontWeight: board ? 700 : 400, ...pop(inn(t, 15500, 400)) }}>Tablero · por Estado</span>
              </div>
              {!board ? (
                <div style={{ border: "1px solid #e9e9e7", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ display: "flex", background: "#fafaf9", fontSize: 12.5, color: "#6c6880", fontWeight: 600 }}>
                    <span style={{ width: 240, padding: "8px 10px" }}>Aa Nombre</span>
                    {props.map((p) =>
                      t > p.at ? (
                        <span key={p.k} style={{ width: 150, padding: "8px 10px", borderLeft: "1px solid #e9e9e7", ...rise(inn(t, p.at, 300), 6) }}>
                          {p.icon} {p.k}
                        </span>
                      ) : null,
                    )}
                    <span style={{ padding: "8px 10px", color: "#b0afab" }}>＋</span>
                  </div>
                  {TASKS.slice(0, 4).map((x, i) => (
                    <div key={x.k} style={{ display: "flex", borderTop: "1px solid #e9e9e7", fontSize: 13, ...rise(inn(t, 7400 + i * 300, 300), 6) }}>
                      <span style={{ width: 240, padding: "9px 10px", fontWeight: 600 }}>{x.k}</span>
                      {t > props[0].at + 400 && <span style={{ width: 150, padding: "9px 10px", borderLeft: "1px solid #e9e9e7" }}><i style={{ fontStyle: "normal", padding: "2px 8px", borderRadius: 999, background: `${COL_TONE[x.col]}22`, color: COL_TONE[x.col], fontWeight: 700, fontSize: 12 }}>{COLS[x.col]}</i></span>}
                      {t > props[1].at + 400 && <span style={{ width: 150, padding: "9px 10px", borderLeft: "1px solid #e9e9e7", display: "flex", alignItems: "center", gap: 6 }}><Avatar name={x.who} color={who(x.who).color} size={18} />{x.who}</span>}
                      {t > props[2].at + 400 && <span style={{ width: 150, padding: "9px 10px", borderLeft: "1px solid #e9e9e7" }}>{x.due}</span>}
                      {t > props[3].at + 400 && <span style={{ width: 150, padding: "9px 10px", borderLeft: "1px solid #e9e9e7" }}>{x.k.includes("Japón") ? "Japón" : x.k.includes("Newsletter") ? "Marketing" : "Islandia"}</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <Board t={t} tasks={TASKS} appear={15800} colW={250} />
              )}
            </div>
          )}
        </PagesShell>
      </AppWindow>
      <Keys t={t} at={6400} label="↵" x={640} y={640} />
      <Cursor
        t={t}
        path={[
          [8400, [900, 600]],
          [9000, [1000, 196]],
          [15000, [1000, 196]],
          [15400, [560, 150]],
          [18000, [700, 400]],
        ]}
        clicks={[9100, 10500, 11900, 13300, 15500]}
        hidden={t < 8400 || t > 19000}
      />
    </div>
  );
}

// ── 07 · Responsables y «Mis tareas» ──────────────────────
function Responsables({ t }: SceneProps) {
  const pick = t > 2600;
  const date = t > 6200;
  const mine = t > 10500;
  const filtered = TASKS.map((x, i) => ({ x, keep: x.who === "Camila", i }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="notion.so" style={{}}>
        <PagesShell crumb="Ruta Norte / Tareas" active="Tareas">
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
            <b style={{ fontSize: 22 }}>Tareas</b>
            <span style={{ padding: "3px 10px", borderRadius: 6, background: !mine ? "#efefed" : undefined, fontSize: 13 }}>Tablero</span>
            {t > 9500 && <span style={{ padding: "3px 10px", borderRadius: 6, background: mine ? "#efefed" : undefined, fontSize: 13, fontWeight: 700, ...pop(inn(t, 9500, 400)) }}>Mis tareas</span>}
            {mine && <span style={{ padding: "3px 10px", borderRadius: 999, background: "#eef0ff", color: "#3f4ab8", fontSize: 12, fontWeight: 700, ...pop(inn(t, 10500, 400)) }}>Responsable: yo</span>}
          </div>
          {!mine ? (
            <Board t={t} tasks={TASKS} colW={230} />
          ) : (
            <div style={{ display: "grid", gap: 8, maxWidth: 520 }}>
              {filtered.map(({ x, keep, i }) => {
                const out = keep ? 0 : prog(t, 11000 + i * 150, 11800 + i * 150);
                if (out >= 1) return null;
                return <TaskCard key={x.k} task={x} style={{ opacity: 1 - out, transform: `translateX(${out * -40}px)` }} hl={keep && t > 12400} />;
              })}
              {t > 12400 && <small style={{ color: "#6c6880" }}>Vista de Camila: sólo lo suyo.</small>}
            </div>
          )}
        </PagesShell>
      </AppWindow>
      {!mine && (
        <div style={{ position: "absolute", left: 700, top: 140, width: 360, padding: "18px 20px", borderRadius: 14, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.2)", display: "grid", gap: 12, zIndex: 5, ...rise(inn(t, 800, 500), 14) }}>
          <b style={{ fontSize: 17 }}>Propuesta ruta Islandia</b>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 8, alignItems: "center", fontSize: 14 }}>
            <span style={{ color: "#6c6880" }}>◉ Responsable</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 8px", borderRadius: 6, background: pick ? undefined : "#efefed" }}>
              {pick ? (
                <>
                  <Avatar name="Camila" color={who("Camila").color} size={20} /> Camila
                </>
              ) : (
                <span style={{ color: "#8a8597" }}>Vacío</span>
              )}
            </span>
            <span style={{ color: "#6c6880" }}>▦ Fecha límite</span>
            <span style={{ padding: "4px 8px", borderRadius: 6, background: date ? undefined : "#efefed", color: date ? INK : "#8a8597" }}>{date ? "12 dic. 2026" : "Vacío"}</span>
          </div>
          <div className="axr-vs__rule" style={{ position: "static", maxWidth: "none", boxShadow: "none", fontSize: 15, ...rise(inn(t, 600, 400)) }}>
            <b>La regla</b>
            {t < 5500 ? "Una sola persona. Si son dos, no es de nadie." : "Sin fecha, es un deseo."}
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [1400, [1100, 500]],
          [2400, [880, 222]],
          [5800, [880, 222]],
          [6100, [880, 258]],
          [9000, [880, 258]],
          [9500, [470, 128]],
          [13000, [640, 400]],
        ]}
        clicks={[2500, 6200, 9600]}
      />
      <Turn t={t} at={15500} min={9} />
    </div>
  );
}

// ── 08 · El manual ────────────────────────────────────────
function Zonas({ t, at, compact }: { t: number; at: number; compact?: boolean }) {
  // Jornada 9–18 local, en hora de Madrid.
  const rows = [
    { k: "Madrid", from: 9, to: 18 },
    { k: "Lisboa", from: 10, to: 19 },
    { k: "Bogotá", from: 15, to: 24 },
    { k: "Ciudad de México", from: 16, to: 25 },
  ];
  const x = (h: number) => (h - 8) * (compact ? 22 : 26);
  const band = inn(t, at + 1600, 500);
  return (
    <div style={{ position: "relative", display: "grid", gap: 8 }}>
      {rows.map((r, i) => (
        <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: compact ? 120 : 140, fontSize: 13, fontWeight: 600 }}>{r.k}</span>
          <div style={{ position: "relative", width: x(26), height: 16, borderRadius: 6, background: "#f1f0ee" }}>
            <i style={{ position: "absolute", left: x(r.from), top: 0, bottom: 0, width: (x(r.to) - x(r.from)) * ease.out(prog(t, at + i * 250, at + 800 + i * 250)), borderRadius: 6, background: "#b9b5cf" }} />
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: (compact ? 130 : 150) + x(16), top: -8, width: x(18) - x(16), bottom: -8, borderRadius: 8, background: `rgba(217,119,6,${0.25 * band})`, border: `2px solid rgba(217,119,6,${band})` }} />
      <small style={{ marginLeft: compact ? 130 : 150, color: AMBER, fontWeight: 800, opacity: band }}>Solape: 16:00–18:00 (hora de Madrid)</small>
    </div>
  );
}

function Documentacion({ t }: SceneProps) {
  const sections = [
    { h: "Dónde va cada cosa", b: "Conversación en Slack. Tareas, documentos y decisiones en Notion.", at: 10000 },
    { h: "Canales", b: "#anuncios · #general · #proy-… · #ayuda · #cafe", at: 11800 },
    { h: "Ausencias", b: "Se avisan en #general y se apuntan en el calendario del equipo.", at: 13400 },
  ];
  const asked = Math.round(track(t, [
    [15500, 3],
    [17500, 0],
  ]));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={900} h={580} url="notion.so" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Cómo trabajamos" active="Cómo trabajamos">
          <PageTitle>{typed("Cómo trabajamos", t, 600, 20)}</PageTitle>
          <b style={{ fontSize: 18, display: "block", marginBottom: 10, ...rise(inn(t, 5000, 400), 6) }}>Horario y solape</b>
          {t > 5000 && <Zonas t={t} at={5400} compact />}
          {sections.map((s) => (
            <div key={s.h} style={{ marginTop: 14, ...rise(inn(t, s.at, 400), 8) }}>
              <b style={{ fontSize: 17 }}>{s.h}</b>
              <div style={{ color: "#37352f", fontSize: 14, marginTop: 2 }}>{typed(s.b, t, s.at + 300, 60)}</div>
            </div>
          ))}
        </PagesShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 990, top: 140, width: 240, padding: "20px 22px", borderRadius: 20, background: INK, color: "#fff", display: "grid", gap: 6, ...rise(inn(t, 15500, 500), 20) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Preguntas repetidas</small>
        <b style={{ fontSize: 54, lineHeight: 1 }}>{asked}</b>
        <span style={{ color: "#d4cffa" }}>a la semana. Se responden aquí una vez.</span>
      </div>
    </div>
  );
}

// ── 09 · Reuniones ────────────────────────────────────────
function Reuniones({ t }: SceneProps) {
  const agenda = ["Estado de la ruta Islandia", "Campaña de enero"];
  const decisions = ["Lanzamos Islandia en febrero"];
  const action = "Pedir presupuesto a dos guías locales · João · 16 dic.";
  const fly = ease.inOut(prog(t, 11500, 13300));
  const landed = t > 13300;
  const newTask: Task = { k: "Presupuesto guías locales", who: "João", due: "16 dic.", col: 0 };
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={720} h={580} url="notion.so" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Reuniones / Semanal · 9 dic." active="Reuniones">
          <PageTitle>Semanal · 9 dic.</PageTitle>
          <small style={{ color: "#6c6880" }}>Plantilla «Reunión» · 30 min · lunes 16:00 (Madrid)</small>
          {[
            { h: "Agenda · antes", items: agenda, at: 5000 },
            { h: "Decisiones", items: decisions, at: 7500 },
          ].map((s) => (
            <div key={s.h} style={{ marginTop: 14, ...rise(inn(t, s.at, 400), 8) }}>
              <b style={{ fontSize: 16 }}>{s.h}</b>
              {s.items.map((it, i) => (
                <div key={it} style={{ marginTop: 4, fontSize: 14, opacity: inn(t, s.at + 400 + i * 400, 300) }}>
                  {i + 1}. {it}
                </div>
              ))}
            </div>
          ))}
          <div style={{ marginTop: 14, ...rise(inn(t, 10500, 400), 8) }}>
            <b style={{ fontSize: 16 }}>Acciones</b>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, padding: "6px 8px", borderRadius: 8, background: t > 11200 && t < 13600 ? "#fff4dc" : undefined, fontSize: 14 }}>
              <span style={{ width: 16, height: 16, border: "1.5px solid #8a8597", borderRadius: 3 }} />
              {typed(action, t, 10700, 60)}
            </div>
          </div>
          {t > 16000 && (
            <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, background: "#eef0ff", color: "#3f4ab8", fontWeight: 700, fontSize: 13, ...pop(inn(t, 16000, 400)) }}>
              <Avatar name="Diego" color={who("Diego").color} size={18} /> Diego la ha leído · 2 min
            </div>
          )}
        </PagesShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 800, top: 80, width: 430, padding: "18px 20px", borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", ...rise(inn(t, 10800, 500), 20) }}>
        <b style={{ display: "block", marginBottom: 10 }}>Tareas · Por hacer</b>
        <div style={{ display: "grid", gap: 8 }}>
          {landed && <TaskCard task={newTask} hl style={pop(inn(t, 13300, 400))} />}
          {TASKS.filter((x) => x.col === 0).map((x) => (
            <TaskCard key={x.k} task={x} />
          ))}
        </div>
      </div>
      {fly > 0 && fly < 1 && (
        <div style={{ position: "absolute", left: 170 + fly * 650, top: 430 - fly * 300 - Math.sin(fly * Math.PI) * 60, padding: "6px 12px", borderRadius: 8, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 13, zIndex: 20 }}>Presupuesto guías locales</div>
      )}
      <Toast t={t} at={13400} until={15800} x={820} y={40} tone="ok">
        ✓ Acción convertida en tarea
      </Toast>
      <Turn t={t} at={19500} min={9} />
    </div>
  );
}

// ── 10 · Objetivos ────────────────────────────────────────
function Objetivos({ t }: SceneProps) {
  const objs = [
    { k: "Lanzar la ruta Islandia", who: "Camila", tasks: ["Propuesta ruta Islandia", "Contrato hotel Reikiavik", "Presupuesto guías locales"], p: 0.4 },
    { k: "20 clientes nuevos en el trimestre", who: "Sara", tasks: ["Newsletter de enero", "Itinerario Japón · v2"], p: 0.65 },
    { k: "Manual de proveedores", who: "Iker", tasks: ["Revisar seguros de viaje"], p: 0.2 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={580} url="notion.so" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Objetivos" active="Objetivos">
          <PageTitle>Objetivos · T1</PageTitle>
          <div style={{ border: "1px solid #e9e9e7", borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "250px 130px 1fr 200px", background: "#fafaf9", fontSize: 12.5, color: "#6c6880", fontWeight: 600 }}>
              <span style={{ padding: "8px 10px" }}>Aa Objetivo</span>
              <span style={{ padding: "8px 10px", borderLeft: "1px solid #e9e9e7" }}>◉ Responsable</span>
              <span style={{ padding: "8px 10px", borderLeft: "1px solid #e9e9e7", opacity: inn(t, 9000, 300) }}>↗ Tareas (relación)</span>
              <span style={{ padding: "8px 10px", borderLeft: "1px solid #e9e9e7", opacity: inn(t, 13000, 300) }}>Σ Progreso (rollup)</span>
            </div>
            {objs.map((o, i) => (
              <div key={o.k} style={{ display: "grid", gridTemplateColumns: "250px 130px 1fr 200px", borderTop: "1px solid #e9e9e7", fontSize: 13, ...rise(inn(t, 3800 + i * 500, 400), 8) }}>
                <span style={{ padding: "12px 10px", fontWeight: 700 }}>{o.k}</span>
                <span style={{ padding: "12px 10px", borderLeft: "1px solid #e9e9e7", display: "flex", alignItems: "center", gap: 6 }}>
                  <Avatar name={o.who} color={who(o.who).color} size={18} /> {o.who}
                </span>
                <span style={{ padding: "10px 10px", borderLeft: "1px solid #e9e9e7", display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {o.tasks.map((k, j) =>
                    t > 9400 + i * 500 + j * 250 ? (
                      <i key={k} style={{ fontStyle: "normal", padding: "2px 8px", borderRadius: 6, background: "#f1f0ee", fontSize: 12, ...pop(inn(t, 9400 + i * 500 + j * 250, 300)) }}>
                        ↗ {k}
                      </i>
                    ) : null,
                  )}
                </span>
                <span style={{ padding: "12px 10px", borderLeft: "1px solid #e9e9e7", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ flex: 1, height: 8, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${o.p * 100 * ease.out(prog(t, 13400 + i * 400, 15000 + i * 400))}%`, background: TEAL }} />
                  </span>
                  <b style={{ width: 40, textAlign: "right", opacity: inn(t, 13400 + i * 400, 300) }}>{Math.round(o.p * 100 * ease.out(prog(t, 13400 + i * 400, 15000 + i * 400)))} %</b>
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, padding: "12px 16px", borderRadius: 10, background: "#f7f7f5", fontSize: 13.5, color: "#55546a", ...rise(inn(t, 13200, 400), 8) }}>
            Rollup → Tareas → Estado → porcentaje en «Hecho». Nadie actualiza el progreso a mano.
          </div>
        </PagesShell>
      </AppWindow>
      <Turn t={t} at={18000} min={6} />
    </div>
  );
}

// ── 11 · Canales de Slack ─────────────────────────────────
function SlackCanales({ t }: SceneProps) {
  const at = [4500, 5600, 10500, 11300, 7400, 8600];
  const shown = CHANNELS.filter((_, i) => t > at[i]);
  const order = CHANNELS.filter((c) => shown.includes(c));
  const pinned = t > 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={160} y={36} w={960} h={580} url="slack.com · Ruta Norte" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell channels={order.length ? order : ["general"]} active="general">
          {pinned ? (
            <>
              <div style={{ padding: "8px 12px", borderRadius: 8, background: "#fff8e6", color: "#8a5300", fontSize: 13, fontWeight: 700, ...rise(inn(t, 15000, 300), 6) }}>Fijado en este canal</div>
              <Msg name="Ana" color={who("Ana").color} time="10:02" style={rise(inn(t, 15200, 400), 8)}>
                Todo el sistema está aquí. Empezad siempre por esta página.
                <div style={{ marginTop: 8, display: "flex", gap: 12, padding: "12px 14px", borderRadius: 10, border: "1px solid #e5e5ea", borderLeft: `4px solid ${INK}`, maxWidth: 420 }}>
                  <PagesGlyph size={30} />
                  <span style={{ display: "grid" }}>
                    <b>Ruta Norte OS</b>
                    <small style={{ color: "#6c6880" }}>Tareas · Cómo trabajamos · Reuniones · Objetivos</small>
                  </span>
                </div>
              </Msg>
            </>
          ) : (
            <div style={{ color: "#8a8597", marginTop: 120, textAlign: "center" }}>Este es el principio del canal #general.</div>
          )}
        </ChatShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 160, top: 610, display: "flex", gap: 10, ...rise(inn(t, 10500, 400)) }}>
        {["anuncios", "general", "proy-…", "ayuda", "cafe"].map((c) => (
          <span key={c} style={{ padding: "4px 10px", borderRadius: 999, background: c.startsWith("proy") ? "#ffb547" : "#fff", fontWeight: 700, fontSize: 13, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>
            #{c}
          </span>
        ))}
      </div>
      <div className="axr-vs__rule" style={{ left: 840, bottom: 330, maxWidth: 300, ...rise(inn(t, 11000, 400)), opacity: t > 14600 ? 0 : 1 }}>
        <b>Mismo prefijo</b>
        proy-islandia, proy-japon: se encuentran escribiendo «proy».
      </div>
    </div>
  );
}

// ── 12 · Rituales ─────────────────────────────────────────
function Rituales({ t }: SceneProps) {
  const cmd = '/remind #general "Actualización semanal: qué hice, qué haré, qué me bloquea." every Monday at 9am';
  const sent = t > 14200;
  const replies = [
    { n: "Camila", txt: "Hice: propuesta Islandia. Haré: precios. Bloqueo: ninguno." },
    { n: "João", txt: "Hice: hotel Reikiavik. Haré: guías locales. Bloqueo: espero respuesta." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 40, top: 60, width: 580, padding: "22px 24px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Jornadas 9–18 locales, en hora de Madrid</span>
        <div style={{ marginTop: 16 }}>
          <Zonas t={t} at={800} compact />
        </div>
        <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 12, background: "#fff4dc", fontSize: 15, fontWeight: 600, ...rise(inn(t, 5000, 400), 8) }}>
          Una sola reunión síncrona: lunes 16:00 (Madrid). El resto, asíncrono.
        </div>
      </div>
      <AppWindow x={650} y={40} w={590} h={560} url="slack.com · Ruta Norte" style={rise(inn(t, 9800, 600), 30)}>
        <ChatShell channels={CHANNELS} active="general">
          {sent && (
            <>
              <Msg name="Recordatorio" color="#8a8597" time="lun 9:00" style={rise(inn(t, 14400, 400), 8)}>
                <b>Actualización semanal:</b> qué hice, qué haré, qué me bloquea. Responde en el hilo.
              </Msg>
              <div style={{ marginLeft: 42, paddingLeft: 12, borderLeft: "2px solid #e5e5ea", display: "grid", gap: 10 }}>
                {replies.map((r, i) => (
                  <Msg key={r.n} name={r.n} color={who(r.n).color} time={`lun 9:${12 + i * 9}`} style={rise(inn(t, 16000 + i * 900, 400), 8)}>
                    <span style={{ fontSize: 13 }}>{r.txt}</span>
                  </Msg>
                ))}
              </div>
            </>
          )}
          <div style={{ position: "absolute", left: 218, right: 18, bottom: 18, padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${t > 11000 && !sent ? "#4b45a0" : "#e1e1e8"}`, fontSize: 12.5, fontFamily: "var(--axr-code, monospace)", minHeight: 20 }}>
            {!sent && t > 11000 ? (
              <>
                {typed(cmd, t, 11100, 34)}
                <Caret t={t} color="#4b45a0" />
              </>
            ) : (
              <span style={{ color: "#8a8597", fontFamily: "inherit" }}>Enviar mensaje a #general</span>
            )}
          </div>
        </ChatShell>
      </AppWindow>
      <Toast t={t} at={14000} until={15800} x={760} y={20} tone="ok">
        ✓ Recordatorio programado · cada lunes
      </Toast>
      <Turn t={t} at={18500} min={6} />
    </div>
  );
}

// ── 13 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Decidir en Slack", bad: "«Lo hablamos en el chat»", good: "Apuntado en Notion", fix: "Se habla; queda" },
    { at: 8000, title: "Demasiados canales", bad: "30 canales", good: "6 canales", fix: "Pocos y con prefijo" },
    { at: 12500, title: "Tareas huérfanas", bad: "Sin dueño ni fecha", good: "1 persona · 1 fecha", fix: "Propiedades obligatorias" },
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
        Tu sistema ya lo evita.
      </div>
    </div>
  );
}

// ── 14 · Una semana de prueba ─────────────────────────────
function Prueba({ t }: SceneProps) {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const day = t < 9000 ? 0 : t < 14500 ? 1 : 3;
  const taskIn = t > 10200;
  const done = t > 15200;
  const prog1 = t > 17000 ? 0.4 + 0.2 * ease.out(prog(t, 17000, 18600)) : 0.4;
  const task: Task = { k: "Presupuesto guías locales", who: "João", due: "16 dic.", col: done ? 2 : 0 };
  const moveX = done ? ease.inOut(prog(t, 14600, 15400)) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, right: 60, top: 30, display: "flex", gap: 10 }}>
        {days.map((d, i) => (
          <span key={d} style={{ flex: 1, padding: "10px 0", textAlign: "center", borderRadius: 12, background: i === day ? INK : "#fff", color: i === day ? "#fff" : INK, fontWeight: 800, boxShadow: "0 6px 16px rgba(0,0,0,.06)", transition: "background .3s" }}>
            {d}
          </span>
        ))}
      </div>
      <AppWindow x={60} y={100} w={470} h={500} url="slack.com · Ruta Norte" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell channels={["anuncios", "general", "proy-islandia"]} active="general">
          <Msg name="Recordatorio" color="#8a8597" time="lun 9:00" style={rise(inn(t, 3500, 400), 8)}>
            Actualización semanal: responde en el hilo.
          </Msg>
          <div style={{ marginLeft: 42, display: "flex", gap: 4, alignItems: "center", ...rise(inn(t, 5000, 400), 6) }}>
            {TEAM.map((p, i) => (
              <span key={p.name} style={{ opacity: inn(t, 5000 + i * 350, 300) }}>
                <Avatar name={p.name} color={p.color} size={22} />
              </span>
            ))}
            <small style={{ color: "#4b45a0", fontWeight: 700, marginLeft: 6, opacity: inn(t, 7200, 300) }}>6 respuestas</small>
          </div>
        </ChatShell>
      </AppWindow>
      <AppWindow x={560} y={100} w={660} h={500} url="notion.so · Tareas" style={rise(inn(t, 300, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Tareas" active="Tareas">
          <div style={{ display: "flex", gap: 14 }}>
            {[0, 2].map((ci) => (
              <div key={ci} style={{ width: 200, display: "grid", alignContent: "start", gap: 8, minHeight: 200 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700 }}>
                  <i style={{ width: 8, height: 8, borderRadius: "50%", background: COL_TONE[ci] }} />
                  {COLS[ci]}
                </span>
                {TASKS.filter((x) => x.col === ci)
                  .slice(0, 1)
                  .map((x) => (
                    <TaskCard key={x.k} task={x} />
                  ))}
              </div>
            ))}
          </div>
          {taskIn && (
            <div style={{ position: "absolute", left: 54 + moveX * 214, top: 140, width: 200, ...pop(inn(t, 10200, 400)) }}>
              <TaskCard task={task} hl />
            </div>
          )}
          <div style={{ marginTop: 20, padding: "12px 14px", borderRadius: 10, border: "1px solid #e9e9e7", display: "grid", gap: 8 }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <b>Objetivo · Lanzar la ruta Islandia</b>
              <b style={{ color: t > 17000 ? TEAL : INK }}>{Math.round(prog1 * 100)} %</b>
            </span>
            <span style={{ height: 10, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
              <i style={{ display: "block", height: "100%", width: `${prog1 * 100}%`, background: TEAL }} />
            </span>
          </div>
        </PagesShell>
      </AppWindow>
      <Toast t={t} at={9400} until={12600} x={600} y={620}>
        De la nota de la reunión del lunes → tarea con responsable
      </Toast>
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "grid", justifyItems: "center" }}>
        <span style={{ padding: "10px 22px", borderRadius: 999, background: TEAL, color: "#fff", fontWeight: 800, fontSize: 18, ...pop(inn(t, 19500, 500)) }}>✓ El sistema funciona</span>
      </div>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu workspace en Notion y Slack, funcionando" },
    { n: "02", k: "Plantilla", v: "Mapa, propiedades, manual, reuniones y ritual" },
    { n: "03", k: "Checklist", v: "Tareas, objetivos, canales y semana de prueba" },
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
          <b>Contrata talento internacional sin abrir una oficina →</b>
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
  mapa: Mapa,
  "notion-tareas": NotionTareas,
  responsables: Responsables,
  documentacion: Documentacion,
  reuniones: Reuniones,
  objetivos: Objetivos,
  "slack-canales": SlackCanales,
  rituales: Rituales,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
