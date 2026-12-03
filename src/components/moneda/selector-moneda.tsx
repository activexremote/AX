"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { COOKIE_MONEDA } from "@/lib/moneda/paises";

/** Cambiar a mano la moneda en que se enseñan los precios. Se guarda un año. */
export function SelectorMoneda({
  actual,
  elegida,
  opciones,
  etiqueta,
  auto,
}: {
  actual: string;
  elegida: boolean;
  opciones: { codigo: string; nombre: string }[];
  etiqueta: string;
  auto: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <label className="axr-moneda__sel">
      <span>{etiqueta}</span>
      <select
        value={elegida ? actual : ""}
        disabled={pending}
        onChange={(e) => {
          const v = e.target.value;
          document.cookie = v
            ? `${COOKIE_MONEDA}=${v}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
            : `${COOKIE_MONEDA}=; path=/; max-age=0; samesite=lax`;
          start(() => router.refresh());
        }}
      >
        <option value="">{auto}</option>
        {opciones.map((o) => (
          <option key={o.codigo} value={o.codigo}>
            {o.codigo} · {o.nombre}
          </option>
        ))}
      </select>
    </label>
  );
}
