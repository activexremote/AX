import { NextResponse, type NextRequest } from "next/server";

import { LINK_URL } from "@/lib/seo";
import { createAdminClient } from "@/lib/supabase/admin";
import { rutaSegura, slugDeRuta } from "@/lib/ventas/plantilla";

// GET /v/<id>?to=/ruta — el clic de un correo de ventas o de la newsletter:
// lo anota (cada clic, con su ruta, y el primero en clicked_at; un clic
// también cuenta como apertura) y lleva a la ruta, sólo dentro de la web,
// con las utm del flujo.
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const to = rutaSegura(request.nextUrl.searchParams.get("to"));
  let flow = "email";
  if (/^[0-9a-f-]{36}$/i.test(id)) {
    const { data } = await createAdminClient().rpc("correo_clic", { p_id: id, p_ruta: to.slice(0, 300), p_slug: slugDeRuta(to) });
    if (typeof data === "string" && data) flow = data;
  }
  const url = new URL(to, LINK_URL);
  url.searchParams.set("utm_source", "email");
  url.searchParams.set("utm_medium", flow === "newsletter" ? "newsletter" : "ventas");
  url.searchParams.set("utm_campaign", flow);
  return NextResponse.redirect(url, 302);
}
