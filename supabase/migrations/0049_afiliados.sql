-- ══════════════════════════════════════════════════════════
--  Programa de afiliados de los 45 MIN CHALLENGES
--
--  Cualquiera con cuenta se apunta (acepta las condiciones) y recibe un
--  código. Su enlace lleva ?ref=<código> y los utm_*; la visita deja la
--  cookie axr_ref (60 días, último enlace) y el checkout apunta el afiliado
--  en el pedido. El webhook de Stripe genera las comisiones:
--
--   · primer pago (un challenge o el alta del pase): 20 %;
--   · renovaciones del pase: 5 % durante 12 meses;
--   · sobre lo cobrado sin impuestos, en EUR.
--
--  Cada comisión se puede cobrar 30 días después del pago (devoluciones).
--  Se paga cada trimestre a quien acumula 50 € o más: el equipo transfiere y
--  lo marca en /admin/afiliados (affiliate_payouts).
--
--  Todo se lee y escribe desde el servidor con la clave de servicio: RLS
--  activado y sin políticas.
-- ══════════════════════════════════════════════════════════

begin;

create table if not exists public.affiliate_settings (
  id integer primary key default 1 check (id = 1),
  enabled boolean not null default true,
  first_rate numeric(5,2) not null default 20,
  renewal_rate numeric(5,2) not null default 5,
  renewal_months integer not null default 12,
  min_payout_cents integer not null default 5000,
  hold_days integer not null default 30,
  cookie_days integer not null default 60,
  updated_at timestamptz not null default now()
);
insert into public.affiliate_settings (id) values (1) on conflict (id) do nothing;
alter table public.affiliate_settings enable row level security;

create table if not exists public.affiliates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  code text not null unique check (code ~ '^[a-z0-9][a-z0-9-]{2,31}$'),
  status text not null default 'activo' check (status in ('activo', 'bloqueado')),
  terms_accepted_at timestamptz not null default now(),
  -- Datos de cobro: los rellena el afiliado en su panel.
  payout_method text check (payout_method in ('transferencia', 'paypal')),
  payout_name text,
  payout_account text,
  payout_tax_id text,
  payout_country text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.affiliates enable row level security;

create table if not exists public.affiliate_clicks (
  id bigint generated always as identity primary key,
  affiliate_id uuid not null references public.affiliates(id) on delete cascade,
  created_at timestamptz not null default now(),
  landing_path text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text
);
create index if not exists affiliate_clicks_aff_idx on public.affiliate_clicks (affiliate_id, created_at desc);
alter table public.affiliate_clicks enable row level security;

create table if not exists public.affiliate_payouts (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.affiliates(id) on delete cascade,
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'eur',
  period text not null,
  reference text,
  paid_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);
create index if not exists affiliate_payouts_aff_idx on public.affiliate_payouts (affiliate_id, paid_at desc);
alter table public.affiliate_payouts enable row level security;

create table if not exists public.affiliate_commissions (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid not null references public.affiliates(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  kind text not null check (kind in ('primer_pago', 'renovacion')),
  -- El cobro de Stripe que la genera (sesión o factura): una comisión por cobro.
  stripe_ref text not null unique,
  stripe_payment_intent text,
  base_cents integer not null,
  rate numeric(5,2) not null,
  amount_cents integer not null,
  currency text not null default 'eur',
  status text not null default 'pendiente' check (status in ('pendiente', 'pagada', 'anulada')),
  void_reason text,
  offer text,
  created_at timestamptz not null default now(),
  available_at timestamptz not null,
  payout_id uuid references public.affiliate_payouts(id) on delete set null
);
create index if not exists affiliate_commissions_aff_idx on public.affiliate_commissions (affiliate_id, created_at desc);
create index if not exists affiliate_commissions_order_idx on public.affiliate_commissions (order_id);
create index if not exists affiliate_commissions_pi_idx on public.affiliate_commissions (stripe_payment_intent);
alter table public.affiliate_commissions enable row level security;

alter table public.orders add column if not exists affiliate_id uuid references public.affiliates(id) on delete set null;
create index if not exists orders_affiliate_idx on public.orders (affiliate_id) where affiliate_id is not null;

commit;
