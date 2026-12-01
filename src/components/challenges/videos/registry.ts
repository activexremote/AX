import type { ReactNode } from "react";

import type { SceneProps } from "@/components/challenges/videos/kit";
import { LANDING_SCENES } from "@/components/challenges/videos/landing-page";

/** Cómo se pinta cada escena de cada vídeo. El guion está en lib/challenges/videos. */
export const SCENES: Record<string, Record<string, (p: SceneProps) => ReactNode>> = {
  "landing-page": LANDING_SCENES,
};
