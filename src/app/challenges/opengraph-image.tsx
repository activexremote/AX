import { challengeCard, OG_SIZE } from "@/lib/challenges/og-card";
import { minutosTotales, nDisponibles } from "@/lib/challenges/catalog";

export const alt = "45 MIN CHALLENGES · ActiveXRemote";
export const size = OG_SIZE;
export const contentType = "image/png";

const min = new Intl.NumberFormat("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions).format(minutosTotales());

export default function Image() {
  return challengeCard({
    kicker: "Learn something. Build something. Launch something.",
    title: `45 min por challenge. ${min} min con el pase.`,
    subtitle: "Píldoras en vídeo con resultado, plantilla y checklist: tu landing, tu agente de IA, tu CV que pasa el ATS, tu entrevista.",
    color: "#ffb547",
    footer: [`${nDisponibles()} challenges de 45 min`, "Founder, Professional y AI Automation", "Sueltos o con el pase mensual"],
  });
}
