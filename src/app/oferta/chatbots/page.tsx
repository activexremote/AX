import { OfertaView } from "@/components/oferta/oferta-view";
import { TEXTOS_GRUPO, landingChatbots } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;

export function generateMetadata() {
  const c = landingChatbots();
  return metaOferta(TEXTOS_GRUPO.chatbots.titulo, c.sub);
}

export default function Page() {
  return <OfertaView c={landingChatbots()} />;
}
