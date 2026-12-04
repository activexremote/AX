-- ══════════════════════════════════════════════════════════
--  Bot de menciones en X con aprobación · esquema de Supabase (Postgres)
--  45 MIN CHALLENGE · ActiveXRemote · comprobado el 2026-12-04
--  Caso de EJEMPLO inventado: Trazo (@TrazoDemo). Se puede ejecutar dos veces.
--
--  Qué guarda y por qué:
--   x_estado     el since_id (la última mención leída)
--   x_menciones  una fila por mención: clasificación, borrador, decisión, coste
--   x_bajas      quien ha pedido que no le respondamos (se respeta siempre)
--  Las funciones hacen ATÓMICO lo delicado: guardar menciones + since_id,
--  y reservar la decisión (dos clics en «Publicar» = una sola publicación).
-- ══════════════════════════════════════════════════════════

create extension if not exists pgcrypto;   -- gen_random_uuid() (ya activa en Supabase)

create table if not exists public.x_estado (
  clave text primary key,
  valor text,
  actualizado_en timestamptz not null default now()
);

create table if not exists public.x_menciones (
  id text primary key,                         -- id del post de X (entero de 64 bits como texto)
  conversation_id text,
  creado_en timestamptz,
  recibido_en timestamptz not null default now(),
  autor_id text not null,
  autor_usuario text,
  autor_nombre text,
  autor_bio text,
  autor_seguidores int,
  autor_verificado boolean,
  idioma text,
  texto text,
  tipo_ref text,                               -- replied_to | quoted | null
  padre_id text,
  padre_texto text,
  respuesta_a_nosotros boolean,
  heredada boolean,
  enlaces int default 0,
  cashtags int default 0,
  menciones_n int default 0,
  categoria text check (categoria in ('lead','soporte','elogio','troll','spam','otro')),
  prioridad text check (prioridad in ('alta','normal','baja')),
  urgente boolean not null default false,
  sentimiento text,
  intencion text,
  motivo text,
  confianza numeric(4,3),
  posible_manipulacion boolean not null default false,
  borrador text,
  avisos text[] not null default '{}',
  respuesta_final text,
  estado text not null default 'nueva'
    check (estado in ('nueva','archivada','pendiente','aprobada','publicada','descartada','error')),
  token uuid,
  token_caduca timestamptz,
  decidido_en timestamptz,
  publicada_en timestamptz,
  respuesta_id text,
  modelo_clasificar text,
  modelo_redactar text,
  tokens_entrada int not null default 0,
  tokens_salida int not null default 0,
  coste_ia_usd numeric(12,6) not null default 0,
  coste_x_usd numeric(12,6) not null default 0,
  error text
);
create index if not exists x_menciones_conv on public.x_menciones (conversation_id, estado);
create index if not exists x_menciones_autor on public.x_menciones (autor_id, recibido_en desc);
create index if not exists x_menciones_estado on public.x_menciones (estado, recibido_en desc);

create table if not exists public.x_bajas (
  autor_id text primary key,
  autor_usuario text,
  motivo text,
  creado_en timestamptz not null default now()
);

-- RLS activo y SIN políticas: sólo el usuario de la base (n8n, por el pooler) y service_role entran.
-- La clave anon de Supabase no puede leer menciones de terceros.
alter table public.x_estado enable row level security;
alter table public.x_menciones enable row level security;
alter table public.x_bajas enable row level security;

-- ── 1 · Guardar menciones nuevas y mover since_id (misma transacción) ──
create or replace function public.x_guardar_menciones(p jsonb, p_newest text)
returns table (m jsonb)
language plpgsql security definer set search_path = public as $$
declare
  v_newest text := nullif(nullif(p_newest, ''), 'null');
  v_hoy timestamptz := date_trunc('day', now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
begin
  return query
  with nuevas as (
    insert into public.x_menciones (id, conversation_id, creado_en, autor_id, autor_usuario, autor_nombre, autor_bio,
      autor_seguidores, autor_verificado, idioma, texto, tipo_ref, padre_id, padre_texto, respuesta_a_nosotros, heredada,
      enlaces, cashtags, menciones_n, coste_x_usd)
    select r.id, r.conversation_id, r.creado_en, r.autor_id, r.autor_usuario, r.autor_nombre, r.autor_bio,
      r.autor_seguidores, r.autor_verificado, r.idioma, r.texto, r.tipo_ref, r.padre_id, r.padre_texto, r.respuesta_a_nosotros,
      r.heredada, r.enlaces, r.cashtags, r.menciones_n, coalesce(r.coste_lectura, 0)
    from jsonb_to_recordset(coalesce(p, '[]'::jsonb)) as r(
      id text, conversation_id text, creado_en timestamptz, autor_id text, autor_usuario text, autor_nombre text, autor_bio text,
      autor_seguidores int, autor_verificado boolean, idioma text, texto text, tipo_ref text, padre_id text, padre_texto text,
      respuesta_a_nosotros boolean, heredada boolean, enlaces int, cashtags int, menciones_n int, coste_lectura numeric)
    on conflict (id) do nothing                -- la misma mención dos veces: se ignora
    returning *
  )
  select to_jsonb(n) || jsonb_build_object(
      'en_bajas', exists (select 1 from public.x_bajas b where b.autor_id = n.autor_id),
      'ya_respondida', exists (select 1 from public.x_menciones o
                               where o.conversation_id = n.conversation_id and o.estado in ('aprobada','publicada')),
      'previas', (select count(*) from public.x_menciones o
                  where o.autor_id = n.autor_id and o.recibido_en > now() - interval '90 days'),
      'previas_categorias', (select coalesce(string_agg(distinct o.categoria, ', '), '') from public.x_menciones o
                             where o.autor_id = n.autor_id and o.categoria is not null),
      'coste_hoy', (select coalesce(sum(o.coste_ia_usd + o.coste_x_usd), 0) from public.x_menciones o where o.recibido_en >= v_hoy))
  from nuevas n
  order by n.creado_en;

  if v_newest is not null then
    insert into public.x_estado (clave, valor) values ('since_id', v_newest)
    on conflict (clave) do update set valor = excluded.valor, actualizado_en = now()
    where public.x_estado.valor is null
       or length(excluded.valor) > length(public.x_estado.valor)
       or (length(excluded.valor) = length(public.x_estado.valor) and excluded.valor > public.x_estado.valor);
  end if;
end $$;

-- ── 2 · Guardar clasificación/borrador y cambiar de estado ──
--  p_estado = 'pendiente' crea un token de un solo uso que caduca en 24 h.
create or replace function public.x_actualizar(p jsonb, p_estado text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.x_menciones;
begin
  update public.x_menciones set
    categoria = coalesce(p->>'categoria', categoria),
    prioridad = coalesce(p->>'prioridad', prioridad),
    urgente = coalesce((p->>'urgente')::boolean, urgente),
    sentimiento = coalesce(p->>'sentimiento', sentimiento),
    intencion = coalesce(p->>'intencion', intencion),
    motivo = coalesce(p->>'motivo', motivo),
    confianza = coalesce((p->>'confianza')::numeric, confianza),
    posible_manipulacion = coalesce((p->>'posible_manipulacion')::boolean, posible_manipulacion),
    borrador = coalesce(p->>'borrador', borrador),
    avisos = case when jsonb_typeof(p->'avisos') = 'array' then array(select jsonb_array_elements_text(p->'avisos')) else avisos end,
    modelo_clasificar = coalesce(p->>'modelo_clasificar', modelo_clasificar),
    modelo_redactar = coalesce(p->>'modelo_redactar', modelo_redactar),
    tokens_entrada = tokens_entrada + coalesce((p->>'tokens_entrada')::int, 0),
    tokens_salida = tokens_salida + coalesce((p->>'tokens_salida')::int, 0),
    coste_ia_usd = coste_ia_usd + coalesce((p->>'coste_ia_usd')::numeric, 0),
    estado = p_estado,
    token = case when p_estado = 'pendiente' then gen_random_uuid() else null end,
    token_caduca = case when p_estado = 'pendiente' then now() + interval '24 hours' else null end
  where id = p->>'id'
  returning * into r;
  return to_jsonb(r);
end $$;

-- ── 3 · Opt-out: no volver a responder a esta cuenta ──
create or replace function public.x_baja(p jsonb, p_autor_id text, p_usuario text)
returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  insert into public.x_bajas (autor_id, autor_usuario, motivo)
  values (p_autor_id, nullif(p_usuario, ''), coalesce(p->>'motivo', 'Pidió no recibir respuestas'))
  on conflict (autor_id) do nothing;
  return public.x_actualizar(p, 'archivada');
end $$;

-- ── 4 · Reservar la decisión: UNA vez, con token válido y sin otra respuesta en la conversación ──
create or replace function public.x_reservar_decision(p_id text, p_token text, p_accion text, p_texto text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.x_menciones;
begin
  update public.x_menciones m set
    estado = case when p_accion = 'publicar' then 'aprobada' else 'descartada' end,
    respuesta_final = case when p_accion = 'publicar' then p_texto else null end,
    decidido_en = now(),
    token = null
  where m.id = p_id
    and m.token::text = p_token
    and m.estado = 'pendiente'
    and m.token_caduca > now()
    and not (p_accion = 'publicar' and m.categoria in ('troll','spam'))
    and not (p_accion = 'publicar' and exists (
      select 1 from public.x_menciones o
      where o.conversation_id = m.conversation_id and o.id <> m.id and o.estado in ('aprobada','publicada')))
  returning * into r;
  if r.id is null then
    return null;                               -- caducado, ya usado, o ya hay respuesta en la conversación
  end if;
  if p_accion = 'baja' then
    insert into public.x_bajas (autor_id, autor_usuario, motivo)
    values (r.autor_id, r.autor_usuario, 'Decisión del equipo desde la página de revisión')
    on conflict (autor_id) do nothing;
  end if;
  return to_jsonb(r) || jsonb_build_object('accion', p_accion);
end $$;

create or replace function public.x_marcar_publicada(p_id text, p_respuesta_id text, p_coste numeric)
returns jsonb
language sql security definer set search_path = public as $$
  update public.x_menciones
  set estado = 'publicada', respuesta_id = p_respuesta_id, publicada_en = now(), coste_x_usd = coste_x_usd + p_coste
  where id = p_id
  returning jsonb_build_object('id', id, 'respuesta_id', respuesta_id);
$$;

create or replace function public.x_marcar_error(p_id text, p_error text)
returns jsonb
language sql security definer set search_path = public as $$
  update public.x_menciones set estado = 'error', error = p_error where id = p_id
  returning jsonb_build_object('id', id, 'estado', estado);
$$;

-- ── 5 · Métricas del día (resumen de las 21:00) ──
create or replace function public.x_metricas_dia()
returns jsonb
language sql security definer set search_path = public as $$
  with hoy as (
    select * from public.x_menciones
    where recibido_en >= date_trunc('day', now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid'
  )
  select jsonb_build_object(
    'menciones', (select count(*) from hoy),
    'lead', (select count(*) from hoy where categoria = 'lead'),
    'soporte', (select count(*) from hoy where categoria = 'soporte'),
    'elogio', (select count(*) from hoy where categoria = 'elogio'),
    'troll', (select count(*) from hoy where categoria = 'troll'),
    'spam', (select count(*) from hoy where categoria = 'spam'),
    'publicadas', (select count(*) from hoy where estado = 'publicada'),
    'descartadas', (select count(*) from hoy where estado = 'descartada'),
    'pendientes', (select count(*) from public.x_menciones where estado = 'pendiente'),
    'pendientes_2h', (select count(*) from public.x_menciones where estado = 'pendiente' and recibido_en < now() - interval '2 hours'),
    'urgentes', (select count(*) from hoy where urgente),
    'errores', (select count(*) from hoy where estado = 'error'),
    'bajas', (select count(*) from public.x_bajas where creado_en >= now() - interval '1 day'),
    'coste_x', (select coalesce(sum(coste_x_usd), 0) from hoy),
    'coste_ia', (select coalesce(sum(coste_ia_usd), 0) from hoy),
    'minutos_medios', (select round(avg(extract(epoch from (publicada_en - creado_en)) / 60)) from hoy where estado = 'publicada')
  );
$$;

-- ── 6 · Retención: el texto de terceros no se guarda para siempre ──
create or replace function public.x_retencion(p_dias_texto int, p_dias_borrar int)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_anon int; v_borr int;
begin
  update public.x_menciones
  set texto = null, padre_texto = null, autor_bio = null, borrador = null, respuesta_final = null
  where recibido_en < now() - make_interval(days => p_dias_texto) and texto is not null;
  get diagnostics v_anon = row_count;
  delete from public.x_menciones where recibido_en < now() - make_interval(days => p_dias_borrar);
  get diagnostics v_borr = row_count;
  return jsonb_build_object('anonimizadas', v_anon, 'borradas', v_borr);  -- x_bajas se conserva: hay que respetarla
end $$;

-- Las funciones no se exponen a la API pública de Supabase (anon / authenticated)
revoke all on function public.x_guardar_menciones(jsonb, text) from public, anon, authenticated;
revoke all on function public.x_actualizar(jsonb, text) from public, anon, authenticated;
revoke all on function public.x_baja(jsonb, text, text) from public, anon, authenticated;
revoke all on function public.x_reservar_decision(text, text, text, text) from public, anon, authenticated;
revoke all on function public.x_marcar_publicada(text, text, numeric) from public, anon, authenticated;
revoke all on function public.x_marcar_error(text, text) from public, anon, authenticated;
revoke all on function public.x_metricas_dia() from public, anon, authenticated;
revoke all on function public.x_retencion(int, int) from public, anon, authenticated;

-- Consultas útiles
-- select estado, categoria, count(*) from x_menciones group by 1, 2 order by 1, 2;
-- select id, autor_usuario, categoria, borrador, avisos from x_menciones where estado = 'pendiente' order by recibido_en;
-- select * from x_estado;            -- el since_id actual
-- delete from x_estado where clave = 'since_id';   -- volver a empezar (sólo últimas 24 h)
