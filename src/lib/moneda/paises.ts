// ══════════════════════════════════════════════════════════
//  En qué moneda se enseñan los precios según el país de la visita
//
//  El precio de verdad es en euros (lib/stripe/catalog.ts): es lo que se
//  cobra y lo que va en los datos estructurados. Esto sólo decide en qué
//  moneda se ENSEÑA en la web, convertido al cambio del día.
//
//  Países de la zona euro, o que no estén en la lista: euros.
// ══════════════════════════════════════════════════════════

export const MONEDA_BASE = "EUR";

/** País (ISO 3166-1 alfa-2, el que da Vercel) → moneda (ISO 4217). */
export const MONEDA_DE_PAIS: Record<string, string> = {
  // Norteamérica
  US: "USD", CA: "CAD", MX: "MXN",
  // Centroamérica y Caribe
  GT: "GTQ", BZ: "BZD", SV: "USD", HN: "HNL", NI: "NIO", CR: "CRC", PA: "USD",
  CU: "USD", DO: "DOP", PR: "USD", HT: "HTG", JM: "JMD", TT: "TTD", BS: "BSD", BB: "BBD",
  // Sudamérica
  CO: "COP", VE: "USD", EC: "USD", PE: "PEN", BO: "BOB", CL: "CLP", AR: "ARS",
  UY: "UYU", PY: "PYG", BR: "BRL", GY: "GYD", SR: "SRD",
  // Europa fuera del euro
  GB: "GBP", IM: "GBP", JE: "GBP", GG: "GBP", GI: "GBP",
  CH: "CHF", LI: "CHF", NO: "NOK", SE: "SEK", DK: "DKK", IS: "ISK",
  PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", RS: "RSD", TR: "TRY", UA: "UAH",
  // Resto
  AU: "AUD", NZ: "NZD", JP: "JPY", IN: "INR", AE: "AED", SA: "SAR", IL: "ILS",
  ZA: "ZAR", MA: "MAD", SG: "SGD", HK: "HKD", KR: "KRW", CN: "CNY", PH: "PHP",
  GQ: "XAF",
};

/** Las monedas que se pueden elegir a mano, en el orden del selector. */
export const MONEDAS_ELEGIBLES = [
  "EUR", "USD", "GBP", "MXN", "ARS", "COP", "CLP", "PEN", "UYU", "PYG", "BOB", "BRL",
  "CRC", "GTQ", "HNL", "NIO", "DOP", "CAD", "CHF", "AUD",
];

export function monedaDePais(pais: string | null | undefined): string {
  return (pais && MONEDA_DE_PAIS[pais.toUpperCase()]) || MONEDA_BASE;
}

/** Cookie con la moneda que la persona eligió a mano (manda sobre el país). */
export const COOKIE_MONEDA = "axr_moneda";

export const esCodigoMoneda = (v: unknown): v is string => typeof v === "string" && /^[A-Z]{3}$/.test(v);
