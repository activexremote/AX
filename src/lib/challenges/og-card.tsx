import { ImageResponse } from "next/og";

// Tarjeta de 1200×630 que se ve al compartir /challenges o la ficha de un
// challenge en Slack, WhatsApp o LinkedIn. Mismo fondo que la cabecera del
// marketplace, para que el enlace ya se reconozca como «45 MIN».

export const OG_SIZE = { width: 1200, height: 630 };

type Card = {
  /** Línea pequeña de arriba: «02 · Business & Entrepreneurship». */
  kicker: string;
  title: string;
  subtitle: string;
  /** Color de la categoría (la barra y el número). */
  color: string;
  /** Pie: «Disponible» o «Próximamente», herramientas… */
  footer: string[];
};

export function challengeCard({ kicker, title, subtitle, color, footer }: Card): ImageResponse {
  // Los títulos largos bajan de cuerpo para no partirse en cuatro líneas.
  const titleSize = title.length > 60 ? 54 : title.length > 40 ? 62 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "linear-gradient(135deg, #161326 0%, #241b4d 55%, #3b2a8a 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#fff",
                color: "#161326",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              ΔX
            </div>
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2 }}>ACTIVEXREMOTE</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "2px solid rgba(255,255,255,0.35)",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            <span style={{ color: "#ffb547" }}>45</span>
            <span>MIN CHALLENGES</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#c9c1ff" }}>
            <div style={{ width: 36, height: 6, borderRadius: 3, background: color }} />
            <span>{kicker}</span>
          </div>
          <span style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1040 }}>
            {title}
          </span>
          <span style={{ fontSize: 28, lineHeight: 1.35, opacity: 0.8, maxWidth: 980 }}>{subtitle}</span>
        </div>

        <div style={{ display: "flex", gap: 22, fontSize: 22, opacity: 0.7 }}>
          {footer.flatMap((f, i) => (i ? [<span key={`s${i}`}>·</span>, <span key={i}>{f}</span>] : [<span key={i}>{f}</span>]))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
