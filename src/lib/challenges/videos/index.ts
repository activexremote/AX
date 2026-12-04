import * as C_LANDING_PAGE from "@/lib/challenges/videos/landing-page";
import * as C_VALIDA_TU_IDEA from "@/lib/challenges/videos/valida-tu-idea";
import * as C_PRECIOS_SERVICIOS from "@/lib/challenges/videos/precios-servicios";
import * as C_PRODUCTO_DIGITAL from "@/lib/challenges/videos/producto-digital";
import * as C_BUSINESS_PLAN_IA from "@/lib/challenges/videos/business-plan-ia";
import * as C_PRIMEROS_100_LEADS from "@/lib/challenges/videos/primeros-100-leads";
import * as C_SISTEMA_VENTAS_AUTOMATIZADO from "@/lib/challenges/videos/sistema-ventas-automatizado";
import * as C_META_ADS from "@/lib/challenges/videos/meta-ads";
import * as C_LINKEDIN_B2B from "@/lib/challenges/videos/linkedin-b2b";
import * as C_NEWSLETTER from "@/lib/challenges/videos/newsletter";
import * as C_AGENTE_IA from "@/lib/challenges/videos/agente-ia";
import * as C_MAKE_CHATGPT from "@/lib/challenges/videos/make-chatgpt";
import * as C_WEB_CON_IA from "@/lib/challenges/videos/web-con-ia";
import * as C_MARKETING_CON_IA from "@/lib/challenges/videos/marketing-con-ia";
import * as C_AUTOMATIZA_ADMINISTRACION from "@/lib/challenges/videos/automatiza-administracion";
import * as C_COSTE_EQUIPO_REMOTO from "@/lib/challenges/videos/coste-equipo-remoto";
import * as C_TALENTO_INTERNACIONAL from "@/lib/challenges/videos/talento-internacional";
import * as C_PRIMER_EQUIPO_REMOTO from "@/lib/challenges/videos/primer-equipo-remoto";
import * as C_EMPRESA_INTERNACIONAL from "@/lib/challenges/videos/empresa-internacional";
import * as C_GESTION_EMPRESA_REMOTA from "@/lib/challenges/videos/gestion-empresa-remota";
import * as C_MAPA_MERCADO_REMOTO from "@/lib/challenges/videos/mapa-mercado-remoto";
import * as C_SUELDO_NETO_REMOTO from "@/lib/challenges/videos/sueldo-neto-remoto";
import * as C_SKILL_GAP_OFERTAS from "@/lib/challenges/videos/skill-gap-ofertas";
import * as C_CV_ATS from "@/lib/challenges/videos/cv-ats";
import * as C_LINKEDIN_RECLUTADORES from "@/lib/challenges/videos/linkedin-reclutadores";
import * as C_PORTFOLIO_PRUEBA from "@/lib/challenges/videos/portfolio-prueba";
import * as C_MERCADO_OCULTO from "@/lib/challenges/videos/mercado-oculto";
import * as C_AGENTE_BUSCA_EMPLEO from "@/lib/challenges/videos/agente-busca-empleo";
import * as C_CRM_CANDIDATURAS from "@/lib/challenges/videos/crm-candidaturas";
import * as C_REFERENCIAS_INTERNAS from "@/lib/challenges/videos/referencias-internas";
import * as C_FREELANCE_PUENTE from "@/lib/challenges/videos/freelance-puente";
import * as C_SIMULADOR_ENTREVISTAS from "@/lib/challenges/videos/simulador-entrevistas";
import * as C_HISTORIAS_STAR from "@/lib/challenges/videos/historias-star";
import * as C_PRUEBA_TECNICA_VIDEO from "@/lib/challenges/videos/prueba-tecnica-video";
import * as C_INGLES_ENTREVISTAS from "@/lib/challenges/videos/ingles-entrevistas";
import * as C_NEGOCIA_OFERTA from "@/lib/challenges/videos/negocia-oferta";
import * as C_CONTRATO_REMOTO from "@/lib/challenges/videos/contrato-remoto";
import * as C_COBRA_MULTIDIVISA from "@/lib/challenges/videos/cobra-multidivisa";
import * as C_NOMADA_DIGITAL from "@/lib/challenges/videos/nomada-digital";
import * as C_PRIMEROS_90_DIAS from "@/lib/challenges/videos/primeros-90-dias";
import { chapterStarts, durationOf, type Deliverables, type DeliversLine, type Pro, type VideoScript } from "@/lib/challenges/videos/types";

type Module = { VIDEO: VideoScript; DELIVERABLES: Deliverables; DELIVERS: DeliversLine; PRO?: Pro };

const MODULES: Record<string, Module> = {
  "landing-page": C_LANDING_PAGE,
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

/** Un vídeo sólo cuenta si ya tiene guion de verdad (los esbozos no tienen checkpoints). */
const ready = (m: Module) => m.VIDEO.checkpoints.length > 0;

/** Guion de cada challenge con vídeo. Sin entrada: todavía no tiene. */
export const VIDEOS: Record<string, VideoScript> = Object.fromEntries(
  Object.entries(MODULES).filter(([, m]) => ready(m)).map(([k, m]) => [k, m.VIDEO]),
);

export function videoFor(slug: string): VideoScript | null {
  return VIDEOS[slug] ?? null;
}

export function deliverablesFor(slug: string): Deliverables | null {
  const m = MODULES[slug];
  return m && ready(m) ? m.DELIVERABLES : null;
}

/** Herramientas, descargas y trucos del challenge, si ya los tiene. */
export function proFor(slug: string): Pro | null {
  const m = MODULES[slug];
  return m && ready(m) ? m.PRO ?? null : null;
}

/** Lo que el servidor necesita saber del vídeo para medir el consumo. */
export function videoMeta(slug: string) {
  const v = videoFor(slug);
  if (!v) return null;
  return {
    durationMs: durationOf(v),
    chapters: chapterStarts(v),
    checkpoints: v.checkpoints.map((c) => c.id),
    /** La vista previa abierta: el primer capítulo entero. */
    previewMs: chapterStarts(v)[0]?.end ?? 0,
  };
}
