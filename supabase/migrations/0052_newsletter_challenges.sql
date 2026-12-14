-- ══════════════════════════════════════════════════════════
--  Newsletter diaria de los 45 MIN CHALLENGES (lib/newsletter)
--
--  Cada día, a cada alumno, un challenge en profundidad y tres relacionados.
--  Se apoya en lo de las ventas automáticas (0047):
--
--   · sales_emails: cada newsletter es una fila del flujo «newsletter» con
--     ref = el día (AAAA-MM-DD), así sale una por persona y día. La columna
--     nueva `meta` guarda qué challenge salió y cuáles abajo, para no repetir
--     y para que todos vayan saliendo por igual.
--   · newsletter_challenges: cuándo apareció cada challenge en el catálogo.
--     Los nuevos se dan de alta solos y pasan delante unos días.
--   · sales_flow_settings: el interruptor «newsletter», APAGADO al empezar.
--
--  Lo manda /api/cron/newsletter, que pg_cron llama cada 10 minutos; el
--  código sólo envía de 9:00 a 21:00 (hora de Madrid) y con el interruptor
--  encendido.
-- ══════════════════════════════════════════════════════════

begin;

alter table public.sales_emails add column if not exists meta jsonb;
create index if not exists sales_emails_flow_idx on public.sales_emails (flow, sent_at desc);

create table if not exists public.newsletter_challenges (
  slug text primary key,
  first_seen_at timestamptz not null default now()
);
alter table public.newsletter_challenges enable row level security;

insert into public.sales_flow_settings (flow, enabled) values ('newsletter', false) on conflict (flow) do nothing;

commit;

select cron.unschedule(jobid) from cron.job where jobname = 'axr-newsletter-challenges';
select cron.schedule(
  'axr-newsletter-challenges',
  '*/10 * * * *',
  $$
  select net.http_get(
    url := 'https://www.activexremote.com/api/cron/newsletter',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret' limit 1)
    ),
    timeout_milliseconds := 110000
  )
  where exists (select 1 from vault.decrypted_secrets where name = 'cron_secret')
    and exists (select 1 from public.sales_flow_settings where flow = 'newsletter' and enabled);
  $$
);
