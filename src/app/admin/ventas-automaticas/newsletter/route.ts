import { NextResponse, type NextRequest } from "next/server";

import { challengeBySlug } from "@/lib/challenges/catalog";
import { getCurrentProfile } from "@/lib/data/profile";
import { ejemploNewsletter } from "@/lib/newsletter/motor";

// GET /admin/ventas-automaticas/newsletter?s=<slug>&l=es|en&pase=1
// El HTML de la newsletter de un challenge, para verla en el panel tal como llega.
export async function GET(request: NextRequest) {
  const me = await getCurrentProfile();
  if (me?.role !== "administrador") return new NextResponse("No autorizado", { status: 403 });
  const q = request.nextUrl.searchParams;
  const s = q.get("s");
  const c = ejemploNewsletter(s && challengeBySlug(s) ? s : null, q.get("l") === "en" ? "en" : "es", q.get("pase") === "1");
  return new NextResponse(c.html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "no-store" } });
}
