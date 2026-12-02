# Nexo · Emails y fórmulas de Make

ActiveXRemote · 45 MIN CHALLENGE · Crea tu primer sistema de ventas automatizado
Caso de ejemplo ficticio («Nexo Operaciones»). Cambia los textos entre corchetes y los nombres por los tuyos.
Comprobado el 2 de diciembre de 2026.

---

## 0. Variables que usan los emails

| En el email | De dónde sale en Make |
|---|---|
| `{{nombre}}` | `{{get(map(1.values; "value"; "name"; "firstname"); 1)}}` del módulo 1 (Watch Submissions for a Form) |
| `{{dolor}}` | `{{get(map(1.values; "value"; "name"; "dolor_principal"); 1)}}` |
| `{{enlace_reserva}}` | el enlace de la sección 2, montado después del módulo 5 |
| `{{score}}` · `{{temperatura}}` | variables del módulo 3 |

> Truco: el módulo «Watch Submissions for a Form» devuelve los campos como una lista `values[]` de pares nombre/valor. `map()` filtra por el nombre interno del campo y `get(…; 1)` coge el primero. Así no dependes del orden de los campos del formulario.

---

## 1. Emails

### 1A · Bienvenida · lead CALIENTE (score ≥ 60) — se envía en el siguiente ciclo de Make

Asunto: {{nombre}}, tu diagnóstico de operaciones (30 min)

Hola, {{nombre}}:

Gracias por escribirnos. Me contabas que lo que más tiempo os quita ahora mismo es: «{{dolor}}».

Es justo el tipo de cosa que vemos en un diagnóstico: en 30 minutos revisamos cómo trabajáis y te digo las dos o tres cosas que yo cambiaría primero. Sin compromiso.

Elige el hueco que mejor te vaya (tus datos ya están rellenados): {{enlace_reserva}}

Un saludo,
Lucía Ferrer · Nexo Operaciones
[web] · [teléfono]

—
Te escribo porque has pedido el diagnóstico en nuestro formulario. Si no quieres que te volvamos a escribir sobre esto, responde «baja» y no lo haremos.

### 1B · Bienvenida · lead TEMPLADO (35–59)

Asunto: Tu diagnóstico de operaciones, aquí

Hola, {{nombre}}:

Gracias por contarnos lo de «{{dolor}}». Antes de vernos, te dejo una guía corta con los cinco cuellos de botella que más vemos en agencias de vuestro tamaño: [enlace a la guía].

Si después de leerla te apetece verlo con tu caso, aquí tienes 30 minutos conmigo: {{enlace_reserva}}

Un saludo,
Lucía · Nexo Operaciones

—
Te escribo porque has pedido el diagnóstico en nuestro formulario. Responde «baja» y no te volveremos a escribir sobre esto.

### 1C · Lead FRÍO (< 35): recurso, sin llamada

Asunto: La guía que pediste

Hola, {{nombre}}:

Gracias por escribirnos. Por lo que nos cuentas, ahora mismo te será más útil esto que una llamada: [enlace a la guía / plantilla gratuita].

Si dentro de unos meses el equipo crece y quieres que lo miremos juntos, responde a este correo y te paso un hueco.

Lucía · Nexo Operaciones

### 1D · Recordatorio día 3 (escenario 03, una sola vez)

Asunto: ¿Lo dejamos para otra semana?

Hola, {{nombre}}:

Te escribí hace unos días con el enlace para el diagnóstico. Por si se perdió entre correos, aquí lo tienes otra vez: {{enlace_reserva}}

Si ahora no es buen momento, no pasa nada: respóndeme «más adelante» y te escribo dentro de un mes. Y si ya no te interesa, responde «no», y lo cierro.

Lucía

### 1E · Aviso interno a Lucía (sólo leads calientes)

Asunto: [CALIENTE] {{empresa}} · {{score}} pts

{{nombre}} · {{email}} · {{empresa}}
Tamaño: {{tamano}} · Presupuesto: {{presupuesto}} · Urgencia: {{urgencia}}
Dolor: «{{dolor}}»
Negocio en HubSpot: https://app.hubspot.com/contacts/[ID-de-tu-cuenta]/record/0-3/{{5.id}}

> Pon un filtro en Gmail para la etiqueta «[CALIENTE]» con notificación en el móvil: te enteras en minutos.

---

## 2. Escenario 01 · Entrada de leads — módulos «Tools › Set multiple variables»

| Variable | Valor (pégalo tal cual en Make) |
|---|---|
| `tamano` | `{{get(map(1.values; "value"; "name"; "tamano_equipo"); 1)}}` |
| `presupuesto` | `{{get(map(1.values; "value"; "name"; "presupuesto_mensual"); 1)}}` |
| `urgencia` | `{{get(map(1.values; "value"; "name"; "urgencia"); 1)}}` |
| `score` | `{{switch(tamano; "1-2"; 5; "3-5"; 25; "6-15"; 40; "16-50"; 30; 10) + switch(presupuesto; "500-1500"; 20; "1500-3000"; 35; ">3000"; 40; 0) + switch(urgencia; "Este mes"; 20; "Este trimestre"; 10; 0)}}` |
| `temperatura` | `{{if(score >= 60; "Caliente"; if(score >= 35; "Templado"; "Frío"))}}` |
| `importe` | `{{switch(presupuesto; "<500"; 900; "500-1500"; 2400; "1500-3000"; 5400; ">3000"; 9000; 900)}}` |

> En Make, las variables del mismo módulo no se ven entre sí. Pon `tamano`, `presupuesto` y `urgencia` en un primer «Set multiple variables» (módulo 2) y `score`, `temperatura` e `importe` en un segundo (módulo 3), mapeando las del primero desde el panel.

### Enlace de reserva con datos rellenados (después del módulo «Create a Deal», el nº 5)

```
https://cal.com/nexoops/diagnostico?name={{encodeURL(nombre)}}&email={{encodeURL(email)}}&deal_id={{5.id}}
```

- `name` y `email` rellenan el formulario de reserva de Cal.com.
- `deal_id` rellena una pregunta de reserva con ese identificador (Cal.com › tipo de evento › Avanzado › Preguntas de reserva › Añadir: texto corto, identificador `deal_id`, oculta). Es lo que permite al escenario 02 saber qué negocio mover.
- `encodeURL()` es obligatorio: un `@` o un espacio sin codificar rompen el enlace.

### Filtros del router

| Ruta | Condición (Make › filtro) |
|---|---|
| A · Caliente | `temperatura` · Text operators: Equal to · `Caliente` |
| B · Templado | `temperatura` · Equal to · `Templado` |
| C · Frío | fallback route (marca «Yes» en «Fallback route») |

### Etapas de HubSpot (usa el ID interno, no el nombre)

| Etiqueta que ves | ID interno (pipeline por defecto) |
|---|---|
| Nuevo lead | `appointmentscheduled` |
| Enlace enviado | `qualifiedtobuy` |
| Reunión agendada | `presentationscheduled` |
| Propuesta enviada | `decisionmakerboughtin` |
| Negociación | `contractsent` |
| Ganado | `closedwon` |
| Perdido | `closedlost` |

> Al renombrar una etapa, HubSpot conserva su ID interno. Si creas un pipeline nuevo, los IDs serán números: cópialos en Ajustes › Objetos › Negocios › Pipelines › (etapa) › «Copiar ID interno».

---

## 3. Escenario 02 · Reservas — Cal.com → Make (webhook)

Cal.com › Ajustes › Desarrollador › Webhooks › Nuevo:
- URL del suscriptor: la del módulo «Webhooks › Custom webhook» de Make.
- Eventos: `Booking Created` y `Booking Cancelled`.
- Secreto: una cadena larga aleatoria. Cal.com la usa para firmar cada envío (cabecera `x-cal-signature-256`).

Ejemplo del cuerpo que llega (reducido; caso ficticio) — úsalo con «Redetermine data structure»:

```json
{
  "triggerEvent": "BOOKING_CREATED",
  "createdAt": "2026-12-02T09:14:05.000Z",
  "payload": {
    "title": "Diagnóstico de 30 min entre Lucía Ferrer y Carla Núñez",
    "startTime": "2026-12-04T09:30:00Z",
    "endTime": "2026-12-04T10:00:00Z",
    "attendees": [{ "name": "Carla Núñez", "email": "carla.nunez@example.com", "timeZone": "Europe/Madrid" }],
    "responses": {
      "name": { "label": "Tu nombre", "value": "Carla Núñez" },
      "email": { "label": "Email", "value": "carla.nunez@example.com" },
      "deal_id": { "label": "deal_id", "value": "18273645012" },
      "objetivo": { "label": "¿Qué te gustaría resolver en esta llamada?", "value": "Ordenar el onboarding de clientes" }
    },
    "uid": "bk_9x2mQe"
  }
}
```

> Este JSON es ilustrativo. Cal.com puede añadir campos o cambiar su orden: la estructura buena es la que Make aprende con tu reserva de prueba.

Router:
- Ruta 1 · `triggerEvent` = `BOOKING_CREATED` y `payload.responses.deal_id.value` existe → HubSpot «Update a Deal» (Deal ID = ese valor; Deal stage = `presentationscheduled`) → HubSpot «Create a Note» con fecha y respuesta.
- Ruta 2 · `triggerEvent` = `BOOKING_CANCELLED` → «Update a Deal» a `qualifiedtobuy` + nota «Canceló».
- Ruta 3 · sin `deal_id` (reservó desde la web) → email de aviso a Lucía para que mueva la tarjeta.

Fecha legible en la nota: `{{formatDate(1.payload.startTime; "dddd D [de] MMMM, HH:mm"; "Europe/Madrid")}}` (configura el idioma de Make en español para los nombres de días y meses).

---

## 4. Escenario 03 · Seguimiento día 3 (programado L–V 9:00)

HubSpot «Search for Deals» con tres filtros (AND):
1. `dealstage` · Equal to · `qualifiedtobuy`
2. Fecha de entrada en «Enlace enviado» (nombre interno habitual `hs_v2_date_entered_qualifiedtobuy`; compruébalo en Ajustes › Propiedades) · Less than · `{{addDays(now; -3)}}`
3. `seguimiento_d3` · Not equal to · `true`

Después: Iterator (si el módulo no itera solo) → contacto asociado («Get a Contact») → email 1D → «Update a Deal» con `seguimiento_d3 = true` → «Create a Note» «Recordatorio enviado {{formatDate(now; "DD/MM/YYYY")}}».

> `seguimiento_d3` es una propiedad de negocio tipo «Casilla de verificación única» que creas tú. Sin ella, el recordatorio saldría cada mañana.

> Con Make Free (2 escenarios activos), deja este escenario en pausa y añade al 01 un módulo HubSpot «Create an Engagement» (tarea) con vencimiento a 3 días: el recordatorio lo envías tú.

---

## 5. RGPD y LSSI en una tabla (orientativo; confírmalo con un profesional)

| Email | Base que se suele usar | Qué tiene que llevar |
|---|---|---|
| Bienvenida y recordatorio | Respuesta a una solicitud de la persona (medidas precontractuales) | Quién escribe, por qué y cómo pedir que paremos |
| Newsletter / promociones | Consentimiento expreso: casilla SIN marcar | Baja en un clic en cada envío |
| Aviso interno | Interés legítimo / gestión interna | — |

Formulario: enlace a la política de privacidad, casilla de comunicaciones comerciales sin marcar y sólo los campos que usas. Fuente: guías de la Agencia Española de Protección de Datos (https://www.aepd.es).
