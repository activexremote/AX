import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { enlaceAfiliado } from "@/lib/afiliados/config";
import { afiliadoDe } from "@/lib/afiliados/datos";
import { FORMATOS_AF, destinoDe, piezaAfiliado, type FormatoAf } from "@/lib/afiliados/banners";
import { fuentes } from "@/lib/banners/render";
import { getCurrentProfile } from "@/lib/data/profile";
import { LINK_URL } from "@/lib/seo";

// El banner del afiliado en PNG, con su enlace en el QR.
//   /afiliados/banner/<cuadrado|historia|horizontal>?d=<todos|pase|slug>&lang=es|en&dl=1

export const runtime = "nodejs";

export async function GET(req: NextRequest, { params }: { params: Promise<{ formato: string }> }) {
  const { formato } = await params;
  if (!(formato in FORMATOS_AF)) return new Response("Formato desconocido", { status: 404 });
  const profile = await getCurrentProfile();
  if (!profile) return new Response("Inicia sesión", { status: 401 });
  const af = await afiliadoDe(profile.id);
  if (!af || af.status !== "activo") return new Response("Sin programa de afiliados", { status: 403 });

  const sp = req.nextUrl.searchParams;
  const locale = sp.get("lang") === "en" ? "en" : "es";
  const destino = destinoDe(sp.get("d"));
  const path = `${locale === "en" ? "/en" : ""}/challenges${destino.tipo === "challenge" ? `/${destino.slug}` : destino.tipo === "pase" ? "#precio" : ""}`;
  const canal = `banner-${formato}`;
  const enlace = enlaceAfiliado(LINK_URL, path, af.code, canal);
  const f = formato as FormatoAf;
  const { w, h } = FORMATOS_AF[f];

  const res = new ImageResponse(await piezaAfiliado({ formato: f, destino, enlace, codigo: af.code, locale }), { width: w, height: h, fonts: await fuentes() });
  const headers = new Headers(res.headers);
  headers.set("Cache-Control", "private, max-age=3600");
  if (sp.get("dl")) headers.set("Content-Disposition", `attachment; filename="activexremote_${af.code}_${sp.get("d") ?? "todos"}_${f}.png"`);
  return new Response(res.body, { status: res.status, headers });
}
