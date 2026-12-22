import { OfertaView } from "@/components/oferta/oferta-view";
import { TEXTOS_GRUPO, landingEmpleo } from "@/app/oferta/landings";
import { metaOferta, viewportOferta } from "@/app/oferta/meta";

export const viewport = viewportOferta;

export function generateMetadata() {
  const c = landingEmpleo();
  return metaOferta(TEXTOS_GRUPO.empleo.titulo, c.sub);
}

export default function Page() {
  return <OfertaView c={landingEmpleo()} />;
}
