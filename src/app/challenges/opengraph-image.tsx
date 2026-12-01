import { challengeCard, OG_SIZE } from "@/lib/challenges/og-card";

export const alt = "45 MIN CHALLENGES · ActiveXRemote";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return challengeCard({
    kicker: "Learn something. Build something. Launch something.",
    title: "Construye algo real en 45 minutos",
    subtitle: "Píldoras en vídeo con resultado, plantilla y checklist: tu landing, tu primer agente de IA, tus primeros leads.",
    color: "#ffb547",
    footer: ["20 challenges", "4 categorías", "Sueltos o con el pase mensual"],
  });
}
