import { ImageResponse } from "next/og";

import { CATEGORIES, FORMAT, LEVELS, challengeBySlug, challengeTitle } from "@/lib/challenges/catalog";
import { videoFor } from "@/lib/challenges/videos/index";

// ══════════════════════════════════════════════════════════
//  GET /email/challenge/<slug>-<es|en>.png
//
//  La imagen de cabecera de la newsletter (y la miniatura de los
//  relacionados): una miniatura de vídeo con el botón de play, el color de la
//  categoría, el título y la barra de los 45 minutos. Sin precio a propósito:
//  los clientes de correo guardan las imágenes y el precio tiene que poder
//  cambiar (va en el HTML).
//
//  Termina en .png para que el proxy la deje pasar sin sesión: la piden
//  Gmail y compañía, no una persona con cuenta.
// ══════════════════════════════════════════════════════════

const W = 1200;
const H = 675;

export async function GET(_req: Request, { params }: { params: Promise<{ archivo: string }> }) {
  const { archivo } = await params;
  const m = archivo.match(/^([a-z0-9-]+)-(es|en)\.png$/);
  const c = m ? challengeBySlug(m[1]) : undefined;
  if (!m || !c) return new Response("No existe", { status: 404 });
  const l = m[2] as "es" | "en";
  const cat = CATEGORIES[c.category];
  const titulo = challengeTitle(c, l);
  const pasos = videoFor(c.slug)?.checkpoints.length ?? 0;
  const cuerpo = titulo.length > 62 ? 52 : titulo.length > 44 ? 60 : 70;

  const img = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px 48px",
          color: "#fff",
          fontFamily: "sans-serif",
          background: `radial-gradient(circle at 85% 20%, ${cat.color} 0%, rgba(0,0,0,0) 55%), linear-gradient(140deg, #0c0b14 0%, #1d1840 60%, #2c2370 100%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", padding: "8px 16px", borderRadius: 12, background: "#ffb547", color: "#0c0b14", fontSize: 26, fontWeight: 800 }}>45 MIN</div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 2, opacity: 0.85 }}>CHALLENGE N.º {String(c.n).padStart(2, "0")}</div>
          </div>
          <div style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: cat.color, fontSize: 22, fontWeight: 700 }}>
            {(l === "en" ? cat.short_en : cat.short).toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 18 }}>
            <div style={{ display: "flex", fontSize: cuerpo, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }}>{titulo}</div>
            <div style={{ display: "flex", gap: 12, fontSize: 24, opacity: 0.85 }}>
              <span>{l === "en" ? LEVELS[c.level].label_en : LEVELS[c.level].label}</span>
              {pasos ? <span>·</span> : null}
              {pasos ? <span>{l === "en" ? `${pasos} guided steps` : `${pasos} pasos guiados`}</span> : null}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 168,
              height: 168,
              borderRadius: 999,
              background: "rgba(255,255,255,0.16)",
              border: "3px solid rgba(255,255,255,0.55)",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 118, height: 118, borderRadius: 999, background: "#fff" }}>
              <svg width="48" height="54" viewBox="0 0 48 54" style={{ marginLeft: 10 }}>
                <path d="M4 2 L46 27 L4 52 Z" fill={cat.color} stroke={cat.color} strokeWidth="4" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {FORMAT.map((f, i) => (
              <div key={f.key} style={{ display: "flex", flexDirection: "column", gap: 8, flex: f.to - f.from }}>
                <div style={{ display: "flex", height: 10, borderRadius: 5, background: i === 2 ? "#ffb547" : "rgba(255,255,255,0.35)" }} />
                <div style={{ display: "flex", fontSize: 18, opacity: 0.75 }}>{l === "en" ? f.title_en : f.title}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, opacity: 0.7 }}>
            <span>0:00</span>
            <span>ACTIVEXREMOTE · The Remote Business School</span>
            <span>45:00</span>
          </div>
        </div>
      </div>
    ),
    { width: W, height: H },
  );
  img.headers.set("cache-control", "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400");
  return img;
}
