#!/usr/bin/env node
// Crea en Stripe los productos y precios del catálogo e imprime las líneas
// que hay que pegar en .env.local.
//
//   npm run stripe:setup             # muestra lo que haría
//   npm run stripe:setup -- --write  # lo crea de verdad
//
// Es idempotente: cada precio lleva una clave en sus metadatos (axr_offer), y
// si ya existe uno con esa clave y ese importe, se reutiliza en vez de crear
// un duplicado. Ejecutarlo dos veces no te deja el panel lleno de precios
// repetidos.

import Stripe from "stripe";
import { readFileSync } from "node:fs";
import {
  CHALLENGE_PRICE_CENTS,
  PASS_ANUAL_OFFER,
  PASS_ANUAL_PRICE_CENTS,
  PASS_OFFER,
  PASS_PLUS_ANUAL_OFFER,
  PASS_PLUS_ANUAL_PRICE_CENTS,
  PASS_PLUS_OFFER,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
  availableChallenges,
  challengeOfferKey,
} from "@/lib/challenges/catalog.ts";

const WRITE = process.argv.includes("--write");

// .env.local no lo carga Node por su cuenta.
for (const file of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    // el fichero puede no existir: no es un error
  }
}

const key = process.env.STRIPE_SECRET_KEY;
if (!key) {
  console.error("Falta STRIPE_SECRET_KEY en .env.local (usa la clave de test: sk_test_…).");
  process.exit(1);
}
if (WRITE && !key.startsWith("sk_test_")) {
  console.error(
    "STRIPE_SECRET_KEY no es de test. Este script crea productos: ejecútalo primero\n" +
    "en modo test. Si de verdad quieres tocar la cuenta real, hazlo desde el panel.",
  );
  process.exit(1);
}

const stripe = new Stripe(key);

// ⚠︎ Los cuatro precios de los cursos (formato 2.0) se repiten aquí a mano y tienen que
// coincidir con lib/stripe/catalog.ts: si cambia un importe, este script crea
// un price_… nuevo (no reutiliza el viejo) y hay que pegar el id nuevo en las
// variables de entorno, en local y en Vercel.
const CATALOG = [
  {
    offer: "professional-unico",
    env: "STRIPE_PRICE_PROFESSIONAL_UNICO",
    product: "Remote Professional · 8 semanas",
    description: "Curso online de 8 semanas: clase en directo semanal, vídeos, ejercicios sobre tu caso y diploma de ActiveXRemote.",
    unitAmount: 89000,
    recurring: null,
  },
  {
    offer: "professional-plazos",
    env: "STRIPE_PRICE_PROFESSIONAL_PLAZOS",
    product: "Remote Professional · 8 semanas",
    description: "Curso online de 8 semanas: clase en directo semanal, vídeos, ejercicios sobre tu caso y diploma de ActiveXRemote.",
    unitAmount: 19800,
    recurring: { interval: "month" },
    nickname: "5 plazos de 198 €",
  },
  {
    offer: "founder-unico",
    env: "STRIPE_PRICE_FOUNDER_UNICO",
    product: "Remote Founder · 13 semanas",
    description: "Curso online de 13 semanas: clase en directo semanal, vídeos, clínicas, ejercicios sobre tu negocio, Demo Day y diploma de ActiveXRemote.",
    unitAmount: 149000,
    recurring: null,
  },
  {
    offer: "founder-plazos",
    env: "STRIPE_PRICE_FOUNDER_PLAZOS",
    product: "Remote Founder · 13 semanas",
    description: "Curso online de 13 semanas: clase en directo semanal, vídeos, clínicas, ejercicios sobre tu negocio, Demo Day y diploma de ActiveXRemote.",
    unitAmount: 31800,
    recurring: { interval: "month" },
    nickname: "5 plazos de 318 €",
  },
];

// ── 45 MIN CHALLENGES, desde su registro ──
// Uno por challenge disponible (los «próximamente» no se venden) y el pase,
// que es una suscripción mensual SIN último cobro.
for (const c of availableChallenges()) {
  CATALOG.push({
    offer: challengeOfferKey(c.slug),
    env: `STRIPE_PRICE_CHALLENGE_${c.slug.toUpperCase().replace(/-/g, "_")}`,
    product: `45 MIN CHALLENGE · ${c.title}`,
    description: `${c.outcome} Vídeo animado de 45 minutos, plantilla y checklist.`,
    unitAmount: CHALLENGE_PRICE_CENTS,
    recurring: null,
  });
}
CATALOG.push({
  offer: PASS_OFFER,
  env: "STRIPE_PRICE_CHALLENGES_PASS",
  product: "45 MIN Pass · PC",
  description: "Todos los 45 MIN CHALLENGES publicados mientras la suscripción esté activa, en un dispositivo: tu ordenador. Se cancela cuando quieras.",
  unitAmount: PASS_PRICE_CENTS,
  recurring: { interval: "month" },
  nickname: "Pase mensual · PC",
  open: true,
});
CATALOG.push({
  offer: PASS_PLUS_OFFER,
  env: "STRIPE_PRICE_CHALLENGES_PASS_PLUS",
  product: "45 MIN Pass · PC + móvil",
  description: "Todos los 45 MIN CHALLENGES publicados mientras la suscripción esté activa, en dos dispositivos: tu ordenador y tu móvil. Se cancela cuando quieras.",
  unitAmount: PASS_PLUS_PRICE_CENTS,
  recurring: { interval: "month" },
  nickname: "Pase mensual · PC + móvil",
  open: true,
});
// Los anuales: mismo producto, otro precio. La web los encuentra por su
// lookup_key aunque falte la variable de entorno.
for (const [offer, env, product, unitAmount, nickname] of [
  [PASS_ANUAL_OFFER, "STRIPE_PRICE_CHALLENGES_PASS_ANUAL", "45 MIN Pass · PC", PASS_ANUAL_PRICE_CENTS, "Pase anual · PC (-20 %)"],
  [PASS_PLUS_ANUAL_OFFER, "STRIPE_PRICE_CHALLENGES_PASS_PLUS_ANUAL", "45 MIN Pass · PC + móvil", PASS_PLUS_ANUAL_PRICE_CENTS, "Pase anual · PC + móvil (-20 %)"],
]) {
  CATALOG.push({ offer, env, product, description: "Todos los 45 MIN CHALLENGES publicados mientras la suscripción esté activa.", unitAmount, recurring: { interval: "year" }, nickname, open: true, lookupKey: offer });
}

async function findProduct(name) {
  const found = await stripe.products.search({ query: `name:'${name}'`, limit: 1 });
  return found.data[0] ?? null;
}

async function findPrice(offer, unitAmount) {
  const found = await stripe.prices.search({
    query: `metadata['axr_offer']:'${offer}' AND active:'true'`,
    limit: 10,
  });
  return found.data.find((p) => p.unit_amount === unitAmount) ?? null;
}

const lines = [];
for (const item of CATALOG) {
  const existing = await findPrice(item.offer, item.unitAmount);
  if (existing) {
    console.log(`= ${item.offer.padEnd(18)} ya existe  ${existing.id}`);
    lines.push(`${item.env}=${existing.id}`);
    continue;
  }

  if (!WRITE) {
    console.log(
      `+ ${item.offer.padEnd(18)} se crearía  ${(item.unitAmount / 100).toFixed(2)} €` +
      (item.recurring ? (item.recurring.interval === "year" ? " / año (sin fin)" : item.open ? " / mes (sin fin)" : " / mes ×5") : ""),
    );
    lines.push(`${item.env}=price_…`);
    continue;
  }

  let product = await findProduct(item.product);
  if (!product) {
    product = await stripe.products.create({
      name: item.product,
      description: item.description,
      metadata: { axr: "curso" },
    });
  }

  const price = await stripe.prices.create({
    product: product.id,
    currency: "eur",
    unit_amount: item.unitAmount,
    ...(item.recurring ? { recurring: item.recurring } : {}),
    ...(item.nickname ? { nickname: item.nickname } : {}),
    ...(item.lookupKey ? { lookup_key: item.lookupKey, transfer_lookup_key: true } : {}),
    metadata: { axr_offer: item.offer },
  });
  console.log(`+ ${item.offer.padEnd(18)} creado      ${price.id}`);
  lines.push(`${item.env}=${price.id}`);
}

console.log("\n── Pega esto en .env.local ──────────────────────────────");
console.log(lines.join("\n"));
if (!WRITE) console.log("\n(simulación: vuelve a ejecutarlo con --write para crearlos)");
