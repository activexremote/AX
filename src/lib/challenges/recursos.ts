// ══════════════════════════════════════════════════════════
//  Lo que necesitas en cada «Tu turno»
//
//  Cuando el vídeo se para, la tarjeta enseña el archivo que hay que abrir y
//  el enlace a la herramienta donde se hace, sin buscarlo. Sale del propio
//  guion: los pasos ya nombran los archivos («abre guion-entrevista.docx») y
//  las webs («tally.so/signup → Create form»), y PRO dice qué archivos hay y
//  dónde se crea cada cuenta. Así un challenge nuevo lo trae solo; si un paso
//  necesita algo que el texto no nombra, el checkpoint lo declara en
//  `files` / `links`.
// ══════════════════════════════════════════════════════════

import { challengeBySlug, CHALLENGES, isAvailable, type Challenge } from "@/lib/challenges/catalog";
import { deliverablesFor, proFor, videoFor } from "@/lib/challenges/videos";
import type { Checkpoint, DownloadFile, ToolOption } from "@/lib/challenges/videos/types";

export type Enlace = { label: string; url: string; /** La herramienta de PRO a la que corresponde, si la hay. */ tool?: string };
export type RecursosTurno = {
  files: DownloadFile[];
  links: Enlace[];
  /** El paso nombra la plantilla de los entregables (se descarga abajo). */
  plantilla: string | null;
};

const TLD = "com|io|so|ai|video|app|es|co|net|org|dev|me|ly|to|page|site|tech|chat|new|cloud|studio|eu|tv|fm|email|tools|design|run|link|xyz";
const URL_RE = new RegExp(`(?<![\\w@/.-])((?:[a-z0-9-]+\\.)+(?:${TLD}))(\\/[\\w\\-./?=&%#~+]*)?`, "gi");

/** «auth.openai.com» → «openai.com»: lo que identifica a la marca. */
function raiz(host: string): string {
  const p = host.toLowerCase().replace(/^www\./, "").split(".");
  return p.slice(-2).join(".");
}

/** Dominios con muchas herramientas distintas: ahí manda el subdominio. */
const COMPARTIDOS = new Set(["google.com", "facebook.com", "microsoft.com", "linkedin.com", "apple.com", "amazon.com", "meta.com"]);

/** Lo que distingue una web de otra: la raíz, o el host entero en los compartidos. */
function clave(host: string): string {
  const h = host.toLowerCase().replace(/^www\./, "");
  const r = raiz(h);
  return COMPARTIDOS.has(r) ? h : r;
}

/** La primera palabra del nombre de una herramienta, en minúsculas: «Tally», «chatgpt». */
function palabra(nombre: string): string {
  return nombre.toLowerCase().split(/[\s(·,]/)[0].replace(/[^a-z0-9.-]/g, "");
}

/** La herramienta de PRO a la que lleva esta web, si la hay. */
function herramientaDeHost(tools: ToolOption[], host: string): ToolOption | undefined {
  const k = clave(host);
  return (
    tools.find((t) => clave(hostDe(t.signup)) === k) ??
    // drive.google.com es «Google Drive»: en los compartidos, el subdominio está en el nombre.
    (COMPARTIDOS.has(raiz(host)) ? tools.find((t) => new RegExp(`\\b${host.split(".")[0]}\\b`, "i").test(t.name)) : undefined) ??
    // «chatgpt.com» es ChatGPT aunque su alta esté en auth.openai.com.
    tools.find((t) => {
      const p = palabra(t.name);
      return p.length > 3 && !COMPARTIDOS.has(raiz(host)) && host.replace(/^www\./, "").split(".")[0] === p.replace(/\..*$/, "");
    })
  );
}

function hostDe(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Las herramientas de PRO, la elegida y sus dos alternativas. */
export function herramientasDe(slug: string): ToolOption[] {
  const pro = proFor(slug);
  return pro ? pro.tools.flatMap((t) => [t.pick, ...t.alternatives]) : [];
}

/** Las webs que nombran los pasos, con el texto tal cual («tally.so/signup»). */
function webs(texto: string): { host: string; url: string }[] {
  const out: { host: string; url: string }[] = [];
  for (const m of texto.matchAll(URL_RE)) {
    const host = m[1].toLowerCase();
    // Nombres de archivo con extensión parecida a un dominio no cuentan.
    if (/\.(md|xlsx|docx|pdf|csv|json|html|txt|zip|png|svg)$/i.test(host)) continue;
    const path = (m[2] ?? "").replace(/[.,;:)»]+$/, "");
    out.push({ host, url: `https://${host}${path}` });
  }
  return out;
}

export function recursosDe(slug: string, cp: Checkpoint): RecursosTurno {
  const pro = proFor(slug);
  const deliv = deliverablesFor(slug);
  const texto = [cp.title, ...cp.steps].join("\n");
  const bajo = texto.toLowerCase();

  // ── Archivos ──
  const todos = pro?.files ?? [];
  const pedidos = new Set(cp.files ?? []);
  const files = todos.filter((f) => pedidos.has(f.file) || bajo.includes(f.file.toLowerCase()));
  const plantilla = deliv && bajo.includes(deliv.filename.toLowerCase()) ? deliv.filename : null;

  // ── Enlaces ──
  const tools = herramientasDe(slug);
  const links: Enlace[] = [];
  const hosts = new Set<string>();
  const nombres = new Set<string>();
  const add = (e: Enlace) => {
    const k = clave(hostDe(e.url));
    if (!k || hosts.has(k) || (e.tool && nombres.has(e.tool))) return;
    hosts.add(k);
    if (e.tool) nombres.add(e.tool);
    links.push(e);
  };
  for (const e of cp.links ?? []) add(e);
  for (const w of webs(texto)) {
    const tool = herramientaDeHost(tools, w.host);
    add({ label: tool?.name ?? w.host, url: w.url, tool: tool?.name });
  }
  // Las herramientas que el paso nombra sin su web («en Google Calendar…»).
  for (const t of tools) {
    if (nombres.has(t.name)) continue;
    const nombre = t.name.toLowerCase();
    const corto = palabra(t.name);
    // Por la primera palabra sólo si el nombre es esa palabra («Tally», «ChatGPT (Proyectos)»):
    // «Google» sola no dice si es Forms, Drive o Ads.
    const base = nombre.split("(")[0].trim();
    if (bajo.includes(nombre) || bajo.includes(base) || (corto === base && corto.length > 4 && new RegExp(`\\b${corto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(bajo))) {
      add({ label: t.name, url: t.signup, tool: t.name });
    }
  }
  return { files, links: links.slice(0, 5), plantilla };
}

/**
 * El siguiente challenge para seguir aprendiendo: el siguiente disponible
 * del catálogo (vuelve al principio al llegar al último).
 */
export function siguienteDe(slug: string): Challenge | null {
  const lista = CHALLENGES.filter(isAvailable).filter((c) => videoFor(c.slug));
  const i = lista.findIndex((c) => c.slug === slug);
  if (lista.length < 2) return null;
  return lista[(i + 1) % lista.length] ?? null;
}

/** Las cuentas que conviene tener abiertas antes de empezar: la herramienta elegida de cada trabajo. */
export function cuentasDe(slug: string): { job: string; tool: ToolOption }[] {
  const pro = proFor(slug);
  return pro ? pro.tools.map((t) => ({ job: t.job, tool: t.pick })) : [];
}

export { challengeBySlug };
