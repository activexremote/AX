import { NextResponse, type NextRequest } from "next/server";

import { LINK_URL } from "@/lib/seo";
import { createAdminClient } from "@/lib/supabase/admin";
import { rutaSegura } from "@/lib/ventas/plantilla";

// GET /v/<id>?to=/ruta — el clic de un correo de ventas: lo anota (el primero)
// y lleva a la ruta, sólo dentro de la web, con las utm del flujo.
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const to = rutaSegura(request.nextUrl.searchParams.get("to"));
  let flow = "email";
  if (/^[0-9a-f-]{36}$/i.test(id)) {
    const admin = createAdminClient();
    const { data } = await admin.from("sales_emails").select("flow, clicked_at").eq("id", id).maybeSingle();
    if (data) {
      flow = data.flow as string;
      if (!data.clicked_at) await admin.from("sales_emails").update({ clicked_at: new Date().toISOString() }).eq("id", id);
    }
  }
  const url = new URL(to, LINK_URL);
  url.searchParams.set("utm_source", "email");
  url.searchParams.set("utm_medium", flow === "newsletter" ? "newsletter" : "ventas");
  url.searchParams.set("utm_campaign", flow);
  return NextResponse.redirect(url, 302);
}
