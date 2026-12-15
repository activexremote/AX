import { NextResponse, type NextRequest } from "next/server";

import { challengeBySlug, type Challenge } from "@/lib/challenges/catalog";
import { getCurrentProfile } from "@/lib/data/profile";
import { edicion } from "@/lib/newsletter/contenido";
import { pintarNewsletter } from "@/lib/newsletter/plantilla";
import { createAdminClient } from "@/lib/supabase/admin";

// GET /admin/newsletter/ver?id=<sales_emails.id>
// La newsletter que recibió esa persona, pintada otra vez con su challenge,
// sus tres relacionados, su idioma y su nombre. Sin rastreo: el píxel y los
// enlaces llevan un id vacío (no cuentan aperturas ni clics) y el enlace de
// baja está desactivado, para que verla desde el panel no toque sus cifras.
// Los precios son los de ahora: si han cambiado desde el envío, salen los nuevos.
const VACIO = "00000000-0000-0000-0000-000000000000";

export async function GET(request: NextRequest) {
  const me = await getCurrentProfile();
  if (me?.role !== "administrador") return new NextResponse("No autorizado", { status: 403 });
  const id = request.nextUrl.searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new NextResponse("Falta el id", { status: 400 });

  const admin = createAdminClient();
  const { data: f } = await admin.from("sales_emails").select("email, user_id, flow, meta").eq("id", id).maybeSingle();
  const meta = (f?.meta ?? null) as { slug?: string; rel?: string[]; l?: "es" | "en"; p?: boolean } | null;
  const principal = meta?.slug ? challengeBySlug(meta.slug) : null;
  if (!f || f.flow !== "newsletter" || !principal) return new NextResponse("No encontrada", { status: 404 });

  const [perfil, pedido] = await Promise.all([
    f.user_id ? admin.from("profiles").select("full_name").eq("id", f.user_id).maybeSingle() : Promise.resolve({ data: null }),
    meta?.l ? Promise.resolve({ data: null }) : admin.from("orders").select("locale").ilike("email", f.email as string).order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  const locale: "es" | "en" = meta?.l ?? ((pedido.data as { locale?: string } | null)?.locale === "en" ? "en" : "es");
  const nombre = (((perfil.data as { full_name?: string } | null)?.full_name ?? "").trim().split(/\s+/)[0] ?? "") || "";
  const rel = (meta?.rel ?? []).map((s) => challengeBySlug(s)).filter((c): c is Challenge => Boolean(c));

  const e = edicion({ challenge: principal, relacionados: rel, locale, nombre, conPase: meta?.p ?? false });
  const html = pintarNewsletter(e, VACIO, f.email as string, locale).html.replace(/href="[^"]*\/baja\?[^"]*"/g, 'href="#" onclick="return false"');
  return new NextResponse(html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "no-store" } });
}
