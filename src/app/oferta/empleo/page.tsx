import { OfertaView } from "@/components/oferta/oferta-view";
import { landingEmpleo } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;
export const metadata = metaOferta("Consigue trabajo en remoto · 45 MIN CHALLENGES", "Challenges de 45 minutos para tu CV, tu LinkedIn, tus entrevistas y tu negociación.");

export default function Page() {
  return <OfertaView c={landingEmpleo()} />;
}
