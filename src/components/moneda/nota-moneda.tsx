import { SelectorMoneda } from "@/components/moneda/selector-moneda";
import { nombreMoneda } from "@/lib/moneda/formato";
import { MONEDAS_ELEGIBLES, MONEDA_BASE } from "@/lib/moneda/paises";
import type { PreciosVisita } from "@/lib/moneda/servidor";

import "@/components/moneda/moneda.scss";

// La línea que va junto a los precios cuando salen en otra moneda: de dónde
// sale la cifra, que el precio se fija en euros y un selector para cambiarla.
// A quien ve euros desde la zona euro no se le enseña nada.

const TEXTO = {
  es: {
    convertido: (n: string, c: string) => `Precios orientativos en ${n} (${c}) al cambio de hoy.`,
    base: "El precio se fija en euros: antes de pagar ves el importe exacto que se cobra.",
    euros: "Precios en euros. Antes de pagar ves el importe exacto que se cobra.",
    etiqueta: "Moneda",
    auto: "Automática (según tu país)",
    fuente: "Cambio",
  },
  en: {
    convertido: (n: string, c: string) => `Approximate prices in ${n} (${c}) at today's exchange rate.`,
    base: "Prices are set in euros: before paying you see the exact amount charged.",
    euros: "Prices in euros. Before paying you see the exact amount charged.",
    etiqueta: "Currency",
    auto: "Automatic (by your country)",
    fuente: "Rates",
  },
};

export function NotaMoneda({ p, locale, className }: { p: PreciosVisita; locale: string; className?: string }) {
  if (!p.convertido && !p.elegida && p.monedaPais === MONEDA_BASE) return null;
  const idioma = locale === "en" ? "en" : "es";
  const t = TEXTO[idioma];
  const lista = [...new Set([...(p.monedaPais !== MONEDA_BASE ? [p.monedaPais] : []), ...MONEDAS_ELEGIBLES])];
  const opciones = lista.map((codigo) => ({ codigo, nombre: nombreMoneda(codigo, idioma) }));
  const fuente =
    p.fuente === "er-api" ? (
      <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer nofollow">
        ExchangeRate-API
      </a>
    ) : null;

  return (
    <div className={`axr-moneda${className ? ` ${className}` : ""}`}>
      <p>
        {p.convertido ? (
          <>
            {t.convertido(nombreMoneda(p.moneda.codigo, idioma), p.moneda.codigo)} {t.base}
            {fuente ? (
              <>
                {" "}
                <small>
                  {t.fuente}: {fuente}
                </small>
              </>
            ) : null}
          </>
        ) : (
          t.euros
        )}
      </p>
      <SelectorMoneda actual={p.moneda.codigo} elegida={p.elegida} opciones={opciones} etiqueta={t.etiqueta} auto={t.auto} />
    </div>
  );
}
