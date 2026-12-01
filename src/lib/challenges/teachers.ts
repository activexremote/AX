import type { ChallengeCategory } from "@/lib/challenges/catalog";

// ══════════════════════════════════════════════════════════
//  Quién da cada challenge
//
//  De momento, un profe por categoría (decisión de la escuela, 1 dic. 2026).
//  Cuando un challenge tenga otro profe, se le pone `teacher` en el catálogo y
//  se añade aquí; mientras, manda la categoría.
//
//  ⚠︎ Sólo nombre y área. Nada de cargos ni bios que no nos hayan dado: la
//  bio de Isaac vive en trabajo-remoto/faculty.ts, contrastada.
//
//  Fotos en public/team/challenges: recortadas a 4:5 (720×900) y con el mismo
//  etalonaje para que tres fotos de origen distinto parezcan una serie.
// ══════════════════════════════════════════════════════════

export type ChallengeTeacher = {
  id: string;
  name: string;
  photo: string;
  /** Dónde cae la cara en la foto (object-position), para recortar bien en tarjetas de otra proporción. */
  focus: string;
  area: { es: string; en: string };
};

export const CHALLENGE_TEACHERS: Record<string, ChallengeTeacher> = {
  "isaac-betanzos": {
    id: "isaac-betanzos",
    name: "Isaac R. Betanzos",
    photo: "/team/challenges/isaac-betanzos.jpg",
    focus: "50% 20%",
    area: { es: "Remote Business & Global Operations", en: "Remote Business & Global Operations" },
  },
  "oriol-claramunt": {
    id: "oriol-claramunt",
    name: "Oriol Claramunt",
    photo: "/team/challenges/oriol-claramunt.jpg",
    focus: "50% 30%",
    area: { es: "Negocio, marketing y ventas", en: "Business, marketing & sales" },
  },
  "angel-altisent": {
    id: "angel-altisent",
    name: "Àngel Altisent",
    photo: "/team/challenges/angel-altisent.jpg",
    focus: "45% 30%",
    area: { es: "IA y automatización", en: "AI & automation" },
  },
};

const BY_CATEGORY: Record<ChallengeCategory, string> = {
  business: "oriol-claramunt",
  growth: "oriol-claramunt",
  ai: "angel-altisent",
  remote: "isaac-betanzos",
};

export function teacherFor(category: ChallengeCategory): ChallengeTeacher {
  return CHALLENGE_TEACHERS[BY_CATEGORY[category]];
}

/** Los profes en el orden en que se presentan en la landing. */
export function teacherList(): ChallengeTeacher[] {
  return ["oriol-claramunt", "angel-altisent", "isaac-betanzos"].map((id) => CHALLENGE_TEACHERS[id]);
}
