"use client";

import { useFormStatus } from "react-dom";

import { actualizarMarketing } from "@/app/admin/marketing/acciones";

function Boton({ label, busy }: { label: string; busy: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="axr-btn axr-btn--ghost axr-btn--small" disabled={pending} aria-busy={pending}>
      {pending ? busy : label}
    </button>
  );
}

/** «Actualizar»: vacía la caché de 15 minutos del panel de marketing. */
export function ActualizarMarketing({ label, busy }: { label: string; busy: string }) {
  return (
    <form action={actualizarMarketing}>
      <Boton label={label} busy={busy} />
    </form>
  );
}
