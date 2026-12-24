import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { ALTA_RECIENTE_MS, COOKIE_ALTA } from "@/lib/analytics/alta";
import { borrarSesion, COOKIE_REINTENTO, VIA_GOOGLE } from "@/lib/auth/google";
import { createClient } from "@/lib/supabase/server";
import { PHONE_OTP_ENABLED } from "@/lib/auth/phone";

/**
 * Aterrizaje del enlace mágico (y del acceso con Google): se canjea el código
 * por sesión y se sigue al destino.
 *
 * Con la verificación por SMS encendida, una cuenta recién creada trae un
 * teléfono que no ha confirmado nadie y se manda al SMS antes que al campus.
 * El proxy vigila lo mismo en cada navegación, así que esto no es la
 * cerradura, sino el ahorro de un salto. Apagada —como está hoy— se va
 * directo al destino.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    // Una sesión vieja en el navegador (alguien que ya había entrado y le
    // caducó) se va antes de canjear. Si no, el cliente intenta renovarla al
    // arrancar, no puede, y al darla por perdida borra también la cookie
    // `-code-verifier` del acceso con Google: el canje falla y sale «Este
    // enlace ya no sirve» por mucho que se repita. La sesión nueva la
    // sustituye igualmente.
    const jar = await cookies();
    borrarSesion(jar);
    const reintentado = jar.has(COOKIE_REINTENTO);
    if (reintentado) jar.set(COOKIE_REINTENTO, "", { path: "/", maxAge: 0 });

    const supabase = await createClient({ sinSesion: true });
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const user = data.user;
      if (PHONE_OTP_ENABLED && user?.user_metadata?.phone && !user.phone_confirmed_at) {
        const verify = new URL("/verificar-telefono", origin);
        verify.searchParams.set("next", next);
        return NextResponse.redirect(verify);
      }
      const res = NextResponse.redirect(`${origin}${next}`);
      // Cuenta recién creada: lo cuenta como registro la primera página
      // pública que se abra (AltaTrack). Sin datos personales: método y id.
      const creada = user?.created_at ? Date.parse(user.created_at) : 0;
      if (user && Date.now() - creada < ALTA_RECIENTE_MS) {
        const metodo = searchParams.get("via") === VIA_GOOGLE ? "google" : "email";
        res.cookies.set(COOKIE_ALTA, `${metodo}.${user.id}`, { path: "/", maxAge: 600, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
      }
      return res;
    }

    // El acceso con Google se empezó en otro navegador (el de una app de
    // correo que luego pasa Google al de verdad) y aquí no está su
    // verificador: se empieza otra vez desde éste, una sola vez.
    console.error(`[auth] canje fallido (${searchParams.get("via") ?? "enlace"}${reintentado ? ", reintento" : ""}): ${error.code ?? ""} ${error.message}`);
    if (searchParams.get("via") === VIA_GOOGLE && !reintentado) {
      const otra = new URL("/auth/google", origin);
      otra.searchParams.set("next", next);
      return NextResponse.redirect(otra);
    }
  }

  // Sin código (o con uno que ya no vale) queda una posibilidad: que los
  // tokens vengan en el FRAGMENTO de la URL, que el servidor no puede ver
  // —no se envía nunca—. Sólo el navegador puede recogerlo, así que se manda
  // a la página que lo hace. El fragmento sobrevive a la redirección.
  const recoger = new URL("/auth/sesion", origin);
  recoger.searchParams.set("next", next);
  if (code) recoger.searchParams.set("error_description", "El enlace ya se había usado o se abrió en otro navegador.");
  return NextResponse.redirect(recoger);
}
