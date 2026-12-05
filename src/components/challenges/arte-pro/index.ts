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
import { ARTE as C_INSTAGRAM_DM_IA } from "@/components/challenges/arte-pro/instagram-dm-ia";
import { ARTE as C_MESSENGER_IA } from "@/components/challenges/arte-pro/messenger-ia";
import { ARTE as C_WHATSAPP_IA } from "@/components/challenges/arte-pro/whatsapp-ia";
import { ARTE as C_X_RESPUESTAS_IA } from "@/components/challenges/arte-pro/x-respuestas-ia";
import { ARTE as C_LINKEDIN_MENSAJES_IA } from "@/components/challenges/arte-pro/linkedin-mensajes-ia";
import { ARTE as C_GMAIL_IA } from "@/components/challenges/arte-pro/gmail-ia";
import { ARTE as C_OUTLOOK_IA } from "@/components/challenges/arte-pro/outlook-ia";
import { ARTE as C_SLACK_IA } from "@/components/challenges/arte-pro/slack-ia";
import { ARTE as C_DISCORD_IA } from "@/components/challenges/arte-pro/discord-ia";
import { ARTE as C_TELEGRAM_IA } from "@/components/challenges/arte-pro/telegram-ia";
import { ARTE as C_SHOPIFY_SOPORTE_IA } from "@/components/challenges/arte-pro/shopify-soporte-ia";
import { ARTE as C_WOOCOMMERCE_IA } from "@/components/challenges/arte-pro/woocommerce-ia";
import { ARTE as C_SEGUIMIENTO_PEDIDOS_IA } from "@/components/challenges/arte-pro/seguimiento-pedidos-ia";
import { ARTE as C_RESENAS_IA } from "@/components/challenges/arte-pro/resenas-ia";
import { ARTE as C_CHAT_WEB_IA } from "@/components/challenges/arte-pro/chat-web-ia";
import { ARTE as C_ZENDESK_IA } from "@/components/challenges/arte-pro/zendesk-ia";
import { ARTE as C_HUBSPOT_SOPORTE_IA } from "@/components/challenges/arte-pro/hubspot-soporte-ia";
import { ARTE as C_SMS_IA } from "@/components/challenges/arte-pro/sms-ia";
import { ARTE as C_VOZ_IA } from "@/components/challenges/arte-pro/voz-ia";
import { ARTE as C_OMNICANAL_IA } from "@/components/challenges/arte-pro/omnicanal-ia";
import { ARTE as C_GOOGLE_DRIVE_IA } from "@/components/challenges/arte-pro/google-drive-ia";
import { ARTE as C_DROPBOX_IA } from "@/components/challenges/arte-pro/dropbox-ia";
import { ARTE as C_DUBAI_FREE_ZONE } from "@/components/challenges/arte-pro/dubai-free-zone";
import { ARTE as C_SINGAPUR_PTE } from "@/components/challenges/arte-pro/singapur-pte";
import { ARTE as C_HONG_KONG_LTD } from "@/components/challenges/arte-pro/hong-kong-ltd";
import { ARTE as C_ESTONIA_OU } from "@/components/challenges/arte-pro/estonia-ou";
import { ARTE as C_IRLANDA_LTD } from "@/components/challenges/arte-pro/irlanda-ltd";
import { ARTE as C_CHIPRE_LTD } from "@/components/challenges/arte-pro/chipre-ltd";
import { ARTE as C_MALTA_LTD } from "@/components/challenges/arte-pro/malta-ltd";
import { ARTE as C_ANDORRA_SL } from "@/components/challenges/arte-pro/andorra-sl";
import { ARTE as C_LLC_EEUU } from "@/components/challenges/arte-pro/llc-eeuu";
import { ARTE as C_UK_LTD } from "@/components/challenges/arte-pro/uk-ltd";
import { ARTE as C_GEORGIA_IE } from "@/components/challenges/arte-pro/georgia-ie";
import { ARTE as C_BULGARIA_EOOD } from "@/components/challenges/arte-pro/bulgaria-eood";
import { ARTE as C_VISADO_ESPANA_TELETRABAJO } from "@/components/challenges/arte-pro/visado-espana-teletrabajo";
import { ARTE as C_PORTUGAL_D8 } from "@/components/challenges/arte-pro/portugal-d8";
import { ARTE as C_TAILANDIA_DTV } from "@/components/challenges/arte-pro/tailandia-dtv";
import { ARTE as C_EMIRATOS_RESIDENCIA } from "@/components/challenges/arte-pro/emiratos-residencia";
import { ARTE as C_MALTA_NOMADA } from "@/components/challenges/arte-pro/malta-nomada";
import { ARTE as C_CROACIA_NOMADA } from "@/components/challenges/arte-pro/croacia-nomada";
import { ARTE as C_GRECIA_NOMADA } from "@/components/challenges/arte-pro/grecia-nomada";
import { ARTE as C_SALIR_ESPANA } from "@/components/challenges/arte-pro/salir-espana";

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
  "instagram-dm-ia": C_INSTAGRAM_DM_IA,
  "messenger-ia": C_MESSENGER_IA,
  "whatsapp-ia": C_WHATSAPP_IA,
  "x-respuestas-ia": C_X_RESPUESTAS_IA,
  "linkedin-mensajes-ia": C_LINKEDIN_MENSAJES_IA,
  "gmail-ia": C_GMAIL_IA,
  "outlook-ia": C_OUTLOOK_IA,
  "slack-ia": C_SLACK_IA,
  "discord-ia": C_DISCORD_IA,
  "telegram-ia": C_TELEGRAM_IA,
  "shopify-soporte-ia": C_SHOPIFY_SOPORTE_IA,
  "woocommerce-ia": C_WOOCOMMERCE_IA,
  "seguimiento-pedidos-ia": C_SEGUIMIENTO_PEDIDOS_IA,
  "resenas-ia": C_RESENAS_IA,
  "chat-web-ia": C_CHAT_WEB_IA,
  "zendesk-ia": C_ZENDESK_IA,
  "hubspot-soporte-ia": C_HUBSPOT_SOPORTE_IA,
  "sms-ia": C_SMS_IA,
  "voz-ia": C_VOZ_IA,
  "omnicanal-ia": C_OMNICANAL_IA,
  "google-drive-ia": C_GOOGLE_DRIVE_IA,
  "dropbox-ia": C_DROPBOX_IA,
  "dubai-free-zone": C_DUBAI_FREE_ZONE,
  "singapur-pte": C_SINGAPUR_PTE,
  "hong-kong-ltd": C_HONG_KONG_LTD,
  "estonia-ou": C_ESTONIA_OU,
  "irlanda-ltd": C_IRLANDA_LTD,
  "chipre-ltd": C_CHIPRE_LTD,
  "malta-ltd": C_MALTA_LTD,
  "andorra-sl": C_ANDORRA_SL,
  "llc-eeuu": C_LLC_EEUU,
  "uk-ltd": C_UK_LTD,
  "georgia-ie": C_GEORGIA_IE,
  "bulgaria-eood": C_BULGARIA_EOOD,
  "visado-espana-teletrabajo": C_VISADO_ESPANA_TELETRABAJO,
  "portugal-d8": C_PORTUGAL_D8,
  "tailandia-dtv": C_TAILANDIA_DTV,
  "emiratos-residencia": C_EMIRATOS_RESIDENCIA,
  "malta-nomada": C_MALTA_NOMADA,
  "croacia-nomada": C_CROACIA_NOMADA,
  "grecia-nomada": C_GRECIA_NOMADA,
  "salir-espana": C_SALIR_ESPANA,
};
