-- 45 MIN CHALLENGES: píldoras de 45 minutos en vídeo, sueltas o con pase.
--
-- Es una línea de producto nueva, distinta del relámpago de 4 h (0007): no
-- hay misión corregida ni desbloqueos. Hay un vídeo animado con pausas de
-- «tu turno», una plantilla y un checklist. Y se vende de dos maneras:
--
--   · suelto: se paga una vez y ese challenge queda abierto para siempre;
--   · con el pase: una cuota mensual abre TODOS mientras esté al corriente.
--
-- El contenido NO vive aquí: vive en src/lib/challenges/catalog.ts, igual que
-- el relámpago vive en su .ts. Aquí sólo está quién tiene acceso a qué y qué
-- ha visto cada uno, que es lo que no puede estar en el código.

begin;

------------------------------------------------------------
-- 1. Valores nuevos de enum (en su propia transacción)
------------------------------------------------------------
-- 'challenges' es el pase. Una matrícula activa en 'challenges' = suscripción
-- al corriente. `course_kind('challenges')` devuelve 'relampago', así que el
-- pase NO abre el núcleo del programa largo (ver 0007).
do $$
begin
  if not exists (
    select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
    where t.typname = 'course_key' and e.enumlabel = 'challenges'
  ) then
    alter type public.course_key add value 'challenges';
  end if;

  -- La cuota del pase: ni pago único ni plazos (los plazos se cortan solos al
  -- llegar al último; el pase no tiene último).
  if not exists (
    select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
    where t.typname = 'order_plan' and e.enumlabel = 'mensual'
  ) then
    alter type public.order_plan add value 'mensual';
  end if;

  -- Estados del pase. 'en_plazos' significa «quedan cuotas por pagar», y del
  -- pase no queda ninguna por pagar: se renueva o se cancela.
  if not exists (
    select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
    where t.typname = 'order_status' and e.enumlabel = 'suscrito'
  ) then
    alter type public.order_status add value 'suscrito';
  end if;
  if not exists (
    select 1 from pg_enum e join pg_type t on t.oid = e.enumtypid
    where t.typname = 'order_status' and e.enumlabel = 'cancelado'
  ) then
    alter type public.order_status add value 'cancelado';
  end if;
end$$;

commit;

begin;

------------------------------------------------------------
-- 2. Compras sueltas
------------------------------------------------------------
-- Una fila por challenge comprado. `challenge` es el slug del catálogo en
-- código: un texto y no un enum para que lanzar el challenge nº 9 sea añadirlo
-- al .ts y nada más, sin migración.
create table if not exists public.challenge_access (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge text not null,
  order_id uuid references public.orders(id) on delete set null,
  granted_at timestamptz not null default now(),
  primary key (user_id, challenge)
);

alter table public.challenge_access enable row level security;

drop policy if exists "challenge_access_own_read" on public.challenge_access;
create policy "challenge_access_own_read" on public.challenge_access
  for select using (user_id = auth.uid() or public.is_staff());

drop policy if exists "challenge_access_staff_manage" on public.challenge_access;
create policy "challenge_access_staff_manage" on public.challenge_access
  for all using (public.is_staff()) with check (public.is_staff());

------------------------------------------------------------
-- 3. Visionados
------------------------------------------------------------
-- Una fila por alumno y challenge, acumulativa: cuánto ha visto de verdad
-- (`watched_ms`, sólo avanza mientras el vídeo corre), hasta dónde ha llegado
-- (`max_position_ms`), cuántas pausas de «tu turno» ha hecho y cuándo lo
-- terminó. De aquí sale el «consumo» del panel: quién lo empieza, quién lo
-- acaba y en qué capítulo se queda la gente.
create table if not exists public.challenge_views (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge text not null,
  -- Cómo entró: 'compra' | 'pase' | 'equipo'. Separa el consumo de quien
  -- pagó el challenge del de quien lo ve porque tiene el pase.
  via text not null default 'compra',
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  sessions integer not null default 1,
  watched_ms bigint not null default 0,
  max_position_ms integer not null default 0,
  duration_ms integer not null default 0,
  checkpoints_done text[] not null default '{}',
  completed_at timestamptz,
  primary key (user_id, challenge)
);

create index if not exists challenge_views_challenge_idx on public.challenge_views (challenge);
create index if not exists challenge_views_seen_idx on public.challenge_views (last_seen_at desc);

alter table public.challenge_views enable row level security;

-- Lo escribe el servidor con la service role. El alumno lee lo suyo (para
-- retomar donde lo dejó); el equipo, todo.
drop policy if exists "challenge_views_own_read" on public.challenge_views;
create policy "challenge_views_own_read" on public.challenge_views
  for select using (user_id = auth.uid() or public.is_staff());

------------------------------------------------------------
-- 4. Eventos del embudo
------------------------------------------------------------
-- Lo que pasa ANTES de comprar y no deja pedido: reproducciones de la vista
-- previa (abierta, sin cuenta) y clics en comprar. Sin esto el panel sabría
-- cuánto se vende pero no cuánta gente lo miró y no compró.
create table if not exists public.challenge_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  challenge text,
  -- 'preview_play' | 'preview_end' | 'buy_click' | 'pass_click'
  kind text not null,
  user_id uuid references public.profiles(id) on delete set null
);

create index if not exists challenge_events_created_idx on public.challenge_events (created_at desc);
create index if not exists challenge_events_kind_idx on public.challenge_events (kind, challenge);

alter table public.challenge_events enable row level security;

drop policy if exists "challenge_events_staff_read" on public.challenge_events;
create policy "challenge_events_staff_read" on public.challenge_events
  for select using (public.is_staff());

------------------------------------------------------------
-- 5. Dispositivos del pase
------------------------------------------------------------
-- El pase se ata a dispositivos, no a la cuenta: el de 79,99 € abre UN
-- ordenador; el de 99,99 €, un ordenador y un móvil. Así una cuenta
-- compartida no sirve: el vídeo sólo se abre en los dispositivos de quien paga.
--
-- El dispositivo se reconoce por una cookie propia (axr_dev, httpOnly, dos
-- años) y su clase ('pc' | 'movil') por el navegador. La IP se guarda para
-- auditar —quién entra desde dónde— pero NO decide el acceso: cambia al
-- moverse de wifi a datos, la comparten oficinas enteras, y bloquear por IP
-- dejaría fuera a quien paga cada vez que su operadora le cambia la dirección.
create table if not exists public.challenge_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  device_id text not null,
  kind text not null check (kind in ('pc', 'movil')),
  user_agent text,
  first_ip text,
  last_ip text,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  -- Liberado: deja el hueco a otro dispositivo. Se guarda (no se borra) para
  -- saber cuántas veces cambia alguien de equipo: el alumno puede hacerlo una
  -- vez cada 30 días; el equipo, siempre.
  released_at timestamptz,
  released_by text
);

create unique index if not exists challenge_devices_active_idx
  on public.challenge_devices (user_id, device_id) where released_at is null;
create index if not exists challenge_devices_user_idx on public.challenge_devices (user_id);

alter table public.challenge_devices enable row level security;

drop policy if exists "challenge_devices_own_read" on public.challenge_devices;
create policy "challenge_devices_own_read" on public.challenge_devices
  for select using (user_id = auth.uid() or public.is_staff());

commit;
