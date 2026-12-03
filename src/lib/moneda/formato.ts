import { MONEDA_BASE } from "@/lib/moneda/paises";

// ══════════════════════════════════════════════════════════
//  Cómo se escribe un precio convertido
//
//   · Con el «≈» delante: es el cambio del día, no lo que marca el banco.
//   · Sin decimales cuando la moneda no los usa o el importe pasa de 1.000
//     (nadie lee «1.697,63 MXN»); con dos en el resto.
//   · El «$» solo es ambiguo: fuera de EE. UU. va con el código detrás
//     («$1,698 MXN», «$93.17 USD»).
// ══════════════════════════════════════════════════════════

export type Moneda = {
  /** Moneda en la que se enseña (ISO 4217). */
  codigo: string;
  /** Unidades de esa moneda por 1 €. null = no hay cambio: se enseña en euros. */
  tasa: number | null;
  /** País de la visita, para el formato de los números. */
  pais: string | null;
};

const EN_EUROS: Moneda = { codigo: MONEDA_BASE, tasa: null, pais: null };

/** El precio en euros, como siempre se ha escrito en la web. */
export function formatoEuros(cents: number, idioma: string): string {
  return new Intl.NumberFormat(idioma === "en" ? "en-IE" : "es-ES", {
    style: "currency",
    currency: "EUR",
    useGrouping: "always",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

export const enEuros = (m: Moneda | null | undefined) => !m || m.codigo === MONEDA_BASE || !m.tasa;

export function formatoMoneda(cents: number, idioma: string, m: Moneda = EN_EUROS): string {
  if (enEuros(m)) return formatoEuros(cents, idioma);
  const valor = (cents / 100) * (m.tasa as number);
  const lang = idioma === "en" ? "en" : "es";
  const regional = m.pais ? `${lang}-${m.pais}` : lang;
  let fmt: Intl.NumberFormat;
  try {
    fmt = new Intl.NumberFormat(regional, { style: "currency", currency: m.codigo, currencyDisplay: "narrowSymbol" });
  } catch {
    fmt = new Intl.NumberFormat(lang, { style: "currency", currency: m.codigo, currencyDisplay: "narrowSymbol" });
  }
  const decimalesMoneda = fmt.resolvedOptions().maximumFractionDigits ?? 2;
  const decimales = decimalesMoneda === 0 || valor >= 1000 ? 0 : 2;
  const opciones: Intl.NumberFormatOptions = {
    style: "currency",
    currency: m.codigo,
    currencyDisplay: "narrowSymbol",
    useGrouping: "always",
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  };
  let texto: string;
  try {
    texto = new Intl.NumberFormat(regional, opciones).format(valor);
  } catch {
    texto = new Intl.NumberFormat(lang, opciones).format(valor);
  }
  const ambiguo = /(^|[^A-Za-z])\$/.test(texto) && !(m.codigo === "USD" && m.pais === "US");
  return `≈ ${texto}${ambiguo ? ` ${m.codigo}` : ""}`;
}

/** Nombre de la moneda en el idioma de la página («pesos mexicanos», «Mexican Peso»). */
export function nombreMoneda(codigo: string, idioma: string): string {
  try {
    const n = new Intl.DisplayNames([idioma === "en" ? "en" : "es"], { type: "currency" }).of(codigo) ?? codigo;
    return idioma === "en" ? n : n.split(" ").map(plural).join(" ");
  } catch {
    return codigo;
  }
}

// «peso mexicano» → «pesos mexicanos»; «colón costarricense» → «colones costarricenses».
function plural(w: string): string {
  if (/^(de|del|la|el)$/.test(w)) return w;
  if (/[aeiouáéó]$/i.test(w)) return `${w}s`;
  if (/z$/i.test(w)) return `${w.slice(0, -1)}ces`;
  if (/ón$/.test(w)) return `${w.slice(0, -2)}ones`;
  if (/és$/.test(w)) return `${w.slice(0, -2)}eses`;
  if (/[^s]$/.test(w)) return `${w}es`;
  return w;
}
