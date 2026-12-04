"use client";

import { useActionState, useMemo, useState } from "react";

import { enlaceAfiliado } from "@/lib/afiliados/config";
import { guardarCobro, unirme, type Estado } from "@/app/afiliados/acciones";

type Txt = Record<string, string>;

/** El generador de enlaces: destino + canal → URL con ref y utm_*. */
export function GeneradorEnlace({
  base,
  codigo,
  destinos,
  t,
}: {
  base: string;
  codigo: string;
  destinos: { path: string; label: string }[];
  t: Txt;
}) {
  const [path, setPath] = useState(destinos[0]?.path ?? "/challenges");
  const [canal, setCanal] = useState("");
  const [copiado, setCopiado] = useState(false);
  const url = useMemo(() => enlaceAfiliado(base, path, codigo, canal), [base, path, codigo, canal]);
  const puedeCompartir = typeof navigator !== "undefined" && "share" in navigator;

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      // Sin portapapeles: el enlace está a la vista para copiarlo a mano.
    }
  };

  return (
    <div className="axr-af__card">
      <h2>{t.genTitle}</h2>
      <div className="axr-af__gen">
        <label>
          {t.genDest}
          <select value={path} onChange={(e) => setPath(e.target.value)}>
            {destinos.map((d) => (
              <option key={d.path} value={d.path}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.genChannel}
          <input type="text" value={canal} maxLength={40} placeholder="instagram" onChange={(e) => setCanal(e.target.value)} />
          <small>{t.genChannelHint}</small>
        </label>
      </div>
      <div className="axr-af__link">
        <code>{url}</code>
        <button type="button" className="axr-af__btn" onClick={copiar}>
          {copiado ? t.genCopied : t.genCopy}
        </button>
        {puedeCompartir ? (
          <button
            type="button"
            className="axr-af__btn axr-af__btn--ghost"
            onClick={() => void navigator.share({ text: t.shareText, url }).catch(() => undefined)}
          >
            {t.genShare}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function FormUnirme({ t, condiciones }: { t: Txt; condiciones: string }) {
  const [estado, accion, pendiente] = useActionState<Estado, FormData>(unirme, null);
  return (
    <form action={accion} className="axr-af__card">
      <h2>{t.joinTitle}</h2>
      <p>{t.joinLead}</p>
      <label className="axr-af__check">
        <input type="checkbox" name="acepto" value="1" required />
        <span>
          {t.joinAccept} (<a href={condiciones} target="_blank" rel="noopener">{t.joinTerms}</a>)
        </span>
      </label>
      {estado?.error ? <p className="axr-af__warn">{estado.error === "condiciones" ? t.joinAccept : "Error"}</p> : null}
      <div>
        <button type="submit" className="axr-af__btn" disabled={pendiente}>
          {t.joinButton} →
        </button>
      </div>
    </form>
  );
}

export function FormCobro({
  t,
  inicial,
}: {
  t: Txt;
  inicial: { payout_method: string | null; payout_name: string | null; payout_account: string | null; payout_tax_id: string | null; payout_country: string | null };
}) {
  const [estado, accion, pendiente] = useActionState<Estado, FormData>(guardarCobro, null);
  return (
    <form action={accion} className="axr-af__card">
      <h2>{t.payoutTitle}</h2>
      <p>{t.payoutLead}</p>
      {!inicial.payout_account ? <p className="axr-af__warn">{t.payoutMissing}</p> : null}
      <div className="axr-af__form">
        <label className="full">
          {t.payoutMethod}
          <select name="payout_method" defaultValue={inicial.payout_method ?? "transferencia"}>
            <option value="transferencia">{t.payoutBank}</option>
            <option value="paypal">{t.payoutPaypal}</option>
          </select>
        </label>
        <label>
          {t.payoutName}
          <input type="text" name="payout_name" maxLength={120} defaultValue={inicial.payout_name ?? ""} autoComplete="name" />
        </label>
        <label>
          {t.payoutAccount}
          <input type="text" name="payout_account" maxLength={80} defaultValue={inicial.payout_account ?? ""} autoComplete="off" />
        </label>
        <label>
          {t.payoutTax}
          <input type="text" name="payout_tax_id" maxLength={40} defaultValue={inicial.payout_tax_id ?? ""} autoComplete="off" />
        </label>
        <label>
          {t.payoutCountry}
          <input type="text" name="payout_country" maxLength={60} defaultValue={inicial.payout_country ?? ""} autoComplete="country-name" />
        </label>
      </div>
      <div>
        <button type="submit" className="axr-af__btn" disabled={pendiente}>
          {t.payoutSave}
        </button>{" "}
        {estado?.ok ? <span className="axr-af__ok">{t.payoutSaved}</span> : null}
      </div>
    </form>
  );
}
