// ══════════════════════════════════════════════════════════
//  De qué es una campaña de banners
//
//  `course` dice qué se anuncia:
//   · «escuela», «remote-professional», «remote-founder»: el programa;
//   · «challenges»: los 45 MIN CHALLENGES en general (la línea, el pase, el
//     primero gratis);
//   · «challenge:<slug>»: un challenge concreto (lib/challenges/catalog.ts).
//
//  Se guarda en el mismo campo para que todo lo que ya pasa `course` de la
//  campaña a la IA, al lienzo o al ZIP siga funcionando. Este módulo es
//  ligero (sólo el catálogo): lo usan también los componentes del navegador.
// ══════════════════════════════════════════════════════════

import { CATEGORIES, CHALLENGES, FREE_CHALLENGE, challengeBySlug, isAvailable, type Challenge } from "@/lib/challenges/catalog";
import type { AdCourse } from "@/lib/supabase/types";

export const CHALLENGES_GENERAL = "challenges" as const;
const PREFIJO = "challenge:";

/** Los programas de la escuela (lo que había antes de los challenges). */
export const PROGRAMAS = ["escuela", "remote-professional", "remote-founder"] as const satisfies readonly AdCourse[];

export function courseDeChallenge(slug: string): AdCourse {
  return `${PREFIJO}${slug}` as AdCourse;
}

/** El challenge concreto de una campaña, o undefined si no es de uno. */
export function challengeDe(course: string): Challenge | undefined {
  return course.startsWith(PREFIJO) ? challengeBySlug(course.slice(PREFIJO.length)) : undefined;
}

/** ¿Es de los challenges, general o uno concreto? */
export function esDeChallenges(course: string): boolean {
  return course === CHALLENGES_GENERAL || course.startsWith(PREFIJO);
}

/**
 * ¿Se puede decir «gratis»? Sólo de lo que lo es de verdad: la línea entera
 * (el primero es gratis) y el propio challenge gratuito.
 */
export function admiteGratis(course: string): boolean {
  return course === CHALLENGES_GENERAL || course === `${PREFIJO}${FREE_CHALLENGE}`;
}

/** Los challenges que se pueden anunciar: los que ya están disponibles. */
export function challengesAnunciables(): Challenge[] {
  return CHALLENGES.filter(isAvailable);
}

export function cursoValido(course: string): course is AdCourse {
  if ((PROGRAMAS as readonly string[]).includes(course) || course === CHALLENGES_GENERAL) return true;
  const ch = challengeDe(course);
  return Boolean(ch && isAvailable(ch));
}

/** Nombre para el panel («Remote Founder», «Challenges», «Challenge 02 · …»). */
export function nombreCurso(course: string, locale: "es" | "en" = "es", nombres?: Partial<Record<string, string>>): string {
  if (nombres?.[course]) return nombres[course]!;
  if (course === CHALLENGES_GENERAL) return locale === "en" ? "45 MIN CHALLENGES · all" : "45 MIN CHALLENGES · todos";
  const ch = challengeDe(course);
  if (ch) return `Challenge ${String(ch.n).padStart(2, "0")} · ${locale === "en" ? ch.title_en : ch.title}`;
  return course;
}

/** Nombre corto, para el nombre automático de la campaña. */
export function nombreCorto(course: string): string {
  if (course === "escuela") return "Escuela";
  if (course === "remote-founder") return "Founder";
  if (course === "remote-professional") return "Professional";
  if (course === CHALLENGES_GENERAL) return "Challenges";
  const ch = challengeDe(course);
  return ch ? `Challenge ${String(ch.n).padStart(2, "0")}` : course;
}

// ── Acento visual ─────────────────────────────────────────
// Los challenges van en negro y oro, como su página. Uno concreto lleva
// además el color de su categoría dentro.
export type Acento = { accent: string; mesh: string; grad: string; nombre: string; fondo: string };

const ORO = "#E3C27A";

/** #rrggbb → rgba(): Satori no lee bien los hex de 8 cifras. */
function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function acentoChallenges(course: string): Acento | null {
  if (course === CHALLENGES_GENERAL) {
    return {
      accent: "#B8892F",
      nombre: "45 MIN CHALLENGES",
      grad: "linear-gradient(140deg, #F6E2B0, #C9A35A)",
      fondo: "#07060D",
      mesh: `radial-gradient(60% 85% at 12% 18%, rgba(227,194,122,0.55) 0%, transparent 60%), radial-gradient(55% 75% at 88% 12%, rgba(123,108,255,0.45) 0%, transparent 55%), radial-gradient(65% 85% at 78% 88%, rgba(166,124,53,0.6) 0%, transparent 58%), linear-gradient(160deg, #141126 0%, #07060D 100%)`,
    };
  }
  const ch = challengeDe(course);
  if (!ch) return null;
  const color = CATEGORIES[ch.category].color;
  return {
    accent: color,
    nombre: "45 MIN CHALLENGE",
    grad: `linear-gradient(140deg, ${color}, ${ORO})`,
    fondo: "#07060D",
    mesh: `radial-gradient(60% 85% at 12% 18%, ${color} 0%, transparent 60%), radial-gradient(55% 75% at 88% 12%, rgba(227,194,122,0.55) 0%, transparent 55%), radial-gradient(65% 85% at 78% 88%, ${rgba(color, 0.6)} 0%, transparent 58%), linear-gradient(160deg, #141126 0%, #07060D 100%)`,
  };
}
