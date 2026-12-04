import type { ReactNode } from "react";

import { ARTE as C_MAPA_MERCADO_REMOTO } from "@/components/challenges/arte-pro/mapa-mercado-remoto";
import { ARTE as C_SUELDO_NETO_REMOTO } from "@/components/challenges/arte-pro/sueldo-neto-remoto";
import { ARTE as C_SKILL_GAP_OFERTAS } from "@/components/challenges/arte-pro/skill-gap-ofertas";
import { ARTE as C_CV_ATS } from "@/components/challenges/arte-pro/cv-ats";
import { ARTE as C_LINKEDIN_RECLUTADORES } from "@/components/challenges/arte-pro/linkedin-reclutadores";
import { ARTE as C_PORTFOLIO_PRUEBA } from "@/components/challenges/arte-pro/portfolio-prueba";
import { ARTE as C_MERCADO_OCULTO } from "@/components/challenges/arte-pro/mercado-oculto";
import { ARTE as C_AGENTE_BUSCA_EMPLEO } from "@/components/challenges/arte-pro/agente-busca-empleo";
import { ARTE as C_CRM_CANDIDATURAS } from "@/components/challenges/arte-pro/crm-candidaturas";
import { ARTE as C_REFERENCIAS_INTERNAS } from "@/components/challenges/arte-pro/referencias-internas";
import { ARTE as C_FREELANCE_PUENTE } from "@/components/challenges/arte-pro/freelance-puente";
import { ARTE as C_SIMULADOR_ENTREVISTAS } from "@/components/challenges/arte-pro/simulador-entrevistas";
import { ARTE as C_HISTORIAS_STAR } from "@/components/challenges/arte-pro/historias-star";
import { ARTE as C_PRUEBA_TECNICA_VIDEO } from "@/components/challenges/arte-pro/prueba-tecnica-video";
import { ARTE as C_INGLES_ENTREVISTAS } from "@/components/challenges/arte-pro/ingles-entrevistas";
import { ARTE as C_NEGOCIA_OFERTA } from "@/components/challenges/arte-pro/negocia-oferta";
import { ARTE as C_CONTRATO_REMOTO } from "@/components/challenges/arte-pro/contrato-remoto";
import { ARTE as C_COBRA_MULTIDIVISA } from "@/components/challenges/arte-pro/cobra-multidivisa";
import { ARTE as C_NOMADA_DIGITAL } from "@/components/challenges/arte-pro/nomada-digital";
import { ARTE as C_PRIMEROS_90_DIAS } from "@/components/challenges/arte-pro/primeros-90-dias";

/** Las ilustraciones de los challenges de Professional (21–40). */
export const ART_PRO: Record<string, (c: string) => ReactNode> = {
  "mapa-mercado-remoto": C_MAPA_MERCADO_REMOTO,
  "sueldo-neto-remoto": C_SUELDO_NETO_REMOTO,
  "skill-gap-ofertas": C_SKILL_GAP_OFERTAS,
  "cv-ats": C_CV_ATS,
  "linkedin-reclutadores": C_LINKEDIN_RECLUTADORES,
  "portfolio-prueba": C_PORTFOLIO_PRUEBA,
  "mercado-oculto": C_MERCADO_OCULTO,
  "agente-busca-empleo": C_AGENTE_BUSCA_EMPLEO,
  "crm-candidaturas": C_CRM_CANDIDATURAS,
  "referencias-internas": C_REFERENCIAS_INTERNAS,
  "freelance-puente": C_FREELANCE_PUENTE,
  "simulador-entrevistas": C_SIMULADOR_ENTREVISTAS,
  "historias-star": C_HISTORIAS_STAR,
  "prueba-tecnica-video": C_PRUEBA_TECNICA_VIDEO,
  "ingles-entrevistas": C_INGLES_ENTREVISTAS,
  "negocia-oferta": C_NEGOCIA_OFERTA,
  "contrato-remoto": C_CONTRATO_REMOTO,
  "cobra-multidivisa": C_COBRA_MULTIDIVISA,
  "nomada-digital": C_NOMADA_DIGITAL,
  "primeros-90-dias": C_PRIMEROS_90_DIAS,
};
