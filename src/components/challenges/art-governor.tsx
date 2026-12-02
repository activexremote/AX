"use client";

import { useEffect } from "react";

// Pausa las ilustraciones que no se ven. Hay hasta 20 en una página, cada
// una con varias animaciones en bucle (CSS y animateMotion de SVG): si
// corren todas a la vez, el móvil no llega a 10 fotogramas por segundo.
// Se paran fuera de pantalla y, en el marketplace, en las tarjetas que no
// están encendidas. pauseAnimations() es lo único que para las de SVG.
export function ArtGovernor() {
  useEffect(() => {
    const seen = new WeakMap<Element, boolean>();
    const apply = (svg: SVGSVGElement) => {
      const card = svg.closest(".axr-jw");
      const held = card ? card.classList.contains("is-ready") && !card.classList.contains("is-on") : false;
      const off = !seen.get(svg) || held;
      if (off) {
        if (!svg.hasAttribute("data-off")) svg.setAttribute("data-off", "");
        svg.pauseAnimations?.();
      } else {
        svg.removeAttribute("data-off");
        svg.unpauseAnimations?.();
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          seen.set(e.target, e.isIntersecting);
          apply(e.target as SVGSVGElement);
        }
      },
      { rootMargin: "120px" },
    );
    const scan = () =>
      document.querySelectorAll<SVGSVGElement>("svg.axr-art:not([data-watch])").forEach((svg) => {
        svg.setAttribute("data-watch", "");
        io.observe(svg);
      });
    scan();
    // Las secciones con animación propia (cabecera, sección de la home) se
    // quedan quietas cuando no se ven.
    const still = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("is-still", !e.isIntersecting);
      },
      { rootMargin: "80px" },
    );
    document.querySelectorAll(".axr-chx, .axr-hc").forEach((el) => still.observe(el));
    const mo = new MutationObserver((muts) => {
      scan();
      for (const m of muts) {
        if (m.type !== "attributes") continue;
        const el = m.target as Element;
        if (el.classList?.contains("axr-jw")) el.querySelectorAll<SVGSVGElement>("svg.axr-art").forEach(apply);
      }
    });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    return () => {
      io.disconnect();
      still.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
