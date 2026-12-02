import type { ReactNode } from "react";

import type { SceneProps } from "@/components/challenges/videos/kit";
import { LANDING_SCENES } from "@/components/challenges/videos/landing-page";
import { SCENES as C_VALIDA_TU_IDEA } from "@/components/challenges/videos/valida-tu-idea";
import { SCENES as C_PRECIOS_SERVICIOS } from "@/components/challenges/videos/precios-servicios";
import { SCENES as C_PRODUCTO_DIGITAL } from "@/components/challenges/videos/producto-digital";
import { SCENES as C_BUSINESS_PLAN_IA } from "@/components/challenges/videos/business-plan-ia";
import { SCENES as C_PRIMEROS_100_LEADS } from "@/components/challenges/videos/primeros-100-leads";
import { SCENES as C_SISTEMA_VENTAS_AUTOMATIZADO } from "@/components/challenges/videos/sistema-ventas-automatizado";
import { SCENES as C_META_ADS } from "@/components/challenges/videos/meta-ads";
import { SCENES as C_LINKEDIN_B2B } from "@/components/challenges/videos/linkedin-b2b";
import { SCENES as C_NEWSLETTER } from "@/components/challenges/videos/newsletter";
import { SCENES as C_AGENTE_IA } from "@/components/challenges/videos/agente-ia";
import { SCENES as C_MAKE_CHATGPT } from "@/components/challenges/videos/make-chatgpt";
import { SCENES as C_WEB_CON_IA } from "@/components/challenges/videos/web-con-ia";
import { SCENES as C_MARKETING_CON_IA } from "@/components/challenges/videos/marketing-con-ia";
import { SCENES as C_AUTOMATIZA_ADMINISTRACION } from "@/components/challenges/videos/automatiza-administracion";
import { SCENES as C_COSTE_EQUIPO_REMOTO } from "@/components/challenges/videos/coste-equipo-remoto";
import { SCENES as C_TALENTO_INTERNACIONAL } from "@/components/challenges/videos/talento-internacional";
import { SCENES as C_PRIMER_EQUIPO_REMOTO } from "@/components/challenges/videos/primer-equipo-remoto";
import { SCENES as C_EMPRESA_INTERNACIONAL } from "@/components/challenges/videos/empresa-internacional";
import { SCENES as C_GESTION_EMPRESA_REMOTA } from "@/components/challenges/videos/gestion-empresa-remota";

/** Cómo se pinta cada escena de cada vídeo. El guion está en lib/challenges/videos. */
export const SCENES: Record<string, Record<string, (p: SceneProps) => ReactNode>> = {
  "landing-page": LANDING_SCENES,
  "valida-tu-idea": C_VALIDA_TU_IDEA,
  "precios-servicios": C_PRECIOS_SERVICIOS,
  "producto-digital": C_PRODUCTO_DIGITAL,
  "business-plan-ia": C_BUSINESS_PLAN_IA,
  "primeros-100-leads": C_PRIMEROS_100_LEADS,
  "sistema-ventas-automatizado": C_SISTEMA_VENTAS_AUTOMATIZADO,
  "meta-ads": C_META_ADS,
  "linkedin-b2b": C_LINKEDIN_B2B,
  "newsletter": C_NEWSLETTER,
  "agente-ia": C_AGENTE_IA,
  "make-chatgpt": C_MAKE_CHATGPT,
  "web-con-ia": C_WEB_CON_IA,
  "marketing-con-ia": C_MARKETING_CON_IA,
  "automatiza-administracion": C_AUTOMATIZA_ADMINISTRACION,
  "coste-equipo-remoto": C_COSTE_EQUIPO_REMOTO,
  "talento-internacional": C_TALENTO_INTERNACIONAL,
  "primer-equipo-remoto": C_PRIMER_EQUIPO_REMOTO,
  "empresa-internacional": C_EMPRESA_INTERNACIONAL,
  "gestion-empresa-remota": C_GESTION_EMPRESA_REMOTA,
};
