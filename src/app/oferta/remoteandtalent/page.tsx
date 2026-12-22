import { OfertaView } from "@/components/oferta/oferta-view";
import { TEXTOS_GRUPO, landingRemoteAndTalent } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;

export function generateMetadata() {
  const c = landingRemoteAndTalent();
  return metaOferta(TEXTOS_GRUPO.remoteandtalent.titulo, c.sub);
}

export default function Page() {
  return <OfertaView c={landingRemoteAndTalent()} />;
}
