-- ══════════════════════════════════════════════════════════
--  Métricas de los correos (newsletter y ventas automáticas)
--
--  Hasta ahora cada correo guardaba sólo su primer clic y la compra. Para
--  medirlo todo (panel /admin/newsletter):
--
--   · sales_emails.opened_at / opens: la apertura, con un píxel de 1×1 que
--     pasa por /v/<id>/abierto. Un clic también cuenta como apertura (hay
--     quien tiene las imágenes bloqueadas).
--   · sales_emails.clicks y sales_email_clicks: cada clic, con la ruta a la
--     que iba, para saber qué challenge interesa.
--   · sales_emails.unsubscribed_at y marketing_optouts.email_id: qué correo
--     trajo cada baja (el enlace de baja lleva el id del correo).
-- ══════════════════════════════════════════════════════════

begin;

alter table public.sales_emails add column if not exists opened_at timestamptz;
alter table public.sales_emails add column if not exists opens integer not null default 0;
alter table public.sales_emails add column if not exists clicks integer not null default 0;
alter table public.sales_emails add column if not exists unsubscribed_at timestamptz;

-- El clic que ya estaba anotado cuenta como uno.
update public.sales_emails set clicks = 1 where clicked_at is not null and clicks = 0;

create table if not exists public.sales_email_clicks (
  id bigint generated always as identity primary key,
  email_id uuid not null references public.sales_emails(id) on delete cascade,
  ruta text not null,
  slug text,
  at timestamptz not null default now()
);
create index if not exists sales_email_clicks_email_idx on public.sales_email_clicks (email_id);
create index if not exists sales_email_clicks_at_idx on public.sales_email_clicks (at desc);
alter table public.sales_email_clicks enable row level security;

alter table public.marketing_optouts add column if not exists email_id uuid references public.sales_emails(id) on delete set null;

-- Suma atómica para el píxel y los clics (dos aperturas a la vez no se pisan).
create or replace function public.correo_apertura(p_id uuid) returns void
language sql security definer set search_path = public as $$
  update sales_emails set opens = opens + 1, opened_at = coalesce(opened_at, now()) where id = p_id;
$$;

create or replace function public.correo_clic(p_id uuid, p_ruta text, p_slug text) returns text
language plpgsql security definer set search_path = public as $$
declare v_flow text;
begin
  update sales_emails
     set clicks = clicks + 1,
         clicked_at = coalesce(clicked_at, now()),
         opened_at = coalesce(opened_at, now())
   where id = p_id
  returning flow into v_flow;
  if v_flow is not null then
    insert into sales_email_clicks (email_id, ruta, slug) values (p_id, p_ruta, p_slug);
  end if;
  return v_flow;
end;
$$;

revoke all on function public.correo_apertura(uuid) from public, anon, authenticated;
revoke all on function public.correo_clic(uuid, text, text) from public, anon, authenticated;

commit;
