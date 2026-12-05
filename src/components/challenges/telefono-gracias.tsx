"use client";

import { useState, type FormEvent } from "react";

import { guardarTelefonoPedido } from "@/app/challenges/actions";

// Después de pagar: el teléfono, opcional, para ayudar si algo falla con el acceso.
export function TelefonoGracias({
  sessionId,
  t,
}: {
  sessionId: string;
  t: { phoneTitle: string; phoneBody: string; phoneLabel: string; phoneSave: string; phoneDone: string; phoneError: string };
}) {
  const [phone, setPhone] = useState("");
  const [estado, setEstado] = useState<"form" | "guardando" | "hecho" | "error">("form");

  async function guardar(e: FormEvent) {
    e.preventDefault();
    setEstado("guardando");
    const r = await guardarTelefonoPedido(sessionId, phone).catch(() => ({ ok: false }));
    setEstado(r.ok ? "hecho" : "error");
  }

  if (estado === "hecho") {
    return (
      <p className="axr-ch-tel axr-ch-tel--ok" role="status">
        {t.phoneDone}
      </p>
    );
  }
  return (
    <form className="axr-ch-tel" onSubmit={guardar}>
      <b>{t.phoneTitle}</b>
      <p>{t.phoneBody}</p>
      <div className="axr-ch-tel__row">
        <label>
          <span className="axr-ch-tel__sr">{t.phoneLabel}</span>
          <input type="tel" inputMode="tel" autoComplete="tel" required maxLength={32} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+34 600 000 000" />
        </label>
        <button type="submit" disabled={estado === "guardando" || phone.replace(/\D/g, "").length < 6}>
          {t.phoneSave}
        </button>
      </div>
      {estado === "error" && (
        <small role="alert" className="axr-ch-tel__err">
          {t.phoneError}
        </small>
      )}
    </form>
  );
}
