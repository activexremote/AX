-- ══════════════════════════════════════════════════════════
--  Yunque · bot de IA para Discord · esquema de Supabase
--  45 MIN CHALLENGE · AI Automation · ActiveXRemote
--  Caso de EJEMPLO inventado: «La Forja Indie». Comprobado el 04/12/2026.
--
--  Cómo usarlo: Supabase › SQL Editor › New query › pega TODO › Run.
--  Se puede ejecutar varias veces (if not exists / or replace).
--
--  Seguridad: RLS activado en todas las tablas y SIN políticas. Solo la
--  secret key (sb_secret_…), que vive en el bot, puede leer y escribir.
--  Las funciones no se pueden llamar con la clave publicable.
-- ══════════════════════════════════════════════════════════

-- 1. Extensiones ─────────────────────────────────────────────
create extension if not exists vector with schema extensions;

-- 2. Base de conocimiento ────────────────────────────────────
create table if not exists public.kb_fragmentos (
  id          text primary key,                  -- KB-01, KB-02…
  categoria   text not null default 'general',
  titulo      text not null,
  contenido   text not null,
  url         text,
  actualizado date,
  hash        text,                              -- sha256 del contenido: solo se recalcula el embedding si cambia
  embedding   extensions.vector(1536),           -- text-embedding-3-small
  fts         tsvector generated always as (
                to_tsvector('spanish', coalesce(titulo, '') || ' ' || coalesce(contenido, ''))
              ) stored,
  activo      boolean not null default true,
  creado      timestamptz not null default now()
);
create index if not exists kb_fragmentos_embedding_idx on public.kb_fragmentos using hnsw (embedding extensions.vector_cosine_ops);
create index if not exists kb_fragmentos_fts_idx on public.kb_fragmentos using gin (fts);

-- 3. Miembros (solo lo necesario para la bienvenida) ───────
create table if not exists public.miembros (
  discord_id          text primary key,
  guild_id            text not null,
  entrada             timestamptz not null default now(),
  normas_aceptadas_en timestamptz,
  intereses           text[] not null default '{}'
);

-- 4. Preguntas y respuestas (registro, coste y valoración) ─
create table if not exists public.preguntas (
  id              bigserial primary key,
  guild_id        text not null,
  canal_id        text,
  hilo_id         text,
  usuario_id      text not null,
  pregunta        text not null,
  respuesta       text,
  fuentes         text[] not null default '{}',
  candidatos      text[] not null default '{}',
  tipo            text check (tipo in ('respuesta', 'no_lo_se', 'fuera_de_ambito', 'aclaracion')),
  confianza       text check (confianza in ('alta', 'media', 'baja')),
  escalada        boolean not null default false,
  motivo_escalado text,
  es_seguimiento  boolean not null default false,
  modelo          text,
  tokens_entrada  integer not null default 0,
  tokens_cache    integer not null default 0,
  tokens_salida   integer not null default 0,
  coste_usd       numeric(12, 8) not null default 0,
  latencia_ms     integer,
  util            boolean,
  creado          timestamptz not null default now()
);
create index if not exists preguntas_usuario_idx on public.preguntas (usuario_id);
create index if not exists preguntas_creado_idx on public.preguntas (creado);
create index if not exists preguntas_hilo_idx on public.preguntas (hilo_id);

-- 5. Memoria de los hilos ───────────────────────────────────
create table if not exists public.mensajes_hilo (
  id         bigserial primary key,
  hilo_id    text not null,
  usuario_id text,
  rol        text not null check (rol in ('user', 'assistant')),
  contenido  text not null,
  creado     timestamptz not null default now()
);
create index if not exists mensajes_hilo_idx on public.mensajes_hilo (hilo_id, id desc);

-- 6. Cuotas diarias (por persona y por servidor) ─────────────
create table if not exists public.uso_diario (
  dia    date not null default (now() at time zone 'Europe/Madrid')::date,
  ambito text not null check (ambito in ('usuario', 'servidor')),
  clave  text not null,
  usadas integer not null default 0,
  primary key (dia, ambito, clave)
);

-- 7. Registro de moderación (señala la IA, decide una persona) ─
create table if not exists public.mod_flags (
  id            bigserial primary key,
  guild_id      text not null,
  canal_id      text not null,
  mensaje_id    text not null,
  autor_id      text not null,
  extracto      text,                            -- se borra a los 30 días
  categorias    jsonb not null default '[]',
  spam          text[] not null default '{}',
  origen        text not null check (origen in ('openai', 'reglas', 'reporte')),
  reportado_por text,
  gravedad      text not null default 'media' check (gravedad in ('media', 'alta')),
  estado        text not null default 'pendiente'
                check (estado in ('pendiente', 'borrado', 'aislado', 'falso_positivo', 'visto')),
  moderador_id  text,
  decidido_en   timestamptz,
  creado        timestamptz not null default now()
);
create index if not exists mod_flags_estado_idx on public.mod_flags (estado, creado);

-- 8. RLS: activado y sin políticas (solo la secret key) ─────
alter table public.kb_fragmentos enable row level security;
alter table public.miembros      enable row level security;
alter table public.preguntas     enable row level security;
alter table public.mensajes_hilo enable row level security;
alter table public.uso_diario    enable row level security;
alter table public.mod_flags     enable row level security;

-- 9. Búsqueda híbrida: vector + texto en español, fusión RRF ─
create or replace function public.kb_buscar(
  consulta_texto     text,
  consulta_embedding extensions.vector(1536),
  n                  integer default 5,
  umbral             double precision default 0.3
)
returns table (id text, titulo text, contenido text, url text, actualizado date, similitud double precision)
language sql stable
set search_path = public, extensions
as $$
  with semantica as (
    select k.id, 1 - (k.embedding <=> consulta_embedding) as sim,
           row_number() over (order by k.embedding <=> consulta_embedding) as pos
    from kb_fragmentos k
    where k.activo and k.embedding is not null
    order by k.embedding <=> consulta_embedding
    limit 20
  ),
  texto as (
    select k.id, row_number() over (order by ts_rank_cd(k.fts, q) desc) as pos
    from kb_fragmentos k, websearch_to_tsquery('spanish', consulta_texto) q
    where k.activo and k.fts @@ q
    limit 20
  ),
  fusion as (
    select coalesce(s.id, t.id) as id,
           coalesce(1.0 / (50 + s.pos), 0) + coalesce(1.0 / (50 + t.pos), 0) as rrf,
           coalesce(s.sim, 0) as sim,
           t.id is not null as por_texto
    from (select * from semantica where sim >= umbral) s
    full outer join texto t on t.id = s.id
  )
  select k.id, k.titulo, k.contenido, k.url, k.actualizado, f.sim
  from fusion f join kb_fragmentos k on k.id = f.id
  order by f.rrf desc
  limit n;
$$;

-- 10. Cuota atómica: primero el servidor, luego la persona ───
create or replace function public.consumir_cuota(
  p_usuario text, p_guild text, p_max_usuario integer, p_max_servidor integer
)
returns jsonb
language plpgsql
set search_path = public
as $$
declare
  hoy date := (now() at time zone 'Europe/Madrid')::date;
  n_srv integer;
  n_usr integer;
begin
  insert into uso_diario (dia, ambito, clave, usadas) values (hoy, 'servidor', p_guild, 1)
  on conflict (dia, ambito, clave) do update set usadas = uso_diario.usadas + 1
    where uso_diario.usadas < p_max_servidor
  returning usadas into n_srv;
  if n_srv is null then
    return jsonb_build_object('permitido', false, 'motivo', 'servidor');
  end if;

  insert into uso_diario (dia, ambito, clave, usadas) values (hoy, 'usuario', p_usuario, 1)
  on conflict (dia, ambito, clave) do update set usadas = uso_diario.usadas + 1
    where uso_diario.usadas < p_max_usuario
  returning usadas into n_usr;
  if n_usr is null then
    update uso_diario set usadas = usadas - 1 where dia = hoy and ambito = 'servidor' and clave = p_guild;
    return jsonb_build_object('permitido', false, 'motivo', 'usuario');
  end if;

  return jsonb_build_object('permitido', true, 'usadas_usuario', n_usr, 'usadas_servidor', n_srv);
end;
$$;

-- 11. Gasto de IA del mes en curso (USD) ─────────────────────
create or replace function public.gasto_mes()
returns numeric
language sql stable
set search_path = public
as $$
  select coalesce(sum(coste_usd), 0)
  from preguntas
  where creado >= date_trunc('month', now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
$$;

-- 12. Derecho de supresión: /olvidame ───────────────────────
create or replace function public.borrar_usuario(p_usuario text)
returns jsonb
language plpgsql
set search_path = public
as $$
declare
  n_preg integer; n_msg integer; n_flag integer;
begin
  delete from mensajes_hilo where usuario_id = p_usuario;
  get diagnostics n_msg = row_count;
  delete from preguntas where usuario_id = p_usuario;
  get diagnostics n_preg = row_count;
  delete from miembros where discord_id = p_usuario;
  delete from uso_diario where ambito = 'usuario' and clave = p_usuario;
  -- Los registros de moderación se conservan (interés legítimo de seguridad) sin el texto.
  update mod_flags set extracto = null where autor_id = p_usuario;
  get diagnostics n_flag = row_count;
  return jsonb_build_object('preguntas', n_preg, 'mensajes', n_msg, 'flags_anonimizados', n_flag);
end;
$$;

-- 13. Resumen para /yunque-estado ───────────────────────────
create or replace function public.resumen_bot()
returns jsonb
language sql stable
set search_path = public
as $$
  select jsonb_build_object(
    'preguntas_hoy', (select count(*) from preguntas where creado >= date_trunc('day', now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid'),
    'utiles_pct', (select round(100.0 * count(*) filter (where util) / nullif(count(*) filter (where util is not null), 0)) from preguntas where creado > now() - interval '30 days'),
    'no_lo_se_30d', (select count(*) from preguntas where tipo = 'no_lo_se' and creado > now() - interval '30 days'),
    'flags_pendientes', (select count(*) from mod_flags where estado = 'pendiente'),
    'falsos_30d', (select count(*) from mod_flags where estado = 'falso_positivo' and creado > now() - interval '30 days'),
    'gasto_mes_usd', gasto_mes(),
    'huecos', (select coalesce(jsonb_agg(p.pregunta), '[]') from (
                 select pregunta from preguntas
                 where tipo = 'no_lo_se' and creado > now() - interval '14 days'
                 order by creado desc limit 5) p)
  );
$$;

-- 14. Vista de métricas por día (para tu panel o una hoja) ──
create or replace view public.metricas_diarias with (security_invoker = on) as
select (creado at time zone 'Europe/Madrid')::date as dia,
       count(*)                                         as preguntas,
       count(*) filter (where es_seguimiento)           as seguimientos,
       count(*) filter (where tipo = 'no_lo_se')        as no_lo_se,
       count(*) filter (where escalada)                 as escaladas,
       count(*) filter (where util)                     as utiles,
       count(*) filter (where util = false)             as no_utiles,
       round(avg(latencia_ms))                          as latencia_media_ms,
       round(sum(coste_usd)::numeric, 6)                as coste_usd
from public.preguntas
group by 1
order by 1 desc;

-- 15. Nadie más que la secret key puede llamar a las funciones ─
revoke execute on function public.kb_buscar(text, extensions.vector, integer, double precision) from public, anon, authenticated;
revoke execute on function public.consumir_cuota(text, text, integer, integer) from public, anon, authenticated;
revoke execute on function public.gasto_mes() from public, anon, authenticated;
revoke execute on function public.borrar_usuario(text) from public, anon, authenticated;
revoke execute on function public.resumen_bot() from public, anon, authenticated;
revoke all on public.metricas_diarias from anon, authenticated;

-- 16. Retención (RGPD): activa pg_cron en Database › Extensions y ejecuta ─
-- create extension if not exists pg_cron;
-- select cron.schedule('yunque-retencion', '30 3 * * *', $$
--   delete from public.mensajes_hilo where creado < now() - interval '30 days';
--   delete from public.preguntas     where creado < now() - interval '90 days';
--   update public.mod_flags set extracto = null where creado < now() - interval '30 days' and extracto is not null;
--   delete from public.mod_flags     where creado < now() - interval '365 days';
--   delete from public.uso_diario    where dia < current_date - 30;
-- $$);
