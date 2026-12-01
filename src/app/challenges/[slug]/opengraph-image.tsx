import { notFound } from "next/navigation";
import { challengeCard, OG_SIZE } from "@/lib/challenges/og-card";
import { CATEGORIES, CHALLENGES, challengeBySlug, isAvailable } from "@/lib/challenges/catalog";

export const alt = "45 MIN CHALLENGE · ActiveXRemote";
export const size = OG_SIZE;
export const contentType = "image/png";

// Una tarjeta por challenge, generada al compilar.
export function generateStaticParams() {
  return CHALLENGES.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ch = challengeBySlug(slug);
  if (!ch) notFound();
  const cat = CATEGORIES[ch.category];
  const estado = isAvailable(ch) ? "Disponible" : ch.launch ? `Próximamente · Lanzamiento ${ch.launch}` : "Próximamente";
  return challengeCard({
    kicker: `${String(ch.n).padStart(2, "0")} · ${cat.label}`,
    title: ch.title,
    subtitle: ch.outcome,
    color: cat.color,
    footer: [estado, ch.tools.slice(0, 3).join(", "), "Resultado, plantilla y checklist"],
  });
}
