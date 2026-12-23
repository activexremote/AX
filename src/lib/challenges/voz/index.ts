// Generado por scripts/challenges/voz.mjs. No editar a mano.
// Duración (ms) de cada clip de narración, por challenge.
import V_CHAT_WEB_IA from "./chat-web-ia.json";
import V_INSTAGRAM_DM_IA from "./instagram-dm-ia.json";
import V_TELEGRAM_IA from "./telegram-ia.json";
import V_VALIDA_TU_IDEA from "./valida-tu-idea.json";
import V_WHATSAPP_IA from "./whatsapp-ia.json";

export type VozClip = { ms: number; h: string };
export type Voz = { voice: string; model: string; clips: Record<string, VozClip> };

export const VOZ: Record<string, Voz> = {
  "chat-web-ia": V_CHAT_WEB_IA,
  "instagram-dm-ia": V_INSTAGRAM_DM_IA,
  "telegram-ia": V_TELEGRAM_IA,
  "valida-tu-idea": V_VALIDA_TU_IDEA,
  "whatsapp-ia": V_WHATSAPP_IA,
};
