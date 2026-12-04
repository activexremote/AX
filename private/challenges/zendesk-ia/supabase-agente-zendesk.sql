-- ══════════════════════════════════════════════════════════
--  Agente de IA para Zendesk · esquema de Supabase (Postgres + pgvector)
--  45 MIN CHALLENGE · ActiveXRemote · comprobado el 2026-12-04
--  Caso de EJEMPLO inventado: «Lumen». Se puede ejecutar dos veces.
--  Supabase › SQL Editor › New query › pega todo › Run.
-- ══════════════════════════════════════════════════════════

create extension if not exists vector with schema extensions;

-- 1 · Help Center indexado ----------------------------------------------
create table if not exists public.kb_articulos (
  id              bigint primary key,                 -- id del artículo en Zendesk
  titulo          text not null,
  url             text,
  visibilidad     text not null default 'publico' check (visibilidad in ('publico', 'interno')),
  etiquetas       text[] not null default '{}',
  locale          text not null default 'es',
  actualizado_en  timestamptz,
  indexado_en     timestamptz not null default now()
);

create table if not exists public.kb_fragmentos (
  id           bigserial primary key,
  articulo_id  bigint not null references public.kb_articulos (id) on delete cascade,
  orden        int not null default 0,
  seccion      text,
  contenido    text not null,
  embedding    extensions.vector(1536) not null
);
create index if not exists kb_fragmentos_articulo on public.kb_fragmentos (articulo_id);
create index if not exists kb_fragmentos_hnsw on public.kb_fragmentos using hnsw (embedding extensions.vector_cosine_ops);

create table if not exists public.kb_sync (
  id                  int primary key default 1 check (id = 1),
  sincronizado_hasta  bigint not null default 0,      -- end_time de la última exportación incremental (Unix)
  ultima              timestamptz
);

-- 2 · Tickets procesados (idempotencia + registro) -----------------------
create table if not exists public.tickets_ia (
  ticket_id        bigint primary key,                -- clave única: un reintento de Zendesk no repite nada
  recibido_en      timestamptz not null default now(),
  procesado_en     timestamptz,
  estado           text not null default 'recibido',  -- recibido · procesado · omitido · error_ia
  categoria        text,
  prioridad_ia     text,
  prioridad_final  text,
  accion           text,                              -- nota · auto · revisar
  confianza        numeric(4,2),
  articulos        text[],
  manipulacion     boolean not null default false,
  enmascarado      boolean not null default false,
  conflicto        boolean not null default false,    -- 409: un agente tocó el ticket antes
  sla_min          int,
  sentimiento      text,
  riesgo           text,
  modelo           text,
  tokens_entrada   int,
  tokens_cache     int,
  tokens_salida    int,
  coste_usd        numeric(12,8),
  latencia_ms      int,
  motivo           text,                              -- condiciones del semáforo en rojo, o por qué se omitió
  feedback         text,                              -- ia_fb_usada · ia_fb_editada · ia_fb_descartada
  categoria_final  text,                              -- la que dejó el agente
  feedback_en      timestamptz
);
create index if not exists tickets_ia_recibido on public.tickets_ia (recibido_en);

-- Sin políticas: solo el rol de n8n (postgres, por el pooler) lee y escribe. La clave anon no ve nada.
alter table public.kb_articulos enable row level security;
alter table public.kb_fragmentos enable row level security;
alter table public.kb_sync enable row level security;
alter table public.tickets_ia enable row level security;

-- 3 · Búsqueda por significado -------------------------------------------
create or replace function public.buscar_articulos(q extensions.vector(1536), k int default 8)
returns table (articulo_id bigint, titulo text, url text, visibilidad text, seccion text, contenido text, similitud float)
language sql stable set search_path = public, extensions as $$
  select f.articulo_id, a.titulo, a.url, a.visibilidad, f.seccion, f.contenido,
         1 - (f.embedding <=> q) as similitud
    from public.kb_fragmentos f
    join public.kb_articulos a on a.id = f.articulo_id
   order by f.embedding <=> q
   limit k;
$$;

-- 4 · Guardar y retirar artículos (indexado) ------------------------------
create or replace function public.kb_guardar(p jsonb) returns int
language plpgsql set search_path = public, extensions as $$
declare n int := 0;
begin
  insert into public.kb_articulos (id, titulo, url, visibilidad, etiquetas, locale, actualizado_en, indexado_en)
  select (d->>'id')::bigint, d->>'titulo', d->>'url', coalesce(d->>'visibilidad', 'publico'),
         coalesce(array(select jsonb_array_elements_text(d->'etiquetas')), '{}'), coalesce(d->>'locale', 'es'),
         (d->>'actualizado_en')::timestamptz, now()
    from jsonb_array_elements(p->'documentos') d
  on conflict (id) do update set titulo = excluded.titulo, url = excluded.url, visibilidad = excluded.visibilidad,
     etiquetas = excluded.etiquetas, locale = excluded.locale, actualizado_en = excluded.actualizado_en, indexado_en = now();

  delete from public.kb_fragmentos
   where articulo_id in (select (d->>'id')::bigint from jsonb_array_elements(p->'documentos') d);

  insert into public.kb_fragmentos (articulo_id, orden, seccion, contenido, embedding)
  select (f->>'articulo_id')::bigint, (f->>'orden')::int, f->>'seccion', f->>'contenido', (f->>'embedding')::extensions.vector
    from jsonb_array_elements(p->'fragmentos') f;
  get diagnostics n = row_count;
  return n;
end $$;

-- Retira borradores; el día del reindexado completo, también lo que no se ha visto (borrado o archivado en Zendesk).
create or replace function public.kb_retirar(p_ids jsonb, p_completo boolean, p_inicio timestamptz) returns int
language plpgsql set search_path = public as $$
declare n int := 0; m int := 0;
begin
  delete from public.kb_articulos where id in (select (x)::bigint from jsonb_array_elements_text(coalesce(p_ids, '[]'::jsonb)) x);
  get diagnostics n = row_count;
  if p_completo then
    delete from public.kb_articulos where indexado_en < p_inicio;
    get diagnostics m = row_count;
  end if;
  return n + m;
end $$;

-- 5 · Registro y feedback --------------------------------------------------
create or replace function public.ia_registrar(p jsonb) returns boolean
language plpgsql set search_path = public as $$
begin
  insert into public.tickets_ia (ticket_id) values ((p->>'ticket_id')::bigint) on conflict (ticket_id) do nothing;
  update public.tickets_ia set
    procesado_en = now(), estado = coalesce(p->>'estado', estado), categoria = p->>'categoria',
    prioridad_ia = p->>'prioridad_ia', prioridad_final = p->>'prioridad_final', accion = p->>'accion',
    confianza = nullif(p->>'confianza', '')::numeric,
    articulos = coalesce(array(select jsonb_array_elements_text(p->'articulos')), '{}'),
    manipulacion = coalesce((p->>'manipulacion')::boolean, false), enmascarado = coalesce((p->>'enmascarado')::boolean, false),
    conflicto = coalesce((p->>'conflicto')::boolean, false), sla_min = nullif(p->>'sla_min', '')::int,
    sentimiento = p->>'sentimiento', riesgo = p->>'riesgo', modelo = p->>'modelo',
    tokens_entrada = nullif(p->>'tokens_entrada', '')::int, tokens_cache = nullif(p->>'tokens_cache', '')::int,
    tokens_salida = nullif(p->>'tokens_salida', '')::int, coste_usd = nullif(p->>'coste_usd', '')::numeric,
    latencia_ms = nullif(p->>'latencia_ms', '')::int, motivo = p->>'motivo'
  where ticket_id = (p->>'ticket_id')::bigint;
  return true;
end $$;

create or replace function public.ia_guardar_feedback(p jsonb) returns int
language plpgsql set search_path = public as $$
declare n int := 0;
begin
  update public.tickets_ia t set feedback = coalesce(f->>'feedback', t.feedback),
         categoria_final = coalesce(f->>'categoria_final', t.categoria_final), feedback_en = now()
    from jsonb_array_elements(p) f
   where t.ticket_id = (f->>'ticket_id')::bigint;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.ia_retencion(p_dias int default 90) returns int
language plpgsql set search_path = public as $$
declare n int := 0;
begin
  delete from public.tickets_ia where recibido_en < now() - make_interval(days => p_dias);
  get diagnostics n = row_count;
  return n;
end $$;

-- 6 · Métricas -------------------------------------------------------------
create or replace view public.metricas_semana as
select count(*) filter (where estado = 'procesado')                     as procesados,
       count(*) filter (where accion = 'nota')                          as notas,
       count(*) filter (where accion = 'auto')                          as auto,
       count(*) filter (where accion = 'revisar')                       as revisar,
       count(*) filter (where feedback is not null)                     as valoradas,
       count(*) filter (where feedback = 'ia_fb_usada')                 as usadas,
       count(*) filter (where feedback = 'ia_fb_editada')               as editadas,
       count(*) filter (where feedback = 'ia_fb_descartada')            as descartadas,
       count(*) filter (where categoria_final is not null and categoria_final <> categoria) as corregidas,
       count(*) filter (where manipulacion)                             as manipulaciones,
       count(*) filter (where conflicto)                                as conflictos,
       count(*) filter (where estado = 'error_ia')                      as errores,
       coalesce(sum(coste_usd), 0)                                      as coste,
       coalesce(avg(coste_usd), 0)                                      as coste_medio,
       (select array_agg(x) from (select coalesce(categoria, 'sin categoría') || ' · ' || count(*) || ' tickets' as x
          from public.tickets_ia where recibido_en > now() - interval '7 days' and coalesce(array_length(articulos, 1), 0) = 0
           and estado = 'procesado' group by categoria order by count(*) desc limit 5) s) as sin_articulo
  from public.tickets_ia
 where recibido_en > now() - interval '7 days';

-- Modo sombra: % de propuestas usadas tal cual por categoría (n ≥ 30 y ≥ 90 % = lista para automática)
create or replace view public.modo_sombra as
select categoria,
       count(*) filter (where feedback is not null) as valoradas,
       round(100.0 * count(*) filter (where feedback = 'ia_fb_usada') / nullif(count(*) filter (where feedback is not null), 0), 1) as pct_usada,
       (count(*) filter (where feedback is not null) >= 30
        and 100.0 * count(*) filter (where feedback = 'ia_fb_usada') / nullif(count(*) filter (where feedback is not null), 0) >= 90) as listo
  from public.tickets_ia
 where categoria is not null
 group by categoria
 order by valoradas desc;

-- 7 · RGPD: borrar todo lo de un ticket (derecho de supresión) ---------------
-- delete from public.tickets_ia where ticket_id = 4817;
