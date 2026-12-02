-- ============================================================
--  Pausa · tabla «solicitudes» con seguridad de verdad
--  45 MIN CHALLENGE · Crea una web profesional con IA (ActiveXRemote)
--  Caso de ejemplo ficticio. Ejecútalo en Supabase > SQL Editor > New query.
--
--  Qué hace:
--   1. Crea la tabla con límites en cada campo (frena basura y abusos).
--   2. Activa Row Level Security (RLS).
--   3. Quita al público todos los permisos y le deja SÓLO insertar
--      las columnas del formulario, y sólo con consentimiento.
--   4. Crea un índice y una vista para revisar solicitudes por semana.
--   5. Te deja tres pruebas para comprobar que nadie puede leer los datos.
-- ============================================================

-- 1 · Tabla ---------------------------------------------------
create table if not exists public.solicitudes (
  id             uuid        primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  nombre         text        not null check (char_length(nombre) between 2 and 80),
  email          text        not null check (char_length(email) <= 120 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  telefono       text        check (telefono is null or char_length(telefono) <= 20),
  servicio       text        not null check (servicio in ('valoracion', 'plan', 'puesto')),
  motivo         text        check (motivo is null or char_length(motivo) <= 1000),
  preferencia    text        not null default 'indiferente' check (preferencia in ('mananas', 'tardes', 'indiferente')),
  consentimiento boolean     not null,
  origen         text        check (origen is null or char_length(origen) <= 200),
  estado         text        not null default 'nueva' check (estado in ('nueva', 'contactada', 'cita', 'descartada'))
);

comment on table public.solicitudes is 'Solicitudes de cita del formulario web. El público sólo puede insertar.';

-- 2 · Row Level Security ----------------------------------------
alter table public.solicitudes enable row level security;

-- 3 · Permisos mínimos ------------------------------------------
-- Supabase da por defecto todos los permisos a anon y authenticated.
-- Los quitamos y concedemos sólo INSERT de las columnas del formulario:
-- así nadie puede fijar «estado», «id» ni «created_at» desde fuera.
revoke all on public.solicitudes from anon, authenticated;
grant insert (nombre, email, telefono, servicio, motivo, preferencia, consentimiento, origen)
  on public.solicitudes to anon;

drop policy if exists "publico_inserta_con_consentimiento" on public.solicitudes;
create policy "publico_inserta_con_consentimiento"
  on public.solicitudes
  for insert
  to anon
  with check (consentimiento = true);

-- Sin políticas de SELECT, UPDATE ni DELETE: el público no puede leer,
-- cambiar ni borrar. Tú las ves en el Table Editor del panel (rol postgres).

-- 4 · Índice y vista de trabajo ---------------------------------
create index if not exists solicitudes_created_at_idx on public.solicitudes (created_at desc);

create or replace view public.solicitudes_por_semana
  with (security_invoker = true) as
  select date_trunc('week', created_at)::date as semana,
         servicio,
         count(*)                                   as solicitudes,
         count(*) filter (where estado = 'cita')    as citas
  from public.solicitudes
  group by 1, 2
  order by 1 desc, 2;

revoke all on public.solicitudes_por_semana from anon, authenticated;

-- 5 · Pruebas (selecciona cada bloque y pulsa Run) -----------------
-- Prueba A · el público PUEDE insertar con consentimiento (debe decir «Success»):
-- begin;
--   set local role anon;
--   insert into public.solicitudes (nombre, email, servicio, consentimiento)
--   values ('Prueba Pausa', 'prueba@ejemplo.com', 'valoracion', true);
-- rollback;

-- Prueba B · el público NO puede insertar sin consentimiento (debe fallar con
-- «new row violates row-level security policy»):
-- begin;
--   set local role anon;
--   insert into public.solicitudes (nombre, email, servicio, consentimiento)
--   values ('Sin permiso', 'x@ejemplo.com', 'plan', false);
-- rollback;

-- Prueba C · el público NO puede leer (debe fallar con «permission denied»):
-- begin;
--   set local role anon;
--   select * from public.solicitudes;
-- rollback;

-- Mantenimiento opcional ---------------------------------------
-- Borra las solicitudes no convertidas de más de 12 meses (ajústalo a tu
-- política de privacidad). Puedes programarlo con la extensión pg_cron.
-- delete from public.solicitudes
--  where created_at < now() - interval '12 months' and estado <> 'cita';
