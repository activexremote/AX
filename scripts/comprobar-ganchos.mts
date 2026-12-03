// Comprueba los ganchos verificados de los banners (src/lib/banners/ganchos.ts)
// contra la ficha PRO y el guion de cada challenge: los textos de precio
// tienen que seguir en la ficha y los minutos, en su paso. También mira que
// cada titular quepa (10 palabras) y que no haya ganchos de un challenge que
// no existe. Sale con código 1 si algo no cuadra.
//
//   npx tsx scripts/comprobar-ganchos.mts
import * as G0 from "../src/lib/banners/ganchos";
import * as V0 from "../src/lib/challenges/videos";
import * as C0 from "../src/lib/challenges/catalog";

const pick = <T,>(m: T): T => ((m as { default?: T }).default ?? m);
const { GANCHOS, ganchosDe } = pick(G0);
const { proFor, videoFor } = pick(V0);
const { CHALLENGES, isAvailable } = pick(C0);

const fallos: string[] = [];
const palabras = (s: string) => s.split(/\s+/).filter(Boolean).length;

for (const [slug, lista] of Object.entries(GANCHOS)) {
  const ch = CHALLENGES.find((c) => c.slug === slug);
  if (!ch) {
    fallos.push(`${slug}: no es un challenge del catálogo`);
    continue;
  }
  const pro = proFor(slug);
  const planes = (pro?.tools ?? []).flatMap((t) => [t.pick, ...t.alternatives]).map((o) => `${o.plan} ${o.deal?.text ?? ""}`).join("\n");
  const pasos = videoFor(slug)?.checkpoints ?? [];
  for (const g of lista) {
    for (const c of g.comprobar ?? []) if (!planes.includes(c)) fallos.push(`${slug}/${g.id}: la ficha PRO ya no dice «${c}»`);
    if (g.paso) {
      const p = pasos.find((x) => x.title === g.paso!.titulo);
      if (!p) fallos.push(`${slug}/${g.id}: no hay ningún paso «${g.paso.titulo}»`);
      else if (p.minutes !== g.paso.min) fallos.push(`${slug}/${g.id}: «${g.paso.titulo}» dura ${p.minutes} min, no ${g.paso.min}`);
    }
  }
}

// Los «pasos de menos de 10 minutos», sólo donde todos lo son.
for (const ch of CHALLENGES.filter(isAvailable)) {
  const corto = ganchosDe(`challenge:${ch.slug}`).some((g) => g.id === "pasos-cortos");
  const max = Math.max(0, ...(videoFor(ch.slug)?.checkpoints ?? []).map((c) => c.minutes));
  if (corto && max >= 10) fallos.push(`${ch.slug}: dice «pasos de menos de 10 minutos» y tiene uno de ${max}`);
}

for (const course of ["challenges", ...CHALLENGES.filter(isAvailable).map((c) => `challenge:${c.slug}`)]) {
  for (const g of ganchosDe(course)) {
    for (const lang of ["es", "en"] as const) {
      const n = palabras(g[lang].headline);
      if (n > 10) fallos.push(`${course}/${g.id} (${lang}): el titular tiene ${n} palabras`);
      if (palabras(g[lang].sub) > 14) fallos.push(`${course}/${g.id} (${lang}): la línea de apoyo pasa de 14 palabras`);
      if (palabras(g[lang].kicker) > 4) fallos.push(`${course}/${g.id} (${lang}): la etiqueta pasa de 4 palabras`);
    }
  }
}

const total = Object.values(GANCHOS).reduce((n, l) => n + l.length, 0);
if (fallos.length) {
  console.error(`✗ ${fallos.length} gancho(s) que revisar:\n${fallos.map((f) => `  · ${f}`).join("\n")}`);
  process.exit(1);
}
console.log(`✓ ${total} ganchos comprobados contra las fichas PRO y los guiones.`);
