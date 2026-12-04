-- ══════════════════════════════════════════════════════════
--  Brújula · asistente interno en Slack · esquema de Supabase (Postgres + pgvector)
--  45 MIN CHALLENGE · ActiveXRemote · caso de ejemplo inventado: Nubla Studio
--  Supabase › SQL Editor › New query › pega TODO › Run. Se puede ejecutar dos veces sin romper nada.
--  Comprobado el 2026-12-04.
-- ══════════════════════════════════════════════════════════

create extension if not exists vector with schema extensions;

-- 1. Documentos (una fila por página de Notion o Google Doc)
create table if not exists public.documentos (
  id           text primary key,                    -- id de la página de Notion o 'drive:<id>'
  origen       text not null check (origen in ('notion', 'drive')),
  titulo       text not null,
  url          text not null,
  audiencia    text not null default 'todos',        -- todos | direccion | rrhh | ventas | …
  responsable  text,
  revisado     date,
  editado_en   timestamptz,
  indexado_en  timestamptz not null default now()
);

-- 2. Fragmentos con su vector (text-embedding-3-small: 1536 dimensiones) y su índice de texto en español
create table if not exists public.fragmentos (
  id            bigserial primary key,
  documento_id  text not null references public.documentos(id) on delete cascade,
  orden         int not null,
  seccion       text,
  contenido     text not null,
  tokens        int,
  embedding     extensions.vector(1536) not null,
  fts           tsvector generated always as (to_tsvector('spanish', coalesce(seccion, '') || ' ' || contenido)) stored
);
create index if not exists fragmentos_embedding_idx on public.fragmentos using hnsw (embedding extensions.vector_cosine_ops);
create index if not exists fragmentos_fts_idx on public.fragmentos using gin (fts);
create index if not exists fragmentos_doc_idx on public.fragmentos (documento_id);

-- 3. Idempotencia: Slack puede mandar el mismo evento hasta 4 veces (original + 3 reintentos)
create table if not exists public.slack_eventos (
  event_id     text primary key,
  recibido_en  timestamptz not null default now()
);

-- 4. Registro de preguntas (sin el texto de los documentos). Retención: 90 días (flujo 3)
create table if not exists public.preguntas (
  id                bigserial primary key,
  creado_en         timestamptz not null default now(),
  event_id          text,
  usuario_slack     text,
  canal             text,
  tipo_canal        text check (tipo_canal in ('dm', 'canal')),
  hilo_ts           text,
  respuesta_ts      text,
  pregunta          text,
  audiencias        text[],
  estado            text check (estado in ('respondida', 'no_lo_se', 'fuera_de_ambito', 'sensible')),
  respuesta         text,
  citas             text[],
  fragmentos_usados int,
  similitud_max     real,
  confianza         real,
  manipulacion      boolean default false,
  escalado          boolean default false,
  modelo            text,
  tokens_entrada    int,
  tokens_cache      int,
  tokens_salida     int,
  coste_usd         numeric(12, 6),
  latencia_ms       int,
  tema              text,
  motivos           text,
  error_ia          text,
  error_slack       text,
  feedback          text check (feedback in ('util', 'no_util')),
  feedback_usuario  text,
  feedback_en       timestamptz
);
create index if not exists preguntas_respuesta_idx on public.preguntas (respuesta_ts, canal);
create index if not exists preguntas_fecha_idx on public.preguntas (creado_en);

-- 5. Accesos extra: para el plan Free de Slack (sin grupos de usuarios) o excepciones puntuales
create table if not exists public.accesos (
  slack_user_id  text primary key,
  audiencias     text[] not null,
  nota           text
);

-- Nadie entra por la API pública de Supabase: n8n se conecta por Postgres (pooler) con su usuario.
alter table public.documentos    enable row level security;
alter table public.fragmentos    enable row level security;
alter table public.slack_eventos enable row level security;
alter table public.preguntas     enable row level security;
alter table public.accesos       enable row level security;

-- 6. Búsqueda híbrida CON PERMISOS: significado (coseno) + palabras clave (texto completo en español),
--    fusionadas por rango recíproco (RRF, k = 60). El filtro de audiencia va DENTRO de la consulta.
create or replace function public.buscar_fragmentos(
  q_embedding  extensions.vector(1536),
  q_texto      text,
  p_audiencias text[],
  k            int default 6
) returns table (
  id bigint, documento_id text, titulo text, seccion text, contenido text, url text,
  revisado date, similitud real, puntuacion real
) language sql stable
set search_path = public, extensions
as $$
  with permitidos as (
    select f.* from public.fragmentos f
    join public.documentos d on d.id = f.documento_id
    where d.audiencia = any (p_audiencias)
  ),
  vec as (
    select p.id, 1 - (p.embedding <=> q_embedding) as similitud,
           row_number() over (order by p.embedding <=> q_embedding) as r
    from permitidos p
    order by p.embedding <=> q_embedding
    limit 30
  ),
  kw as (
    select p.id, row_number() over (order by ts_rank_cd(p.fts, websearch_to_tsquery('spanish', q_texto)) desc) as r
    from permitidos p
    where p.fts @@ websearch_to_tsquery('spanish', q_texto)
    limit 30
  ),
  fusion as (
    select coalesce(vec.id, kw.id) as id,
           coalesce(1.0 / (60 + vec.r), 0) + coalesce(1.0 / (60 + kw.r), 0) as puntuacion,
           vec.similitud
    from vec full outer join kw on vec.id = kw.id
  )
  select f.id, f.documento_id, d.titulo, f.seccion, f.contenido, d.url, d.revisado,
         coalesce(fu.similitud, 1 - (f.embedding <=> q_embedding))::real as similitud,
         fu.puntuacion::real
  from fusion fu
  join public.fragmentos f on f.id = fu.id
  join public.documentos d on d.id = f.documento_id
  order by fu.puntuacion desc
  limit k;
$$;

-- 7. Guardar un documento y sustituir TODOS sus fragmentos (una llamada por documento)
create or replace function public.reemplazar_documento(p jsonb) returns int
language plpgsql
set search_path = public, extensions
as $$
declare n int;
begin
  insert into public.documentos (id, origen, titulo, url, audiencia, responsable, revisado, editado_en, indexado_en)
  values (p->>'id', p->>'origen', p->>'titulo', p->>'url', coalesce(nullif(p->>'audiencia', ''), 'todos'), p->>'responsable',
          nullif(p->>'revisado', '')::date, nullif(p->>'editado_en', '')::timestamptz, now())
  on conflict (id) do update set titulo = excluded.titulo, url = excluded.url, audiencia = excluded.audiencia,
    responsable = excluded.responsable, revisado = excluded.revisado, editado_en = excluded.editado_en, indexado_en = now();
  delete from public.fragmentos where documento_id = p->>'id';
  insert into public.fragmentos (documento_id, orden, seccion, contenido, tokens, embedding)
  select p->>'id', (f->>'orden')::int, f->>'seccion', f->>'contenido', (f->>'tokens')::int, (f->>'embedding')::extensions.vector
  from jsonb_array_elements(p->'fragmentos') f;
  get diagnostics n = row_count;
  return n;
end $$;

-- 8. Retirar del índice lo que ya no está publicado o compartido.
--    p = {"notion": [ids] | null, "drive": [ids] | null}. null = esa fuente ha fallado: NO se borra nada de ella.
create or replace function public.borrar_desaparecidos(p jsonb) returns int
language plpgsql
set search_path = public
as $$
declare n int := 0; m int;
begin
  if jsonb_typeof(p->'notion') = 'array' and jsonb_array_length(p->'notion') > 0 then
    delete from public.documentos where origen = 'notion'
      and id not in (select jsonb_array_elements_text(p->'notion'));
    get diagnostics m = row_count; n := n + m;
  end if;
  if jsonb_typeof(p->'drive') = 'array' then
    delete from public.documentos where origen = 'drive'
      and id not in (select jsonb_array_elements_text(p->'drive'));
    get diagnostics m = row_count; n := n + m;
  end if;
  return n;
end $$;

-- 9. Registrar una pregunta (el flujo manda la fila como JSON)
create or replace function public.registrar_pregunta(p jsonb) returns bigint
language plpgsql
set search_path = public
as $$
declare nuevo bigint;
begin
  insert into public.preguntas (event_id, usuario_slack, canal, tipo_canal, hilo_ts, respuesta_ts, pregunta, audiencias, estado, respuesta,
    citas, fragmentos_usados, similitud_max, confianza, manipulacion, escalado, modelo, tokens_entrada, tokens_cache, tokens_salida,
    coste_usd, latencia_ms, tema, motivos, error_ia, error_slack)
  values (p->>'event_id', p->>'usuario_slack', p->>'canal', p->>'tipo_canal', p->>'hilo_ts', p->>'respuesta_ts', p->>'pregunta',
    array(select jsonb_array_elements_text(coalesce(p->'audiencias', '[]'::jsonb))), p->>'estado', p->>'respuesta',
    array(select jsonb_array_elements_text(coalesce(p->'citas', '[]'::jsonb))), (p->>'fragmentos_usados')::int,
    (p->>'similitud_max')::real, (p->>'confianza')::real, coalesce((p->>'manipulacion')::boolean, false),
    coalesce((p->>'escalado')::boolean, false), p->>'modelo', (p->>'tokens_entrada')::int, (p->>'tokens_cache')::int,
    (p->>'tokens_salida')::int, (p->>'coste_usd')::numeric, (p->>'latencia_ms')::int, p->>'tema', p->>'motivos',
    p->>'error_ia', p->>'error_slack')
  returning id into nuevo;
  return nuevo;
end $$;

-- 10. Ejemplo de acceso extra (Nora, de Personas, en un workspace sin grupos de usuarios). IDs ficticios.
insert into public.accesos (slack_user_id, audiencias, nota)
values ('U0EJNORA04', array['rrhh'], 'Ejemplo ficticio: borra esta fila')
on conflict (slack_user_id) do nothing;

-- 11. Consultas útiles
-- Últimas 20 preguntas:         select creado_en, estado, pregunta, citas, coste_usd from public.preguntas order by id desc limit 20;
-- Lo que falta documentar:      select pregunta, count(*) from public.preguntas where estado = 'no_lo_se' group by 1 order by 2 desc;
-- Coste del mes:                select sum(coste_usd) from public.preguntas where creado_en > date_trunc('month', now());
-- Qué ve una audiencia:         select titulo, audiencia from public.documentos where audiencia = any (array['todos']);
-- Borrar TODO tu rastro (RGPD): delete from public.preguntas where usuario_slack = 'U…';
