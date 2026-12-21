import { OfertaView } from "@/components/oferta/oferta-view";
import { landingRemoteAndTalent } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;
export const metadata = metaOferta("Tu perfil, listo para la próxima oferta · ActiveXRemote × Remote & Talent", "CV, LinkedIn y entrevistas a punto, en challenges de 45 minutos.");

export default function Page() {
  return <OfertaView c={landingRemoteAndTalent()} />;
}
