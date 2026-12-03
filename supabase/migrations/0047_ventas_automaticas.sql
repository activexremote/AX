-- ══════════════════════════════════════════════════════════
--  Ventas automáticas por correo
--
--  Los flujos que escriben solos para que se compre más: compras a medias,
--  el challenge gratis sin empezar, un challenge a medias, el siguiente al
--  terminar uno, pasar al pase, del challenge al programa, del programa a los
--  challenges y recuperar un pase cancelado (lib/ventas).
--
--   · sales_emails: un correo enviado por fila (el registro y la deduplicación:
--     cada paso de cada flujo sale una sola vez por persona y referencia),
--     con su clic y la compra que vino después.
--   · marketing_optouts: quien se ha dado de baja de los correos comerciales.
--   · sales_flow_settings: el interruptor de cada flujo y el general («todo»).
--
--  Lo manda /api/cron/ventas, que pg_cron llama cada hora (minuto 17).
-- ══════════════════════════════════════════════════════════

begin;

create table if not exists public.sales_emails (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  user_id uuid references public.profiles(id) on delete set null,
  flow text not null,
  step integer not null,
  ref text not null default '',
  subject text not null,
  status text not null default 'enviado' check (status in ('enviado', 'error')),
  error text,
  sent_at timestamptz not null default now(),
  clicked_at timestamptz,
  converted_order_id uuid references public.orders(id) on delete set null,
  converted_at timestamptz,
  converted_cents integer,
  unique (email, flow, ref, step)
);
create index if not exists sales_emails_sent_idx on public.sales_emails (sent_at desc);
create index if not exists sales_emails_email_idx on public.sales_emails (lower(email));
alter table public.sales_emails enable row level security;

create table if not exists public.marketing_optouts (
  email text primary key,
  created_at timestamptz not null default now(),
  source text not null default 'enlace'
);
alter table public.marketing_optouts enable row level security;

create table if not exists public.sales_flow_settings (
  flow text primary key,
  enabled boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.profiles(id) on delete set null
);
alter table public.sales_flow_settings enable row level security;

-- El interruptor general empieza APAGADO: el equipo revisa los correos de
-- ejemplo y lo enciende desde el panel (/admin/ventas-automaticas).
insert into public.sales_flow_settings (flow, enabled) values ('todo', false) on conflict (flow) do nothing;

commit;

-- Cada hora, si hay secreto en el Vault (ver 0031) y el general está encendido.
select cron.unschedule(jobid) from cron.job where jobname = 'axr-ventas-automaticas';
select cron.schedule(
  'axr-ventas-automaticas',
  '17 * * * *',
  $$
  select net.http_get(
    url := 'https://www.activexremote.com/api/cron/ventas',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret' limit 1)
    ),
    timeout_milliseconds := 110000
  )
  where exists (select 1 from vault.decrypted_secrets where name = 'cron_secret')
    and exists (select 1 from public.sales_flow_settings where flow = 'todo' and enabled);
  $$
);
