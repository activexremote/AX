-- ══════════════════════════════════════════════════════════
--  Banners con la animación del challenge de fondo
--
--  Además de la foto de IA o la subida, una variante puede llevar de fondo
--  la ilustración animada de su challenge (lib/banners/arte.tsx). No es un
--  archivo: image_path = 'arte:<slug>' e image_source = 'arte'. En el MP4 se
--  mueve fotograma a fotograma.
--
--  ad_campaigns.background dice con qué fondo nacen las variantes nuevas de
--  la campaña: 'ia' (foto de IA, lo de siempre) o 'arte'.
-- ══════════════════════════════════════════════════════════

begin;

alter table public.ad_banners drop constraint if exists ad_banners_image_source_check;
alter table public.ad_banners
  add constraint ad_banners_image_source_check check (image_source in ('ia', 'subida', 'ninguna', 'arte'));

alter table public.ad_campaigns
  add column if not exists background text not null default 'ia' check (background in ('ia', 'arte'));

commit;
