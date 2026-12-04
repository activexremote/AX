// Los tamaños de los banners del afiliado (ver banners.tsx).
export const FORMATOS_AF = {
  cuadrado: { w: 1080, h: 1080, label: { es: "Post 1:1", en: "Post 1:1" }, uso: { es: "Instagram, Facebook, LinkedIn", en: "Instagram, Facebook, LinkedIn" } },
  historia: { w: 1080, h: 1920, label: { es: "Historia 9:16", en: "Story 9:16" }, uso: { es: "Stories, Reels, TikTok, WhatsApp", en: "Stories, Reels, TikTok, WhatsApp" } },
  horizontal: { w: 1200, h: 628, label: { es: "Horizontal 1,91:1", en: "Landscape 1.91:1" }, uso: { es: "LinkedIn, X, newsletter, web", en: "LinkedIn, X, newsletter, web" } },
} as const;
export type FormatoAf = keyof typeof FORMATOS_AF;

