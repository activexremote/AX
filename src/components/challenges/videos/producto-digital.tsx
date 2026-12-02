"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import {
  Camera,
  Caret,
  Cursor,
  Spot,
  ease,
  inn,
  pop,
  prog,
  rise,
  track,
  typed,
  typingDone,
  window_,
} from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { CONTENIDO_GUMROAD, DESCRIPCION_EJEMPLO, ESTRUCTURA, PROMESA_EJEMPLO, PROMESA_FRASE } from "@/lib/challenges/videos/producto-digital";

// ══════════════════════════════════════════════════════════
//  Challenge 04 · Crea tu primer producto digital en 45 minutos
//  Las 17 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/producto-digital.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Notion, Canva y Gumroad se dibujan con nuestro propio trazo: la
//  distribución y los nombres de los botones, nunca sus logotipos.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const TEAL = "#0f5c55";
const CREAM = "#fff7e6";
const AMBER = "#ffb547";
const PINK = "#ff90e8";
const N_TEXT = "#37352f";
const N_GREY = "#787774";
const CANVA_A = "#00c4cc";
const CANVA_B = "#7d2ae8";

// ── Iconos propios (no logotipos) ─────────────────────────
type Tool = "notion" | "canva" | "gumroad";

function Glyph({ tool, size = 40 }: { tool: Tool; size?: number }) {
  if (tool === "notion") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
        <rect x="7" y="4" width="26" height="32" rx="4" fill="#fff" stroke="#2f2f2f" strokeWidth="2.4" />
        <path d="M13 13h14M13 19h14M13 25h9" stroke="#2f2f2f" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (tool === "canva") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
        <defs>
          <linearGradient id="producto-digital-canva" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={CANVA_A} />
            <stop offset="1" stopColor={CANVA_B} />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="34" height="34" rx="11" fill="url(#producto-digital-canva)" />
        <path d="M12 27c3-9 9-14 15-12" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="28" cy="14" r="3" fill="#fff" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M5 21 L20 6 H34 V20 L19 35 Z" fill={PINK} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="27" cy="13" r="3" fill="#fff" stroke={INK} strokeWidth="2" />
    </svg>
  );
}

// ── Datos del ejemplo (inventados) ────────────────────────
const ROWS = [
  { tarea: "Propuesta de rediseño", cliente: "Estudio Nube", dia: "Lun", estado: "Hecho", horas: 3 },
  { tarea: "Reunión semanal", cliente: "Ferro & Co", dia: "Lun", estado: "Hecho", horas: 1 },
  { tarea: "Landing de verano", cliente: "Estudio Nube", dia: "Mar", estado: "En curso", horas: 4 },
  { tarea: "Facturas del mes", cliente: "Interno", dia: "Mié", estado: "Pendiente", horas: 1.5 },
  { tarea: "Newsletter", cliente: "Ferro & Co", dia: "Jue", estado: "Pendiente", horas: 2 },
  { tarea: "Revisión de métricas", cliente: "Kiosco Verde", dia: "Vie", estado: "Pendiente", horas: 2.5 },
] as const;
const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie"] as const;
const STATE_COLOR: Record<string, string> = { Hecho: "#dbeddb", "En curso": "#fdecc8", Pendiente: "#e3e2e0" };
const CLIENT_COLOR: Record<string, string> = { "Estudio Nube": "#d3e5ef", "Ferro & Co": "#e8deee", Interno: "#eee0da", "Kiosco Verde": "#dbeddb" };

const fmtH = (h: number) => `${h.toLocaleString("es-ES", { maximumFractionDigits: 1 })} h`;

// ── La portada y la galería (lo que se diseña en Canva) ───
function BoardMock({ x, y, w, h, p = 1 }: { x: number; y: number; w: number; h: number; p?: number }) {
  const cw = (w - 24) / 5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={p}>
      <rect width={w} height={h} rx="10" fill="#fff" />
      <rect width={w} height="18" rx="10" fill="#f1f1ef" />
      <circle cx="10" cy="9" r="3" fill="#e46a5e" />
      <circle cx="20" cy="9" r="3" fill="#eec25a" />
      <circle cx="30" cy="9" r="3" fill="#6cc070" />
      {DAYS.map((d, i) => (
        <g key={d} transform={`translate(${12 + i * cw} 28)`}>
          <text x="2" y="10" fontSize="10" fontWeight="700" fill={N_GREY}>
            {d}
          </text>
          {ROWS.filter((r) => r.dia === d).map((r, k) => (
            <rect key={r.tarea} x="0" y={18 + k * 30} width={cw - 6} height="24" rx="4" fill={STATE_COLOR[r.estado]} />
          ))}
        </g>
      ))}
    </g>
  );
}

type CoverVariant = "portada" | "semana" | "horas" | "pasos" | "mini";

function Cover({
  variant = "portada",
  bg = 1,
  title = "Semana Remota",
  sub = ["Planifica tu semana de freelance", "en 15 minutos."],
  mock = 1,
}: {
  variant?: CoverVariant;
  bg?: number;
  title?: string;
  sub?: readonly string[];
  mock?: number;
}) {
  const square = variant === "mini";
  const vb = square ? "0 0 360 360" : "0 0 640 360";
  const fill = bg > 0 ? TEAL : "#fff";
  const txt = bg > 0.5 ? "#fff" : INK;
  return (
    <svg viewBox={vb} width="100%" style={{ display: "block" }} aria-hidden>
      <rect width={square ? 360 : 640} height="360" fill="#fff" />
      <rect width={square ? 360 : 640} height="360" fill={fill} opacity={bg} />
      {variant === "portada" && (
        <>
          <circle cx="600" cy="20" r="110" fill={AMBER} opacity={0.18 * bg} />
          <text x="36" y="80" fontSize="13" fontWeight="800" letterSpacing="2.5" fill={AMBER} opacity={bg}>
            PLANTILLA DE NOTION
          </text>
          <text x="36" y="138" fontSize="44" fontWeight="800" letterSpacing="-1.5" fill={txt}>
            {title}
          </text>
          {sub.map((s, i) => (
            <text key={i} x="36" y={180 + i * 26} fontSize="19" fontWeight="500" fill={bg > 0.5 ? CREAM : "#5a5568"}>
              {s}
            </text>
          ))}
          <rect x="36" y="250" width="148" height="34" rx="17" fill={AMBER} opacity={bg} />
          <text x="110" y="272" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} opacity={bg}>
            Lista para duplicar
          </text>
          <g transform={`translate(${(1 - mock) * 90} 0) rotate(${-4 + mock * 4} 470 200)`}>
            <BoardMock x={330} y={92} w={280} h={196} p={mock} />
          </g>
        </>
      )}
      {variant === "semana" && (
        <>
          <text x="36" y="62" fontSize="28" fontWeight="800" fill="#fff" letterSpacing="-0.8">
            La semana, de un vistazo
          </text>
          <BoardMock x={36} y={88} w={568} h={240} />
        </>
      )}
      {variant === "horas" && (
        <>
          <text x="36" y="62" fontSize="28" fontWeight="800" fill="#fff" letterSpacing="-0.8">
            Las horas de cada cliente
          </text>
          {[
            ["Estudio Nube", 7],
            ["Ferro & Co", 3],
            ["Kiosco Verde", 2.5],
            ["Interno", 1.5],
          ].map(([c, h], i) => (
            <g key={String(c)} transform={`translate(36 ${100 + i * 54})`}>
              <text y="22" fontSize="16" fontWeight="600" fill={CREAM}>
                {c}
              </text>
              <rect x="150" y="4" width={(Number(h) / 7) * 360} height="26" rx="6" fill={AMBER} />
              <text x={160 + (Number(h) / 7) * 360} y="23" fontSize="15" fontWeight="800" fill="#fff">
                {fmtH(Number(h))}
              </text>
            </g>
          ))}
        </>
      )}
      {variant === "pasos" && (
        <>
          <text x="36" y="62" fontSize="28" fontWeight="800" fill="#fff" letterSpacing="-0.8">
            Empieza en 3 pasos
          </text>
          {["Duplica", "Borra el ejemplo", "Planifica el lunes"].map((s, i) => (
            <g key={s} transform={`translate(${36 + i * 196} 110)`}>
              <rect width="176" height="190" rx="16" fill="#fff" opacity=".1" />
              <circle cx="40" cy="48" r="24" fill={AMBER} />
              <text x="40" y="57" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>
                {i + 1}
              </text>
              <text x="18" y="120" fontSize="18" fontWeight="700" fill="#fff">
                {s}
              </text>
            </g>
          ))}
        </>
      )}
      {variant === "mini" && (
        <>
          <text x="180" y="96" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2.5" fill={AMBER}>
            NOTION
          </text>
          <text x="180" y="146" textAnchor="middle" fontSize="40" fontWeight="800" letterSpacing="-1.5" fill="#fff">
            Semana
          </text>
          <text x="180" y="190" textAnchor="middle" fontSize="40" fontWeight="800" letterSpacing="-1.5" fill="#fff">
            Remota
          </text>
          <BoardMock x={70} y={218} w={220} h={110} />
        </>
      )}
    </svg>
  );
}

// ── Gumroad: la página pública del producto ───────────────
function GumPage({ mobile, scroll = 0, faq = 0, desc = 4 }: { mobile?: boolean; scroll?: number; faq?: number; desc?: number }) {
  const pad = mobile ? 12 : 22;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f4f4f0", overflow: "hidden", color: INK }}>
      <div style={{ transform: `translateY(${-scroll}px)`, padding: pad }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 13, marginBottom: 12 }}>
          <span style={{ width: 24, height: 24, borderRadius: "50%", background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontSize: 10 }}>AF</span>
          Alex Ferrer
        </div>
        <div style={{ border: `2px solid ${INK}`, borderRadius: 8, overflow: "hidden", background: "#fff" }}>
          <Cover />
          <div style={{ display: mobile ? "block" : "flex", borderTop: `2px solid ${INK}` }}>
            <div style={{ flex: 1, padding: mobile ? 12 : 18 }}>
              <div style={{ fontSize: mobile ? 20 : 26, fontWeight: 800, letterSpacing: "-0.02em" }}>Semana Remota</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0" }}>
                <span style={{ padding: "4px 12px", background: PINK, border: `2px solid ${INK}`, fontWeight: 800, clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)", paddingRight: 20 }}>19 €</span>
                <span style={{ fontSize: 12, color: "#555" }}>Plantilla de Notion</span>
              </div>
              {DESCRIPCION_EJEMPLO.slice(0, desc).map((l, i) => (
                <p key={l} style={{ margin: "0 0 6px", fontSize: i === 0 ? 14 : 12, fontWeight: i === 0 ? 700 : 400, color: i === 0 ? INK : "#444", lineHeight: 1.4 }}>
                  {l}
                </p>
              ))}
            </div>
            <div style={{ width: mobile ? "auto" : 210, padding: mobile ? "0 12px 14px" : 18, borderLeft: mobile ? 0 : `2px solid ${INK}` }}>
              <div style={{ padding: "11px 0", textAlign: "center", background: PINK, border: `2px solid ${INK}`, borderRadius: 6, fontWeight: 800, fontSize: 14 }}>Lo quiero</div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#555", lineHeight: 1.5 }}>Entrega inmediata por correo · Funciona con el plan gratuito de Notion</div>
            </div>
          </div>
          {faq > 0 && (
            <div style={{ borderTop: `2px solid ${INK}`, padding: mobile ? 12 : 18, opacity: faq }}>
              <b style={{ fontSize: 14 }}>Preguntas frecuentes</b>
              {["¿Qué necesito? Una cuenta de Notion, vale la gratuita.", "¿Hay novedades? Sí, en la sección Soporte.", "¿Y si no me sirve? Escríbeme y lo vemos."].map((q) => (
                <p key={q} style={{ margin: "6px 0 0", fontSize: 12, color: "#444" }}>
                  {q}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Notion ────────────────────────────────────────────────
const sideItem: CSSProperties = { padding: "4px 8px", borderRadius: 5, color: "#5f5e5b", fontSize: 13, whiteSpace: "nowrap" };

function NotionShell({
  pages,
  active,
  crumb,
  share,
  children,
}: {
  pages: readonly string[];
  active?: string;
  crumb: string;
  share?: boolean;
  children: ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: N_TEXT, fontSize: 14 }}>
      <aside style={{ width: 230, background: "#f7f7f5", borderRight: "1px solid #ececea", padding: "14px 10px", display: "grid", alignContent: "start", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", fontWeight: 600, marginBottom: 6 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: "#e3e2de", display: "grid", placeItems: "center", fontSize: 11 }}>A</span>
          Espacio de Alex
        </div>
        <div style={sideItem}>Buscar</div>
        <div style={sideItem}>Inicio</div>
        <div style={{ ...sideItem, fontSize: 11, fontWeight: 600, color: "#91918e", marginTop: 10 }}>Privado</div>
        {pages.map((p) => {
          const sub = p.startsWith("  ");
          const name = p.trim();
          return (
            <div key={p} style={{ ...sideItem, paddingLeft: sub ? 28 : 8, background: name === active ? "#ebebea" : undefined, color: name === active ? N_TEXT : sideItem.color }}>
              {sub ? "" : "› "}
              {name}
            </div>
          );
        })}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ height: 42, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 13, color: N_GREY, gap: 14 }}>
          <span>{crumb}</span>
          <span
            style={{
              marginLeft: "auto",
              padding: "4px 10px",
              borderRadius: 5,
              background: share ? "#e8e8e6" : undefined,
              color: N_TEXT,
              transform: share ? "scale(.94)" : undefined,
            }}
          >
            Compartir
          </span>
          <span>···</span>
        </div>
        <div style={{ position: "relative", padding: "16px 90px" }}>{children}</div>
      </div>
    </div>
  );
}

function NotionTitle({ text, t, caret }: { text: string; t: number; caret?: boolean }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ width: 54, height: 54, borderRadius: 10, background: TEAL, display: "grid", placeItems: "center", marginBottom: 12 }}>
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
          <rect x="4" y="6" width="20" height="18" rx="3" fill="none" stroke="#fff" strokeWidth="2.2" />
          <path d="M4 11h20M10 3v6M18 3v6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", minHeight: 44 }}>
        {text || <span style={{ color: "#d3d1cb" }}>Sin título</span>}
        {caret && <Caret t={t} color={N_TEXT} />}
      </div>
    </div>
  );
}

function SlashMenu({ x, y, q, items, on, o }: { x: number; y: number; q: string; items: string[]; on: number; o: number }) {
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 280, padding: 6, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(15,15,15,.18), 0 0 0 1px rgba(15,15,15,.06)", opacity: o, zIndex: 5 }}>
      <div style={{ padding: "4px 8px", fontSize: 11, color: N_GREY }}>Bloques básicos · «{q}»</div>
      {items.map((it, i) => (
        <div key={it} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 8px", borderRadius: 5, background: i === on ? "#efefed" : undefined, fontSize: 14 }}>
          <span style={{ width: 28, height: 28, borderRadius: 5, border: "1px solid #e3e2de", display: "grid", placeItems: "center", fontSize: 12, color: N_GREY }}>{it[0]}</span>
          {it}
        </div>
      ))}
    </div>
  );
}

// ── Canva ─────────────────────────────────────────────────
function CanvaShell({ panel, panelTitle, children, share }: { panel?: ReactNode; panelTitle?: string; children: ReactNode; share?: boolean }) {
  const rail = ["Diseño", "Elementos", "Texto", "Subidos", "Proyectos"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#f0f1f5", color: INK }}>
      <div style={{ height: 48, display: "flex", alignItems: "center", gap: 16, padding: "0 16px", background: `linear-gradient(90deg, ${CANVA_A}, ${CANVA_B})`, color: "#fff", fontSize: 13, fontWeight: 600 }}>
        <span>Inicio</span>
        <span>Archivo</span>
        <span>Redimensionar</span>
        <span style={{ margin: "0 auto", opacity: 0.9 }}>Semana Remota · Portada · 1280 × 720 px</span>
        <span style={{ padding: "7px 14px", borderRadius: 8, background: share ? "#fff" : "rgba(255,255,255,.22)", color: share ? CANVA_B : "#fff" }}>Compartir</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 72, background: "#18191b", display: "grid", alignContent: "start", gap: 14, paddingTop: 14 }}>
          {rail.map((r) => (
            <div key={r} style={{ display: "grid", justifyItems: "center", gap: 4, color: r === panelTitle ? "#fff" : "#a6a8ad", fontSize: 10 }}>
              <span style={{ width: 26, height: 26, borderRadius: 7, background: r === panelTitle ? CANVA_B : "#2a2b2f" }} />
              {r}
            </div>
          ))}
        </div>
        {panel !== undefined && (
          <div style={{ width: 230, background: "#fff", borderRight: "1px solid #e3e4e8", padding: 14, display: "grid", alignContent: "start", gap: 10, fontSize: 13 }}>
            <b style={{ fontSize: 14 }}>{panelTitle}</b>
            {panel}
          </div>
        )}
        <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

// ── Gumroad (panel) ───────────────────────────────────────
function GumShell({ active, children, top }: { active: string; children: ReactNode; top?: ReactNode }) {
  const nav = ["Home", "Products", "Checkout", "Emails", "Sales", "Analytics", "Payouts", "Settings"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f4f4f0", color: INK }}>
      <aside style={{ width: 180, background: "#000", color: "#fff", display: "grid", alignContent: "start", fontSize: 13 }}>
        <div style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #333" }}>
          <Glyph tool="gumroad" size={22} />
          <b>Tu tienda</b>
        </div>
        {nav.map((n) => (
          <div key={n} style={{ padding: "11px 18px", borderBottom: "1px solid #222", color: n === active ? PINK : "#fff", fontWeight: n === active ? 700 : 400 }}>
            {n}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {top}
        {children}
      </div>
    </div>
  );
}

const gField: CSSProperties = { display: "grid", gap: 6, fontSize: 13, fontWeight: 600 };
const gInput: CSSProperties = { minHeight: 40, padding: "10px 12px", border: `2px solid ${INK}`, borderRadius: 6, background: "#fff", fontWeight: 400, fontSize: 14 };
const gBtn = (press?: boolean, pink = true): CSSProperties => ({
  display: "inline-block",
  padding: "9px 16px",
  border: `2px solid ${INK}`,
  borderRadius: 6,
  background: pink ? PINK : "#fff",
  fontWeight: 700,
  fontSize: 13,
  transform: press ? "scale(.93)" : undefined,
  boxShadow: press ? "none" : `3px 3px 0 ${INK}`,
});

function GumTabs({ on }: { on: string }) {
  return (
    <div style={{ display: "flex", gap: 6, padding: "0 28px", borderBottom: `1px solid #d6d6cf`, height: 44, alignItems: "end" }}>
      {["Product", "Content", "Receipt", "Share"].map((x) => (
        <span key={x} style={{ padding: "8px 14px", borderRadius: "6px 6px 0 0", fontSize: 13, fontWeight: 700, background: x === on ? "#fff" : undefined, border: x === on ? `2px solid ${INK}` : "2px solid transparent", borderBottom: 0 }}>
          {x}
        </span>
      ))}
    </div>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Crea tu primer producto digital en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#producto-digital-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="producto-digital-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b9b2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
        </span>
        <h1>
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
  const scroll = track(t, [
    [0, 0],
    [14000, 0],
    [16000, 170],
  ]);
  const badges = [
    { tool: "notion" as Tool, b: "Plantilla de Notion", s: "5 secciones · duplicable", at: 4500 },
    { tool: "canva" as Tool, b: "Portada y galería", s: "hechas en Canva", at: 9500 },
    { tool: "gumroad" as Tool, b: "Página de venta", s: "cobro y entrega automática", at: 14000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [9500, [640, 360, 1]],
          [10600, [500, 260, 1.3]],
          [13400, [500, 260, 1.3]],
          [14200, [640, 360, 1]],
        ]}
      >
        <AppWindow x={130} y={40} w={780} h={560} url="alexferrer.gumroad.com/l/semana-remota" style={rise(inn(t, 0, 700), 40)}>
          <GumPage scroll={scroll} />
        </AppWindow>
      </Camera>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 960, top: 150 + i * 90, ...pop(inn(t, x.at, 520)) }}>
          <Glyph tool={x.tool} size={30} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "notion" as Tool, name: "Notion", role: "Construir el producto", at: 3500, x: 230 },
    { tool: "canva" as Tool, name: "Canva", role: "Portada y galería", at: 7000, x: 560 },
    { tool: "gumroad" as Tool, name: "Gumroad", role: "Cobrar y entregar", at: 10500, x: 890 },
  ];
  const flow = prog(t, 4000, 11500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M310 380 C 400 300, 500 300, 640 380 S 880 460, 970 380"
          stroke="rgba(185,178,255,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph tool={x.tool} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>{x.tool === "gumroad" ? "Sin cuota mensual" : "Plan gratuito"}</small>
        </div>
      ))}
      <div className="axr-vs__rule" style={{ left: 440, right: "auto", bottom: 150, maxWidth: 400, opacity: window_(t, 12000, 15000) }}>
        <b>Cómo cobra Gumroad</b>
        Sin cuota fija: un porcentaje de cada venta. Si no vendes, no pagas.
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { tool: "notion" as Tool, title: "Notion (plan Free)", detail: "notion.com · regístrate con tu correo", at: 3000 },
    { tool: "canva" as Tool, title: "Canva (gratis)", detail: "canva.com · basta el plan gratuito", at: 6500 },
    { tool: "gumroad" as Tool, title: "Gumroad", detail: "gumroad.com · los datos de cobro, al final", at: 10000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten estas cuentas abiertas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph tool={it.tool} size={34} />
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
          [6200, [392, 268]],
          [6600, [392, 356]],
          [9700, [392, 356]],
          [10100, [392, 444]],
          [13000, [620, 560]],
        ]}
        clicks={[3000, 6700, 10100]}
      />
    </div>
  );
}

// ── 05 · La promesa ───────────────────────────────────────
function Promesa({ t }: SceneProps) {
  const lines = PROMESA_EJEMPLO.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [4600, 6600, 8800, 11200, 12800];
  const frase = inn(t, 16000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ top: 50, ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Mi promesa</span>
          <small>5 líneas · 3 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 50);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 50);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ gridTemplateColumns: "180px 1fr", padding: "9px 0", fontSize: 17 }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={TEAL} />}
              </span>
            </div>
          );
        })}
      </div>
      {frase > 0 && (
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 440,
            width: 760,
            padding: "18px 24px",
            borderRadius: 18,
            background: TEAL,
            color: "#fff",
            boxShadow: "0 24px 60px rgba(15,92,85,.35)",
            ...rise(frase, 20),
          }}
        >
          <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.1em", fontSize: 12 }}>EN UNA FRASE</small>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3, marginTop: 4 }}>{typed(PROMESA_FRASE, t, 16300, 60)}</div>
        </div>
      )}
      <div className="axr-vs__arrow" style={{ left: 960, top: 230, ...rise(inn(t, 10500)) }}>
        <span>caso inventado</span>
        <Glyph tool="notion" size={44} />
        <b>Semana Remota</b>
        <span>de Alex Ferrer</span>
      </div>
      <Turn t={t} at={20500} min={3} />
    </div>
  );
}

// ── 06 · La estructura ────────────────────────────────────
function Estructura({ t }: SceneProps) {
  const title = typed("Semana Remota", t, 1500, 14);
  const intro = typed("Secciones del producto:", t, 5400, 30);
  const asks = t > 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [15600, [640, 360, 1]],
          [16800, [720, 400, 1.18]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="notion.so/semana-remota" style={rise(inn(t, 0, 600), 30)}>
          <NotionShell pages={["Semana Remota"]} active="Semana Remota" crumb="Semana Remota">
            <NotionTitle text={title} t={t} caret={t > 1500 && t < 4800} />
            {t < 5400 ? (
              <div style={{ color: "#c7c6c2", fontSize: 15 }}>Escribe «/» para ver los comandos…</div>
            ) : (
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                {intro}
                {t < 9800 && <Caret t={t} color={N_TEXT} />}
              </div>
            )}
            <div style={{ display: "grid", gap: 8 }}>
              {ESTRUCTURA.map((s, i) => {
                const at = 10000 + i * 1200;
                const p = inn(t, at, 400);
                if (p <= 0) return null;
                return (
                  <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "9px 12px", borderRadius: 6, background: "#f7f7f5", ...rise(p, 10) }}>
                    <span style={{ color: N_GREY }}>›</span>
                    <b style={{ width: 210 }}>
                      {s.n} · {typed(s.title, t, at, 40)}
                    </b>
                    <span
                      style={{
                        marginLeft: "auto",
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: "#fdecc8",
                        color: "#6b4a07",
                        fontSize: 13,
                        ...rise(asks ? inn(t, 16000 + i * 450, 400) : 0, 6),
                      }}
                    >
                      {s.q}
                    </span>
                  </div>
                );
              })}
            </div>
          </NotionShell>
        </AppWindow>
      </Camera>
      <Cursor
        t={t}
        path={[
          [300, [900, 600]],
          [1200, [470, 240]],
          [5000, [470, 290]],
          [9000, [520, 330]],
        ]}
        clicks={[1300, 5200]}
        hidden={t > 9500}
      />
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 07 · Las subpáginas ───────────────────────────────────
function NotionPaginas({ t }: SceneProps) {
  const onStart = t > 10000;
  const madeAt = (i: number) => 6500 + i * 600;
  const pages = ["Semana Remota", ...ESTRUCTURA.filter((_, i) => t > madeAt(i)).map((s) => `  ${s.title}`)];
  const menu = window_(t, 4500, 6400, 200);
  const steps = [
    "Duplica la plantilla en tu Notion: botón «Duplicar», arriba a la derecha.",
    "Borra las tareas de ejemplo de «Tu semana».",
    "Cada lunes, añade tus tareas y arrástralas a su día.",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={onStart ? "notion.so/empieza-aqui" : "notion.so/semana-remota"}>
        <NotionShell pages={pages} active={onStart ? "Empieza aquí" : "Semana Remota"} crumb={onStart ? "Semana Remota / Empieza aquí" : "Semana Remota"}>
          {!onStart ? (
            <>
              <NotionTitle text="Semana Remota" t={t} />
              <div style={{ display: "grid", gap: 6, position: "relative" }}>
                {ESTRUCTURA.map((s, i) => {
                  const made = t > madeAt(i);
                  return (
                    <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 10px", borderRadius: 5, background: made && t < madeAt(i) + 500 ? "#e7f3f8" : undefined }}>
                      {made ? (
                        <>
                          <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden>
                            <path d="M2 1h8l4 4v12H2z" fill="none" stroke={N_GREY} strokeWidth="1.5" />
                          </svg>
                          <span style={{ textDecoration: "underline", textDecorationColor: "#d3d1cb", textUnderlineOffset: 4, fontWeight: 600 }}>{s.title}</span>
                        </>
                      ) : (
                        <span style={{ color: i === 0 && t > 2000 && t < 6500 ? N_TEXT : "#9b9a97" }}>
                          {i === 0 && t > 2000 && t < 6500 ? (
                            <>
                              {typed("/pág", t, 3600, 8)}
                              <Caret t={t} color={N_TEXT} />
                            </>
                          ) : (
                            `${s.n} · ${s.title}`
                          )}
                        </span>
                      )}
                    </div>
                  );
                })}
                <SlashMenu x={10} y={38} q="pág" items={["Página", "Enlace a página", "Base de datos", "Encabezado 1"]} on={0} o={menu} />
              </div>
            </>
          ) : (
            <div style={rise(inn(t, 10000, 400), 12)}>
              <NotionTitle text="Empieza aquí" t={t} />
              <div style={{ display: "flex", gap: 12, padding: "14px 16px", borderRadius: 6, background: "#f1f1ef", marginBottom: 16, fontSize: 15, lineHeight: 1.5 }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: AMBER, flex: "none", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>i</span>
                <span>
                  {typed("Te doy la bienvenida. Con esta plantilla planificas tu semana en 15 minutos, sin pelearte con Notion.", t, 10600, 60)}
                  {t > 10600 && t < 12300 && <Caret t={t} color={N_TEXT} />}
                </span>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {steps.map((s, i) => {
                  const at = 12400 + i * 1400;
                  if (t < at) return null;
                  return (
                    <div key={s} style={{ display: "flex", gap: 10, fontSize: 15 }}>
                      <b style={{ width: 20 }}>{i + 1}.</b>
                      <span>{typed(s, t, at, 70)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 16000, 23600) }}>
        <b>La regla</b> Tu cliente no te podrá preguntar: escríbelo para que no lo necesite.
      </div>
      <Keys t={t} at={3400} label="/" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [600, [800, 560]],
          [1800, [420, 300]],
          [5600, [420, 300]],
          [6000, [420, 340]],
          [9200, [190, 280]],
          [9900, [190, 230]],
          [12000, [700, 520]],
        ]}
        clicks={[1900, 6100, 9900]}
      />
    </div>
  );
}

// ── 08 · La base de datos ─────────────────────────────────
function NotionBase({ t }: SceneProps) {
  const view: "empty" | "table" | "board" | "sum" = t < 4500 ? "empty" : t < 11000 ? "table" : t < 17000 ? "board" : "sum";
  const menu = window_(t, 2200, 4400, 200);
  const sum = track(t, [
    [19000, 0],
    [20200, 14],
  ]);
  const pages = ["Semana Remota", ...ESTRUCTURA.map((s) => `  ${s.title}`)];
  const cellS: CSSProperties = { padding: "7px 10px", borderRight: "1px solid #ededeb", whiteSpace: "nowrap", overflow: "hidden" };
  const cols = ["Aa Tarea", "Cliente", "Día", "Estado", "# Horas"];
  const widths = [230, 140, 70, 110, 90];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="notion.so/tu-semana">
        <NotionShell pages={pages} active="Tu semana" crumb="Semana Remota / Tu semana">
          <NotionTitle text="Tu semana" t={t} />
          {view === "empty" && (
            <div style={{ position: "relative" }}>
              <span>
                {typed("/base", t, 1200, 8)}
                <Caret t={t} color={N_TEXT} />
              </span>
              <SlashMenu x={0} y={26} q="base" items={["Base de datos: tabla", "Base de datos: tablero", "Base de datos: calendario"]} on={0} o={menu} />
            </div>
          )}
          {view !== "empty" && (
            <>
              <div style={{ display: "flex", gap: 4, borderBottom: "1px solid #ededeb", marginBottom: 8, fontSize: 13 }}>
                {["Tabla", ...(t > 11000 ? ["Por día"] : [])].map((v) => {
                  const on = (v === "Tabla" && view !== "board") || (v === "Por día" && view === "board");
                  return (
                    <span key={v} style={{ padding: "6px 10px", borderBottom: on ? `2px solid ${N_TEXT}` : "2px solid transparent", fontWeight: on ? 600 : 400, color: on ? N_TEXT : N_GREY }}>
                      {v}
                    </span>
                  );
                })}
                <span style={{ padding: "6px 10px", color: N_GREY, background: t > 11000 && t < 11800 ? "#efefed" : undefined, borderRadius: 4 }}>+ Añadir vista</span>
              </div>
              {view !== "board" ? (
                <div style={{ border: "1px solid #ededeb", borderRadius: 4, fontSize: 13 }}>
                  <div style={{ display: "flex", color: N_GREY, background: "#fafaf9", borderBottom: "1px solid #ededeb" }}>
                    {cols.map((c, i) => (
                      <span key={c} style={{ ...cellS, width: widths[i], opacity: view === "sum" ? 1 : inn(t, 5000 + i * 600, 300) }}>
                        {c}
                      </span>
                    ))}
                  </div>
                  {ROWS.map((r, k) => {
                    const p = view === "sum" ? 1 : inn(t, 8000 + k * 450, 300);
                    if (p <= 0) return null;
                    return (
                      <div key={r.tarea} style={{ display: "flex", borderBottom: "1px solid #ededeb", opacity: p }}>
                        <span style={{ ...cellS, width: widths[0], fontWeight: 600 }}>{r.tarea}</span>
                        <span style={{ ...cellS, width: widths[1] }}>
                          <i style={{ fontStyle: "normal", padding: "1px 6px", borderRadius: 3, background: CLIENT_COLOR[r.cliente] }}>{r.cliente}</i>
                        </span>
                        <span style={{ ...cellS, width: widths[2] }}>{r.dia}</span>
                        <span style={{ ...cellS, width: widths[3] }}>
                          <i style={{ fontStyle: "normal", padding: "1px 6px", borderRadius: 3, background: STATE_COLOR[r.estado] }}>{r.estado}</i>
                        </span>
                        <span style={{ ...cellS, width: widths[4], textAlign: "right" }}>{r.horas.toLocaleString("es-ES")}</span>
                      </div>
                    );
                  })}
                  {view === "sum" && (
                    <div style={{ display: "flex", color: N_GREY, position: "relative" }}>
                      <span style={{ ...cellS, width: widths[0] + widths[1] + widths[2] + widths[3], borderRight: 0 }} />
                      <span style={{ ...cellS, width: widths[4], textAlign: "right", color: t > 19000 ? N_TEXT : N_GREY, fontWeight: t > 19000 ? 700 : 400, background: t > 19000 ? "#fff4dc" : undefined }}>
                        {t > 19000 ? `Suma ${fmtH(Math.round(sum * 2) / 2)}` : "Calcular ▾"}
                      </span>
                      {t > 17600 && t < 19000 && (
                        <div style={{ position: "absolute", left: widths[0] + widths[1] + widths[2] + widths[3] - 60, top: 32, width: 160, padding: 6, background: "#fff", borderRadius: 6, boxShadow: "0 8px 30px rgba(15,15,15,.18)", fontSize: 13, color: N_TEXT }}>
                          {["Ninguno", "Contar", "Suma", "Promedio"].map((o) => (
                            <div key={o} style={{ padding: "5px 8px", borderRadius: 4, background: o === "Suma" && t > 18300 ? "#efefed" : undefined }}>
                              {o}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: "flex", gap: 10 }}>
                  {DAYS.map((d) => (
                    <div key={d} style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: N_GREY, marginBottom: 6 }}>
                        {d} <span style={{ color: "#b4b3ae" }}>{ROWS.filter((r) => r.dia === d).length}</span>
                      </div>
                      <div style={{ display: "grid", gap: 6 }}>
                        {ROWS.map((r, k) => ({ r, k }))
                          .filter(({ r }) => r.dia === d)
                          .map(({ r, k }) => {
                            const p = inn(t, 11800 + k * 420, 500);
                            return (
                              <div key={r.tarea} style={{ padding: "8px 9px", borderRadius: 5, background: "#fff", boxShadow: "0 1px 3px rgba(15,15,15,.12), 0 0 0 1px rgba(15,15,15,.05)", fontSize: 12, opacity: p, transform: `translateY(${(1 - p) * -30}px)` }}>
                                <b style={{ display: "block", marginBottom: 5 }}>{r.tarea}</b>
                                <i style={{ fontStyle: "normal", padding: "1px 6px", borderRadius: 3, background: CLIENT_COLOR[r.cliente] }}>{r.cliente}</i>
                                <span style={{ float: "right", color: N_GREY }}>{fmtH(r.horas)}</span>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </NotionShell>
      </AppWindow>
      <Toast t={t} at={12200} until={16200} x={540} y={560}>
        Vista de tablero · agrupada por Día
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [800, 560]],
          [2000, [420, 280]],
          [3800, [420, 330]],
          [9800, [520, 460]],
          [10800, [520, 223]],
          [16200, [700, 400]],
          [17300, [1048, 494]],
          [18100, [1010, 572]],
          [21000, [900, 520]],
        ]}
        clicks={[3900, 10900, 17400, 18300]}
      />
      <Turn t={t} at={21500} min={9} />
    </div>
  );
}

// ── 09 · Publicar y permitir duplicar ─────────────────────
function NotionCompartir({ t }: SceneProps) {
  const pop1 = inn(t, 1400, 300);
  const pubTab = t > 4800;
  const published = t > 7200;
  const toggle = prog(t, 10200, 10600);
  const copied = t > 14400;
  const guest = inn(t, 15800, 600);
  const pages = ["Semana Remota", ...ESTRUCTURA.map((s) => `  ${s.title}`)];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="notion.so/semana-remota">
        <NotionShell pages={pages} active="Semana Remota" crumb="Semana Remota" share={t > 1000 && t < 1400}>
          <NotionTitle text="Semana Remota" t={t} />
          {ESTRUCTURA.map((s) => (
            <div key={s.n} style={{ padding: "6px 10px", fontWeight: 600, textDecoration: "underline", textDecorationColor: "#d3d1cb", textUnderlineOffset: 4 }}>
              {s.title}
            </div>
          ))}
        </NotionShell>
      </AppWindow>
      {pop1 > 0 && (
        <div style={{ position: "absolute", left: 720, top: 108, width: 440, padding: 16, borderRadius: 10, background: "#fff", boxShadow: "0 14px 50px rgba(15,15,15,.22), 0 0 0 1px rgba(15,15,15,.06)", color: N_TEXT, fontSize: 14, ...rise(pop1, -8) }}>
          <div style={{ display: "flex", gap: 16, borderBottom: "1px solid #ededeb", marginBottom: 14 }}>
            {["Compartir", "Publicar"].map((x) => {
              const on = (x === "Publicar") === pubTab;
              return (
                <span key={x} style={{ paddingBottom: 8, borderBottom: on ? `2px solid ${N_TEXT}` : "2px solid transparent", fontWeight: on ? 600 : 400, color: on ? N_TEXT : N_GREY }}>
                  {x}
                </span>
              );
            })}
          </div>
          {!pubTab ? (
            <div style={{ display: "grid", gap: 10 }}>
              <div style={{ padding: "9px 12px", border: "1px solid #e3e2de", borderRadius: 6, color: "#9b9a97" }}>Correo electrónico o grupo…</div>
              <div style={{ color: N_GREY, fontSize: 13 }}>Sólo las personas invitadas tienen acceso</div>
            </div>
          ) : !published ? (
            <div style={{ display: "grid", gap: 12, justifyItems: "center", padding: "10px 0" }}>
              <b>Publicar en la web</b>
              <span style={{ color: N_GREY, fontSize: 13, textAlign: "center" }}>Crea un sitio con esta página. Cualquiera con el enlace podrá verla.</span>
              <span style={{ padding: "8px 30px", borderRadius: 6, background: "#2383e2", color: "#fff", fontWeight: 600, transform: t > 6600 ? "scale(.94)" : undefined }}>Publicar</span>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", border: "1px solid #e3e2de", borderRadius: 6, background: copied ? "#e7f3f8" : undefined }}>
                <span style={{ flex: 1, fontSize: 13 }}>alexferrer.notion.site/semana-remota</span>
                <span style={{ padding: "4px 10px", borderRadius: 5, background: copied ? "#0f9d8a" : "#2383e2", color: "#fff", fontSize: 12, fontWeight: 600 }}>{copied ? "✓ Copiado" : "Copiar enlace"}</span>
              </div>
              {[
                { l: "Permitir duplicar como plantilla", on: toggle, hl: true },
                { l: "Indexar en buscadores", on: 0, hl: false },
              ].map((o) => (
                <div key={o.l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 8px", borderRadius: 6, background: o.hl && t > 9500 && t < 13500 ? "#fff4dc" : undefined }}>
                  <span>{o.l}</span>
                  <span style={{ width: 34, height: 20, borderRadius: 10, background: o.on > 0.5 ? "#2383e2" : "#d3d1cb", position: "relative" }}>
                    <i style={{ position: "absolute", top: 2, left: 2 + o.on * 14, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {guest > 0 && (
        <div style={{ position: "absolute", left: 120, top: 330, width: 460, borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.3)", ...rise(guest, 30) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#2b2a33", color: "#e6e4ef", fontSize: 12 }}>
            Ventana privada · lo que verá quien compre
          </div>
          <div style={{ display: "flex", alignItems: "center", padding: "12px 16px", color: N_TEXT }}>
            <b style={{ fontSize: 18 }}>Semana Remota</b>
            <span style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: 6, background: "#2383e2", color: "#fff", fontSize: 13, fontWeight: 600 }}>Duplicar</span>
          </div>
        </div>
      )}
      <Toast t={t} at={14500} until={18500} x={760} y={420} tone="ok">
        ✓ Enlace copiado: lo entregará Gumroad
      </Toast>
      <Cursor
        t={t}
        path={[
          [200, [700, 400]],
          [1000, [1065, 92]],
          [4000, [1065, 92]],
          [4700, [860, 140]],
          [6200, [940, 260]],
          [9600, [940, 260]],
          [10200, [1132, 228]],
          [13600, [1132, 228]],
          [14200, [1110, 186]],
          [17000, [1000, 300]],
        ]}
        clicks={[1100, 4800, 6600, 10200, 14300]}
      />
    </div>
  );
}

// ── 10 · La portada en Canva ──────────────────────────────
function CanvaPortada({ t }: SceneProps) {
  const dialog = t < 3000;
  const bg = prog(t, 10000, 10800);
  const title = typed("Semana Remota", t, 11000, 16);
  const sub1 = typed("Planifica tu semana de freelance", t, 13000, 30);
  const sub2 = t > 14100 ? typed("en 15 minutos.", t, 14100, 30) : "";
  const mock = inn(t, 16200, 900);
  const panelTitle = t < 10000 ? "Diseño" : t < 11000 ? "Diseño" : t < 15500 ? "Texto" : "Subidos";
  const stock = window_(t, 20000, 24000, 400);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="canva.com/design" style={rise(inn(t, 0, 600), 30)}>
        {dialog ? (
          <div style={{ position: "absolute", inset: 0, background: "#f0f1f5", display: "grid", placeItems: "center" }}>
            <div style={{ width: 420, padding: 22, borderRadius: 12, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.15)", display: "grid", gap: 14, fontSize: 14, color: INK }}>
              <b style={{ fontSize: 18 }}>Crear un diseño · Tamaño personalizado</b>
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  ["Ancho", "1280", 600],
                  ["Alto", "720", 1300],
                ].map(([l, v, at]) => (
                  <label key={String(l)} style={{ flex: 1, display: "grid", gap: 6, color: "#555" }}>
                    {l}
                    <span style={{ padding: "9px 12px", border: "1px solid #c7c9d1", borderRadius: 6, color: INK }}>{typed(String(v), t, Number(at), 10)}</span>
                  </label>
                ))}
                <label style={{ width: 70, display: "grid", gap: 6, color: "#555" }}>
                  Unidad
                  <span style={{ padding: "9px 12px", border: "1px solid #c7c9d1", borderRadius: 6, color: INK }}>px</span>
                </label>
              </div>
              <span style={{ padding: "10px 0", textAlign: "center", borderRadius: 8, background: CANVA_B, color: "#fff", fontWeight: 700, transform: t > 2500 ? "scale(.95)" : undefined }}>Crear nuevo diseño</span>
            </div>
          </div>
        ) : (
          <CanvaShell
            panelTitle={panelTitle}
            panel={
              panelTitle === "Diseño" ? (
                <>
                  <small style={{ color: "#666" }}>Color de fondo</small>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {["#ffffff", TEAL, "#1f2a44", "#e4462f", AMBER, "#7d2ae8"].map((c) => (
                      <i key={c} style={{ width: 32, height: 32, borderRadius: 6, background: c, border: c === TEAL && t > 9400 ? "3px solid #0a84ff" : "1px solid #ddd" }} />
                    ))}
                  </div>
                </>
              ) : panelTitle === "Texto" ? (
                <>
                  <span style={{ padding: "10px", borderRadius: 8, background: CANVA_B, color: "#fff", fontWeight: 700, textAlign: "center" }}>Añadir un cuadro de texto</span>
                  <span style={{ fontSize: 22, fontWeight: 800 }}>Añadir un título</span>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>Añadir un subtítulo</span>
                </>
              ) : (
                <>
                  <span style={{ padding: "10px", borderRadius: 8, background: CANVA_B, color: "#fff", fontWeight: 700, textAlign: "center" }}>Subir archivos</span>
                  <div style={{ borderRadius: 8, overflow: "hidden", border: t > 15800 && t < 16400 ? "3px solid #0a84ff" : "1px solid #e3e4e8" }}>
                    <svg viewBox="0 0 300 200" width="100%" style={{ display: "block", background: "#f1f1ef" }} aria-hidden>
                      <BoardMock x={10} y={10} w={280} h={180} />
                    </svg>
                  </div>
                  <small style={{ color: "#666" }}>captura-tu-semana.png</small>
                </>
              )
            }
          >
            <div style={{ position: "absolute", left: "50%", top: 40, width: 560, marginLeft: -280, boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
              <Cover bg={bg} title={title || " "} sub={[sub1, sub2]} mock={mock} />
              {t > 11000 && t < 15400 && (
                <div style={{ position: "absolute", left: 26, top: t < 13000 ? 76 : 136, width: 300, height: t < 13000 ? 60 : 60, border: "2px solid #0a84ff", borderRadius: 2 }} />
              )}
            </div>
            <div style={{ position: "absolute", left: "50%", top: 380, transform: "translateX(-50%)", fontSize: 12, color: "#666" }}>Página 1 de 1 · 1280 × 720 px</div>
          </CanvaShell>
        )}
      </AppWindow>
      {stock > 0 && (
        <div style={{ position: "absolute", left: 860, top: 380, display: "flex", gap: 14, opacity: stock, zIndex: 20 }}>
          <div style={{ width: 150, padding: 10, borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.35)", textAlign: "center", fontSize: 13, fontWeight: 700, color: "#b3261e" }}>
            <div style={{ height: 70, borderRadius: 8, background: "linear-gradient(135deg,#c9d6df,#e9e3d5)", marginBottom: 8, position: "relative" }}>
              <svg width="150" height="70" viewBox="0 0 150 70" style={{ position: "absolute", left: -10, top: 0 }} aria-hidden>
                <path d="M30 10l90 50M120 10l-90 50" stroke="#b3261e" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            Foto de archivo
          </div>
          <div style={{ width: 150, padding: 10, borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.35)", textAlign: "center", fontSize: 13, fontWeight: 700, color: "#0b7a6b" }}>
            <div style={{ borderRadius: 8, overflow: "hidden", marginBottom: 8 }}>
              <Cover />
            </div>
            ✓ Tu producto
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [200, [800, 560]],
          [500, [520, 310]],
          [1200, [700, 310]],
          [2300, [640, 400]],
          [9000, [180, 172]],
          [9400, [228, 172]],
          [10800, [228, 172]],
          [11000, [220, 160]],
          [15200, [140, 240]],
          [15800, [240, 210]],
          [16300, [700, 250]],
          [19500, [900, 300]],
        ]}
        clicks={[600, 1300, 2500, 9400, 11000, 15800]}
        hidden={t > 19500}
      />
    </div>
  );
}

// ── 11 · La galería ───────────────────────────────────────
function CanvaGaleria({ t }: SceneProps) {
  const pages: { v: CoverVariant; at: number; label: string }[] = [
    { v: "portada", at: 0, label: "1 · Portada" },
    { v: "semana", at: 4300, label: "2 · La semana" },
    { v: "horas", at: 5600, label: "3 · Las horas" },
    { v: "pasos", at: 6900, label: "4 · Los pasos" },
  ];
  const mini = inn(t, 9000, 600);
  const dl = window_(t, 12000, 17800, 300);
  const bar = prog(t, 12900, 13800);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="canva.com/design">
        <CanvaShell share={t > 11800 && t < 12200}>
          <div style={{ position: "absolute", left: 30, top: 24, display: "grid", gridTemplateColumns: "300px 300px", gap: 18 }}>
            {pages.map((p, i) => {
              const s = i === 0 ? 1 : inn(t, p.at, 500);
              return (
                <div key={p.v} style={{ ...pop(s), position: "relative" }}>
                  <div style={{ boxShadow: "0 6px 18px rgba(0,0,0,.12)", outline: i > 0 && t < p.at + 900 ? "3px solid #0a84ff" : undefined }}>
                    <Cover variant={p.v} />
                  </div>
                  <small style={{ fontSize: 11, color: "#555" }}>{p.label}</small>
                </div>
              );
            })}
          </div>
          {t > 1000 && t < 4200 && (
            <div style={{ position: "absolute", left: 348, top: 24, width: 300, height: 169, border: "2px dashed #0a84ff", borderRadius: 4, display: "grid", placeItems: "center", color: "#0a84ff", fontSize: 13, fontWeight: 700 }}>
              Duplicar página
            </div>
          )}
          {mini > 0 && (
            <div style={{ position: "absolute", left: 700, top: 24, width: 200, ...pop(mini) }}>
              <div style={{ boxShadow: "0 6px 18px rgba(0,0,0,.12)" }}>
                <Cover variant="mini" />
              </div>
              <small style={{ fontSize: 11, color: "#555" }}>Miniatura · 600 × 600 px</small>
            </div>
          )}
          {dl > 0 && (
            <div style={{ position: "absolute", right: 14, top: 8, width: 290, padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 16px 50px rgba(0,0,0,.25)", display: "grid", gap: 10, fontSize: 13, opacity: dl, color: INK }}>
              <b>Descargar</b>
              <small style={{ color: "#666" }}>Tipo de archivo</small>
              <span style={{ padding: "8px 10px", border: "1px solid #c7c9d1", borderRadius: 6 }}>PNG · recomendado</span>
              <small style={{ color: "#666" }}>Seleccionar páginas</small>
              <span style={{ padding: "8px 10px", border: "1px solid #c7c9d1", borderRadius: 6 }}>Todas las páginas (4)</span>
              <span style={{ padding: "9px 0", textAlign: "center", borderRadius: 8, background: CANVA_B, color: "#fff", fontWeight: 700 }}>{bar >= 1 ? "✓ Descargado" : bar > 0 ? "Preparando…" : "Descargar"}</span>
              <span style={{ height: 5, borderRadius: 5, background: "#eee", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${bar * 100}%`, background: CANVA_A }} />
              </span>
            </div>
          )}
        </CanvaShell>
      </AppWindow>
      <Toast t={t} at={13900} until={17500} x={470} y={580} tone="ok">
        ✓ 4 imágenes PNG + miniatura, listas para Gumroad
      </Toast>
      <Cursor
        t={t}
        path={[
          [200, [700, 500]],
          [900, [400, 150]],
          [4000, [500, 200]],
          [8600, [900, 220]],
          [11600, [1140, 102]],
          [12600, [1080, 420]],
          [15000, [900, 500]],
        ]}
        clicks={[1000, 11900, 12800]}
      />
      <Turn t={t} at={14500} min={5} />
    </div>
  );
}

// ── 12 · El producto en Gumroad ───────────────────────────
function GumroadProducto({ t }: SceneProps) {
  const form = t < 11500;
  const name = typed("Semana Remota", t, 5000, 16);
  const price = typed("19", t, 8600, 6);
  const typeOn = t > 7200;
  const cover = prog(t, 12000, 13400);
  const thumb = prog(t, 14000, 15000);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={form ? "gumroad.com/products/new" : "gumroad.com/products/semana-remota/edit"}>
        <GumShell active="Products">
          {form ? (
            <div style={{ padding: "22px 34px" }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
                <b style={{ fontSize: 24 }}>{t < 2200 ? "Products" : "What are you creating?"}</b>
                <span style={{ marginLeft: "auto", ...gBtn(t > 1600 && t < 2100) }}>{t < 2200 ? "New product" : "Next: Customize"}</span>
              </div>
              {t < 2200 ? (
                <div style={{ padding: 40, border: `2px dashed ${INK}`, borderRadius: 8, textAlign: "center", fontSize: 15 }}>Aquí aparecerán tus productos</div>
              ) : (
                <div style={{ display: "grid", gap: 16, maxWidth: 640, ...rise(inn(t, 2200, 400), 12) }}>
                  <label style={gField}>
                    Name
                    <span style={gInput}>
                      {name}
                      {t > 4800 && t < 7000 && <Caret t={t} color={INK} />}
                    </span>
                  </label>
                  <div style={gField}>
                    Type
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                      {["Digital product", "Course or tutorial", "E-book", "Membership"].map((x, i) => (
                        <span key={x} style={{ padding: "14px 10px", border: `2px solid ${INK}`, borderRadius: 6, fontWeight: 600, fontSize: 12, background: i === 0 && typeOn ? PINK : "#fff", boxShadow: i === 0 && typeOn ? `3px 3px 0 ${INK}` : undefined }}>
                          {x}
                        </span>
                      ))}
                    </div>
                  </div>
                  <label style={gField}>
                    Price
                    <span style={{ ...gInput, display: "flex", gap: 10, width: 220, padding: 0 }}>
                      <i style={{ fontStyle: "normal", padding: "10px 12px", borderRight: `2px solid ${INK}`, background: "#f4f4f0" }}>€</i>
                      <span style={{ padding: "10px 0" }}>
                        {price}
                        {t > 8400 && t < 10000 && <Caret t={t} color={INK} />}
                      </span>
                    </span>
                  </label>
                </div>
              )}
            </div>
          ) : (
            <>
              <GumTabs on="Product" />
              <div style={{ display: "flex", gap: 22, padding: "18px 28px" }}>
                <div style={{ width: 470, display: "grid", gap: 14, alignContent: "start" }}>
                  <label style={gField}>
                    Description
                    <div style={{ ...gInput, minHeight: 150, display: "grid", gap: 6, alignContent: "start" }}>
                      {t < 16000 ? (
                        <span style={{ color: "#999" }}>Describe tu producto…</span>
                      ) : (
                        DESCRIPCION_EJEMPLO.map((l, i) => {
                          const at = 16200 + i * 1400;
                          if (t < at) return null;
                          return (
                            <span key={l} style={{ fontWeight: i === 0 ? 700 : 400, fontSize: 13 }}>
                              {typed(l, t, at, 70)}
                            </span>
                          );
                        })
                      )}
                    </div>
                  </label>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ ...gField, flex: 1 }}>
                      Cover
                      <div style={{ height: 96, border: `2px dashed ${INK}`, borderRadius: 6, overflow: "hidden", position: "relative", background: "#fff" }}>
                        {cover > 0 && (
                          <div style={{ opacity: cover }}>
                            <Cover />
                          </div>
                        )}
                        {cover > 0 && cover < 1 && <span style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${cover * 100}%`, background: PINK }} />}
                      </div>
                    </div>
                    <div style={{ ...gField, width: 96 }}>
                      Thumbnail
                      <div style={{ height: 96, border: `2px dashed ${INK}`, borderRadius: 6, overflow: "hidden", background: "#fff" }}>{thumb > 0 && <div style={{ opacity: thumb }}><Cover variant="mini" /></div>}</div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: 1, position: "relative", height: 470, borderRadius: 8, overflow: "hidden", border: "1px solid #d6d6cf" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 900, transform: "scale(.6)", transformOrigin: "0 0" }}>
                    <GumPage desc={t < 16000 ? 0 : Math.min(4, Math.floor((t - 16200) / 1400) + 1)} />
                  </div>
                  <span style={{ position: "absolute", right: 8, top: 8, padding: "3px 8px", borderRadius: 4, background: INK, color: "#fff", fontSize: 11 }}>Vista previa</span>
                </div>
              </div>
            </>
          )}
        </GumShell>
      </AppWindow>
      <Spot t={t} at={22000} until={25800} x={316} y={146} w={470} h={30} r={6} />
      <Cursor
        t={t}
        path={[
          [300, [700, 500]],
          [1500, [1130, 112]],
          [2400, [600, 400]],
          [4700, [500, 190]],
          [7000, [330, 296]],
          [8300, [400, 388]],
          [10200, [1130, 112]],
          [11800, [420, 470]],
          [13600, [600, 470]],
          [14000, [700, 470]],
          [15600, [420, 250]],
          [19000, [600, 330]],
        ]}
        clicks={[1700, 4800, 7200, 8400, 10400, 11900, 14000, 15800]}
      />
    </div>
  );
}

// ── 13 · El contenido y publicar ──────────────────────────
function GumroadContenido({ t }: SceneProps) {
  const line = typed(CONTENIDO_GUMROAD, t, 4700, 50);
  const btn = inn(t, 7600, 400);
  const url = t > 8300 ? "alexferrer.notion.site/semana-remota" : "";
  const live = t > 10900;
  const card = inn(t, 11500, 500);
  const sale = inn(t, 15200, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="gumroad.com/products/semana-remota/edit">
        <GumShell
          active="Products"
          top={
            <div style={{ position: "absolute", right: 24, top: 6, zIndex: 3 }}>
              <span style={gBtn(t > 10500 && t < 10900, !live)}>{live ? "✓ Published" : "Publish and continue"}</span>
            </div>
          }
        >
          <GumTabs on="Content" />
          <div style={{ padding: "22px 34px", maxWidth: 720 }}>
            <div style={{ minHeight: 260, padding: 22, border: `2px solid ${INK}`, borderRadius: 8, background: "#fff", display: "grid", gap: 16, alignContent: "start" }}>
              <span style={{ fontSize: 15, lineHeight: 1.5 }}>
                {line || <span style={{ color: "#999" }}>Escribe aquí lo que verá quien compre…</span>}
                {t > 4700 && t < 7400 && <Caret t={t} color={INK} />}
              </span>
              {btn > 0 && (
                <div style={{ display: "grid", gap: 8, ...rise(btn, 10) }}>
                  <span style={{ justifySelf: "start", ...gBtn(false) }}>Abrir Semana Remota en Notion</span>
                  <span style={{ fontSize: 12, color: "#555" }}>
                    Enlace del botón: <b style={{ color: url ? "#0b62c4" : "#999" }}>{url || "pega aquí la URL"}</b>
                  </span>
                </div>
              )}
            </div>
          </div>
        </GumShell>
      </AppWindow>
      {card > 0 && (
        <div style={{ position: "absolute", left: 730, top: 300, width: 440, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.25)", display: "grid", gap: 8, ...rise(card, 20), color: INK }}>
          <small style={{ color: "#0b7a6b", fontWeight: 800 }}>● Tu página está publicada</small>
          <b style={{ fontSize: 17 }}>alexferrer.gumroad.com/l/semana-remota</b>
          <span style={{ fontSize: 13, color: "#555" }}>Compártela tal cual o enlázala desde tu web y tus redes.</span>
        </div>
      )}
      {sale > 0 && (
        <div style={{ position: "absolute", left: 730, top: 440, width: 440, padding: "14px 18px", borderRadius: 14, background: INK, color: "#fff", display: "flex", alignItems: "center", gap: 12, ...rise(sale, 16) }}>
          <Glyph tool="gumroad" size={28} />
          <span style={{ display: "grid", fontSize: 13 }}>
            <b>Así funciona cada venta</b>
            <span style={{ color: "#c9c5e8" }}>Cobro → correo con el contenido → plantilla duplicada</span>
          </span>
        </div>
      )}
      <Keys t={t} at={8000} label="⌘ V" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [200, [800, 500]],
          [1200, [366, 124]],
          [4300, [440, 220]],
          [7300, [420, 300]],
          [7900, [520, 352]],
          [10300, [1100, 52]],
          [13000, [900, 300]],
        ]}
        clicks={[1300, 4400, 7400, 7900, 10600]}
        hidden={t > 13500}
      />
      <Turn t={t} at={18500} min={6} />
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Demasiado grande", fix: "Un problema, cinco secciones" },
    { at: 8500, title: "Promesa vaga", fix: "Concreta y con un resultado" },
    { at: 14500, title: "Sin vista previa", fix: "Portada y galería con el interior" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores del <em>primer producto</em>
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        const ok = fixed > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <div style={{ position: "relative", width: 200, height: 130 }}>
                  {Array.from({ length: ok ? 5 : 12 }).map((_, k) => (
                    <i
                      key={k}
                      style={{
                        position: "absolute",
                        left: ok ? 20 + k * 34 : 30 + (k % 4) * 8,
                        top: ok ? 40 : 10 + k * 8,
                        width: ok ? 28 : 140,
                        height: ok ? 50 : 26,
                        borderRadius: 5,
                        background: ok ? TEAL : "#d9d6e6",
                        border: "1px solid #bdb8d1",
                      }}
                    />
                  ))}
                  <small style={{ position: "absolute", left: 0, right: 0, bottom: -6, textAlign: "center", fontWeight: 700, color: ok ? "#0b7a6b" : "#8a8597" }}>{ok ? "5 secciones" : "120 páginas, 9 módulos"}</small>
                </div>
              )}
              {i === 1 && <p style={{ color: ok ? INK : "#8a8597" }}>{ok ? "Planifica tu semana en 15 minutos" : "Organízate mejor"}</p>}
              {i === 2 && (
                <div style={{ width: 230, borderRadius: 8, overflow: "hidden", border: "2px solid #ddd", background: "#fff" }}>
                  {ok ? <Cover /> : <div style={{ height: 129, display: "grid", placeItems: "center", color: "#b4b0c4", fontWeight: 700 }}>Sin imagen</div>}
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__rule" style={{ left: 440, bottom: 110, maxWidth: 400, opacity: window_(t, 18500, 22000) }}>
        <b>La regla</b> Mejor pequeño y terminado que perfecto y en un cajón.
      </div>
    </div>
  );
}

// ── 15 · Móvil y preguntas frecuentes ─────────────────────
function Mejoras({ t }: SceneProps) {
  const phone = inn(t, 600, 800);
  const scroll = track(t, [
    [4200, 0],
    [8000, 330],
    [10000, 330],
    [12500, 560],
  ]);
  const checks = ["La portada se ve entera", "Precio y botón a mano", "El texto se lee sin zoom"];
  const faqItems = [
    ["¿Qué necesito?", "Una cuenta de Notion; vale la gratuita."],
    ["¿Hay novedades?", "Sí: las verás en la sección Soporte."],
    ["¿Y si no me sirve?", "Escríbeme y lo vemos juntos."],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 150, width: 330, display: "grid", gap: 12 }}>
        <b style={{ fontSize: 13, letterSpacing: "0.1em", color: "#5b4bf5", ...rise(inn(t, 4000)) }}>AJUSTE 1 · EL MÓVIL</b>
        {checks.map((c, i) => {
          const at = 5000 + i * 1200;
          const done = t > at + 500;
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, background: done ? "#f1fbf8" : "#fff", border: `1px solid ${done ? "#bfe7dd" : "#ebe9f4"}`, fontSize: 16, fontWeight: 600, ...rise(inn(t, at, 400), 10) }}>
              <span className="axr-vs__check" style={{ background: done ? "#0f9d8a" : undefined, borderColor: done ? "#0f9d8a" : undefined }}>
                {done ? "✓" : ""}
              </span>
              {c}
            </div>
          );
        })}
      </div>
      <div className="axr-vs__phone" style={{ transform: `translate(-50%, ${(1 - phone) * 300}px)`, opacity: phone }}>
        <div className="axr-vs__phone-screen">
          <GumPage mobile scroll={scroll} faq={inn(t, 9400, 600)} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 860, top: 150, width: 340, display: "grid", gap: 10 }}>
        <b style={{ fontSize: 13, letterSpacing: "0.1em", color: "#5b4bf5", ...rise(inn(t, 9000)) }}>AJUSTE 2 · PREGUNTAS FRECUENTES</b>
        {faqItems.map(([q, a], i) => {
          const at = 9600 + i * 1300;
          return (
            <div key={q} style={{ padding: "12px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 30px rgba(41,29,112,.12)", ...rise(inn(t, at, 400), 10) }}>
              <b style={{ display: "block", fontSize: 15 }}>{q}</b>
              <span style={{ fontSize: 14, color: "#55516a" }}>{typed(a, t, at + 200, 50)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── 16 · La compra de prueba ──────────────────────────────
function Prueba({ t }: SceneProps) {
  const stage = t < 9000 ? "code" : t < 13500 ? "checkout" : t < 18500 ? "mail" : "notion";
  const code = typed("PRUEBA100", t, 4600, 12);
  const pct = typed("100", t, 6200, 8);
  const applied = t > 10600;
  const paid = t > 12600;
  const dup = t > 19800;
  const pages = ["Semana Remota", ...ESTRUCTURA.map((s) => `  ${s.title}`)];
  return (
    <div className="axr-vs axr-vs--soft">
      {stage === "code" && (
        <AppWindow x={60} y={30} w={1160} h={600} url="gumroad.com/checkout/discounts">
          <GumShell active={t > 2000 ? "Checkout" : "Products"}>
            <div style={{ padding: "22px 34px" }}>
              <div style={{ display: "flex", gap: 18, fontSize: 14, fontWeight: 700, marginBottom: 18 }}>
                <span style={{ borderBottom: `2px solid ${INK}` }}>Discounts</span>
                <span style={{ color: "#777" }}>Form</span>
                <span style={{ color: "#777" }}>Upsells</span>
              </div>
              {t < 4000 ? (
                <span style={gBtn(t > 3200 && t < 3700)}>New discount</span>
              ) : (
                <div style={{ display: "grid", gap: 14, maxWidth: 520, padding: 20, border: `2px solid ${INK}`, borderRadius: 8, background: "#fff", ...rise(inn(t, 4000, 400), 10) }}>
                  <label style={gField}>
                    Code
                    <span style={gInput}>
                      {code}
                      {t > 4600 && t < 6000 && <Caret t={t} color={INK} />}
                    </span>
                  </label>
                  <label style={gField}>
                    Amount
                    <span style={{ ...gInput, width: 160 }}>{pct} %</span>
                  </label>
                  <label style={gField}>
                    Products
                    <span style={gInput}>Semana Remota</span>
                  </label>
                  <span style={{ justifySelf: "start", ...gBtn(t > 7800 && t < 8200) }}>Add discount</span>
                </div>
              )}
            </div>
          </GumShell>
        </AppWindow>
      )}
      {stage === "checkout" && (
        <AppWindow x={60} y={30} w={1160} h={600} url="alexferrer.gumroad.com/checkout">
          <div style={{ position: "absolute", inset: 0, background: "#f4f4f0", display: "grid", placeItems: "center", color: INK }}>
            <div style={{ width: 520, padding: 24, border: `2px solid ${INK}`, borderRadius: 8, background: "#fff", display: "grid", gap: 14, ...rise(inn(t, 9000, 400), 10) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 90, borderRadius: 4, overflow: "hidden" }}>
                  <Cover variant="mini" />
                </div>
                <b style={{ flex: 1, fontSize: 18 }}>Semana Remota</b>
                <span style={{ fontWeight: 800, fontSize: 18 }}>
                  {applied ? (
                    <>
                      <s style={{ color: "#999", marginRight: 8 }}>19 €</s>0 €
                    </>
                  ) : (
                    "19 €"
                  )}
                </span>
              </div>
              <label style={gField}>
                Discount code
                <span style={{ ...gInput, background: applied ? "#e7f6f3" : "#fff" }}>{applied ? "PRUEBA100 · aplicado" : typed("PRUEBA100", t, 9600, 10)}</span>
              </label>
              <label style={gField}>
                Email
                <span style={gInput}>{typed("alex@correo-de-ejemplo.com", t, 11000, 26)}</span>
              </label>
              <span style={{ textAlign: "center", ...gBtn(t > 12300 && t < 12600) }}>{paid ? "✓ ¡Listo! Revisa tu correo" : "Pagar 0 €"}</span>
            </div>
          </div>
        </AppWindow>
      )}
      {stage === "mail" && (
        <AppWindow x={60} y={30} w={1160} h={600} url="correo · bandeja de entrada">
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK }}>
            <div style={{ width: 320, borderRight: "1px solid #eee", padding: 12, display: "grid", alignContent: "start", gap: 8 }}>
              <div style={{ padding: 12, borderRadius: 8, background: "#fff4dc", ...rise(inn(t, 13500, 400), 10) }}>
                <b style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
                  <ToolGlyph tool="mail" size={18} /> Gumroad
                </b>
                <span style={{ fontSize: 13 }}>Tu compra: Semana Remota</span>
              </div>
              {[0, 1, 2].map((k) => (
                <i key={k} style={{ display: "block", height: 54, borderRadius: 8, background: "#f4f3fb" }} />
              ))}
            </div>
            <div style={{ flex: 1, padding: "30px 50px", ...rise(inn(t, 14200, 400), 10) }}>
              <b style={{ fontSize: 22 }}>Tu compra: Semana Remota</b>
              <p style={{ fontSize: 14, color: "#555" }}>Total: 0 € · código PRUEBA100</p>
              {t < 16200 ? (
                <span style={gBtn(t > 15700)}>View content</span>
              ) : (
                <div style={{ marginTop: 10, padding: 20, border: `2px solid ${INK}`, borderRadius: 8, display: "grid", gap: 12, ...rise(inn(t, 16200, 400), 10) }}>
                  <span style={{ fontSize: 14 }}>{CONTENIDO_GUMROAD}</span>
                  <span style={{ justifySelf: "start", ...gBtn(t > 17600 && t < 18000) }}>Abrir Semana Remota en Notion</span>
                </div>
              )}
            </div>
          </div>
        </AppWindow>
      )}
      {stage === "notion" && (
        <AppWindow x={60} y={30} w={1160} h={600} url={dup ? "notion.so/semana-remota" : "alexferrer.notion.site/semana-remota"}>
          {dup ? (
            <NotionShell pages={pages} active="Semana Remota" crumb="Semana Remota">
              <NotionTitle text="Semana Remota" t={t} />
              {ESTRUCTURA.map((s) => (
                <div key={s.n} style={{ padding: "6px 10px", fontWeight: 600 }}>
                  {s.title}
                </div>
              ))}
            </NotionShell>
          ) : (
            <div style={{ position: "absolute", inset: 0, background: "#fff", color: N_TEXT }}>
              <div style={{ display: "flex", alignItems: "center", height: 46, padding: "0 18px", borderBottom: "1px solid #ededeb", fontSize: 14 }}>
                Semana Remota
                <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 6, background: "#2383e2", color: "#fff", fontWeight: 600, transform: t > 19400 ? "scale(.93)" : undefined }}>Duplicar</span>
              </div>
              <div style={{ padding: "26px 120px" }}>
                <NotionTitle text="Semana Remota" t={t} />
                {ESTRUCTURA.map((s) => (
                  <div key={s.n} style={{ padding: "6px 10px", fontWeight: 600 }}>
                    {s.title}
                  </div>
                ))}
              </div>
            </div>
          )}
        </AppWindow>
      )}
      <Toast t={t} at={8200} until={9000} x={500} y={560} tone="ok">
        ✓ Código creado
      </Toast>
      <Toast t={t} at={20200} until={24000} x={420} y={540} tone="ok">
        ✓ Semana Remota se ha duplicado en tu espacio
      </Toast>
      {t > 20800 && (
        <div style={{ position: "absolute", right: 80, top: 120, display: "grid", gap: 10, zIndex: 20 }}>
          {["Pago", "Correo", "Entrega"].map((x, i) => (
            <div key={x} className="axr-vs__badge" style={{ position: "relative", width: 200, ...pop(inn(t, 20800 + i * 350, 450)) }}>
              <span>
                <b>{x}</b>
                <small>comprobado</small>
              </span>
              <i>✓</i>
            </div>
          ))}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1800, [120, 194]],
          [2600, [300, 230]],
          [3300, [320, 232]],
          [4300, [500, 260]],
          [7400, [420, 470]],
          [8000, [340, 470]],
          [9400, [640, 330]],
          [10400, [640, 330]],
          [12300, [640, 470]],
          [13600, [640, 470]],
          [14800, [380, 208]],
          [15600, [520, 238]],
          [17400, [560, 330]],
          [19000, [1100, 98]],
          [19300, [1140, 98]],
          [22000, [1000, 300]],
        ]}
        clicks={[1900, 3400, 8000, 10500, 12400, 15800, 17700, 19400]}
      />
    </div>
  );
}

// ── 17 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Producto en Notion, con portada y a la venta en Gumroad" },
    { k: "Plantilla", v: "Promesa, estructura de 5 secciones y descripción de venta" },
    { k: "Checklist", v: "Contenido, duplicado, visuales, venta, cobros y entrega probada" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontWeight: 800, color: "#b9b2ff" }}>0{i + 1}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Construye tu landing page en 45 minutos →</b>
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

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  promesa: Promesa,
  estructura: Estructura,
  "notion-paginas": NotionPaginas,
  "notion-base": NotionBase,
  "notion-compartir": NotionCompartir,
  "canva-portada": CanvaPortada,
  "canva-galeria": CanvaGaleria,
  "gumroad-producto": GumroadProducto,
  "gumroad-contenido": GumroadContenido,
  errores: Errores,
  mejoras: Mejoras,
  prueba: Prueba,
  cierre: Cierre,
};
