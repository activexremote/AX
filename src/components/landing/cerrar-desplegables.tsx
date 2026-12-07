"use client";

import { useEffect } from "react";

/**
 * Cierra el desplegable «Cursos» (un <details>) al tocar fuera, al pulsar
 * Escape o al elegir un enlace. Sin esto sólo se cerraba volviendo a pulsar
 * «Cursos».
 */
export function CerrarDesplegables() {
  useEffect(() => {
    const abiertos = () => [...document.querySelectorAll<HTMLDetailsElement>("details.axr-lp__drop[open]")];
    const fuera = (e: PointerEvent) => {
      for (const d of abiertos()) {
        const dentro = d.contains(e.target as Node);
        if (!dentro || (e.target as HTMLElement).closest(".axr-lp__drop-menu a")) d.open = false;
      }
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      for (const d of abiertos()) {
        d.open = false;
        d.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  return null;
}
