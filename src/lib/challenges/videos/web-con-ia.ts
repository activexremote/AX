import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 13 · Crea una web profesional con IA sin saber programar
//  Versión PRO.
//
//  El caso que se construye en pantalla: «Pausa», un servicio inventado de
//  fisioterapia y ergonomía online para quien teletrabaja (pausa-fisio.com).
//  No es un cliente ni una marca real. Precios, visitas y solicitudes son
//  cifras de ejemplo.
//
//  La pila, por orden: Lovable (construir, iterar y publicar), Supabase (la
//  tabla de solicitudes con RLS y permisos mínimos), Cloudflare Registrar
//  (dominio .com a precio de coste) y Umami Cloud (analítica sin cookies).
//  Todo lo que se dice de planes, menús y precios se comprobó en las webs
//  oficiales el 2 de diciembre de 2026 (PRO.verifiedAt).
//
//  Los descargables salen de scripts/challenges/web-con-ia/build.py y viven
//  en private/challenges/web-con-ia/.
// ══════════════════════════════════════════════════════════

export const DOMAIN = "pausa-fisio.com";

export const PROMPT_INSTRUCTIONS = `PROYECTO: web de Pausa, fisioterapia y ergonomía online (ejemplo).
CLIENTE: profesionales en remoto, de 28 a 50 años, con dolor de espalda o de cuello.
OBJETIVO: que pidan una primera valoración en /contacto. Es la única acción principal.
TONO: español de España, tú, frases cortas, cercano. Sin tecnicismos médicos.
MARCA: principal #D9774A, botones #9C4A24 (contraste AA), fondo #FFFDFB, texto #2A2320.
PÁGINAS: /, /servicios, /sobre, /contacto, /privacidad, /aviso-legal.
SERVICIOS (ejemplo, IVA incl.): Valoración online 30 min 45 € · Plan de ejercicios 4 semanas 120 € · Revisión de tu puesto 20 min 35 €.
BASE DE DATOS: Supabase externo, tabla public.solicitudes YA CREADA. No crees migraciones sin pedírmelo. El público sólo inserta: nunca leas la tabla desde el navegador; inserta sin .select().
REGLAS: no inventes testimonios, cifras, titulaciones ni reseñas; si falta un dato escribe [PENDIENTE: qué falta]. Un h1 por página, etiquetas en todos los campos, foco visible. Nunca claves secretas en el código. Title de 30-60 caracteres y description de 120-155 en cada página.`;

export const PROMPT_PLAN = `Antes de escribir código, propón un plan para construir esta web según las instrucciones del proyecto.
Dame: páginas y componentes, las secciones de cada página con su texto, y qué harás con el formulario.
No construyas nada todavía. Espera a que apruebe el plan.`;

export const PROMPT_ITERAR = `Cambia sólo el color de los botones a #9C4A24 y su hover a #D9774A. No cambies nada más.

---
En /servicios, añade debajo de cada precio la línea «IVA incluido» en texto secundario. No cambies nada más.

---
En móvil, el botón del inicio debe verse sin hacer scroll en una pantalla de 390 × 844. Reduce el titular sólo en móvil.`;

export const PROMPT_FORM = `Conecta el formulario de /contacto al proyecto de Supabase conectado.
La tabla public.solicitudes YA EXISTE: no crees tablas ni migraciones.
Al enviar: valida nombre (2-80), email y consentimiento, e inserta con supabase.from('solicitudes').insert({...}) SIN .select(), porque el público no puede leer.
Valores: servicio 'valoracion' | 'plan' | 'puesto'; preferencia 'mananas' | 'tardes' | 'indiferente'; consentimiento true; origen = utm de la URL o document.referrer o 'directo' (máx. 200).
Añade un campo trampa oculto «web»: si viene relleno, no insertes y muestra éxito.
Mientras envía: botón desactivado y «Enviando…». Éxito: «Solicitud recibida. Te escribimos en 24 horas laborables.» Error: mensaje claro con un email alternativo.
Usa sólo la clave publishable.`;

export const PROMPT_SEO = `Añade SEO a todas las rutas sin cambiar el diseño:
- <title> y meta description únicos por ruta con estos textos: [pega las columnas Title y Description de la hoja Sitemap-SEO].
- Open Graph y Twitter Card con og:image /og-pausa.png (1200 × 630) y canonical https://pausa-fisio.com + ruta.
- public/robots.txt y public/sitemap.xml con las rutas públicas; noindex en /privacidad y /aviso-legal.
- JSON-LD de tipo MedicalBusiness en el inicio. Un único h1 por página. alt, width y height en todas las imágenes.`;

export const PROMPT_UMAMI = `Añade en index.html, dentro de <head>, este script tal cual:
<script defer src="https://cloud.umami.is/script.js" data-website-id="[TU-WEBSITE-ID]"></script>
Cuando la inserción del formulario termine bien, llama a window.umami?.track('solicitud_enviada', { servicio }).
En el botón del inicio añade data-umami-event="cta_hero". No añadas cookies ni banners.`;

export const PROMPT_REVISION = `No cambies nada. Revisa el proyecto y dime:
1) si aparece en algún archivo una clave que empiece por sb_secret_ o un JWT service_role;
2) si el código lee la tabla solicitudes desde el navegador;
3) si algún texto contiene cifras, testimonios o titulaciones que no estén en las instrucciones del proyecto;
4) qué campos del formulario no tienen etiqueta accesible.
Responde con una lista de hallazgos y el archivo de cada uno.`;

export const SQL_REFERENCIA = `create table if not exists public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 2 and 80),
  email text not null check (char_length(email) <= 120 and email ~* '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'),
  telefono text check (telefono is null or char_length(telefono) <= 20),
  servicio text not null check (servicio in ('valoracion', 'plan', 'puesto')),
  motivo text check (motivo is null or char_length(motivo) <= 1000),
  preferencia text not null default 'indiferente' check (preferencia in ('mananas', 'tardes', 'indiferente')),
  consentimiento boolean not null,
  origen text check (origen is null or char_length(origen) <= 200),
  estado text not null default 'nueva' check (estado in ('nueva', 'contactada', 'cita', 'descartada'))
);

alter table public.solicitudes enable row level security;

revoke all on public.solicitudes from anon, authenticated;
grant insert (nombre, email, telefono, servicio, motivo, preferencia, consentimiento, origen)
  on public.solicitudes to anon;

create policy "publico_inserta_con_consentimiento"
  on public.solicitudes for insert to anon
  with check (consentimiento = true);`;

export const DNS_RECORDS = `Tipo  Nombre     Valor                          Proxy
A     @          185.158.133.1                  DNS only (nube gris)
A     www        185.158.133.1                  DNS only (nube gris)
TXT   _lovable   lovable_verify=…  (cópialo de Lovable)`;

export const WEB_TEMPLATE = `# Web profesional con IA · Sistema completo (45 MIN CHALLENGE · PRO)

Caso de ejemplo ficticio: **Pausa**, fisioterapia y ergonomía online (${DOMAIN}). Cambia datos, precios y textos por los tuyos.
Precios y menús comprobados el 2 de diciembre de 2026: las interfaces cambian, sigue lo que te enseñe la pantalla.

## 1. La pila y por qué

| Trabajo | Herramienta | Plan para este caso |
|---|---|---|
| Construir, iterar y publicar | Lovable | Free para construir (5 créditos/día, máx. 30/mes). Pro (desde 25 $/mes, 100 créditos) para dominio propio y quitar el distintivo |
| Guardar solicitudes | Supabase | Free (2 proyectos, 500 MB; se pausa tras 1 semana sin actividad) |
| Dominio | Cloudflare Registrar | .com a precio de coste, sin margen (no vende .es) |
| Medir sin cookies | Umami Cloud | Hobby gratis: 100.000 eventos/mes, 1 web |

## 2. Arquitectura

\`\`\`
Visitante → ${DOMAIN} (DNS en Cloudflare, nube gris) → web de Lovable (React)
         → formulario → API de Supabase con clave publishable → tabla solicitudes (RLS: sólo INSERT)
         → script de Umami → evento solicitud_enviada
Tú → panel de Supabase (Table Editor / vista solicitudes_por_semana) → Dashboard del planificador
\`\`\`

## 3. Orden de trabajo (45 minutos)

1. **Planifica (5 min):** hoja *Sitemap-SEO* del planificador: rutas, H1, title y description con longitud correcta.
2. **Instrucciones del proyecto (2 min):** Lovable → Project settings → Instructions (hasta 10.000 caracteres).
3. **Plan y construcción (8 min):** modo Plan (Alt/Option + P), apruebas el plan y pasas a Build.
4. **Itera (6 min):** un cambio por mensaje; textos pequeños con Edit text inline; marcador en la versión buena.
5. **Datos (8 min):** proyecto Supabase en Central EU (Frankfurt) → SQL Editor con supabase-solicitudes.sql → Settings → General → External Supabase → Connect → prompt de formulario.
6. **Publica (6 min):** Publish → lovable.app; dominio en Cloudflare; More → Domains → Connect domain; registros A y TXT con nube gris.
7. **Mide y blinda (8 min):** SEO, Umami, More → Security y revisión en modo Chat.
8. **Prueba final (2 min):** envía una solicitud real y mira la fila y el evento.

## 4. Instrucciones del proyecto (Project settings → Instructions)

\`\`\`
${PROMPT_INSTRUCTIONS}
\`\`\`

## 5. Prompts, en orden

### 5.1 Plan (modo Plan)
\`\`\`
${PROMPT_PLAN}
\`\`\`

### 5.2 Iteraciones (modo Build, uno por mensaje)
\`\`\`
${PROMPT_ITERAR}
\`\`\`

### 5.3 Conectar el formulario
\`\`\`
${PROMPT_FORM}
\`\`\`

### 5.4 SEO técnico
\`\`\`
${PROMPT_SEO}
\`\`\`

### 5.5 Analítica sin cookies
\`\`\`
${PROMPT_UMAMI}
\`\`\`

### 5.6 Revisión de seguridad (modo Chat)
\`\`\`
${PROMPT_REVISION}
\`\`\`

## 6. Base de datos (resumen de supabase-solicitudes.sql)

\`\`\`sql
${SQL_REFERENCIA}
\`\`\`

Pruebas en SQL Editor con \`begin; set local role anon; …; rollback;\`:
- A · insertar con consentimiento → *Success*
- B · insertar sin consentimiento → *new row violates row-level security policy*
- C · \`select * from public.solicitudes\` → *permission denied*

## 7. Dominio y DNS

\`\`\`
${DNS_RECORDS}
\`\`\`
Borra antes los A, AAAA o CNAME antiguos de @ y www. Propagación: hasta 72 h. En Lovable: tres puntos → Check again → Set as primary.

## 8. Errores típicos y su arreglo

| Error | Síntoma | Arreglo |
|---|---|---|
| Insertar con .select() | Error de permisos al enviar | Inserta sin .select() (o Prefer: return=minimal) |
| Proxy naranja en Cloudflare | El dominio no verifica o da error de certificado | Registros en DNS only (nube gris) |
| Todo en un mensaje | Se rompe lo que funcionaba y gastas créditos | Un cambio por mensaje; History → Revert to this version |
| Datos inventados por la IA | Cifras, reseñas o titulaciones que no son tuyas | [PENDIENTE] en las instrucciones y revisión con el prompt 5.6 |
| Clave secreta en el código | Cualquiera puede leer y borrar tu base de datos | Rota la clave en Settings → API Keys y usa sólo la publishable |
| Proyecto pausado | El formulario falla tras días sin uso | Entra en Supabase y reactívalo; vigílalo cada semana |

## 9. Legal (orientativo, no es asesoría)

Aviso legal (LSSI art. 10), política de privacidad (RGPD art. 13) con Supabase, el hosting y la analítica como encargados, casilla de consentimiento y enlace. Si llegan datos de salud, pide que no se detallen en el formulario y revisa el caso con un profesional de protección de datos. Con Umami no necesitas banner de cookies por la analítica; con Google Analytics o píxeles, sí.
`;

export const CHECKLIST = [
  { key: "dominio", label: "Dominio propio activo", detail: `${DOMAIN} (o el tuyo) abre con https en el raíz y en www; Lovable lo marca como activo y primario.` },
  { key: "dns", label: "DNS correctos", detail: "Dos registros A a 185.158.133.1 y el TXT _lovable, en DNS only (nube gris). Sin registros antiguos de @ ni www." },
  { key: "rutas", label: "Seis rutas sin huecos", detail: "/, /servicios, /sobre, /contacto, /privacidad y /aviso-legal abren y no queda ningún [PENDIENTE] fuera de los textos legales." },
  { key: "rls", label: "RLS y permisos mínimos", detail: "Pruebas A, B y C del SQL: inserta con consentimiento; sin consentimiento falla; leer como anon da permission denied." },
  { key: "claves", label: "Sólo clave publishable", detail: "En el código sólo aparece sb_publishable_. Ninguna sb_secret_ ni JWT service_role (prompt de revisión en modo Chat)." },
  { key: "formulario", label: "Formulario de punta a punta", detail: "Un envío real crea una fila con servicio, preferencia y origen; el campo trampa y el email mal escrito no guardan nada." },
  { key: "seo", label: "SEO técnico", detail: "Title 30-60 y description 120-155 por ruta (hoja Sitemap-SEO en verde), sitemap.xml y robots.txt en la raíz, sitemap enviado a Search Console." },
  { key: "medicion", label: "Medición sin cookies", detail: "Umami Realtime muestra tu visita y el evento solicitud_enviada aparece al enviar el formulario." },
  { key: "seguridad", label: "Security scan", detail: "Lovable → More → Security sin hallazgos críticos." },
  { key: "movil", label: "Móvil y velocidad", detail: "En 390 × 844 el botón principal se ve sin scroll; PageSpeed móvil de 90 o más en rendimiento y accesibilidad." },
] as const;

export const VIDEO: VideoScript = {
  slug: "web-con-ia",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy publicas una web profesional con IA, con dominio propio, base de datos segura y medición."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: la web de Pausa, un caso de ejemplo, en su propio dominio."],
        [5500, "Seis páginas: inicio, servicios con precios, sobre, contacto y las dos legales."],
        [11000, "Cada solicitud del formulario se guarda en tu base de datos, con seguridad a nivel de fila."],
        [16500, "Y lo mides sin cookies. Todo, sin escribir código."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para construir hay tres herramientas top: Lovable, Bolt y v0."],
        [5000, "Las tres generan la web a partir de un texto. La diferencia está en lo demás."],
        [10500, "Lovable conecta tu propio Supabase y te enseña cada cambio de base de datos antes de aplicarlo."],
        [17000, "Tiene modo Plan, edición de textos en la vista previa y escaneo de seguridad antes de publicar."],
        [23000, "Por eso es la que usamos. Las otras dos, en la ficha, con sus enlaces."],
      ],
    },
    {
      id: "arquitectura",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Así encaja todo."],
        [2500, "El dominio, en Cloudflare, apunta a la web que publica Lovable."],
        [8000, "El formulario escribe en Supabase con una clave pública que sólo permite insertar."],
        [13500, "Umami cuenta visitas y envíos sin cookies."],
        [17500, "Para empezar, cero euros. Con dominio propio, unos 25 dólares al mes."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos en este orden, en pestañas."],
        [4000, "Lovable, en su página de registro. Si estudias en la universidad, tienes un 50 % en Pro."],
        [10000, "Supabase: entra con GitHub o con tu email."],
        [14000, "Cloudflare, para el dominio. Y Umami Cloud, para medir."],
        [19000, "Los enlaces exactos están en la ficha del challenge. Todos tienen plan gratuito para empezar."],
      ],
    },
    {
      id: "plan-hoja",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "plan",
      captions: [
        [0, "Antes de abrir Lovable, planifica en la hoja que te descargas."],
        [4500, "En la pestaña Sitemap-SEO, una fila por página: ruta, H1, title y description."],
        [10500, "La columna de caracteres usa LARGO, y la de al lado te avisa si te pasas de 60."],
        [16500, "En Costes y Escenarios ves cuánto pagas y cuántas solicitudes necesitas para cubrirlo."],
        [22000, "Te toca: rellena tu planificador."],
      ],
    },
    {
      id: "instrucciones",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Ahora, el truco que más créditos ahorra: las instrucciones del proyecto."],
        [5000, "En Lovable: Project settings, Instructions. Admite hasta diez mil caracteres."],
        [10500, "Pegas el bloque cero del archivo de prompts: cliente, marca, páginas, servicios y reglas."],
        [16500, "Lovable lo lee en cada mensaje. No tendrás que repetirlo nunca."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "lovable-prompt",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Primer mensaje, en modo Plan. Se cambia con Alt u Opción más P."],
        [5500, "Le pedimos un plan: páginas, secciones y qué hará con el formulario. Sin código todavía."],
        [12000, "Lovable devuelve el plan. Lo leemos y corregimos aquí, que es barato."],
        [18000, "Lo aprobamos y pasamos a modo Build con el prompt de construcción."],
        [23000, "A la izquierda el chat; a la derecha, la web construyéndose."],
      ],
    },
    {
      id: "lovable-generado",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "genera",
      captions: [
        [0, "En un par de minutos tienes la primera versión, con sus seis rutas."],
        [4500, "Navegamos: inicio, servicios con precios y contacto."],
        [9500, "Donde no tenía datos ha dejado huecos marcados como pendiente. Es lo que le pedimos."],
        [15000, "Mejor un hueco que una titulación inventada."],
        [18500, "Te toca: instrucciones, plan y primera versión."],
      ],
    },
    {
      id: "iterar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora iteramos. Un cambio por mensaje, y di qué no debe cambiar."],
        [5500, "Primero, el color de los botones, con el tono oscuro que cumple contraste."],
        [11000, "Después, la línea de IVA incluido bajo cada precio."],
        [16000, "Cada mensaje crea una versión. Guarda la buena con un marcador, en History."],
        [21500, "Si algo se rompe: Revert to this version. Sin cadenas de arreglos."],
      ],
    },
    {
      id: "editar-textos",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "personaliza",
      captions: [
        [0, "Para los textos pequeños no gastes mensajes."],
        [3500, "En la barra de la vista previa, Edit text inline: haces clic y escribes."],
        [9000, "Tienes cien ediciones de texto gratis, que se renuevan a las 24 horas."],
        [14000, "Rellenamos el pendiente con datos reales. Lo que pone tu web, lo firmas tú."],
        [18500, "Te toca: personaliza tu web."],
      ],
    },
    {
      id: "supabase-proyecto",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, los datos. En Supabase, New project."],
        [4000, "Nombre del proyecto, una contraseña fuerte guardada en tu gestor, y región Central EU, Frankfurt."],
        [10500, "Los datos de tus clientes se quedan en la Unión Europea."],
        [14500, "Volvemos a Lovable: Settings, General, External Supabase, Connect."],
        [19500, "Elegimos el proyecto y queda conectado."],
      ],
    },
    {
      id: "sql-rls",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "La tabla la creamos nosotros, con el archivo SQL que te descargas."],
        [4500, "SQL Editor, New query, pegamos y Run."],
        [9000, "Crea la tabla con límites en cada campo y activa la seguridad a nivel de fila."],
        [15000, "Quita al público todos los permisos y le deja sólo insertar, y sólo con consentimiento."],
        [21500, "Las pruebas del final lo confirman: leer como público da permiso denegado."],
      ],
    },
    {
      id: "formulario-tabla",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "datos",
      captions: [
        [0, "Ahora le decimos a Lovable que use esa tabla, sin crear otra."],
        [5000, "Clave del prompt: insertar sin pedir la fila de vuelta, porque el público no puede leer."],
        [11000, "Y un campo trampa invisible contra el spam."],
        [15500, "Probamos desde la vista previa. En el Table Editor aparece la fila, con su origen."],
        [21500, "Te toca: crea la tabla y conecta tu formulario."],
      ],
    },
    {
      id: "publicar-dominio",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "publica",
      captions: [
        [0, "Publicamos. Publish, y ya tienes una dirección en lovable.app."],
        [4500, "Para el dominio propio necesitas plan Pro. Lo compramos en Cloudflare, a precio de coste."],
        [11000, "En Lovable: More, Domains, Connect domain. Nos da los registros."],
        [16000, "En Cloudflare, DNS: dos registros A y un TXT de verificación. Con la nube gris."],
        [22000, "Unos minutos después, verificado. Te toca: publica la tuya."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "seo",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Ahora, que Google la encuentre."],
        [3000, "Pegamos el prompt de SEO con los titles y descriptions de la hoja."],
        [8500, "Lovable añade metadatos por página, Open Graph, sitemap y robots."],
        [14000, "En Search Console verificamos el dominio por DNS y enviamos el sitemap."],
        [19000, "PageSpeed en móvil: por encima de noventa."],
      ],
    },
    {
      id: "medicion",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "mide",
      captions: [
        [0, "Medimos con Umami Cloud: sin cookies y sin datos personales."],
        [4500, "Settings, Websites, Add website. Copiamos el código de seguimiento."],
        [10000, "Prompt: script en el head y un evento al enviar el formulario."],
        [15000, "En Realtime aparece nuestra visita y el evento solicitud enviada."],
        [20000, "Te toca: SEO y medición."],
      ],
    },
    {
      id: "seguridad",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Antes de dar la web por buena, la blindamos."],
        [3500, "More, Security: el escaneo revisa la base de datos, las claves y las dependencias."],
        [9500, "Desde fuera, una llamada con la clave pública intentando leer la tabla. Respuesta: no autorizado."],
        [16000, "La clave publishable puede estar en la web. La secreta, nunca."],
        [20500, "Y en modo Chat le pedimos una revisión que no toca el código."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "revisa",
      captions: [
        [0, "Cuatro errores que vemos siempre, con su arreglo."],
        [3500, "Insertar pidiendo la fila de vuelta: falla por permisos. Inserta sin select."],
        [8500, "La nube naranja de Cloudflare: el dominio no verifica. Ponla en gris."],
        [13500, "Pedirlo todo en un mensaje: se rompe lo que funcionaba. Uno por mensaje, y revert."],
        [18500, "Y cifras inventadas por la IA. Revisión con el SOP antes de publicar."],
        [22500, "Te toca: repasa tu web con el SOP."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final, en el dominio real y desde el móvil."],
        [5000, "Pedimos una valoración: nombre, email, servicio y consentimiento."],
        [10500, "La web confirma. En Supabase, la fila nueva. En Umami, el evento."],
        [16500, "El lunes, esas cifras van al dashboard del planificador."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: web publicada en tu dominio, base de datos segura y medición sin cookies."],
        [5500, "Te llevas el planificador, la plantilla web, el SQL, los prompts y el SOP."],
        [11000, "Siguiente challenge: tu departamento de marketing con IA."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "plan",
      title: "Planifica tu web en la hoja",
      minutes: 5,
      steps: [
        "Descarga planificador-web-pausa.xlsx y ábrelo en Excel o en Google Sheets (Archivo → Importar).",
        "Supuestos: cambia las celdas amarillas (conversión, cierre, ticket medio y tipo de cambio).",
        "Sitemap-SEO: escribe tus 6 rutas con su H1, title y meta description hasta que las columnas «¿OK?» estén en verde.",
        "Costes: revisa el precio de cada herramienta el día que contrates y mira en Escenarios cuántos clientes cubren el coste.",
      ],
      copy: {
        label: "Copiar fórmulas de longitud (Excel en español)",
        text: '=LARGO(E5)\n=SI(F5>60;"Largo";SI(F5<30;"Corto";"OK"))\n=SI(I5>155;"Larga";SI(I5<120;"Corta";"OK"))\n\nEn Excel o Sheets en inglés: =LEN(E5) · =IF(F5>60,"Largo",IF(F5<30,"Corto","OK"))',
      },
    },
    {
      id: "genera",
      title: "Instrucciones, plan y primera versión",
      minutes: 8,
      steps: [
        "Crea tu cuenta en lovable.dev/signup y un proyecto nuevo.",
        "Project settings → Instructions: pega el bloque 0 de prompts-lovable-pausa.md con tus datos.",
        "En el chat, cambia a modo Plan (Alt/Option + P), pega el prompt de plan y corrige el plan hasta que esté bien.",
        "Aprueba, pasa a Build y pega el prompt 2 de construcción.",
        "Recorre las 6 rutas en la vista previa y apunta cada [PENDIENTE].",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROMPT_INSTRUCTIONS },
    },
    {
      id: "personaliza",
      title: "Itera sin gastar de más",
      minutes: 6,
      steps: [
        "Un cambio por mensaje: color de botones e «IVA incluido» con los prompts de abajo.",
        "Barra de la vista previa → Edit text inline para los textos pequeños (100 ediciones gratis cada 24 h).",
        "Rellena cada [PENDIENTE] con datos reales; si no los tienes, borra la frase.",
        "History → marca como Bookmark la versión que funciona. Si un cambio rompe algo: Revert to this version.",
      ],
      copy: { label: "Copiar prompts de iteración", text: PROMPT_ITERAR },
    },
    {
      id: "datos",
      title: "Tabla segura y formulario conectado",
      minutes: 8,
      steps: [
        "supabase.com/dashboard → New project: nombre, contraseña en tu gestor y región Central EU (Frankfurt).",
        "SQL Editor → New query: pega supabase-solicitudes.sql y pulsa Run. Después ejecuta las pruebas A, B y C del final.",
        "Lovable → Settings → General → External Supabase → Connect → elige el proyecto.",
        "Pega el prompt del formulario (abajo) y envía una prueba desde la vista previa.",
        "Supabase → Table Editor → solicitudes: comprueba la fila y bórrala.",
      ],
      copy: { label: "Copiar prompt del formulario", text: PROMPT_FORM },
    },
    {
      id: "publica",
      title: "Publica en tu dominio",
      minutes: 7,
      steps: [
        "Lovable → Publish: comprueba que la URL de lovable.app abre en una ventana privada.",
        "Plan Pro (o el 50 % de estudiante) para usar dominio propio.",
        "Cloudflare → Domain Registration → Register Domains: compra tu .com (si quieres .es, en un registrador que lo venda).",
        "Lovable → More → Domains → Connect domain: copia los registros que te dé.",
        "Cloudflare → DNS → Records: crea A @, A www y TXT _lovable con la nube gris. En Lovable: Check again y Set as primary.",
      ],
      copy: { label: "Copiar tabla de registros DNS", text: DNS_RECORDS },
    },
    {
      id: "mide",
      title: "SEO y medición sin cookies",
      minutes: 6,
      steps: [
        "Pega el prompt de SEO con los textos de tu hoja Sitemap-SEO.",
        "Search Console → Añadir propiedad → Dominio: verifica con el TXT en Cloudflare y envía /sitemap.xml.",
        "cloud.umami.is → Settings → Websites → Add website con tu dominio → Edit → Tracking code.",
        "Pega el prompt de Umami (abajo) con tu website-id y comprueba Realtime desde el móvil.",
      ],
      copy: { label: "Copiar prompt de Umami", text: PROMPT_UMAMI },
    },
    {
      id: "revisa",
      title: "Blinda y revisa con el SOP",
      minutes: 5,
      steps: [
        "Lovable → More → Security: resuelve cualquier hallazgo crítico.",
        "Cambia a modo Chat y pega el prompt de revisión (abajo): no toca el código.",
        "Lanza el curl del SOP (sección 3) con tu clave publishable: debe responder 401 o 403, nunca filas.",
        "Publica /privacidad y /aviso-legal a partir de las plantillas del ZIP y revísalas con un profesional.",
        "Marca las casillas del SOP y la pestaña Lanzamiento del planificador.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVISION },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sistema de web profesional con IA: pila, prompts, SQL, DNS y SOP",
  template: WEB_TEMPLATE,
  filename: "sistema-web-profesional-con-ia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu web de seis páginas en tu dominio, con formulario a una base de datos segura y medición sin cookies.",
  template: "Planificador .xlsx, plantilla web .zip, SQL con RLS, prompts de Lovable en orden y SOP de publicación.",
  checklist: "Dominio y DNS, RLS y claves, formulario, SEO técnico, Umami, Security scan, móvil y PageSpeed.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Construir, iterar y publicar la web",
      pick: {
        name: "Lovable",
        signup: "https://lovable.dev/signup",
        why: "Web completa desde un texto, con modo Plan, edición de textos en la vista previa, historial con marcadores y escaneo de seguridad.",
        plan: "Free: 5 créditos al día (máx. 30 al mes), sin dominio propio. Pro: desde 25 $/mes con 100 créditos, dominio propio y sin distintivo.",
        deal: { text: "Estudiantes universitarios: 50 % en Pro hasta 12 meses (correo de la universidad).", url: "https://lovable.dev/students" },
      },
      reason:
        "Es la única de las tres que conecta tu propio proyecto de Supabase y te enseña cada cambio de base de datos para que lo apruebes. Además tiene instrucciones de proyecto (10.000 caracteres), modo Chat que no toca el código y un escaneo de seguridad antes de publicar. Con eso, sin programar, entregas algo de nivel agencia.",
      alternatives: [
        {
          name: "Bolt.new",
          signup: "https://bolt.new/sign-up",
          why: "Muy rápido generando, con entorno de desarrollo completo en el navegador. Buena opción si quieres tocar el código.",
          plan: "Free: 1 M de tokens al mes (300.000 al día), con marca de Bolt. Pro: 25 $/mes, con dominio propio.",
          deal: { text: "Facturación anual: hasta un 28 % de ahorro, según su página de precios.", url: "https://bolt.new/pricing" },
        },
        {
          name: "v0 (Vercel)",
          signup: "https://v0.app/signup",
          why: "La mejor calidad de interfaz con componentes React modernos; publica en Vercel en un clic.",
          plan: "Free: 0 $ con límite de mensajes diario. Plus: 30 $/usuario al mes con 30 $ de créditos.",
        },
      ],
    },
    {
      job: "Guardar las solicitudes del formulario",
      pick: {
        name: "Supabase",
        signup: "https://supabase.com/dashboard/sign-up",
        why: "Postgres de verdad con seguridad a nivel de fila, editor SQL y de tablas, y región en la UE.",
        plan: "Free: 2 proyectos activos y 500 MB por proyecto; se pausa tras 1 semana sin actividad. Pro: desde 25 $/mes.",
      },
      reason:
        "La cuenta y los datos son tuyos, no de la herramienta que construye: puedes cambiar de constructor mañana sin migrar nada. Con RLS y permisos por columna, el público sólo puede insertar, y lo compruebas con tres pruebas SQL. El plan gratuito sobra para miles de solicitudes.",
      alternatives: [
        {
          name: "Lovable Cloud",
          signup: "https://lovable.dev/signup",
          why: "El backend integrado de Lovable (sobre la base de Supabase): cero configuración, viene activado por defecto.",
          plan: "Incluido: el plan Free trae 20 créditos de Cloud al mes; el uso extra se paga con créditos.",
        },
        {
          name: "Firebase (Firestore)",
          signup: "https://console.firebase.google.com/",
          why: "Base de datos de Google con reglas de seguridad y buen ecosistema móvil.",
          plan: "Spark gratis: 1 GiB y 20.000 escrituras al día. Blaze: pago por uso por encima de eso.",
        },
      ],
    },
    {
      job: "Comprar el dominio y gestionar el DNS",
      pick: {
        name: "Cloudflare Registrar",
        signup: "https://dash.cloudflare.com/sign-up",
        why: "Vende los dominios a precio de coste, sin margen al registrar ni al renovar, con DNS rápido incluido.",
        plan: "Cuenta gratis, sin tarjeta. Pagas sólo el dominio, al precio del registro. No vende .es.",
      },
      reason:
        "La renovación cuesta lo mismo que el primer año, sin sorpresas al segundo. El DNS de Cloudflare es de los más rápidos y lo vas a necesitar también para verificar Search Console. Si tu mercado pide .es, usa un registrador que lo venda y estos mismos registros.",
      alternatives: [
        {
          name: "OVHcloud",
          signup: "https://www.ovhcloud.com/es-es/domains/tld/es/",
          why: "Vende .es y es europeo. Útil si tu cliente busca en Google España.",
          plan: "Registro .es: 5,99 € + IVA el primer año (oferta); la renovación va a la tarifa vigente.",
        },
        {
          name: "Dominio desde Lovable",
          signup: "https://docs.lovable.dev/features/custom-domain",
          why: "More → Domains → Find and buy a domain: Lovable lo compra y configura el DNS por ti.",
          plan: "Requiere plan de pago de Lovable. El precio depende de la extensión: lo ves al buscarlo.",
        },
      ],
    },
    {
      job: "Medir visitas y solicitudes sin cookies",
      pick: {
        name: "Umami Cloud",
        signup: "https://cloud.umami.is/signup",
        why: "Analítica sin cookies ni datos personales, con eventos por atributo HTML o por JavaScript.",
        plan: "Hobby: gratis, 100.000 eventos al mes, 1 web y 6 meses de datos. Pro: 20 $/mes.",
      },
      reason:
        "Sin cookies no necesitas banner de consentimiento sólo por la analítica, y no pierdes las visitas que lo rechazan. El plan gratuito cubre de sobra una web de servicios, y el evento solicitud_enviada te da la conversión real.",
      alternatives: [
        {
          name: "Plausible",
          signup: "https://plausible.io/register",
          why: "La referencia europea de analítica sin cookies, muy cuidada.",
          plan: "Starter: 9 $/mes (1 web, hasta 10.000 páginas vistas).",
          deal: { text: "Prueba gratis de 30 días sin tarjeta; en anual, 2 meses gratis.", url: "https://plausible.io/#pricing" },
        },
        {
          name: "Google Analytics 4",
          signup: "https://analytics.google.com/analytics/web/provision/",
          why: "Gratis y potente, se integra con Google Ads.",
          plan: "Gratis. Usa cookies: necesitas banner de consentimiento (guía de cookies de la AEPD).",
        },
      ],
    },
  ],
  files: [
    {
      file: "planificador-web-pausa.xlsx",
      label: "Planificador de web profesional",
      description:
        "Siete pestañas: Instrucciones, Supuestos, Sitemap-SEO (cuenta caracteres de title y description y te avisa), Costes por escenario en USD y EUR con IVA, Escenarios (solicitudes, clientes y coste por solicitud, con gráfico), Lanzamiento (22 tareas con avance) y Dashboard semanal. Entradas en amarillo.",
    },
    {
      file: "plantilla-web-pausa.zip",
      label: "Plantilla web lista para publicar",
      description:
        "index.html, styles.css y script.js responsive y accesibles con el caso Pausa, formulario que inserta en Supabase con campo anti-spam, privacidad y aviso legal orientativos, robots.txt y sitemap.xml. Referencia para Lovable o plan B en Netlify Drop.",
    },
    {
      file: "supabase-solicitudes.sql",
      label: "SQL de la tabla de solicitudes",
      description:
        "Tabla con límites por campo, RLS, permisos mínimos (el público sólo inserta las columnas del formulario), índice, vista por semana y las pruebas A, B y C. Se pega en SQL Editor y se ejecuta con Run.",
    },
    {
      file: "prompts-lovable-pausa.md",
      label: "Instrucciones y prompts de Lovable",
      description:
        "Bloque para Project settings → Instructions y nueve prompts en orden: plan, construcción, iteraciones, diagnóstico en modo Chat, formulario, SEO, Umami, páginas legales y revisión de seguridad.",
    },
    {
      file: "sop-publicar-web.pdf",
      label: "SOP: publicar y blindar la web",
      description:
        "Procedimiento de agencia con casillas: control de calidad, tabla de registros DNS, pruebas de seguridad con curl, SEO técnico, medición sin cookies, textos legales (orientativo) y mantenimiento.",
    },
  ],
  tricks: [
    {
      title: "Planifica en modo Plan, diagnostica en modo Chat",
      body: "Alt/Option + P cambia entre Build, Chat y Plan. Corregir un plan cuesta un crédito; corregir código, varios. El modo Chat no toca el código y cada mensaje cuesta una fracción de crédito: úsalo para preguntar por qué falla algo antes de pedir el arreglo.",
    },
    {
      title: "Las instrucciones del proyecto valen por cien prompts",
      body: "Project settings → Instructions admite 10.000 caracteres y Lovable lo lee en cada mensaje. Pon ahí marca, rutas, servicios, la regla de [PENDIENTE] y «la tabla ya existe, no crees migraciones». Tus prompts quedan en dos líneas.",
    },
    {
      title: "Textos pequeños gratis",
      body: "Edit text inline, en la barra de la vista previa, incluye 100 ediciones de texto gratis que se renuevan a las 24 horas. Una errata no merece un crédito.",
    },
    {
      title: "Marcador antes de cada cambio grande",
      body: "Guarda la versión buena con un marcador en History antes de conectar la base de datos o el SEO. Si algo se rompe, Revert to this version y vuelves en un clic. Ojo: revertir el código no deshace los cambios en la base de datos.",
    },
    {
      title: "Inserta sin pedir la fila de vuelta",
      body: "Si el público sólo puede insertar, un insert(...).select() falla por permisos y parece un error raro. Inserta sin .select() (en REST, Prefer: return=minimal). Es la causa número uno de «el formulario no funciona» con la RLS bien puesta.",
    },
    {
      title: "Nube gris en Cloudflare",
      body: "Los registros A y TXT para Lovable van en DNS only. Con el proxy naranja la verificación falla o el certificado da error. Borra antes cualquier A, AAAA o CNAME antiguo de @ y www.",
    },
    {
      title: "Que Supabase no se duerma",
      body: "Los proyectos Free se pausan tras una semana sin actividad. Si la web tiene pocas visitas, entra al panel una vez por semana (la rutina del SOP) y exporta la tabla a CSV cada mes como copia.",
    },
    {
      title: "Plan B si te quedas sin créditos",
      body: "La plantilla del ZIP es la misma web en HTML. Pega tu URL y tu clave publishable en script.js y arrastra la carpeta a app.netlify.com/drop: publicada en un minuto, contra la misma tabla.",
    },
  ],
};
