"use client";

import { useActionState } from "react";

import { concederChallenge, liberarDispositivos, type Resultado } from "@/app/admin/challenges/acciones";

// ══════════════════════════════════════════════════════════
//  Formularios del panel de challenges
//
//  Cliente sólo para enseñar el resultado de la acción (ok o el error)
//  junto al botón; la lógica y los permisos están en acciones.ts.
// ══════════════════════════════════════════════════════════

function Aviso({ r }: { r: Resultado }) {
  if (!r) return null;
  return (
    <p className={`axr-adm-note axr-adm-note--${r.tono === "info" ? "warn" : r.tono} axr-chad__msg`} role={r.tono === "bad" ? "alert" : "status"}>
      {r.msg}
    </p>
  );
}

/** Liberar dispositivos: con el email fijo (fila de la tabla) o escrito a mano. */
export function LiberarDispositivos({
  email,
  label,
  working,
  placeholder,
  className,
}: {
  email?: string;
  label: string;
  working: string;
  placeholder?: string;
  className?: string;
}) {
  const [r, action, pending] = useActionState(liberarDispositivos, null);
  return (
    <div className={className}>
      <form action={action} className="axr-chad__inline">
        {email ? <input type="hidden" name="email" value={email} /> : <input type="email" name="email" placeholder={placeholder} required aria-label={placeholder} />}
        <button type="submit" className="axr-btn axr-btn--ghost" disabled={pending}>
          {pending ? working : label}
        </button>
      </form>
      <Aviso r={r} />
    </div>
  );
}

/** Dar o quitar un challenge suelto a una cuenta. */
export function ConcederChallenge({
  challenges,
  t,
}: {
  challenges: { slug: string; label: string }[];
  t: {
    email: string;
    challenge: string;
    choose: string;
    action: string;
    give: string;
    remove: string;
    submit: string;
    working: string;
    emailPh: string;
  };
}) {
  const [r, action, pending] = useActionState(concederChallenge, null);
  return (
    <div className="axr-chad__grant">
      <form action={action} className="axr-chad__grant-form">
        <label>
          <span>{t.email}</span>
          <input type="email" name="email" placeholder={t.emailPh} required />
        </label>
        <label>
          <span>{t.challenge}</span>
          <select name="challenge" required defaultValue="">
            <option value="" disabled>
              {t.choose}
            </option>
            {challenges.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>{t.action}</legend>
          <label className="axr-chad__radio">
            <input type="radio" name="accion" value="dar" defaultChecked /> {t.give}
          </label>
          <label className="axr-chad__radio">
            <input type="radio" name="accion" value="quitar" /> {t.remove}
          </label>
        </fieldset>
        <button type="submit" className="axr-btn" disabled={pending}>
          {pending ? t.working : t.submit}
        </button>
      </form>
      <Aviso r={r} />
    </div>
  );
}
