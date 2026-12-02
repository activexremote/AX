import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 13 · Crea una web profesional con IA sin saber programar
//
//  El caso que se construye en pantalla: «Pausa», un servicio inventado de
//  fisioterapia y ergonomía online para quien trabaja desde casa. No es un
//  cliente ni una marca real. Se ha elegido porque es un servicio profesional
//  que se vende a distancia y necesita algo más que una landing: varias
//  secciones (inicio, servicios, sobre y contacto) y un formulario de cita
//  que guarde cada solicitud en una base de datos propia.
//
//  Herramientas, por orden: Lovable (construir la web describiéndola, iterar
//  por chat y publicar) y Supabase (la tabla donde se guardan las
//  solicitudes). Las dos tienen plan gratuito. Lo decimos claro en el vídeo:
//  el plan gratuito de Lovable da un número limitado de mensajes al día, y el
//  de Supabase tiene límites de uso y pausa los proyectos inactivos.
// ══════════════════════════════════════════════════════════

export const BRIEF_TEMPLATE = `Qué hago:
Para quién:
Páginas que necesito:
Qué tiene que hacer quien me visita:
Tono y color de marca:`;

export const BRIEF_EXAMPLE = `Qué hago: fisioterapia y ergonomía online para quien trabaja en casa
Para quién: profesionales en remoto con dolor de espalda o de cuello
Páginas que necesito: inicio, servicios, sobre Pausa y contacto
Qué tiene que hacer quien me visita: pedir una primera valoración online
Tono y color de marca: cercano y tranquilo, terracota y blanco`;

export const PROMPT_LOVABLE = `Crea una web profesional para mi negocio. Brief:
[pega aquí tu brief]

Estructura: una página de inicio con estas cuatro secciones y un menú que lleve a cada una:
1. Inicio: titular sobre el resultado que consigue mi cliente, una frase de apoyo y un botón «Pide tu cita».
2. Servicios: tres tarjetas con nombre, para quién es y duración.
3. Sobre: quién está detrás y cómo trabaja.
4. Contacto: formulario de solicitud de cita con nombre, email, motivo de la consulta, preferencia horaria y una casilla obligatoria «He leído y acepto la política de privacidad».

Diseño limpio, con mucho aire, adaptado al móvil, en el tono y el color del brief.
Importante: no inventes testimonios, cifras, titulaciones ni precios. Donde falte un dato, escribe [PENDIENTE: qué falta].`;

export const PROMPT_ITERAR = `Un cambio por mensaje. Ejemplos:

Cambia el color principal a terracota (#D9774A) en botones, enlaces y detalles. No cambies nada más.

---
Cambia el titular de Inicio por: «Trabaja sin dolor de espalda desde casa». Mantén el resto igual.

---
En Servicios, añade a cada tarjeta una línea con la duración: 30 min, 45 min y 20 min.`;

export const PROMPT_SUPABASE = `Conecta el formulario de Contacto a Supabase.
Crea una tabla «solicitudes» con: id, fecha de creación, nombre, email, motivo, preferencia horaria y consentimiento (sí/no).
Al enviar el formulario, guarda una fila nueva en esa tabla.
Seguridad: activa Row Level Security y crea una sola política que permita al público INSERTAR solicitudes (sólo si el consentimiento está marcado). Nadie sin sesión puede leer, editar ni borrar filas.
Usa sólo la clave pública (anon) en la web; nunca la clave de servicio.
Muestra «Solicitud recibida, te escribimos en 24 h» al enviar, y un mensaje de error claro si falla.`;

export const SQL_REFERENCIA = `create table public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  email text not null,
  motivo text,
  preferencia text,
  consentimiento boolean not null default false
);

alter table public.solicitudes enable row level security;

create policy "Cualquiera puede enviar una solicitud"
  on public.solicitudes for insert
  to anon
  with check (consentimiento = true);`;

export const WEB_TEMPLATE = `# Plantilla · Web profesional con IA (45 MIN CHALLENGE)

## 1. Brief (rellénalo antes de abrir Lovable)
${BRIEF_TEMPLATE}

## 2. Estructura de la web
1. INICIO
   - Titular: el resultado que consigue tu cliente (< 10 palabras)
   - Frase de apoyo: a quién ayudas y cómo
   - Botón: la acción principal («Pide tu cita»)
2. SERVICIOS
   - 3 tarjetas: nombre, para quién es, duración o formato
3. SOBRE
   - Quién está detrás, formación REAL y cómo trabajas. Nada inventado.
4. CONTACTO
   - Formulario: nombre, email, motivo, preferencia horaria
   - Casilla obligatoria de consentimiento + enlace al aviso de privacidad

## 3. Prompt de construcción (Lovable)
${PROMPT_LOVABLE}

## 4. Prompts de iteración
${PROMPT_ITERAR}

## 5. Prompt de conexión con Supabase
${PROMPT_SUPABASE}

## 6. Lo que debería quedar en la base de datos (para comprobarlo)
\`\`\`sql
${SQL_REFERENCIA}
\`\`\`

## 7. Reglas que ahorran mensajes (y disgustos)
- Un cambio por mensaje, concreto, diciendo qué NO debe cambiar.
- Textos pequeños: edítalos a mano con la edición visual.
- Si algo se rompe, vuelve a la versión anterior en lugar de pedir arreglos encadenados.
- No pegues contraseñas, claves secretas ni datos de clientes en el chat.
- Ningún testimonio, cifra o titulación que no sea real y verificable.
- Supabase gratuito pausa los proyectos sin actividad: si tu web lleva días sin visitas, entra y reactívalo.
`;

export const CHECKLIST = [
  { key: "publicada", label: "Web publicada", detail: "Abre en una URL de lovable.app (o tu dominio) desde cualquier navegador, sin iniciar sesión." },
  { key: "secciones", label: "Cuatro secciones", detail: "Inicio, servicios, sobre y contacto; el menú lleva a cada una y no queda ningún [PENDIENTE]." },
  { key: "formulario", label: "Formulario conectado", detail: "Un envío de prueba aparece como fila nueva en la tabla «solicitudes» de Supabase." },
  { key: "rls", label: "Row Level Security", detail: "RLS activado en la tabla y una sola política pública: insertar. El público no puede leer solicitudes." },
  { key: "claves", label: "Claves", detail: "En la web sólo está la clave pública (anon). La clave de servicio no aparece en ningún sitio del proyecto." },
  { key: "privacidad", label: "Privacidad", detail: "Casilla de consentimiento obligatoria y aviso de privacidad con quién trata los datos y para qué." },
  { key: "contenido", label: "Contenido real", detail: "Sin testimonios, cifras, precios ni titulaciones inventadas: cada frase la has revisado tú." },
  { key: "movil", label: "Prueba en el móvil", detail: "Menú, textos y formulario se ven y funcionan en tu teléfono." },
] as const;

export const VIDEO: VideoScript = {
  slug: "web-con-ia",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy construyes una web profesional con IA, sin escribir código."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Este es el resultado: una web profesional de cuatro secciones, publicada."],
        [5000, "Inicio, servicios, quién está detrás y contacto."],
        [10000, "Y un formulario de cita que guarda cada solicitud en tu propia base de datos."],
        [15000, "Sin escribir una sola línea de código."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas, las dos con plan gratuito."],
        [3500, "Lovable, para construir la web describiéndola con palabras."],
        [7500, "Y Supabase, la base de datos donde se guardan las solicitudes."],
        [11000, "Ojo: el plan gratuito de Lovable da pocos mensajes al día. Cada prompt cuenta."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 15000,
      captions: [
        [0, "Antes de empezar, ten esto preparado."],
        [3500, "Una cuenta gratuita en Lovable."],
        [7000, "Una cuenta gratuita en Supabase: puedes entrar con GitHub o con tu email."],
        [11000, "Y tus datos reales a mano: servicios, formación y cómo trabajas."],
      ],
    },
    {
      id: "brief",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "brief",
      captions: [
        [0, "Lo más importante pasa antes de abrir Lovable: tu brief."],
        [4500, "Qué haces, para quién y qué páginas necesitas."],
        [10000, "Qué tiene que hacer quien te visita, y el tono y el color de tu marca."],
        [15500, "Cuanto más claro el brief, menos mensajes gastas corrigiendo."],
        [20000, "Te toca: escribe el tuyo."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "lovable-prompt",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abrimos Lovable y, en la caja de inicio, pegamos el prompt con nuestro brief."],
        [6000, "Le pedimos cuatro secciones, un formulario de cita y un diseño adaptado al móvil."],
        [12000, "Y una regla clave: que no invente testimonios, cifras ni titulaciones."],
        [17500, "Enviamos. Lovable planifica la web y empieza a construirla."],
        [23000, "A la izquierda, el chat. A la derecha, la vista previa."],
      ],
    },
    {
      id: "lovable-generado",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "genera",
      captions: [
        [0, "En un par de minutos tienes la primera versión."],
        [4000, "Navegamos: inicio, servicios, sobre y contacto."],
        [9500, "Donde no tenía datos, ha dejado huecos marcados como pendiente. Eso es bueno."],
        [15000, "Mejor un hueco que un dato inventado."],
        [18000, "Te toca: genera tu primera versión."],
      ],
    },
    {
      id: "iterar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora iteramos por chat. Un cambio por mensaje, y concreto."],
        [5500, "Primero, el color de la marca."],
        [10500, "Después, el titular: que hable del resultado, no de nosotros."],
        [16500, "Si algo sale mal, Lovable guarda versiones y puedes volver atrás."],
        [21500, "Así no pierdes ni trabajo ni mensajes."],
      ],
    },
    {
      id: "editar-textos",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "personaliza",
      captions: [
        [0, "Para retocar textos pequeños, usa la edición visual: seleccionas el texto y escribes."],
        [6000, "Rellenamos los huecos pendientes con datos reales: formación y forma de trabajar."],
        [11500, "Repasa cada frase. Lo que pone tu web, lo firmas tú."],
        [16000, "Te toca: personaliza tu web."],
      ],
    },
    {
      id: "supabase-conectar",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, la base de datos. En Lovable, abre la integración con Supabase."],
        [5500, "Si te propone su nube integrada, elige conectar tu cuenta de Supabase."],
        [10500, "Autorizas el acceso y eliges un proyecto, o creas uno nuevo."],
        [16000, "Si es nuevo: región en Europa y una contraseña fuerte, guardada en tu gestor."],
        [20500, "Listo: conectado."],
      ],
    },
    {
      id: "formulario-tabla",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "formulario",
      captions: [
        [0, "Conectamos el formulario con un prompt: crea la tabla de solicitudes y guarda cada envío."],
        [7000, "Lovable propone los cambios en la base de datos y te pide aprobarlos."],
        [12500, "Léelos antes de aceptar: una tabla, sus columnas y la seguridad activada."],
        [18000, "En Supabase, en el editor de tablas, ya aparece «solicitudes». Vacía, de momento."],
        [22500, "Te toca: conecta tu formulario."],
      ],
    },
    {
      id: "publicar",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "publica",
      captions: [
        [0, "Publicamos. Botón Publish, arriba a la derecha."],
        [4000, "Lovable te da una dirección gratuita en lovable.app."],
        [8500, "La abrimos en el móvil: menú, textos y formulario tienen que verse bien."],
        [13000, "El dominio propio suele pedir un plan de pago. Para empezar, la gratuita vale."],
        [16500, "Te toca: publica la tuya."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "seguridad",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Ahora, lo que no se ve pero importa: la seguridad."],
        [4000, "En Supabase, comprueba que la tabla tiene activada la seguridad a nivel de fila."],
        [9500, "Una sola política: el público puede enviar solicitudes, pero no leerlas."],
        [15000, "La clave secreta de servicio nunca va en la web. Sólo la pública."],
        [19500, "Y en el formulario, casilla de consentimiento y aviso de privacidad."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "revisa",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3000, "Pedirlo todo en un mensaje enorme: gasta mensajes y rompe lo que ya funcionaba."],
        [8000, "Dejar cifras o testimonios que se ha inventado la IA."],
        [12000, "Y una tabla sin seguridad, que cualquiera podría leer."],
        [16000, "Te toca: revisa tu web con el checklist."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: pedimos una cita en nuestra propia web."],
        [5500, "Nombre, email, motivo, y aceptamos la privacidad."],
        [10000, "Enviamos… y la web confirma la solicitud."],
        [14000, "En Supabase, la fila aparece en la tabla de solicitudes. Todo funciona."],
        [19500, "Borra la fila de prueba y tu web ya está lista para solicitudes reales."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu web publicada, con formulario y base de datos propia."],
        [5500, "Te llevas la plantilla con el brief, los prompts y el checklist de seguridad."],
        [11000, "Siguiente challenge: tu departamento de marketing con IA en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "brief",
      title: "Escribe el brief de tu web",
      minutes: 3,
      steps: [
        "Copia la plantilla y rellena las cinco líneas, una frase en cada una.",
        "Apunta aparte tus datos reales: servicios, formación y cómo trabajas.",
        "Guárdalo: lo pegarás en Lovable en el siguiente paso.",
      ],
      copy: { label: "Copiar plantilla del brief", text: BRIEF_TEMPLATE },
    },
    {
      id: "genera",
      title: "Genera tu primera versión en Lovable",
      minutes: 7,
      steps: [
        "Entra en lovable.dev y crea tu cuenta gratuita.",
        "Pega el prompt en la caja de inicio, con tu brief donde se indica, y envía.",
        "Cuando termine, recorre las cuatro secciones en la vista previa.",
        "Apunta los huecos [PENDIENTE] y lo que quieras cambiar: lo harás en el siguiente paso.",
      ],
      copy: { label: "Copiar prompt de construcción", text: PROMPT_LOVABLE },
    },
    {
      id: "personaliza",
      title: "Personaliza tu web",
      minutes: 6,
      steps: [
        "Por chat, un cambio por mensaje: color de marca y titular.",
        "Con la edición visual, cambia a mano los textos pequeños.",
        "Rellena cada [PENDIENTE] con datos reales. Si no lo tienes, quita la frase.",
        "Si un cambio rompe algo, vuelve a la versión anterior en el historial.",
      ],
      copy: { label: "Copiar prompts de iteración", text: PROMPT_ITERAR },
    },
    {
      id: "formulario",
      title: "Conecta el formulario a Supabase",
      minutes: 6,
      steps: [
        "En Lovable, abre la integración de Supabase y conecta tu cuenta.",
        "Elige un proyecto o crea uno nuevo (región en Europa, contraseña guardada en tu gestor).",
        "Pega el prompt de conexión, lee los cambios de base de datos que propone y apruébalos.",
        "En Supabase → editor de tablas, comprueba que existe «solicitudes».",
      ],
      copy: { label: "Copiar prompt de Supabase", text: PROMPT_SUPABASE },
    },
    {
      id: "publica",
      title: "Publica y pruébala en el móvil",
      minutes: 3,
      steps: [
        "Botón Publish → confirma y copia la URL de lovable.app.",
        "Ábrela en tu teléfono: menú, textos y formulario.",
      ],
    },
    {
      id: "revisa",
      title: "Revisa seguridad y contenido",
      minutes: 5,
      steps: [
        "Supabase → políticas de la tabla: RLS activado y sólo una política de inserción pública.",
        "Comprueba que la clave de servicio no aparece en ningún sitio del proyecto.",
        "Formulario: casilla de consentimiento obligatoria y enlace al aviso de privacidad.",
        "Busca cifras, testimonios o titulaciones que no sean reales y quítalos.",
      ],
      copy: { label: "Copiar SQL de referencia", text: SQL_REFERENCIA },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: WEB_TEMPLATE,
  filename: "plantilla-web-profesional-con-ia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu web de cuatro secciones publicada, con un formulario que guarda las solicitudes en Supabase.",
  template: "Brief de web, estructura de cuatro secciones y los prompts de construcción, iteración y conexión.",
  checklist: "Secciones, formulario, tabla, RLS y claves, privacidad, contenido real y prueba en el móvil.",
};
