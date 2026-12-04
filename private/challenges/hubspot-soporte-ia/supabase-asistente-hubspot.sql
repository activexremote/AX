-- ══════════════════════════════════════════════════════════
--  Asistente de IA para HubSpot · esquema de Supabase (Postgres)
--  45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO: Brisa Climatización
--
--  Supabase NO guarda ni un mensaje ni un email: el contenido vive en
--  HubSpot. Aquí solo hay claves de eventos (para no procesar dos veces lo
--  mismo), el secreto de la app y métricas (categoría, puntos, tokens, coste).
--  Se puede ejecutar dos veces. RLS activado y sin políticas: nadie entra por
--  la API pública; n8n se conecta con el usuario postgres (Session pooler).
-- ══════════════════════════════════════════════════════════

-- 1 · Configuración: el secreto de la app de HubSpot (para validar la firma v3).
create table if not exists public.hs_config (
  id             int primary key default 1 check (id = 1),
  client_secret  text not null,
  actualizado_at timestamptz not null default now()
);
alter table public.hs_config enable row level security;
-- Pega TU secreto (Development › Projects › tu proyecto › tu app › Auth › Client secret):
-- insert into public.hs_config (client_secret) values ('PEGA-AQUI-EL-CLIENT-SECRET')
--   on conflict (id) do update set client_secret = excluded.client_secret, actualizado_at = now();

-- 2 · Idempotencia: cada evento se procesa una sola vez, venga del webhook,
--     de un reintento de HubSpot o del barrido horario.
create table if not exists public.hs_eventos (
  event_key   text primary key,             -- form:<contactId>:<recent_conversion_date ms> · msg:<threadId>:<messageId>
  tipo        text not null check (tipo in ('formulario', 'conversacion')),
  objeto_id   text not null,
  recibido_at timestamptz not null default now()
);
alter table public.hs_eventos enable row level security;

-- 3 · Registro: qué decidió el asistente y cuánto costó (sin textos personales).
create table if not exists public.hs_registro (
  id                  bigserial primary key,
  event_key           text references public.hs_eventos(event_key) on delete set null,
  tipo                text,
  contact_id          text,
  intencion           text,
  categoria           text,
  puntuacion          int,
  confianza           numeric(4,3),
  riesgo_manipulacion boolean default false,
  tarea_id            text,
  tarea_fusionada     boolean default false,
  borrador_en_bandeja boolean default false,
  tokens_entrada      int default 0,
  tokens_cache        int default 0,
  tokens_salida       int default 0,
  coste_ia_usd        numeric(10,6) default 0,
  error               text,
  creado_at           timestamptz not null default now()
);
create index if not exists hs_registro_creado_idx on public.hs_registro (creado_at desc);
create index if not exists hs_registro_contacto_idx on public.hs_registro (contact_id, creado_at desc);
alter table public.hs_registro enable row level security;

-- 4 · Métricas diarias para la revisión semanal.
create or replace view public.hs_metricas_diarias as
select date_trunc('day', creado_at at time zone 'Europe/Madrid')::date as dia,
       count(*)                                                  as consultas,
       count(*) filter (where categoria = 'caliente')           as calientes,
       count(*) filter (where categoria = 'templado')           as templados,
       count(*) filter (where categoria = 'frio')               as frios,
       count(*) filter (where categoria = 'soporte')            as soporte,
       count(*) filter (where categoria = 'no_cualificado')     as no_cualificados,
       count(*) filter (where categoria = 'revisar')            as a_revisar,
       count(*) filter (where riesgo_manipulacion)              as intentos_manipulacion,
       count(*) filter (where error is not null)                as errores,
       round(avg(puntuacion) filter (where puntuacion is not null), 1) as puntuacion_media,
       round(sum(coste_ia_usd), 4)                              as coste_ia_usd,
       round(avg(coste_ia_usd), 6)                              as coste_medio_usd
  from public.hs_registro
 group by 1
 order by 1 desc;

-- 5 · Retención (RGPD): claves de evento 30 días, registro 13 meses.
create or replace function public.hs_limpieza() returns void language sql as $$
  delete from public.hs_eventos  where recibido_at < now() - interval '30 days';
  delete from public.hs_registro where creado_at   < now() - interval '13 months';
$$;
-- Si tienes pg_cron activado (Database › Extensions):
-- select cron.schedule('hs-limpieza', '30 3 * * *', 'select public.hs_limpieza()');
