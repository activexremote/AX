"use client";

import { useEffect } from "react";

import { COOKIE_ALTA } from "@/lib/analytics/alta";
import { marketingAllowed } from "@/lib/consent/client";

// ══════════════════════════════════════════════════════════
//  El alta de una cuenta nueva
//
//  /auth/callback deja la cookie `axr_alta` («método.usuario») cuando la
//  cuenta acaba de crearse. La primera página pública que se abre después
//  (normalmente el challenge gratis, /challenges/<slug>/ver) la lee aquí y
//  manda el registro:
//
//   · GTM: `sign_up` en el dataLayer, con el método (google o email).
//   · Meta: `CompleteRegistration`, sólo con permiso de marketing.
//
//  Una vez por cuenta y navegador, y la cookie se borra al leerla.
// ══════════════════════════════════════════════════════════

export function AltaTrack() {
  useEffect(() => {
    const crudo = document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${COOKIE_ALTA}=`))
      ?.slice(COOKIE_ALTA.length + 1);
    if (!crudo) return;
    document.cookie = `${COOKIE_ALTA}=; path=/; max-age=0; samesite=lax`;

    const [metodo, usuario = ""] = decodeURIComponent(crudo).split(".");
    const clave = `axr_alta_${usuario}`;
    try {
      if (window.localStorage.getItem(clave)) return;
      window.localStorage.setItem(clave, "1");
    } catch {
      // Sin almacenamiento: se manda igual (la cookie ya no está).
    }
    window.dataLayer?.push({ event: "sign_up", method: metodo || "email", axr_landing: window.location.pathname });
    if (marketingAllowed()) window.fbq?.("track", "CompleteRegistration", { status: true, content_name: window.location.pathname });
  }, []);
  return null;
}
