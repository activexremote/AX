import { NextResponse, type NextRequest } from "next/server";

import { LINK_URL } from "@/lib/seo";
import { darDeBaja } from "@/lib/ventas/bajas";

// La baja de un clic (RFC 8058): Gmail y Apple Mail mandan un POST a la URL
// de List-Unsubscribe. Un GET (alguien que la abre a mano) va a /baja.
export async function POST(request: NextRequest) {
  const t = request.nextUrl.searchParams.get("t") ?? "";
  const ok = await darDeBaja(t, "un-clic", request.nextUrl.searchParams.get("e"));
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 });
}

export async function GET(request: NextRequest) {
  const t = request.nextUrl.searchParams.get("t") ?? "";
  const e = request.nextUrl.searchParams.get("e");
  return NextResponse.redirect(new URL(`/baja?t=${encodeURIComponent(t)}${e ? `&e=${encodeURIComponent(e)}` : ""}`, LINK_URL), 302);
}
