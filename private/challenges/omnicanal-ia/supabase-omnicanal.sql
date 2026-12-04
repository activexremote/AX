-- ══════════════════════════════════════════════════════════════════════
--  Agente de soporte omnicanal · Ciclos Brisa (EJEMPLO INVENTADO)
--  45 MIN CHALLENGE · AI Automation · ActiveXRemote
--
--  Supabase › SQL Editor › New query › pega todo › Run.
--  Se puede ejecutar dos veces (create if not exists / create or replace).
--
--  La idea en una línea: un CLIENTE tiene muchas IDENTIDADES (su WhatsApp,
--  su email, cada sesión de la web), cada una con su nivel de verificación.
--  Conversaciones y mensajes cuelgan del cliente: por eso la memoria es una.
--
--  Niveles: ninguna < media (email con dmarc=pass) < fuerte (WhatsApp, sesión
--  web firmada o verificada con código). Las herramientas filtran en SQL por
--  cliente y nivel: el modelo nunca decide qué datos puede ver.
-- ══════════════════════════════════════════════════════════════════════

-- 1. Tablas ─────────────────────────────────────────────────────────────

create table if not exists public.omni_clientes (
  id            uuid primary key default gen_random_uuid(),
  nombre        text,
  email         text,                     -- el de la ficha (la tienda, el CRM)
  telefono      text,                     -- solo dígitos, con prefijo de país: 34600000201
  provisional   boolean not null default false,   -- creado al vuelo, sin verificar
  fusionado_en  uuid references public.omni_clientes(id),
  resumen       text,                     -- resumen de conversaciones antiguas (lo escribe el flujo nocturno)
  resumen_at    timestamptz,
  opt_out       boolean not null default false,   -- no quiere avisos proactivos
  creado_at     timestamptz not null default now()
);
create index if not exists omni_clientes_email_idx on public.omni_clientes (lower(email));
create index if not exists omni_clientes_tel_idx on public.omni_clientes (right(telefono, 9));

create table if not exists public.omni_identidades (
  id             uuid primary key default gen_random_uuid(),
  cliente_id     uuid not null references public.omni_clientes(id) on delete cascade,
  canal          text not null check (canal in ('whatsapp', 'email', 'web')),
  valor          text not null,           -- wa_id, email en minúsculas o sessionId del widget
  nivel          text not null default 'ninguna' check (nivel in ('ninguna', 'media', 'fuerte')),
  metodo         text,                    -- firma_meta_y_numero, dmarc_pass, login_firmado, codigo…
  verificada_at  timestamptz,
  creado_at      timestamptz not null default now(),
  ultimo_uso_at  timestamptz not null default now(),
  unique (canal, valor)
);
create index if not exists omni_identidades_cliente_idx on public.omni_identidades (cliente_id);

create table if not exists public.omni_conversaciones (
  id                   uuid primary key default gen_random_uuid(),
  cliente_id           uuid not null references public.omni_clientes(id) on delete cascade,
  canal                text not null check (canal in ('whatsapp', 'email', 'web')),
  hilo_externo         text not null,     -- wa_id · threadId de Gmail · sessionId
  abierta              boolean not null default true,
  meta                 jsonb not null default '{}'::jsonb,  -- phone_number_id, asunto, message_id_rfc, references, destino
  creado_at            timestamptz not null default now(),
  ultimo_entrante_at   timestamptz,
  ultimo_saliente_at   timestamptz,
  primera_respuesta_s  integer,
  cerrada_at           timestamptz
);
create unique index if not exists omni_conv_abierta_uq on public.omni_conversaciones (canal, hilo_externo) where abierta;
create index if not exists omni_conv_cliente_idx on public.omni_conversaciones (cliente_id);

create table if not exists public.omni_mensajes (
  id               bigint generated always as identity primary key,
  conversacion_id  uuid references public.omni_conversaciones(id) on delete cascade,
  cliente_id       uuid references public.omni_clientes(id) on delete cascade,
  canal            text not null,
  direccion        text not null check (direccion in ('entrante', 'saliente')),
  autor            text not null check (autor in ('cliente', 'agente', 'equipo', 'sistema')),
  id_externo       text,                  -- wamid · id de Gmail · sessionId:marca (idempotencia)
  tipo             text not null default 'texto',
  texto            text,
  nivel            text,                  -- nivel de verificación con el que se recibió / envió
  intencion        text,
  herramientas     text[],
  escalado         boolean not null default false,
  confianza        numeric(4, 2),
  tokens_entrada   integer,
  tokens_cache     integer,
  tokens_salida    integer,
  coste_ia_usd     numeric(12, 6) not null default 0,
  coste_canal_eur  numeric(10, 4) not null default 0,
  error            text,
  creado_at        timestamptz not null default now()
);
create unique index if not exists omni_msg_idem_uq on public.omni_mensajes (canal, id_externo)
  where direccion = 'entrante' and id_externo is not null;
create index if not exists omni_msg_cliente_idx on public.omni_mensajes (cliente_id, creado_at desc);
create index if not exists omni_msg_conv_idx on public.omni_mensajes (conversacion_id, creado_at desc);

create table if not exists public.omni_cola_humana (
  id               bigint generated always as identity primary key,   -- número de caso
  cliente_id       uuid not null references public.omni_clientes(id) on delete cascade,
  conversacion_id  uuid references public.omni_conversaciones(id) on delete set null,
  canal            text not null,
  motivo           text not null,
  prioridad        text not null default 'media' check (prioridad in ('alta', 'media', 'baja')),
  estado           text not null default 'pendiente' check (estado in ('pendiente', 'en_curso', 'resuelto')),
  sla_vence_at     timestamptz not null,
  sla_avisado_at   timestamptz,
  asignado_a       text,
  mensajes_nuevos  integer not null default 0,
  creado_at        timestamptz not null default now(),
  resuelto_at      timestamptz
);
-- Un solo caso abierto por cliente: el bot calla en TODOS sus canales mientras exista.
create unique index if not exists omni_cola_un_caso_uq on public.omni_cola_humana (cliente_id) where estado <> 'resuelto';

create table if not exists public.omni_codigos (
  id               uuid primary key default gen_random_uuid(),
  cliente_id       uuid not null references public.omni_clientes(id) on delete cascade,  -- la ficha que se quiere demostrar
  identidad_id     uuid not null references public.omni_identidades(id) on delete cascade, -- quien lo pide (p. ej. la sesión web)
  destino_canal    text not null,
  destino          text not null,
  codigo_hash      text not null,          -- sha256(código:identidad): el código no se guarda
  expira_at        timestamptz not null,
  intentos         integer not null default 0,
  bloqueado_hasta  timestamptz,
  usado_at         timestamptz,
  creado_at        timestamptz not null default now()
);
create index if not exists omni_codigos_ident_idx on public.omni_codigos (identidad_id, creado_at desc);

create table if not exists public.omni_fusiones (
  id               bigint generated always as identity primary key,
  cliente_destino  uuid not null,
  cliente_origen   uuid,
  identidades      uuid[],
  conversaciones   uuid[],
  motivo           text not null,          -- vinculo_automatico, codigo_verificado, login_firmado, manual
  evidencia        jsonb not null default '{}'::jsonb,
  hecho_por        text not null default 'sistema',
  creado_at        timestamptz not null default now(),
  deshecha_at      timestamptz
);

create table if not exists public.omni_conocimiento (
  id         integer generated always as identity primary key,
  tema       text not null unique,
  contenido  text not null,
  tsv        tsvector generated always as (to_tsvector('spanish', tema || '. ' || contenido)) stored
);
create index if not exists omni_conocimiento_tsv_idx on public.omni_conocimiento using gin (tsv);

create table if not exists public.omni_pedidos (
  numero           text primary key,
  cliente_id       uuid not null references public.omni_clientes(id),
  producto         text not null,
  importe          numeric(10, 2) not null,
  estado           text not null,          -- preparando, enviado, entregado, cita, cancelado
  fecha_pedido     date not null,
  envio_previsto   date,
  fecha_envio      date,
  transportista    text,
  seguimiento_url  text,
  cp_ciudad        text,                   -- lo único de la dirección que ve el asistente
  direccion        text,                   -- nunca sale por ninguna herramienta
  factura_a        text
);

-- RLS activado SIN políticas: la API pública de Supabase (clave anon) no ve nada.
-- n8n se conecta con el usuario postgres por el Session pooler, que no pasa por RLS.
alter table public.omni_clientes       enable row level security;
alter table public.omni_identidades    enable row level security;
alter table public.omni_conversaciones enable row level security;
alter table public.omni_mensajes       enable row level security;
alter table public.omni_cola_humana    enable row level security;
alter table public.omni_codigos        enable row level security;
alter table public.omni_fusiones       enable row level security;
alter table public.omni_conocimiento   enable row level security;
alter table public.omni_pedidos        enable row level security;

-- 2. Utilidades ─────────────────────────────────────────────────────────

create or replace function public.omni_rango(p_nivel text) returns integer
language sql immutable as $$
  select case p_nivel when 'fuerte' then 2 when 'media' then 1 else 0 end
$$;

create or replace function public.omni_normaliza(p_canal text, p_valor text) returns text
language sql immutable as $$
  select case p_canal
    when 'whatsapp' then nullif(regexp_replace(coalesce(p_valor, ''), '\D', '', 'g'), '')
    when 'email'    then nullif(lower(trim(coalesce(p_valor, ''))), '')
    else nullif(trim(coalesce(p_valor, '')), '')
  end
$$;

create or replace function public.omni_plazo(p_prioridad text) returns interval
language sql immutable as $$
  select case p_prioridad when 'alta' then interval '2 hours' when 'media' then interval '8 hours' else interval '24 hours' end
$$;

-- 3. Cola humana ────────────────────────────────────────────────────────

create or replace function public.omni_abrir_caso(p_cliente uuid, p_conv uuid, p_canal text, p_motivo text, p_prioridad text)
returns jsonb language plpgsql as $$
declare
  v_pri  text := case when p_prioridad in ('alta', 'media', 'baja') then p_prioridad else 'media' end;
  v_caso public.omni_cola_humana%rowtype;
  v_rk   jsonb := '{"alta":3,"media":2,"baja":1}'::jsonb;
begin
  select * into v_caso from public.omni_cola_humana where cliente_id = p_cliente and estado <> 'resuelto' for update;
  if found then
    -- Ya hay un caso: se reutiliza y, si la nueva prioridad es mayor, sube.
    if (v_rk ->> v_pri)::int > (v_rk ->> v_caso.prioridad)::int then
      update public.omni_cola_humana
         set prioridad = v_pri,
             sla_vence_at = least(sla_vence_at, now() + public.omni_plazo(v_pri)),
             motivo = motivo || ' · ' || left(coalesce(p_motivo, ''), 200)
       where id = v_caso.id
       returning * into v_caso;
    end if;
    return jsonb_build_object('caso', v_caso.id, 'nuevo', false, 'prioridad', v_caso.prioridad,
      'plazo', to_char(v_caso.sla_vence_at at time zone 'Europe/Madrid', 'DD/MM HH24:MI'));
  end if;
  begin
    insert into public.omni_cola_humana (cliente_id, conversacion_id, canal, motivo, prioridad, sla_vence_at)
    values (p_cliente, p_conv, coalesce(p_canal, 'web'), left(coalesce(nullif(p_motivo, ''), 'Sin motivo'), 400), v_pri, now() + public.omni_plazo(v_pri))
    returning * into v_caso;
  exception when unique_violation then
    -- Otra ejecución lo abrió a la vez: se reutiliza el suyo.
    select * into v_caso from public.omni_cola_humana where cliente_id = p_cliente and estado <> 'resuelto';
    return jsonb_build_object('caso', v_caso.id, 'nuevo', false, 'prioridad', v_caso.prioridad,
      'plazo', to_char(v_caso.sla_vence_at at time zone 'Europe/Madrid', 'DD/MM HH24:MI'));
  end;
  return jsonb_build_object('caso', v_caso.id, 'nuevo', true, 'prioridad', v_caso.prioridad,
    'plazo', to_char(v_caso.sla_vence_at at time zone 'Europe/Madrid', 'DD/MM HH24:MI'));
end $$;

-- 4. Fusiones (auditadas y reversibles) ─────────────────────────────────

create or replace function public.omni_fusionar(p_destino uuid, p_origen uuid, p_motivo text, p_evidencia jsonb, p_por text default 'sistema')
returns bigint language plpgsql as $$
declare
  v_ids   uuid[];
  v_convs uuid[];
  v_id    bigint;
begin
  if p_destino is null or p_origen is null or p_destino = p_origen then
    return null;
  end if;
  select array_agg(id) into v_ids from public.omni_identidades where cliente_id = p_origen;
  select array_agg(id) into v_convs from public.omni_conversaciones where cliente_id = p_origen;
  update public.omni_identidades    set cliente_id = p_destino where cliente_id = p_origen;
  update public.omni_conversaciones set cliente_id = p_destino where cliente_id = p_origen;
  update public.omni_mensajes       set cliente_id = p_destino where cliente_id = p_origen;
  -- Caso abierto del origen: pasa al destino si este no tiene uno; si lo tiene, se cierra como fusionado.
  if exists (select 1 from public.omni_cola_humana where cliente_id = p_destino and estado <> 'resuelto') then
    update public.omni_cola_humana set estado = 'resuelto', resuelto_at = now(), motivo = motivo || ' (fusionado)'
     where cliente_id = p_origen and estado <> 'resuelto';
  end if;
  update public.omni_cola_humana set cliente_id = p_destino where cliente_id = p_origen;
  update public.omni_clientes set fusionado_en = p_destino where id = p_origen;
  insert into public.omni_fusiones (cliente_destino, cliente_origen, identidades, conversaciones, motivo, evidencia, hecho_por)
  values (p_destino, p_origen, v_ids, v_convs, p_motivo, coalesce(p_evidencia, '{}'::jsonb), coalesce(p_por, 'sistema'))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.omni_deshacer_fusion(p_fusion bigint, p_por text default 'equipo')
returns jsonb language plpgsql as $$
declare
  f public.omni_fusiones%rowtype;
begin
  select * into f from public.omni_fusiones where id = p_fusion and deshecha_at is null for update;
  if not found then
    return jsonb_build_object('ok', false, 'motivo', 'no existe o ya se deshizo');
  end if;
  if f.cliente_origen is null then
    -- Era un vínculo automático: la identidad vuelve a un cliente provisional nuevo.
    insert into public.omni_clientes (provisional) values (true) returning id into f.cliente_origen;
  end if;
  update public.omni_identidades    set cliente_id = f.cliente_origen where id = any(f.identidades);
  update public.omni_conversaciones set cliente_id = f.cliente_origen where id = any(f.conversaciones);
  update public.omni_mensajes       set cliente_id = f.cliente_origen where conversacion_id = any(f.conversaciones);
  update public.omni_clientes       set fusionado_en = null where id = f.cliente_origen;
  update public.omni_fusiones       set deshecha_at = now(), evidencia = evidencia || jsonb_build_object('deshecha_por', p_por) where id = p_fusion;
  return jsonb_build_object('ok', true, 'cliente_origen', f.cliente_origen);
end $$;

-- 5. omni_entrada: idempotencia + identidad + conversación + memoria ────
--    La llama el Cerebro con el FORMATO COMÚN de cualquier canal.

create or replace function public.omni_entrada(m jsonb) returns jsonb
language plpgsql as $$
declare
  v_canal     text := m ->> 'canal';
  v_idext     text := nullif(m ->> 'id_externo', '');
  v_valor     text := public.omni_normaliza(m ->> 'canal', m -> 'remitente' ->> 'valor');
  v_hilo      text;
  v_mostrado  text := nullif(trim(m -> 'remitente' ->> 'nombre_mostrado'), '');
  v_nivel_m   text := coalesce(m -> 'verificacion' ->> 'nivel', 'ninguna');
  v_motivo    text := coalesce(m -> 'verificacion' ->> 'motivo', '');
  v_firmado   uuid;
  v_texto     text := left(coalesce(m ->> 'texto', ''), 4000);
  v_ident     public.omni_identidades%rowtype;
  v_cli       public.omni_clientes%rowtype;
  v_caso      public.omni_cola_humana%rowtype;
  v_cands     uuid[];
  v_cliente   uuid;
  v_nivel     text;
  v_paso      integer;
  v_conflicto boolean := false;
  v_caso_nuevo boolean := false;
  v_conv      uuid;
  v_msg       bigint;
  v_hist      jsonb;
  v_abierto   jsonb;
begin
  if v_canal is null or v_canal not in ('whatsapp', 'email', 'web') or v_valor is null then
    raise exception 'omni_entrada: falta el canal o el remitente';
  end if;
  v_hilo := coalesce(nullif(m ->> 'hilo_externo', ''), v_valor);
  begin
    v_firmado := nullif(m -> 'verificacion' ->> 'cliente_firmado', '')::uuid;
  exception when others then
    v_firmado := null;
  end;

  -- 0 · Idempotencia: el mismo mensaje no se procesa dos veces (reintentos de Meta, de Gmail…).
  if v_idext is not null and exists (
    select 1 from public.omni_mensajes where canal = v_canal and id_externo = v_idext and direccion = 'entrante'
  ) then
    return jsonb_build_object('duplicado', true);
  end if;

  -- 1 · Nivel de ESTE mensaje: lo fija el canal y su prueba, no lo que dice el texto.
  v_nivel := case
    when v_canal = 'whatsapp' then 'fuerte'                                  -- firma de Meta + posesión del número
    when v_canal = 'email' and v_nivel_m = 'media' then 'media'              -- dmarc=pass de Gmail
    when v_canal = 'web' and v_firmado is not null
         and exists (select 1 from public.omni_clientes where id = v_firmado) then 'fuerte'  -- sesión firmada por tu web
    else 'ninguna'
  end;

  -- 2 · Candidatos: fichas cuyo dato de contacto coincide con un identificador VERIFICADO.
  if v_canal = 'web' and v_nivel = 'fuerte' then
    v_cands := array[v_firmado];
    v_motivo := 'login_firmado';
  elsif v_canal = 'whatsapp' then
    select array_agg(id) into v_cands from public.omni_clientes
     where fusionado_en is null and not provisional and telefono is not null and right(telefono, 9) = right(v_valor, 9);
  elsif v_canal = 'email' and v_nivel = 'media' then
    select array_agg(id) into v_cands from public.omni_clientes
     where fusionado_en is null and not provisional and lower(email) = v_valor;
  end if;

  -- 3 · Resolución de identidad en cuatro peldaños.
  select * into v_ident from public.omni_identidades where canal = v_canal and valor = v_valor for update;
  if found then
    v_cliente := v_ident.cliente_id;
    select * into v_cli from public.omni_clientes where id = v_cliente;
    v_paso := 1;                                                     -- peldaño 1: ya vinculado
    -- Si estaba en un cliente provisional y ahora hay prueba que apunta a UNA ficha real, se fusiona.
    if v_cli.provisional and coalesce(array_length(v_cands, 1), 0) = 1 and v_cands[1] <> v_cliente then
      perform public.omni_fusionar(v_cands[1], v_cliente, 'vinculo_automatico',
        jsonb_build_object('canal', v_canal, 'valor', v_valor, 'prueba', v_motivo), 'sistema');
      v_cliente := v_cands[1];
      v_paso := 2;
    end if;
    -- El nivel guardado de la identidad solo sube (p. ej. una sesión web verificada con código).
    if public.omni_rango(v_ident.nivel) > public.omni_rango(v_nivel) and v_canal = 'web' then
      v_nivel := v_ident.nivel;
    end if;
    update public.omni_identidades
       set ultimo_uso_at = now(),
           nivel = case when public.omni_rango(v_nivel) > public.omni_rango(nivel) then v_nivel else nivel end,
           metodo = case when public.omni_rango(v_nivel) > public.omni_rango(nivel) then v_motivo else metodo end,
           verificada_at = case when public.omni_rango(v_nivel) > public.omni_rango(nivel) then now() else verificada_at end
     where id = v_ident.id
     returning * into v_ident;
  else
    if coalesce(array_length(v_cands, 1), 0) = 1 and not exists (
         select 1 from public.omni_identidades
          where cliente_id = v_cands[1] and canal = v_canal and canal <> 'web' and valor <> v_valor and nivel <> 'ninguna')
    then
      v_paso := 2;                                                   -- peldaño 2: dato verificado = una sola ficha
      v_cliente := v_cands[1];
      insert into public.omni_identidades (cliente_id, canal, valor, nivel, metodo, verificada_at)
      values (v_cliente, v_canal, v_valor, v_nivel, v_motivo, now())
      returning * into v_ident;
      insert into public.omni_fusiones (cliente_destino, identidades, motivo, evidencia)
      values (v_cliente, array[v_ident.id], 'vinculo_automatico', jsonb_build_object('canal', v_canal, 'valor', v_valor, 'prueba', v_motivo));
    else
      if coalesce(array_length(v_cands, 1), 0) >= 1 then
        v_paso := 3;                                                 -- peldaño 3: ambiguo o en conflicto → persona
        v_conflicto := true;
      else
        v_paso := 4;                                                 -- peldaño 4: nadie → cliente provisional
      end if;
      insert into public.omni_clientes (nombre, provisional, telefono, email)
      values (v_mostrado, true,
              case when v_canal = 'whatsapp' then v_valor end,
              case when v_canal = 'email' and v_nivel = 'media' then v_valor end)
      returning id into v_cliente;
      insert into public.omni_identidades (cliente_id, canal, valor, nivel, metodo, verificada_at)
      values (v_cliente, v_canal, v_valor, v_nivel,
              case when v_nivel <> 'ninguna' then v_motivo end,
              case when v_nivel <> 'ninguna' then now() end)
      returning * into v_ident;
    end if;
  end if;

  -- 4 · Conversación (una por hilo y canal) bajo el cliente.
  select id into v_conv from public.omni_conversaciones where canal = v_canal and hilo_externo = v_hilo and abierta for update;
  if found then
    update public.omni_conversaciones
       set cliente_id = v_cliente, ultimo_entrante_at = now(),
           meta = meta || coalesce(m -> 'meta', '{}'::jsonb) || jsonb_build_object('destino', v_valor)
     where id = v_conv;
  else
    insert into public.omni_conversaciones (cliente_id, canal, hilo_externo, meta, ultimo_entrante_at)
    values (v_cliente, v_canal, v_hilo, coalesce(m -> 'meta', '{}'::jsonb) || jsonb_build_object('destino', v_valor), now())
    returning id into v_conv;
  end if;

  -- 5 · Mensaje entrante (si otra ejecución lo guardó a la vez, es un duplicado).
  insert into public.omni_mensajes (conversacion_id, cliente_id, canal, direccion, autor, id_externo, tipo, texto, nivel)
  values (v_conv, v_cliente, v_canal, 'entrante', 'cliente', v_idext, coalesce(m ->> 'tipo_original', 'texto'), v_texto, v_nivel)
  on conflict (canal, id_externo) where direccion = 'entrante' and id_externo is not null do nothing
  returning id into v_msg;
  if v_msg is null then
    return jsonb_build_object('duplicado', true);
  end if;

  -- 6 · Caso abierto: si existe, el bot calla en todos los canales y el mensaje se suma al caso.
  if v_conflicto then
    v_abierto := public.omni_abrir_caso(v_cliente, v_conv, v_canal,
      'Conflicto de identidad: ' || v_canal || ' ' || v_valor || ' coincide con más de una ficha o con una ficha que ya tiene otro dato de ese canal', 'media');
    v_caso_nuevo := coalesce((v_abierto ->> 'nuevo')::boolean, false);
  end if;
  select * into v_caso from public.omni_cola_humana where cliente_id = v_cliente and estado <> 'resuelto';
  if found and not v_caso_nuevo then
    update public.omni_cola_humana set mensajes_nuevos = mensajes_nuevos + 1 where id = v_caso.id;
  end if;

  -- 7 · Memoria: esta conversación siempre; el resto del cliente, solo con nivel media o fuerte
  --     y solo mensajes recibidos con nivel media o fuerte (un email falsificado no entra en la memoria).
  select * into v_cli from public.omni_clientes where id = v_cliente;
  select coalesce(jsonb_agg(jsonb_build_object('canal', h.canal, 'autor', h.autor, 'texto', left(h.texto, 600), 'cuando', h.cuando) order by h.creado_at), '[]'::jsonb)
    into v_hist
    from (
      select x.canal, x.autor, x.texto, x.creado_at,
             to_char(x.creado_at at time zone 'Europe/Madrid', 'DD/MM HH24:MI') as cuando
        from public.omni_mensajes x
       where x.id <> v_msg
         and (x.conversacion_id = v_conv
              or (public.omni_rango(v_nivel) >= 1 and x.cliente_id = v_cliente and x.nivel in ('media', 'fuerte')))
       order by x.creado_at desc
       limit 12
    ) h;

  return jsonb_build_object(
    'duplicado', false,
    'mensaje_id', v_msg,
    'cliente_id', v_cliente,
    'identidad_id', v_ident.id,
    'conversacion_id', v_conv,
    'paso_identidad', v_paso,
    'nivel', v_nivel,
    'provisional', v_cli.provisional,
    'nombre', case when public.omni_rango(v_nivel) >= 1 then split_part(coalesce(v_cli.nombre, v_mostrado, ''), ' ', 1) end,
    'resumen', case when public.omni_rango(v_nivel) >= 1 then v_cli.resumen end,
    'tiene_email', public.omni_rango(v_nivel) >= 1 and v_cli.email is not null,
    'opt_out', v_cli.opt_out,
    'conflicto', v_conflicto,
    'caso_abierto', v_caso.id,
    'caso_nuevo', v_caso_nuevo,
    'ventana_abierta', true,
    'historial', v_hist
  );
end $$;

-- 6. Herramientas del agente ────────────────────────────────────────────
--    El modelo elige QUÉ buscar; esta función decide QUÉ puede ver.
--    Cliente, nivel, identidad y conversación los pone n8n, nunca el modelo.

create or replace function public.omni_herramienta(p_nombre text, p_args jsonb, p_cliente uuid, p_nivel text, p_identidad uuid, p_conv uuid)
returns jsonb language plpgsql as $$
declare
  v_or     text;
  v_res    jsonb;
  v_ped    public.omni_pedidos%rowtype;
  v_cli    public.omni_clientes%rowtype;
  v_cod    public.omni_codigos%rowtype;
  v_cands  uuid[];
  v_dato   text;
  v_dig    text;
  v_codigo text;
  v_origen uuid;
  v_canal  text;
  v_fijo   text := 'Si ese dato está en nuestra base, te llegará en unos segundos un código de 6 cifras al canal que tenemos registrado. Escríbelo aquí para continuar.';
begin
  case p_nombre

  when 'buscar_conocimiento' then
    -- Búsqueda de texto completo en español con OR entre palabras (más recall que AND).
    select string_agg(distinct w, ' | ') into v_or
      from regexp_split_to_table(lower(coalesce(p_args ->> 'consulta', '')), '[^a-záéíóúüñ0-9]+') w
     where length(w) > 3;
    if v_or is null then
      return jsonb_build_object('resultados', '[]'::jsonb);
    end if;
    select coalesce(jsonb_agg(jsonb_build_object('tema', k.tema, 'contenido', k.contenido)), '[]'::jsonb) into v_res
      from (select tema, contenido from public.omni_conocimiento
             where tsv @@ to_tsquery('spanish', v_or)
             order by ts_rank(tsv, to_tsquery('spanish', v_or)) desc limit 3) k;
    return jsonb_build_object('resultados', v_res);

  when 'buscar_pedido' then
    if public.omni_rango(p_nivel) < 1 then
      return jsonb_build_object('requiere_verificacion', true,
        'nota', 'Nivel ninguna: no des datos de pedidos ni confirmes si existe. Ofrece el código de verificación.');
    end if;
    select * into v_ped from public.omni_pedidos
     where numero = upper(regexp_replace(coalesce(p_args ->> 'numero', ''), '\s', '', 'g')) and cliente_id = p_cliente;
    if not found then
      return jsonb_build_object('encontrado', false);               -- igual si no existe que si es de otra persona
    end if;
    return jsonb_build_object('encontrado', true, 'numero', v_ped.numero, 'producto', v_ped.producto,
      'importe_eur', v_ped.importe, 'estado', v_ped.estado, 'fecha_pedido', v_ped.fecha_pedido,
      'envio_previsto', v_ped.envio_previsto, 'fecha_envio', v_ped.fecha_envio, 'transportista', v_ped.transportista,
      'seguimiento_url', v_ped.seguimiento_url, 'entrega_en', v_ped.cp_ciudad, 'factura_a', v_ped.factura_a);

  when 'mis_pedidos' then
    if public.omni_rango(p_nivel) < 1 then
      return jsonb_build_object('requiere_verificacion', true);
    end if;
    select coalesce(jsonb_agg(jsonb_build_object('numero', numero, 'producto', producto, 'estado', estado, 'fecha_pedido', fecha_pedido) order by fecha_pedido desc), '[]'::jsonb)
      into v_res
      from (select * from public.omni_pedidos where cliente_id = p_cliente order by fecha_pedido desc limit 5) p;
    return jsonb_build_object('pedidos', v_res);

  when 'enviar_codigo_verificacion' then
    if public.omni_rango(p_nivel) >= 2 then
      return jsonb_build_object('ya_verificado', true, 'mensaje_para_cliente', 'Ya estás verificada o verificado en esta conversación.');
    end if;
    if (select count(*) from public.omni_codigos where identidad_id = p_identidad and creado_at > now() - interval '1 hour') >= 3 then
      return jsonb_build_object('mensaje_para_cliente', 'Has pedido varios códigos seguidos. Espera una hora o pide que te atienda una persona.', 'envio', null);
    end if;
    v_dato := lower(trim(coalesce(p_args ->> 'dato', '')));
    if position('@' in v_dato) > 0 then
      select array_agg(id) into v_cands from public.omni_clientes
       where not provisional and fusionado_en is null and lower(email) = v_dato;
    else
      v_dig := regexp_replace(v_dato, '\D', '', 'g');
      if length(v_dig) >= 9 then
        select array_agg(id) into v_cands from public.omni_clientes
         where not provisional and fusionado_en is null and telefono is not null and right(telefono, 9) = right(v_dig, 9);
      end if;
    end if;
    -- Mismo mensaje exista o no el dato (sin enumeración). Si hay dos fichas, tampoco se envía.
    if coalesce(array_length(v_cands, 1), 0) <> 1 then
      return jsonb_build_object('mensaje_para_cliente', v_fijo, 'envio', null);
    end if;
    select * into v_cli from public.omni_clientes where id = v_cands[1];
    -- Código de 6 cifras a partir de un UUID aleatorio (fuente criptográfica de Postgres).
    v_codigo := lpad((abs(('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))::bit(32)::int) % 1000000)::text, 6, '0');
    -- Destino: el email de la ficha si lo hay (0 €); si no, el WhatsApp de la ficha (plantilla de autenticación).
    v_canal := case when v_cli.email is not null then 'email' else 'whatsapp' end;
    insert into public.omni_codigos (cliente_id, identidad_id, destino_canal, destino, codigo_hash, expira_at)
    values (v_cli.id, p_identidad, v_canal, case when v_canal = 'email' then lower(v_cli.email) else v_cli.telefono end,
            encode(sha256(convert_to(v_codigo || ':' || p_identidad::text, 'UTF8')), 'hex'), now() + interval '10 minutes');
    -- «envio» lo usa n8n para mandar el código y lo QUITA antes de devolver el resultado al modelo.
    return jsonb_build_object('mensaje_para_cliente', v_fijo,
      'envio', jsonb_build_object('canal', v_canal,
                                  'destino', case when v_canal = 'email' then lower(v_cli.email) else v_cli.telefono end,
                                  'codigo', v_codigo,
                                  'nombre', split_part(coalesce(v_cli.nombre, ''), ' ', 1)));

  when 'comprobar_codigo' then
    v_codigo := regexp_replace(coalesce(p_args ->> 'codigo', ''), '\D', '', 'g');
    select * into v_cod from public.omni_codigos
     where identidad_id = p_identidad and usado_at is null
     order by creado_at desc limit 1 for update;
    if not found or v_cod.expira_at < now() then
      return jsonb_build_object('valido', false, 'motivo', 'No hay un código activo: pide uno nuevo.');
    end if;
    if v_cod.bloqueado_hasta is not null and v_cod.bloqueado_hasta > now() then
      return jsonb_build_object('valido', false, 'bloqueado', true, 'motivo', 'Demasiados intentos: espera 30 minutos.');
    end if;
    if v_cod.codigo_hash <> encode(sha256(convert_to(v_codigo || ':' || p_identidad::text, 'UTF8')), 'hex') then
      update public.omni_codigos
         set intentos = intentos + 1,
             bloqueado_hasta = case when intentos + 1 >= 5 then now() + interval '30 minutes' end
       where id = v_cod.id;
      return jsonb_build_object('valido', false, 'intentos_restantes', greatest(0, 4 - v_cod.intentos),
        'bloqueado', v_cod.intentos + 1 >= 5);
    end if;
    update public.omni_codigos set usado_at = now() where id = v_cod.id;
    select cliente_id into v_origen from public.omni_identidades where id = p_identidad;
    if v_origen <> v_cod.cliente_id then
      if (select provisional from public.omni_clientes where id = v_origen) then
        perform public.omni_fusionar(v_cod.cliente_id, v_origen, 'codigo_verificado',
          jsonb_build_object('codigo_id', v_cod.id, 'canal_codigo', v_cod.destino_canal), 'sistema');
      else
        -- La identidad ya era de OTRA ficha real: no se fusiona nada; lo decide una persona.
        return jsonb_build_object('valido', true, 'conflicto', true,
          'caso', public.omni_abrir_caso(v_cod.cliente_id, p_conv, 'web', 'Código válido desde una identidad que ya pertenece a otra ficha', 'media'));
      end if;
    end if;
    update public.omni_identidades set nivel = 'fuerte', metodo = 'codigo', verificada_at = now() where id = p_identidad;
    select * into v_cli from public.omni_clientes where id = v_cod.cliente_id;
    return jsonb_build_object('valido', true, 'nombre', split_part(coalesce(v_cli.nombre, ''), ' ', 1),
      'nota', 'Verificado: desde el próximo mensaje tienes su historial y sus pedidos.');

  when 'pasar_a_persona' then
    select canal into v_canal from public.omni_conversaciones where id = p_conv;
    return public.omni_abrir_caso(p_cliente, p_conv, coalesce(v_canal, 'web'), p_args ->> 'motivo', p_args ->> 'prioridad');

  else
    return jsonb_build_object('error', 'herramienta desconocida: ' || coalesce(p_nombre, ''));
  end case;
end $$;

-- 7. Salida: registra lo enviado y su coste ─────────────────────────────
--    Tarifas de WhatsApp para España (EUR, desde el 1 oct. 2026): service, utility y
--    authentication 0,0166; 1.000 mensajes de servicio gratis por número y mes.

create or replace function public.omni_registrar_salida(s jsonb) returns jsonb
language plpgsql as $$
declare
  v_canal  text := s ->> 'canal';
  v_accion text := coalesce(s ->> 'accion', 'responder');
  v_tipo   text;
  v_coste  numeric := 0;
  v_conv   uuid := nullif(s ->> 'conversacion_id', '')::uuid;
  v_id     bigint;
begin
  v_tipo := case
    when v_canal = 'whatsapp' and v_accion = 'codigo' then 'plantilla_autenticacion'
    when v_canal = 'whatsapp' and coalesce((s ->> 'ventana_abierta')::boolean, true) = false then 'plantilla_utility'
    when v_accion = 'codigo' then 'codigo'
    else 'texto'
  end;
  if v_canal = 'whatsapp' and nullif(s ->> 'error', '') is null then
    if v_tipo like 'plantilla%' then
      v_coste := 0.0166;
    elsif (select count(*) from public.omni_mensajes
            where canal = 'whatsapp' and direccion = 'saliente' and tipo = 'texto' and error is null
              and creado_at >= date_trunc('month', now())) >= 1000 then
      v_coste := 0.0166;
    end if;
  end if;
  insert into public.omni_mensajes (conversacion_id, cliente_id, canal, direccion, autor, id_externo, tipo, texto, nivel,
                                    intencion, herramientas, escalado, confianza, tokens_entrada, tokens_cache, tokens_salida,
                                    coste_ia_usd, coste_canal_eur, error)
  values (v_conv, nullif(s ->> 'cliente_id', '')::uuid, v_canal, 'saliente',
          case when v_accion = 'equipo' then 'equipo' when v_accion = 'codigo' then 'sistema' else coalesce(nullif(s ->> 'autor', ''), 'agente') end,
          nullif(s ->> 'id_externo', ''), v_tipo,
          case when v_accion = 'codigo' then 'Código de verificación enviado (el código no se guarda)' else s ->> 'texto_formateado' end,
          s ->> 'nivel', s ->> 'intencion',
          case when jsonb_typeof(s -> 'herramientas') = 'array' then array(select jsonb_array_elements_text(s -> 'herramientas')) end,
          coalesce((s ->> 'escalar')::boolean, false), nullif(s ->> 'confianza', '')::numeric,
          nullif(s ->> 'tokens_entrada', '')::int, nullif(s ->> 'tokens_cache', '')::int, nullif(s ->> 'tokens_salida', '')::int,
          coalesce(nullif(s ->> 'coste_ia_usd', '')::numeric, 0), v_coste, nullif(s ->> 'error', ''))
  returning id into v_id;
  if v_conv is not null and v_accion <> 'codigo' then
    update public.omni_conversaciones
       set ultimo_saliente_at = now(),
           primera_respuesta_s = coalesce(primera_respuesta_s, extract(epoch from now() - creado_at)::int)
     where id = v_conv;
  end if;
  return jsonb_build_object('ok', true, 'mensaje_id', v_id, 'tipo', v_tipo, 'coste_canal_eur', v_coste);
end $$;

-- 8. Bandeja: preparar la respuesta del equipo y cerrar el caso ─────────

create or replace function public.omni_preparar_respuesta_equipo(p_caso bigint) returns jsonb
language plpgsql as $$
declare
  q public.omni_cola_humana%rowtype;
  c public.omni_conversaciones%rowtype;
  k public.omni_clientes%rowtype;
  v_email text;
begin
  select * into q from public.omni_cola_humana where id = p_caso and estado <> 'resuelto';
  if not found then
    return jsonb_build_object('error', 'caso no encontrado o ya resuelto');
  end if;
  select * into k from public.omni_clientes where id = q.cliente_id;
  select * into c from public.omni_conversaciones where id = q.conversacion_id;
  if not found then
    select * into c from public.omni_conversaciones where cliente_id = q.cliente_id order by ultimo_entrante_at desc nulls last limit 1;
  end if;
  -- Respaldo para el chat web: un email VERIFICADO del cliente (identidad de email con nivel media o fuerte).
  select valor into v_email from public.omni_identidades
   where cliente_id = q.cliente_id and canal = 'email' and nivel in ('media', 'fuerte') order by ultimo_uso_at desc limit 1;
  update public.omni_cola_humana set estado = 'en_curso' where id = p_caso and estado = 'pendiente';
  return jsonb_build_object(
    'caso', q.id, 'canal', coalesce(c.canal, q.canal), 'cliente_id', q.cliente_id, 'conversacion_id', c.id,
    'nombre', split_part(coalesce(k.nombre, ''), ' ', 1),
    'destino', coalesce(c.meta ->> 'destino', c.hilo_externo),
    'thread_id', case when c.canal = 'email' then c.hilo_externo else '' end,
    'asunto', coalesce(c.meta ->> 'asunto', ''),
    'message_id_rfc', coalesce(c.meta ->> 'message_id_rfc', ''),
    'references', coalesce(c.meta ->> 'references', ''),
    'phone_number_id', coalesce(c.meta ->> 'phone_number_id', ''),
    'ventana_abierta', coalesce(c.ultimo_entrante_at > now() - interval '24 hours', false),
    'email_respaldo', v_email,
    'nivel', case when c.canal = 'email' then 'media' else 'fuerte' end);
end $$;

create or replace function public.omni_cerrar_caso(p_caso bigint, p_devolver boolean, p_por text) returns jsonb
language sql as $$
  update public.omni_cola_humana
     set estado = case when p_devolver then 'resuelto' else 'en_curso' end,
         resuelto_at = case when p_devolver then now() end,
         asignado_a = coalesce(nullif(p_por, ''), asignado_a),
         mensajes_nuevos = 0
   where id = p_caso
  returning jsonb_build_object('caso', id, 'estado', estado);
$$;

-- 9. Mantenimiento ──────────────────────────────────────────────────────

-- Clientes con mensajes nuevos desde su último resumen (los lee el flujo nocturno).
create or replace function public.omni_para_resumir(p_limite int default 50)
returns table (cliente_id uuid, resumen_actual text, mensajes text)
language sql stable as $$
  select k.id, k.resumen,
         string_agg('[' || m.canal || ' · ' || to_char(m.creado_at at time zone 'Europe/Madrid', 'DD/MM') || ' · ' || m.autor || '] ' || left(m.texto, 400), E'\n' order by m.creado_at)
    from public.omni_clientes k
    join public.omni_mensajes m on m.cliente_id = k.id
   where k.fusionado_en is null
     and m.nivel in ('media', 'fuerte')
     and m.creado_at > coalesce(k.resumen_at, '-infinity'::timestamptz)
   group by k.id, k.resumen
   order by max(m.creado_at) desc
   limit p_limite
$$;

create or replace function public.omni_limpieza(p_dias integer default 180) returns jsonb
language plpgsql as $$
declare
  v_cerradas integer; v_mensajes integer; v_codigos integer; v_prov integer;
begin
  update public.omni_conversaciones set abierta = false, cerrada_at = now()
   where abierta and coalesce(ultimo_entrante_at, creado_at) < now() - interval '24 hours';
  get diagnostics v_cerradas = row_count;
  delete from public.omni_mensajes where creado_at < now() - make_interval(days => p_dias);
  get diagnostics v_mensajes = row_count;
  delete from public.omni_codigos where creado_at < now() - interval '1 day';
  get diagnostics v_codigos = row_count;
  delete from public.omni_clientes k
   where k.provisional and k.creado_at < now() - make_interval(days => p_dias)
     and not exists (select 1 from public.omni_mensajes m where m.cliente_id = k.id)
     and not exists (select 1 from public.omni_cola_humana q where q.cliente_id = k.id and q.estado <> 'resuelto');
  get diagnostics v_prov = row_count;
  return jsonb_build_object('conversaciones_cerradas', v_cerradas, 'mensajes_borrados', v_mensajes,
                            'codigos_borrados', v_codigos, 'provisionales_borrados', v_prov);
end $$;

-- 10. Vistas: la bandeja única y las métricas por canal ─────────────────

create or replace view public.omni_bandeja with (security_invoker = on) as
select q.id as caso, q.prioridad, q.estado, q.canal, q.motivo,
       coalesce(k.nombre, '(sin nombre)') as cliente, k.id as cliente_id,
       (select string_agg(distinct i.canal, ', ') from public.omni_identidades i where i.cliente_id = k.id) as canales,
       q.creado_at, q.sla_vence_at, q.sla_vence_at < now() as vencido,
       round(extract(epoch from (q.sla_vence_at - now())) / 60)::int as minutos_restantes,
       q.mensajes_nuevos,
       (select left(m.texto, 160) from public.omni_mensajes m
         where m.cliente_id = k.id and m.direccion = 'entrante' order by m.creado_at desc limit 1) as ultimo_mensaje
  from public.omni_cola_humana q
  join public.omni_clientes k on k.id = q.cliente_id
 where q.estado <> 'resuelto'
 order by q.sla_vence_at < now() desc,
          case q.prioridad when 'alta' then 1 when 'media' then 2 else 3 end,
          q.sla_vence_at;

-- Coste medio por conversación en EUR con 0,86 € por dólar (supuesto: cámbialo).
create or replace view public.omni_metricas_canal with (security_invoker = on) as
with conv as (
  select c.id, c.canal, (c.creado_at at time zone 'Europe/Madrid')::date as dia, c.primera_respuesta_s,
         exists (select 1 from public.omni_cola_humana q where q.conversacion_id = c.id) as escalada
    from public.omni_conversaciones c
), msg as (
  select canal, (creado_at at time zone 'Europe/Madrid')::date as dia,
         count(*) filter (where direccion = 'entrante') as entrantes,
         count(*) filter (where autor = 'agente') as respuestas_ia,
         count(*) filter (where autor = 'equipo') as respuestas_equipo,
         sum(coste_ia_usd) as coste_ia_usd,
         sum(coste_canal_eur) as coste_canal_eur
    from public.omni_mensajes group by 1, 2
)
select conv.dia, conv.canal,
       count(*) as conversaciones,
       count(*) filter (where not conv.escalada) as resueltas_sin_persona,
       round(100.0 * count(*) filter (where not conv.escalada) / nullif(count(*), 0), 1) as pct_sin_persona,
       count(*) filter (where conv.escalada) as escaladas,
       percentile_cont(0.5) within group (order by conv.primera_respuesta_s) as mediana_primera_respuesta_s,
       max(msg.entrantes) as mensajes_entrantes,
       max(msg.respuestas_ia) as respuestas_ia,
       max(msg.respuestas_equipo) as respuestas_equipo,
       round(coalesce(max(msg.coste_ia_usd), 0), 4) as coste_ia_usd,
       round(coalesce(max(msg.coste_canal_eur), 0), 4) as coste_canal_eur,
       round((coalesce(max(msg.coste_ia_usd), 0) * 0.86 + coalesce(max(msg.coste_canal_eur), 0)) / nullif(count(*), 0), 4) as coste_medio_conv_eur
  from conv
  left join msg on msg.canal = conv.canal and msg.dia = conv.dia
 group by conv.dia, conv.canal
 order by conv.dia desc, conv.canal;

-- La métrica que dice si la memoria única trabaja: clientes que usan más de un canal.
create or replace view public.omni_clientes_multicanal with (security_invoker = on) as
select count(*) as clientes_con_identidad,
       count(*) filter (where n > 1) as clientes_multicanal,
       round(100.0 * count(*) filter (where n > 1) / nullif(count(*), 0), 1) as pct_multicanal
  from (select cliente_id, count(distinct canal) as n from public.omni_identidades group by cliente_id) x;

-- 11. Datos de ejemplo (INVENTADOS) ─────────────────────────────────────

insert into public.omni_clientes (id, nombre, email, telefono) values
  ('00000000-0000-4000-8000-000000000201', 'Nerea Lasheras', 'nerea.lasheras@correo.example', '34600000201'),
  ('00000000-0000-4000-8000-000000000202', 'Iván Royo', 'ivan.royo@correo.example', '34600000202'),
  ('00000000-0000-4000-8000-000000000205', 'Marta Gil', null, '34600000205'),
  ('00000000-0000-4000-8000-000000000207', 'Talleres Ebro (Zaragoza)', 'compras@talleres-ebro.example', '34600000207'),
  ('00000000-0000-4000-8000-000000000208', 'Talleres Ebro (Huesca)', 'compras@talleres-ebro.example', '34600000208')
on conflict (id) do nothing;

insert into public.omni_pedidos (numero, cliente_id, producto, importe, estado, fecha_pedido, envio_previsto, fecha_envio, transportista, seguimiento_url, cp_ciudad, direccion, factura_a) values
  ('CB-20417', '00000000-0000-4000-8000-000000000201', 'Brisa Urban E2 · talla M · gris', 1890.00, 'preparando', '2026-12-01', '2026-12-05', null, 'Envíos Cierzo', null, '50010 Zaragoza', 'C/ Ejemplo 1, 3.º B', 'Nerea Lasheras'),
  ('CB-20388', '00000000-0000-4000-8000-000000000202', 'Casco Urban Pro + luces USB', 84.90, 'entregado', '2026-11-24', '2026-11-25', '2026-11-25', 'Envíos Cierzo', 'https://ciclosbrisa.example/seguimiento/CB-20388', '50009 Zaragoza', 'C/ Ejemplo 2, 1.º A', 'Iván Royo'),
  ('CB-20425', '00000000-0000-4000-8000-000000000202', 'Revisión de los 30 días (taller)', 0.00, 'cita', '2026-12-02', '2026-12-10', null, null, null, 'Recogida en tienda', null, 'Iván Royo'),
  ('CB-20402', '00000000-0000-4000-8000-000000000205', 'Brisa Cargo C1', 3450.00, 'entregado', '2026-11-14', '2026-11-17', '2026-11-17', 'Envíos Cierzo', 'https://ciclosbrisa.example/seguimiento/CB-20402', '50012 Zaragoza', 'C/ Ejemplo 5', 'Marta Gil'),
  ('CB-20431', '00000000-0000-4000-8000-000000000207', '2 baterías 500 Wh (repuesto)', 1180.00, 'enviado', '2026-12-02', '2026-12-04', '2026-12-04', 'Envíos Cierzo', 'https://ciclosbrisa.example/seguimiento/CB-20431', '50014 Zaragoza', 'Pol. Ejemplo, nave 3', 'Talleres Ebro SL')
on conflict (numero) do nothing;

insert into public.omni_conocimiento (tema, contenido) values
  ('Envíos a la península', 'Bicis: 48–72 h laborables desde que salen del taller (montadas y revisadas), 9,90 €. Accesorios: 24–72 h laborables, 4,90 €, gratis desde 60 €. Transportista: Envíos Cierzo.'),
  ('Envíos a Baleares y Portugal', 'Baleares: 5–7 días laborables, bicis 39 €, accesorios 9,90 €. Portugal: 4–6 días laborables, bicis 49 €, accesorios 9,90 €.'),
  ('Canarias, Ceuta y Melilla', 'No enviamos bicis eléctricas (transporte de baterías y aduanas). Accesorios sin batería: sí, 12 €, 7–10 días laborables.'),
  ('Recogida en tienda', 'Gratis en nuestra tienda-taller de Zaragoza. Te avisamos cuando esté lista; tienes 15 días para recogerla. Trae el número de pedido.'),
  ('Horario', 'Tienda-taller: lunes a viernes de 10:00 a 14:00 y de 16:30 a 20:00; sábados de 10:00 a 14:00. Atención por personas en WhatsApp, email y chat: lunes a viernes de 9:00 a 18:00. El asistente automático responde siempre.'),
  ('Revisión gratuita', 'Todas las bicis nuevas tienen una revisión gratuita en el taller a los 30 días o 300 km (lo que llegue antes): ajuste de cambios y frenos, pares de apriete y diagnóstico del motor. Se pide cita.'),
  ('Cita de taller', 'Se pide por WhatsApp, email o chat; una persona del equipo confirma el hueco. Plazo habitual: 2–5 días laborables. Precio de mano de obra: 35 €/hora; diagnóstico eléctrico: 25 € (gratis en la revisión de los 30 días).'),
  ('Garantía', 'Garantía legal de 3 años en toda la bici. Cuadro: 5 años de garantía comercial adicional. Batería y motor: los diagnostica el taller con la herramienta del fabricante antes de cualquier cambio. El desgaste normal (cubiertas, pastillas, cadena) no es defecto.'),
  ('Batería: seguridad', 'Si la batería no carga, se calienta, huele raro, se ha mojado o se ha golpeado: no la cargues ni la abras, guárdala lejos de materiales inflamables y escríbenos. Lo atiende una persona con prioridad.'),
  ('Devoluciones', '14 días naturales desde la entrega (derecho de desistimiento), con la bici sin uso y en su embalaje. Gastos de devolución a cargo del cliente salvo defecto o error nuestro. El reembolso se hace en un máximo de 14 días por el mismo medio de pago. Lo gestiona una persona.'),
  ('Facturas', 'Se emiten al pagar con los datos del pedido y llegan por email. Para cambiar el titular o añadir NIF de empresa, lo revisa el equipo de administración en 1 día laborable y la nueva factura llega en el mismo hilo de email.'),
  ('Pagos', 'Tarjeta, Bizum y transferencia. No pedimos nunca datos de tarjeta por WhatsApp, email ni chat.'),
  ('Brisa Urban E2', 'Bici urbana eléctrica. Batería de 500 Wh, autonomía de hasta 80 km en modo eco según el fabricante (depende del peso, el desnivel y el viento); carga completa en 4–5 h. Tallas S, M y L. 1.890 €.'),
  ('Brisa Cargo C1', 'Bici de carga eléctrica para hasta 2 niños o 80 kg de carga. Batería de 630 Wh, autonomía de hasta 60 km según el fabricante. 3.450 €.'),
  ('Privacidad', 'Unificamos el historial de WhatsApp, email y chat para atenderte sin repetir preguntas. Los mensajes se borran a los 180 días. Para ejercer tus derechos: privacidad@ciclosbrisa.example.')
on conflict (tema) do update set contenido = excluded.contenido;

-- Para probar con TU móvil y TU correo:
-- update public.omni_clientes set telefono = '34XXXXXXXXX', email = 'tu-correo@dominio.com' where id = '00000000-0000-4000-8000-000000000201';

-- 12. Consultas útiles ──────────────────────────────────────────────────
-- La bandeja:                      select * from omni_bandeja;
-- Métricas de ayer por canal:      select * from omni_metricas_canal where dia = current_date - 1;
-- Clientes multicanal:             select * from omni_clientes_multicanal;
-- Línea de tiempo de una persona:  select canal, direccion, autor, nivel, texto, creado_at from omni_mensajes
--                                    where cliente_id = '00000000-0000-4000-8000-000000000201' order by creado_at;
-- Últimas fusiones:                select * from omni_fusiones order by creado_at desc limit 20;
-- Deshacer una fusión:             select omni_deshacer_fusion(<id>, 'tu nombre');
