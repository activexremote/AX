"use client";

import { ChIcon } from "@/components/challenges/icons";
import { useEffect, useState, useTransition, type ReactNode } from "react";

import { checkChallengeDevice, switchToThisDevice, type DeviceGate as Gate } from "@/app/challenges/actions";
import { UpgradeButton, type UpgradeLabels } from "@/components/challenges/upgrade-button";

// Antes de enseñar el vídeo, el servidor mira si ESTE dispositivo es uno de
// los del pase (ver lib/challenges/devices.ts). Si no, se explica por qué y
// qué se puede hacer: cambiar de dispositivo (una vez al mes) o ampliar el pase.

type Labels = {
  checking: string;
  noMobileTitle: string;
  noMobileBody: string;
  takenTitle: string;
  takenBody: string;
  holder: string;
  switchCta: string;
  switching: string;
  tooSoon: string;
  upgrade: string;
};

const fecha = (iso: string) => new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" }).format(new Date(iso));

export function DeviceGate({ slug, labels, upgrade, children }: { slug: string; labels: Labels; upgrade: UpgradeLabels; children: ReactNode }) {
  const [gate, setGate] = useState<Gate | { ok: false; reason: "too_soon"; releaseFrom: string } | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    let alive = true;
    checkChallengeDevice(slug)
      .then((g) => alive && setGate(g))
      .catch(() => alive && setGate({ ok: true, kind: "pc", exempt: true }));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!gate) return <div className="axr-ch-gate is-wait">{labels.checking}</div>;
  if (gate.ok) return <>{children}</>;
  if (gate.reason === "no_access") return null;

  const tooSoon = gate.reason === "too_soon" ? gate.releaseFrom : "releaseFrom" in gate ? gate.releaseFrom : null;
  const noMobile = "reason" in gate && gate.reason === "no_mobile";

  return (
    <div className="axr-ch-gate">
      <span className="axr-ch-gate__icon" aria-hidden>
        <ChIcon name={noMobile ? "phone" : "lock"} size={28} />
      </span>
      <b>{noMobile ? labels.noMobileTitle : labels.takenTitle}</b>
      <p>{noMobile ? labels.noMobileBody : labels.takenBody}</p>
      {"holder" in gate && gate.holder && (
        <p className="axr-ch-gate__holder">
          {labels.holder}: <strong>{gate.holder.label}</strong> · {fecha(gate.holder.lastSeen)}
        </p>
      )}
      <div className="axr-ch-gate__actions">
        {!noMobile &&
          (tooSoon ? (
            <small>{labels.tooSoon.replace("{fecha}", fecha(tooSoon))}</small>
          ) : (
            <button
              type="button"
              className="axr-lp__btn axr-lp__btn--solid"
              disabled={pending}
              onClick={() => start(async () => setGate(await switchToThisDevice(slug)))}
            >
              {pending ? labels.switching : labels.switchCta}
            </button>
          ))}
        {/* Pase PC desde el móvil: la salida es añadir el móvil pagando la diferencia. */}
        {noMobile && (
          <UpgradeButton
            labels={upgrade}
            className="axr-lp__btn axr-lp__btn--solid"
            onDone={() => start(async () => setGate(await checkChallengeDevice(slug)))}
          />
        )}
        <small className="axr-ch-gate__upgrade">{labels.upgrade}</small>
      </div>
    </div>
  );
}
