import { type NextRequest } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";

// GET /v/<id>/abierto — el píxel de 1×1 de cada correo: anota la apertura.
// Ojo al leer la cifra: Apple Mail (Protección de la privacidad) descarga las
// imágenes aunque nadie abra el correo, y quien bloquea imágenes no cuenta
// hasta que hace clic. Por eso el clic es la señal buena.
const GIF = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (/^[0-9a-f-]{36}$/i.test(id)) await createAdminClient().rpc("correo_apertura", { p_id: id });
  return new Response(GIF, {
    headers: { "content-type": "image/gif", "content-length": String(GIF.length), "cache-control": "no-store, no-cache, must-revalidate, private", "x-robots-tag": "noindex" },
  });
}
