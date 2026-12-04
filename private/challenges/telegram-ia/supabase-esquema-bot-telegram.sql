-- ══════════════════════════════════════════════════════════
--  Bot de Telegram con IA · esquema de Supabase (Postgres + pgvector)
--  45 MIN CHALLENGE · ActiveXRemote · caso de EJEMPLO inventado: «Bloque Norte».
--
--  Cómo se usa: Supabase › SQL Editor › New query › pega TODO › Run.
--  Crea: tablas de personas, updates, mensajes (memoria) y base de conocimiento;
--  funciones que llama n8n por la API (rpc); RLS activado sin políticas
--  (solo la clave secreta del servidor puede leer y escribir) y, al final,
--  la tarea opcional de retención de 90 días con pg_cron.
-- ══════════════════════════════════════════════════════════

-- 1 · Extensión de vectores (embeddings de 1.536 dimensiones de text-embedding-3-small)
create extension if not exists vector with schema extensions;

-- 2 · Tablas ─────────────────────────────────────────────
create table if not exists public.tg_usuarios (
  user_id          bigint primary key,            -- ID de Telegram de la persona
  nombre           text,
  username         text,
  idioma           text,
  origen           text,                          -- parámetro de /start (deep link): cartel_sala, web…
  primer_contacto  timestamptz not null default now(),
  ultimo_contacto  timestamptz not null default now(),
  mensajes_total   integer not null default 0,
  bloqueado        boolean not null default false, -- recepción puede bloquear a alguien
  aviso_limite_en  timestamptz                     -- último aviso de «vas muy rápido»
);

-- Cada update de Telegram una sola vez (reintentos, reenvíos, pruebas repetidas)
create table if not exists public.tg_updates (
  update_id  bigint primary key,
  recibido   timestamptz not null default now()
);

create table if not exists public.tg_mensajes (
  id               bigserial primary key,
  chat_id          bigint not null,
  user_id          bigint not null,
  chat_tipo        text not null default 'private',  -- private | group | supergroup
  rol              text not null check (rol in ('user', 'assistant')),
  texto            text not null,
  creado           timestamptz not null default now(),
  en_memoria       boolean not null default true,    -- /reset lo pone a false
  fuentes          text[],
  escalado         boolean not null default false,
  motivo_escalado  text,
  modelo           text,
  tokens_in        integer,
  tokens_cache     integer,
  tokens_out       integer,
  coste_usd        numeric(12, 6),
  latencia_ms      integer,
  valoracion       smallint check (valoracion in (0, 1))  -- botones «Me sirvió» / «No me sirvió»
);
create index if not exists tg_mensajes_memoria on public.tg_mensajes (chat_id, user_id, creado desc) where en_memoria;
create index if not exists tg_mensajes_usuario on public.tg_mensajes (user_id, creado desc);

create table if not exists public.kb_fragmentos (
  id           text primary key,                 -- KB-01, KB-02…
  categoria    text,
  titulo       text not null,
  contenido    text not null,
  actualizado  date not null default current_date,
  activo       boolean not null default true,
  embedding    extensions.vector(1536),          -- lo rellena el workflow «Cargar base de conocimiento»
  fts          tsvector generated always as (to_tsvector('spanish', coalesce(titulo, '') || ' ' || coalesce(contenido, ''))) stored
);
create index if not exists kb_fragmentos_embedding on public.kb_fragmentos using hnsw (embedding extensions.vector_cosine_ops);
create index if not exists kb_fragmentos_fts on public.kb_fragmentos using gin (fts);

-- Si editas el texto de un fragmento, se borra su embedding para recalcularlo.
create or replace function public.kb_invalidar_embedding() returns trigger
language plpgsql set search_path = public, extensions as $$
begin
  if new.titulo is distinct from old.titulo or new.contenido is distinct from old.contenido then
    new.embedding := null;
    new.actualizado := current_date;
  end if;
  return new;
end $$;
drop trigger if exists kb_invalidar_embedding on public.kb_fragmentos;
create trigger kb_invalidar_embedding before update on public.kb_fragmentos
  for each row execute function public.kb_invalidar_embedding();

-- 3 · Turno de entrada: deduplica, registra, limita y devuelve la memoria ─
create or replace function public.tg_preparar_turno(
  p_update_id  bigint,
  p_chat_id    bigint,
  p_user_id    bigint,
  p_chat_tipo  text,
  p_nombre     text,
  p_username   text,
  p_idioma     text,
  p_texto      text,
  p_tipo       text,                 -- pregunta | comando | boton | no_texto
  p_origen     text default null,
  p_ventana    integer default 8,    -- mensajes de memoria
  p_max_minuto integer default 6,
  p_max_dia    integer default 60
) returns jsonb
language plpgsql security invoker set search_path = public, extensions as $$
declare
  v_nuevo   boolean;
  v_bloq    boolean;
  v_min     integer;
  v_dia     integer;
  v_avisar  boolean;
  v_hist    jsonb;
  v_hoy     timestamptz := (date_trunc('day', now() at time zone 'Europe/Madrid')) at time zone 'Europe/Madrid';
begin
  insert into tg_updates (update_id) values (p_update_id) on conflict do nothing;
  if not found then
    return jsonb_build_object('estado', 'duplicado');
  end if;

  insert into tg_usuarios as u (user_id, nombre, username, idioma, origen, mensajes_total)
  values (p_user_id, p_nombre, p_username, p_idioma, nullif(p_origen, ''), 1)
  on conflict (user_id) do update set
    nombre = excluded.nombre,
    username = excluded.username,
    idioma = excluded.idioma,
    origen = coalesce(u.origen, excluded.origen),
    ultimo_contacto = now(),
    mensajes_total = u.mensajes_total + 1
  returning (xmax = 0), u.bloqueado into v_nuevo, v_bloq;

  if v_bloq then
    return jsonb_build_object('estado', 'bloqueado');
  end if;

  select count(*) filter (where creado > now() - interval '1 minute'),
         count(*) filter (where creado >= v_hoy)
    into v_min, v_dia
    from tg_mensajes
   where user_id = p_user_id and rol = 'user' and creado > now() - interval '1 day';

  if v_min >= p_max_minuto or v_dia >= p_max_dia then
    update tg_usuarios set aviso_limite_en = now()
     where user_id = p_user_id
       and (aviso_limite_en is null or aviso_limite_en < now() - interval '10 minutes')
    returning true into v_avisar;
    return jsonb_build_object(
      'estado', case when v_min >= p_max_minuto then 'limite_minuto' else 'limite_dia' end,
      'avisar', coalesce(v_avisar, false));
  end if;

  -- Memoria: los últimos p_ventana mensajes de ESTA persona en ESTE chat, de las últimas 24 h
  select coalesce(jsonb_agg(jsonb_build_object('rol', h.rol, 'texto', h.texto) order by h.creado), '[]'::jsonb)
    into v_hist
    from (select rol, texto, creado
            from tg_mensajes
           where chat_id = p_chat_id and user_id = p_user_id and en_memoria
             and creado > now() - interval '24 hours'
           order by creado desc
           limit p_ventana) h;

  insert into tg_mensajes (chat_id, user_id, chat_tipo, rol, texto, en_memoria)
  values (p_chat_id, p_user_id, p_chat_tipo, 'user', left(coalesce(p_texto, ''), 2000), p_tipo = 'pregunta');

  return jsonb_build_object('estado', 'ok', 'nuevo', v_nuevo, 'historial', v_hist, 'uso_hoy', v_dia + 1);
end $$;

-- 4 · Guardar la respuesta (del bot o de recepción) y devolver el «eco» ────
create or replace function public.tg_guardar_respuesta(
  p_chat_id      bigint,
  p_user_id      bigint,
  p_chat_tipo    text,
  p_texto        text,
  p_fuentes      text[] default '{}',
  p_escalado     boolean default false,
  p_motivo       text default null,
  p_modelo       text default null,
  p_tokens_in    integer default 0,
  p_tokens_cache integer default 0,
  p_tokens_out   integer default 0,
  p_coste_usd    numeric default 0,
  p_latencia_ms  integer default null,
  p_eco          jsonb default '{}'::jsonb
) returns jsonb
language plpgsql security invoker set search_path = public, extensions as $$
declare v_id bigint;
begin
  insert into tg_mensajes (chat_id, user_id, chat_tipo, rol, texto, fuentes, escalado, motivo_escalado,
                           modelo, tokens_in, tokens_cache, tokens_out, coste_usd, latencia_ms)
  values (p_chat_id, p_user_id, p_chat_tipo, 'assistant', p_texto, p_fuentes, p_escalado, nullif(p_motivo, ''),
          p_modelo, p_tokens_in, p_tokens_cache, p_tokens_out, p_coste_usd, p_latencia_ms)
  returning id into v_id;
  return coalesce(p_eco, '{}'::jsonb) || jsonb_build_object(
    'mensaje_id', v_id, 'chat_id', p_chat_id, 'user_id', p_user_id, 'chat_tipo', p_chat_tipo,
    'respuesta', p_texto, 'escalar', p_escalado, 'motivo', coalesce(p_motivo, ''));
end $$;

-- 5 · /reset (olvidar) y /borrar (derecho de supresión) ───────────────
create or replace function public.tg_reset(p_chat_id bigint, p_user_id bigint, p_modo text default 'reset')
returns jsonb
language plpgsql security invoker set search_path = public, extensions as $$
declare v_n integer;
begin
  if p_modo = 'borrar' then
    delete from tg_mensajes where user_id = p_user_id;
    get diagnostics v_n = row_count;
    delete from tg_usuarios where user_id = p_user_id;
  else
    update tg_mensajes set en_memoria = false where chat_id = p_chat_id and user_id = p_user_id and en_memoria;
    get diagnostics v_n = row_count;
  end if;
  return jsonb_build_object('modo', p_modo, 'filas', v_n);
end $$;

-- 6 · Botones «Me sirvió» / «No me sirvió» (solo quien recibió la respuesta) ─
create or replace function public.tg_valorar(p_mensaje_id bigint, p_user_id bigint, p_valor smallint)
returns jsonb
language plpgsql security invoker set search_path = public, extensions as $$
declare v_n integer;
begin
  update tg_mensajes set valoracion = p_valor
   where id = p_mensaje_id and user_id = p_user_id and rol = 'assistant';
  get diagnostics v_n = row_count;
  return jsonb_build_object('ok', v_n = 1);
end $$;

-- 7 · Búsqueda en la base: vectores y, si no hay nada por encima del umbral, texto ─
create or replace function public.kb_buscar(
  p_embedding extensions.vector(1536),
  p_texto     text,
  p_limite    integer default 4,
  p_umbral    double precision default 0.30
) returns jsonb
language plpgsql stable security invoker set search_path = public, extensions as $$
declare
  v        jsonb;
  v_metodo text := 'vector';
  v_q      tsquery;
begin
  select coalesce(jsonb_agg(x order by x.similitud desc), '[]'::jsonb) into v
    from (select id, titulo, contenido, to_char(actualizado, 'YYYY-MM-DD') as actualizado,
                 round((1 - (embedding <=> p_embedding))::numeric, 3) as similitud
            from kb_fragmentos
           where activo and embedding is not null
             and 1 - (embedding <=> p_embedding) >= p_umbral
           order by embedding <=> p_embedding
           limit p_limite) x;

  if jsonb_array_length(v) = 0 then
    v_metodo := 'texto';
    -- plainto_tsquery une las palabras con AND; las cambiamos por OR para no exigir todas
    v_q := replace(plainto_tsquery('spanish', coalesce(p_texto, ''))::text, '&', '|')::tsquery;
    select coalesce(jsonb_agg(x order by x.similitud desc), '[]'::jsonb) into v
      from (select id, titulo, contenido, to_char(actualizado, 'YYYY-MM-DD') as actualizado,
                   round(ts_rank(fts, v_q)::numeric, 3) as similitud
              from kb_fragmentos
             where activo and fts @@ v_q
             order by ts_rank(fts, v_q) desc
             limit p_limite) x;
  end if;

  return jsonb_build_object('metodo', v_metodo, 'fragmentos', v);
end $$;

-- 8 · Resumen diario para recepción (lo envía el workflow de alertas a las 21:00) ─
create or replace function public.tg_resumen_diario()
returns jsonb
language plpgsql stable security invoker set search_path = public, extensions as $$
declare
  v_hoy timestamptz := (date_trunc('day', now() at time zone 'Europe/Madrid')) at time zone 'Europe/Madrid';
  r jsonb;
begin
  select jsonb_build_object(
    'preguntas',     count(*) filter (where rol = 'user' and en_memoria),
    'personas',      count(distinct user_id) filter (where rol = 'user'),
    'respuestas_ia', count(*) filter (where rol = 'assistant' and modelo is distinct from 'recepcion'),
    'escalados',     count(*) filter (where rol = 'assistant' and escalado),
    'sin_fuente',    count(*) filter (where rol = 'assistant' and modelo is distinct from 'recepcion' and coalesce(cardinality(fuentes), 0) = 0),
    'utiles',        count(*) filter (where valoracion = 1),
    'no_utiles',     count(*) filter (where valoracion = 0),
    'coste_usd',     coalesce(round(sum(coste_usd), 4), 0)
  ) into r
  from tg_mensajes where creado >= v_hoy;

  return r || jsonb_build_object(
    'limites', (select count(*) from tg_usuarios where aviso_limite_en >= v_hoy),
    'huecos',  (select coalesce(jsonb_agg(left(p.texto, 120)), '[]'::jsonb)
                  from (select u.texto
                          from tg_mensajes a
                          join lateral (select texto from tg_mensajes q
                                         where q.user_id = a.user_id and q.chat_id = a.chat_id and q.rol = 'user' and q.creado <= a.creado
                                         order by q.creado desc limit 1) u on true
                         where a.creado >= v_hoy and a.rol = 'assistant' and a.modelo is distinct from 'recepcion'
                           and coalesce(cardinality(a.fuentes), 0) = 0
                         order by a.creado desc limit 5) p));
end $$;

-- 9 · Métricas por día (para mirar en el Table Editor o conectar a una hoja) ─
create or replace view public.v_metricas_diarias with (security_invoker = true) as
select (creado at time zone 'Europe/Madrid')::date                                 as dia,
       count(*) filter (where rol = 'user' and en_memoria)                          as preguntas,
       count(distinct user_id)                                                      as personas,
       count(*) filter (where rol = 'assistant' and escalado)                       as escalados,
       count(*) filter (where valoracion = 1)                                       as utiles,
       count(*) filter (where valoracion = 0)                                       as no_utiles,
       round(avg(latencia_ms) filter (where rol = 'assistant'))                     as latencia_media_ms,
       round(sum(coste_usd), 4)                                                     as coste_usd,
       round(sum(coste_usd) / nullif(count(*) filter (where rol = 'assistant' and coste_usd > 0), 0), 6) as coste_medio_usd
  from public.tg_mensajes
 group by 1
 order by 1 desc;

-- 10 · Seguridad: RLS sin políticas y funciones solo para la clave secreta ─
alter table public.tg_usuarios   enable row level security;
alter table public.tg_updates    enable row level security;
alter table public.tg_mensajes   enable row level security;
alter table public.kb_fragmentos enable row level security;

revoke all on function public.tg_preparar_turno(bigint, bigint, bigint, text, text, text, text, text, text, text, integer, integer, integer) from public, anon, authenticated;
revoke all on function public.tg_guardar_respuesta(bigint, bigint, text, text, text[], boolean, text, text, integer, integer, integer, numeric, integer, jsonb) from public, anon, authenticated;
revoke all on function public.tg_reset(bigint, bigint, text) from public, anon, authenticated;
revoke all on function public.tg_valorar(bigint, bigint, smallint) from public, anon, authenticated;
revoke all on function public.kb_buscar(extensions.vector, text, integer, double precision) from public, anon, authenticated;
revoke all on function public.tg_resumen_diario() from public, anon, authenticated;
grant execute on function public.tg_preparar_turno(bigint, bigint, bigint, text, text, text, text, text, text, text, integer, integer, integer) to service_role;
grant execute on function public.tg_guardar_respuesta(bigint, bigint, text, text, text[], boolean, text, text, integer, integer, integer, numeric, integer, jsonb) to service_role;
grant execute on function public.tg_reset(bigint, bigint, text) to service_role;
grant execute on function public.tg_valorar(bigint, bigint, smallint) to service_role;
grant execute on function public.kb_buscar(extensions.vector, text, integer, double precision) to service_role;
grant execute on function public.tg_resumen_diario() to service_role;
revoke all on public.v_metricas_diarias from anon, authenticated;

-- 11 · OPCIONAL · Retención de 90 días con pg_cron ─────────────────────
-- Activa antes la extensión: Database › Extensions › pg_cron › Enable.
-- Después, quita los dos guiones de las 4 líneas siguientes y ejecútalas.
-- select cron.schedule('bot-retencion-90-dias', '15 3 * * *', $job$
--   delete from public.tg_mensajes where creado < now() - interval '90 days';
--   delete from public.tg_updates  where recibido < now() - interval '7 days';
-- $job$);
