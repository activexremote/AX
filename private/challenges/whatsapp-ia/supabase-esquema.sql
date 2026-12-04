-- ══════════════════════════════════════════════════════════
--  Agente de WhatsApp · Tostadero Alba (tienda INVENTADA) · esquema de Supabase
--  45 MIN CHALLENGE · ActiveXRemote · comprobado el 4 de diciembre de 2026
--
--  Supabase › tu proyecto › SQL Editor › New query › pega este archivo › Run.
--  Es idempotente: puedes ejecutarlo dos veces sin romper nada.
--  Los datos de la sección 7 son de ejemplo (clientes y pedidos ficticios):
--  cambia el teléfono del pedido ALB-10482 por el tuyo para probar.
-- ══════════════════════════════════════════════════════════

create extension if not exists pg_trgm;   -- búsqueda aproximada de productos
create extension if not exists unaccent;  -- «etiopia» encuentra «Etiopía»

-- 1. Contactos: estado de cada conversación, bajas y consentimiento ---------
create table if not exists public.wa_contactos (
  wa_id                    text primary key,          -- teléfono internacional sin «+», tal como lo envía Meta
  nombre                   text,                      -- nombre de perfil de WhatsApp (puede no ser el real)
  estado                   text not null default 'bot' check (estado in ('bot', 'humano')),
  handover_hasta           timestamptz,               -- hasta cuándo calla el bot tras pasar a una persona
  opt_out                  boolean not null default false,
  opt_out_at               timestamptz,
  consentimiento_marketing boolean not null default false,
  consentimiento_at        timestamptz,
  ultimo_mensaje_at        timestamptz not null default now(),  -- abre la ventana de 24 h
  creado_at                timestamptz not null default now()
);

-- 2. Idempotencia: cada mensaje de Meta (wamid) se procesa una sola vez -----
--    Meta reintenta los webhooks durante 7 días si no recibe un 200, y los
--    reintentos pueden llegar duplicados. La clave primaria lo impide.
create table if not exists public.wa_eventos (
  wamid       text primary key,
  wa_id       text not null,
  recibido_at timestamptz not null default now()
);

-- 3. Memoria y registro: cada mensaje, con sus tokens y su coste ---------------
create table if not exists public.wa_mensajes (
  id             bigint generated always as identity primary key,
  wa_id          text not null references public.wa_contactos (wa_id) on delete cascade,
  wamid          text,
  rol            text not null check (rol in ('cliente', 'asistente', 'equipo', 'sistema')),
  tipo           text not null default 'text',
  texto          text,
  intencion      text,
  escalado       boolean not null default false,
  tokens_entrada integer,
  tokens_cache   integer,
  tokens_salida  integer,
  coste_ia_usd   numeric(10, 6),
  error          text,
  creado_at      timestamptz not null default now()
);
create index if not exists wa_mensajes_contacto_fecha on public.wa_mensajes (wa_id, creado_at desc);

-- 4. Datos de la tienda: catálogo y pedidos -------------------------------------
--    En una tienda real, sincroniza estas tablas desde Shopify, WooCommerce o
--    tu ERP (o cambia la función de la sección 5 para que llame a su API).
create table if not exists public.productos (
  sku         text primary key,
  nombre      text not null,
  descripcion text,
  precio_eur  numeric(8, 2) not null,
  stock       integer not null default 0,
  url         text,
  activo      boolean not null default true
);
create index if not exists productos_nombre_trgm on public.productos using gin (nombre gin_trgm_ops);

create table if not exists public.pedidos (
  numero          text primary key,                   -- ALB-12345
  telefono        text not null,                      -- mismo formato que wa_id
  nombre_cliente  text,
  estado          text not null check (estado in ('recibido', 'tostando', 'preparado', 'enviado', 'entregado', 'incidencia', 'cancelado')),
  productos       text,
  importe_eur     numeric(8, 2),
  fecha_pedido    date,
  fecha_envio     date,
  transportista   text,
  seguimiento_url text,
  actualizado_at  timestamptz not null default now()
);
create index if not exists pedidos_telefono on public.pedidos (telefono);

-- Nadie entra desde el navegador: RLS activado y sin políticas. n8n se conecta
-- con el usuario de la base de datos (cadena del Session pooler), no con la clave anon.
alter table public.wa_contactos enable row level security;
alter table public.wa_eventos   enable row level security;
alter table public.wa_mensajes  enable row level security;
alter table public.productos    enable row level security;
alter table public.pedidos      enable row level security;

-- 5. Las herramientas del agente ---------------------------------------------
--    El modelo decide QUÉ buscar; la base de datos decide QUÉ puede ver.
--    p_wa_id lo pone n8n con el teléfono real del remitente, nunca el modelo:
--    aunque alguien escriba «dame el pedido de otra persona», solo ve los suyos.
create or replace function public.wa_herramienta(p_nombre text, p_args jsonb, p_wa_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v        jsonb;
  v_numero text;
  v_q      text;
begin
  if p_nombre = 'buscar_pedido' then
    -- «alb 10482», «ALB10482» o «#ALB-10482» → «ALB-10482»
    v_numero := upper(regexp_replace(coalesce(p_args ->> 'numero_pedido', ''), '[^A-Za-z0-9]', '', 'g'));
    if v_numero ~ '^ALB[0-9]{5}$' then
      v_numero := 'ALB-' || substr(v_numero, 4);
    else
      return jsonb_build_object('encontrado', false, 'motivo', 'formato_no_valido', 'formato_esperado', 'ALB-12345');
    end if;
    select jsonb_build_object(
             'encontrado', true, 'numero', numero, 'estado', estado, 'productos', productos,
             'importe_eur', importe_eur, 'fecha_pedido', fecha_pedido, 'fecha_envio', fecha_envio,
             'transportista', transportista, 'seguimiento_url', seguimiento_url)
      into v
      from pedidos
     where numero = v_numero and telefono = p_wa_id;
    -- Si el pedido existe pero es de otro teléfono, la respuesta es idéntica a «no existe».
    return coalesce(v, jsonb_build_object('encontrado', false, 'motivo', 'no_encontrado_para_este_telefono'));

  elsif p_nombre = 'buscar_producto' then
    v_q := left(trim(coalesce(p_args ->> 'consulta', '')), 60);
    select coalesce(jsonb_agg(x), '[]'::jsonb) into v
      from (select sku, nombre, descripcion, precio_eur, (stock > 0) as disponible, url
              from productos
             where activo
               and (unaccent(nombre) ilike '%' || unaccent(v_q) || '%'
                    or unaccent(descripcion) ilike '%' || unaccent(v_q) || '%'
                    or similarity(unaccent(nombre), unaccent(v_q)) > 0.2)
             order by similarity(unaccent(nombre), unaccent(v_q)) desc
             limit 5) x;
    return jsonb_build_object('resultados', v);
  end if;

  return jsonb_build_object('error', 'herramienta_desconocida');
end;
$$;
revoke all on function public.wa_herramienta(text, jsonb, text) from public, anon, authenticated;

-- 6. Retención (RGPD) y métricas --------------------------------------------------
--    El workflow n8n-avisos-y-equipo.json la llama cada día a las 03:00.
create or replace function public.wa_limpieza(p_dias integer default 90)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare n_msg integer; n_evt integer;
begin
  delete from wa_mensajes where creado_at < now() - make_interval(days => p_dias);
  get diagnostics n_msg = row_count;
  delete from wa_eventos where recibido_at < now() - interval '30 days';
  get diagnostics n_evt = row_count;
  return jsonb_build_object('mensajes_borrados', n_msg, 'eventos_borrados', n_evt, 'dias', p_dias);
end;
$$;
revoke all on function public.wa_limpieza(integer) from public, anon, authenticated;

create or replace view public.wa_metricas_diarias with (security_invoker = true) as
select (creado_at at time zone 'Europe/Madrid')::date             as dia,
       count(*) filter (where rol = 'cliente')                   as mensajes_cliente,
       count(*) filter (where rol = 'asistente')                 as respuestas_bot,
       count(*) filter (where rol = 'equipo')                    as respuestas_equipo,
       count(*) filter (where escalado)                          as escalados,
       round(100.0 * count(*) filter (where escalado)
             / nullif(count(*) filter (where rol = 'asistente'), 0), 1) as pct_escalado,
       round(sum(coalesce(coste_ia_usd, 0)), 4)                  as coste_ia_usd,
       count(*) filter (where error is not null and error <> '') as errores
  from public.wa_mensajes
 group by 1
 order by 1 desc;

-- 7. Datos de EJEMPLO (inventados) -------------------------------------------------
insert into public.productos (sku, nombre, descripcion, precio_eur, stock, url) values
  ('ET-GUJI-250',  'Etiopía Guji 250 g',               'Lavado. Floral, melocotón y té negro. Ideal para filtro.',         13.90, 42, 'https://tostaderoalba.example/cafe/etiopia-guji'),
  ('CO-HUILA-250', 'Colombia Huila 250 g',             'Lavado. Caramelo, manzana roja y cacao. Va bien en todo.',         12.50, 65, 'https://tostaderoalba.example/cafe/colombia-huila'),
  ('BR-MOGI-1K',   'Brasil Mogiana 1 kg',              'Natural. Chocolate con leche y avellana. Para espresso y moka.',   32.00, 18, 'https://tostaderoalba.example/cafe/brasil-mogiana'),
  ('CO-DECAF-250', 'Descafeinado Colombia 250 g',      'Descafeinado por proceso de agua. Panela y nuez.',                 13.50, 0,  'https://tostaderoalba.example/cafe/descafeinado'),
  ('SUSC-2X250',   'Suscripción mensual 2 × 250 g',    'Dos orígenes al mes, recién tostados. Envío incluido.',             24.00, 999,'https://tostaderoalba.example/suscripcion'),
  ('ACC-MOL-M1',   'Molinillo manual Alba M1',         'Muelas cónicas de acero. 25 g por carga.',                         39.00, 7,  'https://tostaderoalba.example/accesorios/molinillo-m1'),
  ('ACC-GOT-02',   'Gotero de cerámica Alba 02',       'Para 1–4 tazas. Filtros de papel n.º 02.',                         24.90, 12, 'https://tostaderoalba.example/accesorios/gotero-02')
on conflict (sku) do nothing;

insert into public.pedidos (numero, telefono, nombre_cliente, estado, productos, importe_eur, fecha_pedido, fecha_envio, transportista, seguimiento_url) values
  ('ALB-10482', '34600000101', 'Lucía Prieto',  'enviado',    'Etiopía Guji 250 g; Colombia Huila 250 g', 26.40, '2026-11-30', '2026-12-03', 'Envíos Rayo', 'https://tostaderoalba.example/seguimiento/ALB-10482'),
  ('ALB-10477', '34600000101', 'Lucía Prieto',  'entregado',  'Suscripción mensual 2 × 250 g',            24.00, '2026-11-24', '2026-11-26', 'Envíos Rayo', 'https://tostaderoalba.example/seguimiento/ALB-10477'),
  ('ALB-10490', '34600000102', 'Marcos Gil',    'tostando',   'Brasil Mogiana 1 kg',                       32.00, '2026-12-02', null,         null,          null),
  ('ALB-10466', '34600000102', 'Marcos Gil',    'incidencia', 'Molinillo manual Alba M1',                  43.50, '2026-11-20', '2026-11-21', 'Envíos Rayo', 'https://tostaderoalba.example/seguimiento/ALB-10466'),
  ('ALB-10495', '34600000103', 'Nerea Vidal',   'recibido',   'Gotero de cerámica Alba 02; Etiopía Guji 250 g', 38.80, '2026-12-04', null,    null,          null),
  ('ALB-10431', '34600000104', 'Jordi Pons',    'cancelado',  'Colombia Huila 250 g',                      17.00, '2026-11-02', null,         null,          null)
on conflict (numero) do nothing;

-- Para probar con tu móvil: pon tu número (sin +) en el pedido de Lucía.
-- update public.pedidos set telefono = '34XXXXXXXXX' where numero = 'ALB-10482';

-- 8. Consultas útiles ---------------------------------------------------------------
-- Últimas 20 conversaciones con su coste:
--   select wa_id, count(*) as mensajes, sum(coste_ia_usd) as ia_usd, max(creado_at) as ultimo
--     from wa_mensajes group by wa_id order by ultimo desc limit 20;
-- Panel diario:  select * from wa_metricas_diarias limit 30;
-- Escalados de hoy: select * from wa_mensajes where escalado and creado_at > current_date;
