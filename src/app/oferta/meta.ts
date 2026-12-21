import type { Metadata, Viewport } from "next";

/** Las landings de anuncios no se indexan: dicen lo mismo que /challenges y competirían con ella. */
export function metaOferta(title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, type: "website", siteName: "ActiveXRemote" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewportOferta: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };
