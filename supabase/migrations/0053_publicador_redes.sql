-- El publicador de las publicaciones (lib/social/publicar.ts).
--   · social_settings.uploadpost_linkedin_page: la página de empresa de
--     LinkedIn a la que se publica (vacío = perfil personal).
--   · pg_cron llama a /api/cron/publicaciones cada 10 minutos.

alter table public.social_settings add column if not exists uploadpost_linkedin_page text;

select cron.unschedule('axr-publicaciones') where exists (select 1 from cron.job where jobname = 'axr-publicaciones');
select cron.schedule(
  'axr-publicaciones',
  '*/10 * * * *',
  $$
  select net.http_get(
    url := 'https://www.activexremote.com/api/cron/publicaciones',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret' limit 1)
    ),
    timeout_milliseconds := 110000
  )
  where exists (select 1 from vault.decrypted_secrets where name = 'cron_secret');
  $$
);
