-- ══════════════════════════════════════════════════════════
--  Agente de soporte con IA para Shopify · esquema de Supabase
--  45 MIN CHALLENGE · ActiveXRemote · caso de EJEMPLO inventado: Casa Olivo
--  Supabase › SQL Editor › New query › pega todo › Run. Se puede ejecutar dos veces.
-- ══════════════════════════════════════════════════════════

-- 1 · Sesiones del chat: verificación, intentos y bloqueo
create table if not exists public.soporte_sesiones (
  session_id         text primary key,                 -- lo genera el widget (@n8n/chat)
  creado_at          timestamptz not null default now(),
  ultimo_mensaje_at  timestamptz not null default now(),
  pedido_verificado  text,                             -- '#1047' tras número + email correctos
  verificado_hasta   timestamptz,                      -- la verificación vale 2 h
  intentos_fallidos  int not null default 0,
  bloqueado_hasta    timestamptz                       -- 3 fallos = 30 min sin consultar pedidos
);

-- 2 · Mensajes (memoria y registro de coste)
create table if not exists public.soporte_mensajes (
  id              bigserial primary key,
  session_id      text not null,
  rol             text not null check (rol in ('cliente', 'asistente', 'sistema')),
  texto           text,
  intencion       text,
  herramienta     text,
  ticket          text,
  confianza       numeric(4,3),
  tokens_entrada  int,
  tokens_cache    int,
  tokens_salida   int,
  coste_ia_usd    numeric(12,6),
  error           text,
  creado_at       timestamptz not null default now()
);
create index if not exists soporte_mensajes_sesion on public.soporte_mensajes (session_id, creado_at desc);

-- 3 · Tickets para personas (TK-2041, TK-2042…)
create sequence if not exists public.soporte_ticket_seq start 2041;
create table if not exists public.soporte_tickets (
  id           bigint primary key default nextval('public.soporte_ticket_seq'),
  numero       text generated always as ('TK-' || id::text) stored,
  session_id   text,
  email        text,
  pedido       text,
  motivo       text not null,
  prioridad    text not null default 'normal' check (prioridad in ('alta', 'normal')),
  resumen      text not null,
  estado       text not null default 'abierto' check (estado in ('abierto', 'en_curso', 'resuelto')),
  creado_at    timestamptz not null default now(),
  resuelto_at  timestamptz
);

-- 4 · Conocimiento: políticas (sincronizadas desde Shopify) y FAQ (las escribes tú)
create table if not exists public.soporte_conocimiento (
  clave           text primary key,
  fuente          text not null check (fuente in ('shopify', 'faq')),
  titulo          text not null,
  contenido       text not null,
  url             text,
  actualizado_at  timestamptz not null default now()
);

-- 5 · Avisos proactivos (Flow reintenta hasta 24 h: la clave única evita duplicados)
create table if not exists public.soporte_avisos (
  order_id    text not null,
  motivo      text not null,
  pedido      text,
  email       text,
  enviado_at  timestamptz not null default now(),
  error       text,
  primary key (order_id, motivo)
);

-- 6 · Token de la Admin API (client credentials, 24 h). Lo renueva el workflow de servicios.
create table if not exists public.shopify_token (
  tienda          text primary key,
  access_token    text not null,
  expira_at       timestamptz not null,
  actualizado_at  timestamptz not null default now()
);

-- Nadie entra por la API pública de Supabase: RLS activado y sin políticas.
-- n8n usa el usuario postgres por el Session pooler, que no se ve afectado.
alter table public.soporte_sesiones     enable row level security;
alter table public.soporte_mensajes     enable row level security;
alter table public.soporte_tickets      enable row level security;
alter table public.soporte_conocimiento enable row level security;
alter table public.soporte_avisos       enable row level security;
alter table public.shopify_token        enable row level security;

-- 7 · Retención (RGPD): mensajes y sesiones de más de N días; tickets resueltos, sin email al año
create or replace function public.soporte_limpieza(dias int default 90)
returns json language plpgsql as $$
declare m int; s int; t int;
begin
  delete from public.soporte_mensajes where creado_at < now() - make_interval(days => dias);
  get diagnostics m = row_count;
  delete from public.soporte_sesiones where ultimo_mensaje_at < now() - make_interval(days => dias);
  get diagnostics s = row_count;
  update public.soporte_tickets set email = null, resumen = '[anonimizado]'
   where estado = 'resuelto' and resuelto_at < now() - interval '365 days' and email is not null;
  get diagnostics t = row_count;
  return json_build_object('mensajes', m, 'sesiones', s, 'tickets_anonimizados', t);
end $$;

-- 8 · Métricas diarias (revísalas cada semana)
create or replace view public.soporte_metricas_diarias as
select date_trunc('day', m.creado_at)::date                                   as dia,
       count(distinct m.session_id)                                          as conversaciones,
       count(*) filter (where m.rol = 'asistente')                           as respuestas,
       count(*) filter (where m.rol = 'asistente' and m.ticket <> '')        as tickets,
       round(100.0 * count(*) filter (where m.rol = 'asistente' and m.ticket <> '')
             / nullif(count(distinct m.session_id), 0), 1)                   as pct_conversaciones_con_ticket,
       count(*) filter (where m.intencion = 'pedido')                        as sobre_pedidos,
       count(*) filter (where m.confianza < 0.5)                             as confianza_baja,
       count(*) filter (where m.error is not null)                           as errores,
       round(sum(m.coste_ia_usd), 4)                                         as coste_ia_usd,
       round(sum(m.coste_ia_usd) / nullif(count(distinct m.session_id), 0), 5) as coste_ia_por_conversacion
  from public.soporte_mensajes m
 group by 1
 order by 1 desc;

-- 9 · FAQ de ejemplo (Casa Olivo). Cámbialas por las tuyas; las políticas llegan de Shopify.
insert into public.soporte_conocimiento (clave, fuente, titulo, contenido) values
  ('faq-microondas', 'faq', 'Microondas y lavavajillas', 'Toda la cerámica es apta para lavavajillas y microondas, excepto la línea «Oro Viejo» (filo dorado), que no va al microondas y se lava a mano.'),
  ('faq-hecho-a-mano', 'faq', 'Piezas hechas a mano', 'Cada pieza se hace a mano: pequeñas diferencias de color, esmalte o tamaño son normales y no se consideran defecto.'),
  ('faq-pagos', 'faq', 'Pagos', 'Tarjeta, Bizum, PayPal y Shop Pay.'),
  ('faq-factura', 'faq', 'Facturas', 'La factura llega por correo al enviarse el pedido. Para datos de empresa o cambios, abre un ticket con el equipo.'),
  ('faq-cambios-pedido', 'faq', 'Cambios en un pedido', 'Dirección, productos o cancelación: solo antes de que salga del taller. Lo gestiona una persona del equipo.'),
  ('faq-regalo', 'faq', 'Envolver para regalo', 'Sí, 2,50 € por pedido. Se elige en el carrito. No incluimos precios en el paquete.'),
  ('faq-tienda-fisica', 'faq', 'Tienda física', 'No tenemos tienda física ni recogida en el taller.'),
  ('faq-horario', 'faq', 'Atención de personas', 'Lunes a viernes de 9:00 a 17:00 (hora peninsular), por correo a soporte@casaolivo.example. Respondemos en menos de 24 h laborables.')
on conflict (clave) do update set titulo = excluded.titulo, contenido = excluded.contenido, actualizado_at = now();
