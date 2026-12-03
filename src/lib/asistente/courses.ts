import type { CourseKey } from "@/lib/supabase/types";

/**
 * Los cursos a los que se puede asignar un contenido del asistente.
 *
 * Aparte de knowledge.ts para que el formulario del panel, que es de cliente,
 * no arrastre el SDK de OpenAI al navegador.
 */
export const ALL_COURSES: readonly CourseKey[] = ["core", "remote-professional", "remote-founder", "web-abc", "challenges"];

/**
 * Cómo se llama cada curso en el editor de contenidos. `challenges` es el
 * pase de 45 MIN CHALLENGES: una FAQ con ese curso sólo la ve quien tiene el
 * pase activo (y el equipo).
 */
export const COURSE_LABELS: Record<CourseKey, { es: string; en: string }> = {
  core: { es: "Núcleo común", en: "Shared core" },
  "remote-professional": { es: "Remote Professional", en: "Remote Professional" },
  "remote-founder": { es: "Remote Founder", en: "Remote Founder" },
  "web-abc": { es: "Web ABC", en: "Web ABC" },
  challenges: { es: "Pase 45 MIN Challenges", en: "45 MIN Challenges pass" },
};
