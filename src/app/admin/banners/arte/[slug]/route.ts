import { escenaArte, hayArte, leerEncuadre } from "@/lib/banners/arte";

// ══════════════════════════════════════════════════════════
//  La animación de un challenge, quieta, para el editor y la galería
//
//  Es el dibujo de la marca (no un archivo del bucket): sale al momento en
//  SVG. Mientras se ve la animación del vídeo, el editor la pinta él mismo
//  fotograma a fotograma (lib/banners/arte.tsx).
// ══════════════════════════════════════════════════════════

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!hayArte(slug)) return new Response("No existe", { status: 404 });
  const encuadre = leerEncuadre(new URL(req.url).searchParams.get("e"));
  return new Response(escenaArte(slug, { t: null, encuadre }), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "private, max-age=3600" },
  });
}
