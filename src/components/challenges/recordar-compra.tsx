"use client";

import { useEffect } from "react";

import { COOKIE_COMPRAS, leerCompras } from "@/lib/challenges/compras-cookie";

/** Apunta en este navegador lo que se acaba de comprar (ver lib/challenges/compras-cookie.ts). */
export function RecordarCompra({ claves }: { claves: string[] }) {
  const lista = claves.join(",");
  useEffect(() => {
    try {
      const actual = document.cookie.split("; ").find((x) => x.startsWith(`${COOKIE_COMPRAS}=`))?.slice(COOKIE_COMPRAS.length + 1);
      const todas = leerCompras(actual);
      for (const k of lista.split(",")) if (k) todas.add(k);
      const valor = encodeURIComponent([...todas].slice(-60).join(","));
      document.cookie = `${COOKIE_COMPRAS}=${valor}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax; secure`;
    } catch {
      // Sin cookies, la landing sigue enseñando «Comprar»: nada más.
    }
  }, [lista]);
  return null;
}
