// ══════════════════════════════════════════════════════════
//  Lo comprado en este navegador
//
//  La página de gracias apunta en una cookie propia los challenges (o «pase»)
//  que se acaban de pagar aquí. Así, si la persona vuelve a la landing sin
//  haber entrado todavía con su cuenta, ve «Acceder» en vez de «Comprar». No
//  da acceso a nada: sólo cambia el botón, que lleva a iniciar sesión.
// ══════════════════════════════════════════════════════════

export const COOKIE_COMPRAS = "axr_compras";

/** Lo que hay en la cookie: slugs de challenge y, si hay pase, «pase». */
export function leerCompras(valor: string | undefined | null): Set<string> {
  let v = valor ?? "";
  try {
    v = decodeURIComponent(v);
  } catch {
    // Si no se puede leer, como si no hubiera nada.
    v = "";
  }
  return new Set(v.split(",").map((x) => x.trim()).filter((x) => /^[a-z0-9-]{1,80}$/.test(x)));
}
