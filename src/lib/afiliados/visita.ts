"use server";

import { cookies } from "next/headers";

import { afiliadoPorCodigo, ajustes, registrarClic, type Afiliado } from "@/lib/afiliados/datos";
import { COOKIE_REF } from "@/lib/afiliados/config";
import { CONSENT_COOKIE, parseConsent } from "@/lib/consent/config";
import { usuarioActual } from "@/lib/data/usuario";

// ══════════════════════════════════════════════════════════
//  Alguien entra por un enlace de afiliado (?ref=<código>)
//
//  La llama <CapturaAtribucion/> en las páginas públicas.
//   · El clic se cuenta siempre (en nuestra base de datos, sin cookie).
//   · La cookie axr_ref, la que atribuye la compra, sólo con permiso de
//     «Marketing» en el aviso de cookies: es una cookie de afiliación y no
//     está exenta. Si la persona acepta después, el navegador llama a
//     `fijarAfiliado` y se pone entonces.
//  Último enlace gana; dura lo que diga affiliate_settings. Recargar en la
//  media hora siguiente no suma otro clic. El propio afiliado no cuenta.
// ══════════════════════════════════════════════════════════

const REPETIDO_S = 30 * 60;

async function marketingPermitido() {
  return parseConsent((await cookies()).get(CONSENT_COOKIE)?.value)?.c.marketing === true;
}

async function valido(code: string): Promise<{ af: Afiliado; dias: number } | null> {
  const a = await ajustes();
  if (!a.enabled) return null;
  const af = await afiliadoPorCodigo(String(code ?? ""));
  if (!af || af.status !== "activo") return null;
  const yo = await usuarioActual();
  if (yo?.id === af.user_id) return null;
  return { af, dias: a.cookie_days };
}

async function ponerCookie(af: Afiliado, dias: number, ts: number) {
  (await cookies()).set(COOKIE_REF, `${af.code}.${ts}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: dias * 86400,
  });
}

export async function visitaAfiliado(code: string, path: string, utm: Record<string, string | undefined>) {
  try {
    const v = await valido(code);
    if (!v) return;
    const [antes, ts] = ((await cookies()).get(COOKIE_REF)?.value ?? "").split(".");
    const ahora = Math.floor(Date.now() / 1000);
    const repetido = antes === v.af.code && ahora - Number(ts || 0) < REPETIDO_S;
    if (await marketingPermitido()) await ponerCookie(v.af, v.dias, repetido ? Number(ts) : ahora);
    if (!repetido) await registrarClic(v.af, { path: String(path ?? "").slice(0, 200), utm });
  } catch (e) {
    console.error(`[afiliados] visita: ${(e as Error).message}`);
  }
}

/** La persona acaba de aceptar «Marketing» después de entrar por el enlace. */
export async function fijarAfiliado(code: string) {
  try {
    const v = await valido(code);
    if (!v || !(await marketingPermitido())) return;
    await ponerCookie(v.af, v.dias, Math.floor(Date.now() / 1000));
  } catch (e) {
    console.error(`[afiliados] cookie: ${(e as Error).message}`);
  }
}
