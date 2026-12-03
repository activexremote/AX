import { NextResponse, type NextRequest } from "next/server";

import { getCurrentProfile } from "@/lib/data/profile";
import { FLUJOS, type FlujoId } from "@/lib/ventas/flujos";
import { ejemplo } from "@/lib/ventas/motor";

// GET /admin/ventas-automaticas/ejemplo?f=<flujo>&p=<paso>&l=es|en
// El HTML de un correo de ejemplo, para verlo en el panel tal como llega.
export async function GET(request: NextRequest) {
  const me = await getCurrentProfile();
  if (me?.role !== "administrador") return new NextResponse("No autorizado", { status: 403 });
  const f = (request.nextUrl.searchParams.get("f") ?? "") as FlujoId;
  const p = Number(request.nextUrl.searchParams.get("p") ?? 0);
  const l = request.nextUrl.searchParams.get("l") === "en" ? "en" : "es";
  if (!(f in FLUJOS) || !(p >= 0 && p < FLUJOS[f].pasos.length)) return new NextResponse("No existe", { status: 404 });
  const c = ejemplo(f, p, l);
  return new NextResponse(c.html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "no-store" } });
}
