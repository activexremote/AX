"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { captureAttribution } from "@/lib/analytics/atribucion";
import { PARAM_REF } from "@/lib/afiliados/config";
import { fijarAfiliado, visitaAfiliado } from "@/lib/afiliados/visita";
import { CONSENT_CHANGED_EVENT } from "@/components/consent/consent-banner";

// Guarda los `utm_*` y los identificadores de clic de cada página pública
// (ver lib/analytics/atribucion.ts). Por ruta y no sólo al montar: entre
// páginas de la web se navega sin recargar.
//
// Además, el enlace de afiliado (?ref=…): el clic y la cookie los pone el
// servidor (lib/afiliados/visita.ts). Sin permiso de marketing no hay
// cookie; el código se queda en memoria (no en el navegador) por si la
// persona lo acepta en esta misma visita.
let refPendiente: string | null = null;

export function CapturaAtribucion() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
    const q = new URLSearchParams(window.location.search);
    const ref = q.get(PARAM_REF);
    if (ref) {
      refPendiente = ref;
      const utm = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => [k, q.get(k) ?? undefined]));
      void visitaAfiliado(ref, window.location.pathname, utm).catch(() => undefined);
    }
  }, [pathname]);

  useEffect(() => {
    const alCambiar = (e: Event) => {
      const marketing = (e as CustomEvent<{ marketing?: boolean }>).detail?.marketing;
      if (marketing && refPendiente) void fijarAfiliado(refPendiente).catch(() => undefined);
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, alCambiar);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, alCambiar);
  }, []);

  return null;
}
