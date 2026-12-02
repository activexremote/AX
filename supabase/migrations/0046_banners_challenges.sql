-- ══════════════════════════════════════════════════════════
--  Banners de los 45 MIN CHALLENGES
--
--  Una campaña ya no es sólo de la escuela o de un curso: también puede ser
--  de los challenges en general («challenges») o de uno concreto
--  («challenge:<slug>», el slug de lib/challenges/catalog.ts).
-- ══════════════════════════════════════════════════════════

begin;

alter table public.ad_campaigns drop constraint if exists ad_campaigns_course_check;
alter table public.ad_campaigns add constraint ad_campaigns_course_check
  check (
    course in ('escuela', 'remote-professional', 'remote-founder', 'challenges')
    or course ~ '^challenge:[a-z0-9-]+$'
  );

commit;
