import { OfertaView } from "@/components/oferta/oferta-view";
import { landingChatbots } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;
export const metadata = metaOferta("Monta chatbots con IA · 45 MIN CHALLENGES", "Un bot con IA por canal: WhatsApp, Instagram, web, Telegram, voz y más, en 45 minutos cada uno.");

export default function Page() {
  return <OfertaView c={landingChatbots()} />;
}
