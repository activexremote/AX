-- ══════════════════════════════════════════════════════════
--  Bot de soporte por SMS con IA · Clínica Brisa (EJEMPLO INVENTADO)
--  45 MIN CHALLENGE · ActiveXRemote · Supabase › SQL Editor › New query › Run
--  Se puede ejecutar varias veces: no borra datos ni duplica los de ejemplo.
--
--  Teléfonos en formato E.164 (+34600000201), tal como los envía Twilio.
--  RLS activado y sin políticas: la API pública de Supabase no ve nada; n8n
--  entra por el Session pooler con el usuario postgres.
-- ══════════════════════════════════════════════════════════

-- ── Contactos: estado del bot, baja y consentimiento vigente ──
create table if not exists public.sms_contactos (
  telefono               text primary key check (telefono ~ '^\+[1-9][0-9]{7,14}$'),
  nombre                 text,
  estado                 text not null default 'bot' check (estado in ('bot', 'humano')),
  handover_hasta         timestamptz,
  opt_out                boolean not null default false,
  opt_out_at             timestamptz,
  consent_recordatorios  boolean not null default false,
  consent_pendiente      boolean not null default false,  -- doble opt-in enviado, falta el SI
  limite_avisado_at      timestamptz,
  ultimo_mensaje_at      timestamptz not null default now(),
  creado_at              timestamptz not null default now()
);

-- ── Registro de consentimientos: solo se añaden filas (es tu prueba) ──
create table if not exists public.sms_consentimientos (
  id           bigint generated always as identity primary key,
  telefono     text not null,
  finalidad    text not null check (finalidad in ('recordatorios', 'conversacion', 'marketing')),
  accion       text not null check (accion in ('solicita', 'otorga', 'retira', 'ayuda')),
  canal        text not null check (canal in ('web', 'sms', 'palabra_clave', 'mostrador', 'equipo')),
  texto_mostrado text,
  version_texto  text,
  evidencia    jsonb not null default '{}'::jsonb,   -- ip, user agent, MessageSid, quién lo registró…
  creado_at    timestamptz not null default now()
);
create index if not exists sms_consentimientos_tel on public.sms_consentimientos (telefono, creado_at desc);

create or replace function public.sms_consentimientos_inmutable() returns trigger
language plpgsql as $$
begin
  raise exception 'sms_consentimientos es un registro de solo añadir: inserta una fila nueva (retira) en lugar de cambiar o borrar';
end $$;
drop trigger if exists sms_consentimientos_inmutable on public.sms_consentimientos;
create trigger sms_consentimientos_inmutable before update or delete on public.sms_consentimientos
  for each row execute function public.sms_consentimientos_inmutable();

-- ── Idempotencia: un MessageSid, una sola respuesta ──
create table if not exists public.sms_eventos (
  message_sid text primary key,
  telefono    text not null,
  recibido_at timestamptz not null default now()
);

-- ── Mensajes: memoria, segmentos, coste y estado de entrega ──
create table if not exists public.sms_mensajes (
  id             bigint generated always as identity primary key,
  telefono       text not null,
  sid            text,
  rol            text not null check (rol in ('paciente', 'asistente', 'equipo', 'sistema')),
  texto          text,
  codificacion   text,               -- GSM-7 o UCS-2
  segmentos      int not null default 0,
  coste_sms_usd  numeric(10,5) not null default 0,
  intencion      text,
  escalado       boolean not null default false,
  tokens_entrada int not null default 0,
  tokens_cache   int not null default 0,
  tokens_salida  int not null default 0,
  coste_ia_usd   numeric(10,6) not null default 0,
  estado_entrega text,               -- queued, sent, delivered, undelivered, failed
  error_code     text,               -- 21610 baja, 30007 filtrado, 30003 inalcanzable…
  creado_at      timestamptz not null default now()
);
create index if not exists sms_mensajes_tel on public.sms_mensajes (telefono, creado_at desc);
create unique index if not exists sms_mensajes_sid on public.sms_mensajes (sid) where sid is not null;

-- ── Agenda ──
create table if not exists public.sms_huecos (
  id          bigint generated always as identity primary key,
  profesional text not null,
  servicio    text not null check (servicio in ('valoracion', 'fisioterapia', 'osteopatia')),
  inicio      timestamptz not null,
  minutos     int not null,
  libre       boolean not null default true,
  unique (profesional, inicio)
);
create index if not exists sms_huecos_busca on public.sms_huecos (servicio, inicio) where libre;

create sequence if not exists public.sms_citas_codigo start 2417;

create table if not exists public.sms_citas (
  id             bigint generated always as identity primary key,
  codigo         text not null unique,
  telefono       text not null,
  nombre         text,
  hueco_id       bigint not null references public.sms_huecos (id),
  servicio       text not null,
  profesional    text not null,
  inicio         timestamptz not null,
  estado         text not null default 'reservada' check (estado in ('reservada', 'confirmada', 'anulada', 'no_presentada')),
  origen         text not null default 'sms',
  recordatorio_at timestamptz,
  creado_at      timestamptz not null default now()
);
create index if not exists sms_citas_tel on public.sms_citas (telefono, inicio);
create index if not exists sms_citas_recordar on public.sms_citas (inicio) where recordatorio_at is null and estado = 'reservada';

alter table public.sms_contactos enable row level security;
alter table public.sms_consentimientos enable row level security;
alter table public.sms_eventos enable row level security;
alter table public.sms_mensajes enable row level security;
alter table public.sms_huecos enable row level security;
alter table public.sms_citas enable row level security;

-- Fecha corta en español: «jue 10/12»
create or replace function public.sms_dia(ts timestamptz) returns text
language sql immutable as $$
  select (array['dom','lun','mar','mie','jue','vie','sab'])[extract(dow from ts at time zone 'Europe/Madrid')::int + 1]
         || ' ' || to_char(ts at time zone 'Europe/Madrid', 'DD/MM')
$$;

-- ══════════════════════════════════════════════════════════
--  Las herramientas del agente. El modelo elige QUÉ pedir;
--  esta función decide QUÉ puede ver o tocar ese teléfono.
--  p_telefono lo pone n8n con el remitente real (From de Twilio).
-- ══════════════════════════════════════════════════════════
create or replace function public.sms_herramienta(p_nombre text, p_args jsonb, p_telefono text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  r jsonb; h record; c record; v_codigo text; n int; v_desde timestamptz;
begin
  if p_nombre = 'ver_huecos' then
    v_desde := greatest(now() + interval '2 hours',
                        case when coalesce(p_args->>'dia', '') = '' then now()
                             else ((p_args->>'dia')::date::timestamp at time zone 'Europe/Madrid') end);
    select coalesce(jsonb_agg(x), '[]'::jsonb) into r from (
      select jsonb_build_object('hueco_id', hu.id, 'servicio', hu.servicio, 'profesional', hu.profesional,
                                'dia', sms_dia(hu.inicio), 'hora', to_char(hu.inicio at time zone 'Europe/Madrid', 'HH24:MI'),
                                'minutos', hu.minutos) as x
        from sms_huecos hu
       where hu.libre and hu.servicio = p_args->>'servicio' and hu.inicio >= v_desde
         and hu.inicio < v_desde + interval '21 days'
         and (coalesce(p_args->>'franja', 'cualquiera') = 'cualquiera'
              or (p_args->>'franja' = 'manana' and extract(hour from hu.inicio at time zone 'Europe/Madrid') < 14)
              or (p_args->>'franja' = 'tarde' and extract(hour from hu.inicio at time zone 'Europe/Madrid') >= 14))
       order by hu.inicio limit 3) s;
    return jsonb_build_object('huecos', r);

  elsif p_nombre = 'reservar_cita' then
    select count(*) into n from sms_citas
     where telefono = p_telefono and estado in ('reservada', 'confirmada') and inicio > now();
    if n >= 2 then
      return jsonb_build_object('reservada', false, 'motivo', 'ya_tiene_2_citas_futuras');
    end if;
    update sms_huecos set libre = false
     where id = (p_args->>'hueco_id')::bigint and libre and inicio > now() + interval '2 hours'
     returning * into h;
    if not found then
      return jsonb_build_object('reservada', false, 'motivo', 'hueco_no_disponible');
    end if;
    v_codigo := 'BR-' || nextval('sms_citas_codigo');
    insert into sms_citas (codigo, telefono, nombre, hueco_id, servicio, profesional, inicio)
    values (v_codigo, p_telefono, nullif(trim(p_args->>'nombre'), ''), h.id, h.servicio, h.profesional, h.inicio);
    insert into sms_contactos (telefono, nombre) values (p_telefono, nullif(trim(p_args->>'nombre'), ''))
      on conflict (telefono) do update set nombre = coalesce(excluded.nombre, sms_contactos.nombre);
    return jsonb_build_object('reservada', true, 'codigo', v_codigo, 'servicio', h.servicio, 'profesional', h.profesional,
                              'dia', sms_dia(h.inicio), 'hora', to_char(h.inicio at time zone 'Europe/Madrid', 'HH24:MI'));

  elsif p_nombre = 'mis_citas' then
    select coalesce(jsonb_agg(jsonb_build_object('codigo', codigo, 'servicio', servicio, 'profesional', profesional,
                    'dia', sms_dia(inicio), 'hora', to_char(inicio at time zone 'Europe/Madrid', 'HH24:MI'), 'estado', estado)
                    order by inicio), '[]'::jsonb)
      into r from sms_citas
     where telefono = p_telefono and estado in ('reservada', 'confirmada') and inicio > now();
    return jsonb_build_object('citas', r);

  elsif p_nombre = 'cancelar_cita' then
    select * into c from sms_citas
     where codigo = upper(trim(p_args->>'codigo')) and telefono = p_telefono and estado in ('reservada', 'confirmada');
    if not found then
      -- Igual si no existe que si es de otra persona: no se filtra nada.
      return jsonb_build_object('anulada', false, 'motivo', 'no_encontrada');
    end if;
    if c.inicio < now() + interval '24 hours' then
      return jsonb_build_object('anulada', false, 'motivo', 'menos_de_24h');
    end if;
    update sms_citas set estado = 'anulada' where id = c.id;
    update sms_huecos set libre = true where id = c.hueco_id;
    return jsonb_build_object('anulada', true, 'codigo', c.codigo);
  end if;

  return jsonb_build_object('error', 'herramienta_desconocida');
exception when others then
  return jsonb_build_object('error', 'argumentos_no_validos');
end $$;

-- ── Retención: mensajes y eventos viejos fuera; el registro de consentimiento se queda ──
create or replace function public.sms_limpieza(p_dias int default 90) returns jsonb
language plpgsql security definer set search_path = public as $$
declare m int; e int;
begin
  delete from sms_mensajes where creado_at < now() - make_interval(days => p_dias);
  get diagnostics m = row_count;
  delete from sms_eventos where recibido_at < now() - interval '30 days';
  get diagnostics e = row_count;
  return jsonb_build_object('mensajes_borrados', m, 'eventos_borrados', e);
end $$;

-- ── Métricas diarias (para tu panel o una hoja) ──
create or replace view public.sms_metricas_diarias as
select (creado_at at time zone 'Europe/Madrid')::date as dia,
       count(*) filter (where rol = 'paciente')                 as sms_recibidos,
       count(*) filter (where rol = 'asistente')                as respuestas_bot,
       count(*) filter (where escalado)                          as escalados,
       sum(segmentos) filter (where rol <> 'paciente')          as segmentos_enviados,
       count(*) filter (where codificacion = 'UCS-2' and rol <> 'paciente') as enviados_ucs2,
       round(sum(coste_sms_usd), 4)                              as coste_sms_usd,
       round(sum(coste_ia_usd), 4)                               as coste_ia_usd,
       count(*) filter (where estado_entrega in ('undelivered', 'failed')) as no_entregados
  from public.sms_mensajes
 group by 1;

-- ══════════════════════════════════════════════════════════
--  Datos de EJEMPLO (inventados): agenda de las próximas 3 semanas
--  Laura: fisioterapia 45 min y valoración 60 min. Pablo: osteopatía 50 min.
-- ══════════════════════════════════════════════════════════
insert into public.sms_huecos (profesional, servicio, inicio, minutos, libre)
select s.profesional, s.servicio, ((d::date + s.hora)::timestamp at time zone 'Europe/Madrid'), s.minutos,
       ((extract(doy from d)::int * 7 + s.n) % 3) <> 0
  from generate_series(current_date, current_date + 20, interval '1 day') d
 cross join (values
   (1, 'Laura', 'fisioterapia', time '09:00', 45), (2, 'Laura', 'fisioterapia', time '09:45', 45),
   (3, 'Laura', 'fisioterapia', time '10:30', 45), (4, 'Laura', 'fisioterapia', time '11:15', 45),
   (5, 'Laura', 'fisioterapia', time '12:00', 45), (6, 'Laura', 'valoracion',   time '12:45', 60),
   (7, 'Laura', 'fisioterapia', time '16:00', 45), (8, 'Laura', 'fisioterapia', time '16:45', 45),
   (9, 'Laura', 'fisioterapia', time '17:30', 45), (10, 'Laura', 'fisioterapia', time '18:15', 45),
   (11, 'Laura', 'valoracion',  time '19:00', 60),
   (13, 'Pablo', 'osteopatia',  time '09:00', 50), (14, 'Pablo', 'osteopatia',  time '10:00', 50),
   (15, 'Pablo', 'osteopatia',  time '11:00', 50), (16, 'Pablo', 'osteopatia',  time '12:00', 50),
   (17, 'Pablo', 'osteopatia',  time '16:00', 50), (18, 'Pablo', 'osteopatia',  time '17:00', 50),
   (19, 'Pablo', 'osteopatia',  time '18:00', 50), (20, 'Pablo', 'osteopatia',  time '19:00', 50)
 ) as s(n, profesional, servicio, hora, minutos)
 where extract(isodow from d) <= 5
on conflict (profesional, inicio) do nothing;

insert into public.sms_contactos (telefono, nombre, consent_recordatorios) values
  ('+34600000201', 'Marta', true),
  ('+34600000202', 'Javier', true),
  ('+34600000203', 'Nuria', false)
on conflict (telefono) do nothing;

insert into public.sms_consentimientos (telefono, finalidad, accion, canal, texto_mostrado, version_texto, evidencia)
select v.telefono, 'recordatorios', 'otorga', 'mostrador', 'Consentimiento firmado en recepción (ejemplo)', 'v1-2026-11', '{"registrado_por": "recepcion"}'::jsonb
  from (values ('+34600000201'), ('+34600000202')) v(telefono)
 where not exists (select 1 from public.sms_consentimientos c where c.telefono = v.telefono);

-- Una cita de Javier dentro de 3 días (para probar mis_citas y la anulación).
insert into public.sms_citas (codigo, telefono, nombre, hueco_id, servicio, profesional, inicio)
select 'BR-2401', '+34600000202', 'Javier', h.id, h.servicio, h.profesional, h.inicio
  from public.sms_huecos h
 where h.libre and h.servicio = 'osteopatia' and h.inicio > now() + interval '3 days'
   and not exists (select 1 from public.sms_citas where codigo = 'BR-2401')
 order by h.inicio limit 1;
update public.sms_huecos set libre = false where id in (select hueco_id from public.sms_citas where codigo = 'BR-2401');

-- PRUEBA: pon tu móvil como paciente (E.164, con +):
-- insert into public.sms_contactos (telefono, nombre, consent_recordatorios) values ('+34XXXXXXXXX', 'Tu nombre', true)
--   on conflict (telefono) do update set consent_recordatorios = true;
