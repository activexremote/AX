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

import { SCENES as C_MAPA_MERCADO_REMOTO } from "@/components/challenges/videos/mapa-mercado-remoto";
import { SCENES as C_SUELDO_NETO_REMOTO } from "@/components/challenges/videos/sueldo-neto-remoto";
import { SCENES as C_SKILL_GAP_OFERTAS } from "@/components/challenges/videos/skill-gap-ofertas";
import { SCENES as C_CV_ATS } from "@/components/challenges/videos/cv-ats";
import { SCENES as C_LINKEDIN_RECLUTADORES } from "@/components/challenges/videos/linkedin-reclutadores";
import { SCENES as C_PORTFOLIO_PRUEBA } from "@/components/challenges/videos/portfolio-prueba";
import { SCENES as C_MERCADO_OCULTO } from "@/components/challenges/videos/mercado-oculto";
import { SCENES as C_AGENTE_BUSCA_EMPLEO } from "@/components/challenges/videos/agente-busca-empleo";
import { SCENES as C_CRM_CANDIDATURAS } from "@/components/challenges/videos/crm-candidaturas";
import { SCENES as C_REFERENCIAS_INTERNAS } from "@/components/challenges/videos/referencias-internas";
import { SCENES as C_FREELANCE_PUENTE } from "@/components/challenges/videos/freelance-puente";
import { SCENES as C_SIMULADOR_ENTREVISTAS } from "@/components/challenges/videos/simulador-entrevistas";
import { SCENES as C_HISTORIAS_STAR } from "@/components/challenges/videos/historias-star";
import { SCENES as C_PRUEBA_TECNICA_VIDEO } from "@/components/challenges/videos/prueba-tecnica-video";
import { SCENES as C_INGLES_ENTREVISTAS } from "@/components/challenges/videos/ingles-entrevistas";
import { SCENES as C_NEGOCIA_OFERTA } from "@/components/challenges/videos/negocia-oferta";
import { SCENES as C_CONTRATO_REMOTO } from "@/components/challenges/videos/contrato-remoto";
import { SCENES as C_COBRA_MULTIDIVISA } from "@/components/challenges/videos/cobra-multidivisa";
import { SCENES as C_NOMADA_DIGITAL } from "@/components/challenges/videos/nomada-digital";
import { SCENES as C_PRIMEROS_90_DIAS } from "@/components/challenges/videos/primeros-90-dias";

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
  // Professional (21–40)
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
