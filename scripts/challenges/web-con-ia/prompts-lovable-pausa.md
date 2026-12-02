# Prompts de Lovable · Web profesional con IA

45 MIN CHALLENGE · ActiveXRemote. Caso de ejemplo ficticio: **Pausa**, fisioterapia y ergonomía online para quien teletrabaja. Cambia todo lo que va entre [corchetes] por tus datos.

Cómo se usa este archivo:

1. El bloque 0 va en **Project settings → Instructions** (máximo 10.000 caracteres). Lovable lo lee en cada mensaje, así que no tienes que repetirlo.
2. Los bloques 1 a 9 se pegan en el chat, de uno en uno y en orden. Un bloque por mensaje.
3. Antes de un bloque grande (3, 5 y 7), guarda la versión que funciona con un marcador (**History → Bookmark**).

---

## 0 · Instrucciones del proyecto (Project settings → Instructions)

```
PROYECTO: web de Pausa, un servicio de fisioterapia y ergonomía online (ejemplo).
CLIENTE: profesionales en remoto, de 28 a 50 años, con dolor de espalda o de cuello por trabajar en casa.
OBJETIVO DE LA WEB: que pidan una primera valoración con el formulario de /contacto. Es la única acción principal.

IDIOMA Y TONO: español de España, segunda persona (tú), frases cortas, cercano y tranquilo. Sin tecnicismos médicos.

MARCA:
- Color principal #D9774A (terracota). Texto de botones sobre #9C4A24 para cumplir contraste AA.
- Fondo #FFFDFB, bandas #FBEFE8, texto #2A2320, texto secundario #6B5D55.
- Tipografía del sistema (system-ui). Bordes redondeados de 14 px. Mucho aire.

PÁGINAS (rutas): / (inicio), /servicios, /sobre, /contacto, /privacidad, /aviso-legal.

SERVICIOS (precios de ejemplo, IVA incluido):
- Valoración online · 30 min · 45 €
- Plan de ejercicios · 4 semanas · 120 €
- Revisión de tu puesto · 20 min · 35 €

BASE DE DATOS: Supabase externo, tabla public.solicitudes YA CREADA. No la modifiques ni crees migraciones sin pedírmelo.
Columnas que puede escribir el formulario: nombre, email, telefono, servicio ('valoracion'|'plan'|'puesto'), motivo, preferencia ('mananas'|'tardes'|'indiferente'), consentimiento (true), origen.
El público sólo puede INSERTAR. Nunca leas la tabla desde el navegador. Inserta sin .select().

REGLAS:
- No inventes testimonios, cifras, logotipos de clientes, titulaciones, colegiados ni reseñas. Si falta un dato escribe [PENDIENTE: qué falta].
- Accesibilidad: un solo h1 por página, etiquetas en todos los campos, foco visible, contraste AA, textos alternativos.
- Rendimiento: sin librerías nuevas si no las pido. Imágenes en WebP con width y height.
- Nunca pongas claves secretas en el código. Sólo la clave publishable de Supabase.
- Cada página con su <title> (30-60 caracteres) y meta description (120-155).
```

---

## 1 · Plan antes de construir (modo Plan, Alt/Option + P)

```
Antes de escribir código, propón un plan para construir esta web según las instrucciones del proyecto.
Dame: lista de páginas y componentes, la sección de cada página y qué texto lleva, y qué harás con el formulario.
No construyas nada todavía. Espera a que apruebe el plan.
```

## 2 · Construcción (modo Build, tras aprobar el plan)

```
Construye la web según el plan aprobado y las instrucciones del proyecto.
INICIO: titular «Trabaja sin dolor de espalda desde casa», subtítulo «Valoración por videollamada y un plan de ejercicios de 10 minutos que cabe en tu jornada», botón «Pide tu primera valoración» que lleve a /contacto, y tres datos: 30 min · 100 % online · respuesta en 24 h.
SERVICIOS: tres tarjetas con nombre, para quién es, duración y precio. Destaca la del plan de ejercicios.
CÓMO FUNCIONA: 3 pasos (Pides cita · Videollamada · Tu plan).
SOBRE: [PENDIENTE: formación y número de colegiado] y el método de trabajo. Un aviso: «La valoración online no sustituye a una consulta presencial cuando hay síntomas de alarma».
PREGUNTAS: 3 desplegables accesibles.
CONTACTO: formulario con nombre, email, teléfono opcional, servicio (desplegable), motivo, preferencia horaria (radio), casilla obligatoria «He leído y acepto la política de privacidad» con enlace a /privacidad, y debajo la información básica de protección de datos. De momento, que el envío sólo muestre el mensaje de éxito; lo conectaremos después.
Menú fijo arriba con hamburguesa en móvil. Pie con enlaces a /aviso-legal y /privacidad.
```

## 3 · Iteraciones (un cambio por mensaje)

```
Cambia sólo el color de los botones a #9C4A24 y su hover a #D9774A. No cambies nada más.
```

```
En /servicios, añade debajo de cada precio la línea «IVA incluido» en texto secundario. No cambies nada más.
```

```
En móvil, el botón del inicio debe verse sin hacer scroll en una pantalla de 390 × 844. Reduce el tamaño del titular sólo en móvil.
```

> Para corregir un texto pequeño, no gastes un mensaje: usa **Edit text inline** en la barra de la vista previa (100 ediciones gratis que se renuevan a las 24 h).

## 4 · Diagnóstico barato (modo Chat, no toca el código)

```
No cambies nada. Explícame por qué [describe el fallo] y propón el cambio mínimo para arreglarlo, indicando qué archivos tocarías.
```

## 5 · Conectar el formulario a la tabla que ya existe

```
Conecta el formulario de /contacto al proyecto de Supabase conectado.
La tabla public.solicitudes YA EXISTE: no crees tablas ni migraciones.
Al enviar: valida en el navegador (nombre 2-80 caracteres, email válido, consentimiento marcado) e inserta una fila con supabase.from('solicitudes').insert({...}) SIN .select(), porque el público no tiene permiso de lectura.
Valores exactos: servicio en 'valoracion' | 'plan' | 'puesto'; preferencia en 'mananas' | 'tardes' | 'indiferente'; consentimiento true; origen = utm_source/utm_medium/utm_campaign de la URL o document.referrer o 'directo' (máx. 200 caracteres).
Añade un campo trampa oculto «web» (anti-spam): si viene relleno, no insertes y muestra éxito.
Mientras envía, desactiva el botón y pon «Enviando…». Si va bien: «Solicitud recibida. Te escribimos en 24 horas laborables.» y limpia el formulario. Si falla: mensaje de error claro con un email alternativo [PENDIENTE: email].
Usa sólo la clave publishable. No muestres errores técnicos al usuario; regístralos en la consola.
```

## 6 · SEO técnico

```
Añade SEO a todas las rutas sin cambiar el diseño:
- <title> y meta description únicos por ruta, con estos textos: [pega la columna Title y Description de la hoja Sitemap-SEO].
- Open Graph y Twitter Card con og:image /og-pausa.png (1200 × 630).
- canonical con https://pausa-fisio.com + ruta.
- public/robots.txt y public/sitemap.xml con todas las rutas públicas (sin /privacidad ni /aviso-legal en el sitemap, y con noindex en ellas).
- Datos estructurados JSON-LD de tipo MedicalBusiness en el inicio.
- Un único h1 por página. Comprueba que las imágenes tienen alt, width y height.
```

## 7 · Analítica sin cookies (Umami)

```
Añade en index.html, dentro de <head>, este script de Umami tal cual:
<script defer src="https://cloud.umami.is/script.js" data-website-id="[TU-WEBSITE-ID]"></script>
Después, cuando la inserción del formulario termine bien, llama a window.umami?.track('solicitud_enviada', { servicio }).
En el botón del inicio añade data-umami-event="cta_hero". No añadas cookies ni banners.
```

## 8 · Páginas legales

```
Crea /privacidad y /aviso-legal con estos textos (son plantillas orientativas; deja los [PENDIENTE] visibles): [pega el contenido de privacidad.html y aviso-legal.html de la plantilla web].
Añade noindex a las dos. Enlázalas desde el pie y desde la casilla del formulario.
```

## 9 · Revisión final de seguridad (modo Chat)

```
No cambies nada. Revisa el proyecto y dime:
1) si aparece en algún archivo una clave que empiece por sb_secret_ o un JWT service_role;
2) si el código lee la tabla solicitudes desde el navegador;
3) si algún texto contiene cifras, testimonios o titulaciones que no estén en las instrucciones del proyecto;
4) qué campos del formulario no tienen etiqueta accesible.
Responde con una lista de hallazgos y el archivo de cada uno.
```

---

### Lo que ahorra créditos

- Modo Plan antes del primer Build: corriges el plan, no el código.
- Modo Chat para preguntar y diagnosticar: no toca el código y cuesta una fracción de crédito.
- Un cambio por mensaje, diciendo qué no debe cambiar.
- Si un cambio rompe algo, **History → Revert to this version** en vez de pedir arreglos encadenados.
- Textos pequeños con Edit text inline.
