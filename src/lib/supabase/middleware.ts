import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";

import { PHONE_OTP_ENABLED } from "@/lib/auth/phone";

const PUBLIC_PATHS = [
  "/bienvenida",
  "/cursos",
  // Los textos legales tienen que ser accesibles sin sesión: el aviso de
  // cookies enlaza a ellos y la LSSI exige acceso permanente y directo.
  "/legal",
  "/glosario",
  "/blog",
  // La landing de campaña. Sin esto el candado del campus mandaba al login a
  // todo el tráfico de anuncios: la ruta es pública, como /bienvenida.
  "/trabajo-remoto",
  // Las landings de los anuncios de Meta (un challenge, empleo, chatbots y la
  // newsletter de Remote & Talent).
  "/oferta",
  // Las páginas de los dry run: la de cada sesión (adonde llevan los enlaces
  // de invitación), su .ics y la de baja de correos. La confirmación de plaza
  // también cuelga de aquí y comprueba la sesión ella misma.
  "/dry-run",
  // El checkout se hace sin cuenta: la cuenta se crea al confirmarse el pago.
  "/matricula",
  // 45 MIN CHALLENGES: el marketplace y las fichas son públicos. El vídeo
  // completo (/challenges/<slug>/ver) comprueba la sesión y el acceso él mismo.
  "/challenges",
  // Vídeos internos (presentación y clase del temario). La URL lleva un código
  // que solo conoce el equipo; sin él, la página da 404. Ver app/privado.
  "/privado",
  "/login",
  "/auth/callback",
  // Recoge la sesión que llega en el fragmento de la URL. Tiene que ser
  // pública: quien aterriza aquí todavía no tiene sesión, justo por eso viene.
  "/auth/sesion",
  "/auth/sign-out",
  // Los correos de ventas: el clic (/v/<id>) y la baja (/baja) van sin sesión.
  "/v/",
  "/baja",
];

/** Segundo paso del registro: el SMS que confirma el teléfono. */
const VERIFY_PATH = "/verificar-telefono";

/**
 * Registro a medias: hay cuenta y sesión, hay un teléfono declarado en el
 * alta, y nadie ha contestado todavía al código.
 *
 * Se mira `user_metadata.phone` y no el perfil a propósito: el usuario ya
 * viene resuelto de `getUser()`, así que la comprobación no cuesta ni una
 * consulta más en cada navegación. Y sólo afecta a quien se registró por el
 * formulario: las cuentas que crea el webhook de Stripe al cobrar una
 * matrícula no traen teléfono en los metadatos y entran como siempre.
 *
 * Mientras el SMS esté apagado esto no se cumple nunca y el candado no
 * existe: se entra con el enlace del correo y punto.
 */
function faltaVerificarTelefono(user: User): boolean {
  if (!PHONE_OTP_ENABLED) return false;
  return Boolean(user.user_metadata?.phone) && !user.phone_confirmed_at;
}

/** Cookie de sesión que Supabase quiere escribir en la respuesta. */
type SessionCookie = { name: string; value: string; options: Record<string, unknown> };

export type SessionResult = {
  /** Respuesta final (login o campus). Si viene, no hay nada más que hacer. */
  redirect?: NextResponse;
  /** Cookies refrescadas, que quien construya la respuesta tiene que copiar. */
  cookies: SessionCookie[];
  /** Si hay sesión. Lo usa el proxy para no redirigir por idioma a quien ya
   *  está dentro del campus: ahí el idioma lo lleva su cookie. */
  hasUser: boolean;
};

/**
 * Refresca la sesión y decide si la ruta se puede ver sin ella.
 *
 * Devuelve las cookies en vez de la respuesta porque el proxy tiene que
 * construir la suya (una reescritura, cuando la URL lleva idioma) y no puede
 * usar la que se armase aquí. Perder esas cookies es perder la sesión en cada
 * navegación, así que quien llama está obligado a copiarlas.
 *
 * `path` es la ruta SIN prefijo de idioma: /en/blog y /blog son la misma
 * página a efectos de permisos.
 */
export async function updateSession(
  request: NextRequest,
  path: string,
): Promise<SessionResult> {
  const cookies: SessionCookie[] = [];

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            cookies.push({ name, value, options: options as Record<string, unknown> });
          });
        },
      },
    },
  );

  // ¿Hay sesión? `getClaims()` verifica la firma del token con las claves
  // públicas del proyecto (ES256), que guarda en memoria: no pregunta al
  // servidor de Supabase en cada petición, como hacía `getUser()`. Si el
  // token ha caducado, lo refresca (eso sí es una llamada) y deja las cookies
  // nuevas en `cookies`.
  // Antes de getClaims(): si no puede renovar la sesión, la vacía aquí mismo.
  const cookiesSesion = request.cookies
    .getAll()
    .filter((c) => /-auth-token(\.\d+)?$/.test(c.name))
    .map((c) => `${c.name}(${c.value.length})`);
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const hayUsuario = typeof claimsData?.claims?.sub === "string";
  // Trae cookie de sesión y aun así no hay nadie: es lo que deja a alguien
  // dando vueltas entre el campus y el login. Al log, sin valores, para ver
  // qué cookies manda ese navegador.
  if (!hayUsuario && cookiesSesion.length) {
    console.warn(
      `[auth] cookie de sesión sin sesión en ${path}: ${cookiesSesion.join(", ")}${claimsError ? ` · ${claimsError.code ?? ""} ${claimsError.message}` : ""}`,
    );
  }
  // El usuario completo sólo hace falta para el candado del SMS (mira si el
  // teléfono está confirmado). Con el SMS apagado, no se pide.
  const user = hayUsuario && PHONE_OTP_ENABLED ? (await supabase.auth.getUser()).data.user : null;

  // La raíz "/" es pública: sirve la landing a invitados y el campus a
  // usuarios con sesión (el reparto lo hace (campus)/layout.tsx).
  // Ficheros que los rastreadores piden sin sesión: si el proxy los manda al
  // login, el sitio queda invisible para los buscadores.
  const isCrawlerFile =
    path === "/robots.txt" ||
    path === "/sitemap.xml" ||
    path === "/llms.txt" ||
    path === "/favicon.ico" ||
    path === "/opengraph-image" ||
    path === "/manifest.webmanifest";

  const isPublic =
    path === "/" ||
    isCrawlerFile ||
    PUBLIC_PATHS.some((p) => path.startsWith(p));

  if (!hayUsuario && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    // Se vuelve a la URL que la persona veía, con su prefijo de idioma.
    url.searchParams.set("redirect", request.nextUrl.pathname);
    return { redirect: NextResponse.redirect(url), cookies, hasUser: false };
  }

  // El campus se queda cerrado hasta que el teléfono esté confirmado. Las
  // páginas públicas siguen abiertas —quien esté a medias puede seguir
  // leyendo el blog— pero "/" no cuenta como pública aquí: para quien tiene
  // sesión, "/" ES el campus.
  if (user && faltaVerificarTelefono(user) && path !== VERIFY_PATH && (path === "/" || !isPublic)) {
    const url = request.nextUrl.clone();
    url.pathname = VERIFY_PATH;
    url.search = "";
    url.searchParams.set("next", request.nextUrl.pathname);
    return { redirect: NextResponse.redirect(url), cookies, hasUser: true };
  }

  // Y al revés: quien no tiene nada pendiente no se queda encallado en la
  // pantalla del SMS si vuelve a ella con el botón de atrás.
  if (hayUsuario && !(user && faltaVerificarTelefono(user)) && path === VERIFY_PATH) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return { redirect: NextResponse.redirect(url), cookies, hasUser: true };
  }

  // El equipo comercial sólo tiene su gestor dentro del panel. Se mira aquí y
  // no en el layout de /admin porque los layouts no se vuelven a ejecutar al
  // navegar entre páginas: el proxy sí, en cada petición. Cuesta una consulta
  // por clave primaria, y sólo en las rutas del panel.
  if (hayUsuario && (path === "/admin" || path.startsWith("/admin/")) && path !== "/admin/comercial" && !path.startsWith("/admin/comercial/")) {
    const { data: perfil } = await supabase.from("profiles").select("role").eq("id", claimsData!.claims.sub).maybeSingle();
    if (perfil?.role === "comercial") {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/comercial";
      url.search = "";
      return { redirect: NextResponse.redirect(url), cookies, hasUser: true };
    }
  }

  if (hayUsuario && path === "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return { redirect: NextResponse.redirect(url), cookies, hasUser: true };
  }

  return { cookies, hasUser: hayUsuario };
}
