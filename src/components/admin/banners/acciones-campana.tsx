"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  anadirVariantes,
  borrarCampana,
  masClones,
  moverCampana,
} from "@/app/admin/banners/actions";
import { ElegirCarpeta, type ValorCarpeta } from "@/components/admin/banners/elegir-carpeta";
import { Icono } from "@/components/admin/publicaciones/iconos";
import { angulosDe, type Angulo } from "@/lib/banners/formatos";
import { esDeChallenges } from "@/lib/banners/producto";
import type { BanCopy } from "@/lib/i18n/banners";
import { fill } from "@/lib/i18n/publicaciones";

export function AccionesCampana({
  id,
  copy,
  aprobadas,
  clon = false,
  carpetas,
  carpeta,
  course = "escuela",
}: {
  course?: string;
  id: string;
  copy: BanCopy;
  aprobadas: number;
  clon?: boolean;
  carpetas: { id: string; name: string }[];
  carpeta: string | null;
}) {
  const [destino, setDestino] = useState<ValorCarpeta>({ v: carpeta ?? "", nueva: "" });
  const popCarpeta = useRef<HTMLDetailsElement>(null);
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [angles, setAngles] = useState<Angulo[]>([]);
  const [n, setN] = useState(clon ? 3 : 5);
  const [indicacion, setIndicacion] = useState("");
  const [borrando, setBorrando] = useState(false);
  // Al terminar, el desplegable se cierra: si no, tapa las variantes nuevas.
  const pop = useRef<HTMLDetailsElement>(null);

  return (
    <div className="axr-bancamp__actions">
      {clon ? (
        // Un clon crece desde su referencia, no desde ángulos.
        <details className="axr-ban-pop">
          <summary className="axr-btn axr-btn--ghost">
            <Icono n="capas" /> {copy.moreClones}
          </summary>
          <div className="axr-ban-pop__body">
            <div
              className="axr-ban-count-pick"
              role="radiogroup"
              aria-label={copy.countLabel}
            >
              {[1, 2, 3, 4, 5].map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={n === k}
                  className={n === k ? "is-on" : ""}
                  onClick={() => setN(k)}
                >
                  {k}
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={indicacion}
              onChange={(e) => setIndicacion(e.target.value)}
              placeholder={copy.promptPh}
              maxLength={1500}
            />
            <button
              type="button"
              className="axr-btn"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  setError(null);
                  const r = await masClones(id, n, indicacion);
                  if (r.error) setError(r.error);
                  setIndicacion("");
                  router.refresh();
                })
              }
            >
              <Icono n="chispa" />{" "}
              {pending ? copy.generating : fill(copy.moreClonesGo, n)}
            </button>
          </div>
        </details>
      ) : null}
      {clon ? null : (
        <details className="axr-ban-pop" ref={pop}>
          <summary className="axr-btn axr-btn--ghost">
            <Icono n="mas" /> {copy.addVariants}
          </summary>
          <div className="axr-ban-pop__body">
            <label className="axr-ban-howmany">
              <strong>{copy.addHowMany}</strong>
              <input type="number" min={1} max={8} value={n} onChange={(e) => setN(Math.max(1, Math.min(8, Number(e.target.value) || 1)))} />
            </label>
            <small className="axr-ban-help">{copy.addHint}</small>
            <details className="axr-ban-pop__angles">
              <summary>{copy.addAngles}</summary>
              {angulosDe(course).map((a) => (
                <label key={a}>
                  <input
                    type="checkbox"
                    checked={angles.includes(a)}
                    onChange={() => setAngles((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]))}
                  />
                  <span>
                    <strong>{copy.angle[a]}</strong> <small>{(esDeChallenges(course) ? copy.angleHintChallenges[a as keyof typeof copy.angleHintChallenges] : undefined) ?? copy.angleHint[a]}</small>
                  </span>
                </label>
              ))}
            </details>
            <button
              type="button"
              className="axr-btn"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  setError(null);
                  const r = await anadirVariantes(id, angles, n);
                  if (r.error) setError(r.error);
                  if (pop.current) pop.current.open = false;
                  setAngles([]);
                  router.refresh();
                })
              }
            >
              <Icono n="chispa" /> {pending ? copy.generating : fill(copy.addGo, n)}
            </button>
          </div>
        </details>
      )}

      <details className="axr-ban-pop" ref={popCarpeta}>
        <summary className="axr-btn axr-btn--ghost">
          <Icono n="carpeta" /> {carpetas.find((x) => x.id === carpeta)?.name ?? copy.folderNone}
        </summary>
        <div className="axr-ban-pop__body">
          <strong>{copy.campaignFolder}</strong>
          <ElegirCarpeta carpetas={carpetas} value={destino} onChange={setDestino} copy={copy} />
          <small className="axr-ban-help">{copy.campaignFolderHint}</small>
          <button
            type="button"
            className="axr-btn"
            disabled={pending || (destino.v === "nueva" && !destino.nueva.trim())}
            onClick={() =>
              start(async () => {
                setError(null);
                const r = await moverCampana(id, destino.v === "nueva" ? { nueva: destino.nueva } : { id: destino.v || null });
                if (r.error) setError(r.error);
                else {
                  setDestino({ v: r.id ?? "", nueva: "" });
                  if (popCarpeta.current) popCarpeta.current.open = false;
                }
                router.refresh();
              })
            }
          >
            {copy.moveGo}
          </button>
        </div>
      </details>

      {aprobadas ? (
        <a href={`/admin/banners/${id}/zip`} className="axr-btn">
          <Icono n="descarga" /> {copy.downloadApproved}
        </a>
      ) : null}

      {borrando ? (
        <span className="axr-ban-confirm">
          <button
            type="button"
            className="axr-btn axr-btn--danger"
            disabled={pending}
            title={copy.confirmDelete}
            onClick={() =>
              start(async () => {
                const r = await borrarCampana(id);
                if (r.error) setError(r.error);
                else router.push("/admin/banners");
              })
            }
          >
            <Icono n="papelera" /> {copy.confirmDeleteShort}
          </button>
          <button type="button" className="axr-btn axr-btn--ghost" onClick={() => setBorrando(false)}>
            {copy.cancel}
          </button>
        </span>
      ) : (
        <button type="button" className="axr-btn axr-btn--ghost axr-ban-danger" disabled={pending} onClick={() => setBorrando(true)}>
          <Icono n="papelera" /> {copy.deleteCampaign}
        </button>
      )}
      {error ? <div className="axr-login__error">{error}</div> : null}
    </div>
  );
}

/** Borrar una campaña desde la lista, en dos pasos y sin salir de la lista. */
export function BorrarCampana({ id, copy }: { id: string; copy: BanCopy }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [armado, setArmado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!armado) {
    return (
      <button type="button" className="axr-ban-card__del" aria-label={copy.deleteCampaign} title={copy.deleteCampaign} onClick={() => setArmado(true)}>
        <Icono n="papelera" size={14} />
      </button>
    );
  }
  return (
    <span className="axr-ban-card__confirm" title={copy.confirmDelete}>
      <button
        type="button"
        className="axr-btn axr-btn--danger"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const r = await borrarCampana(id);
            if (r.error) setError(r.error);
            else router.refresh();
          })
        }
      >
        {pending ? "…" : copy.confirmDeleteShort}
      </button>
      <button type="button" className="axr-btn axr-btn--ghost" disabled={pending} onClick={() => setArmado(false)}>
        {copy.cancel}
      </button>
      {error ? <small className="axr-ban-card__err">{error}</small> : null}
    </span>
  );
}
