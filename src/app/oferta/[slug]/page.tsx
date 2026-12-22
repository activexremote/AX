import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OfertaView } from "@/components/oferta/oferta-view";
import { landingChallenge } from "@/app/oferta/landings";
import { textoClaro } from "@/app/oferta/claros";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";
import { challengeBySlug, isAvailable, isFreeChallenge } from "@/lib/challenges/catalog";

export const viewport = viewportOferta;

type Params = { params: Promise<{ slug: string }> };

function vendible(slug: string) {
  const ch = challengeBySlug(slug);
  return ch && isAvailable(ch) && !isFreeChallenge(ch.slug) ? ch : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const ch = vendible((await params).slug);
  if (!ch) return {};
  const t = textoClaro(ch);
  return metaOferta(t.titulo, t.desc);
}

export default async function OfertaChallenge({ params }: Params) {
  const ch = vendible((await params).slug);
  if (!ch) notFound();
  return <OfertaView c={landingChallenge(ch)} />;
}
