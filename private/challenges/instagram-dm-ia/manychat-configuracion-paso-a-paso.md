# Configuración de Manychat paso a paso · Asistente de IA para los DM de Instagram

Caso de EJEMPLO inventado: «Raíz Tostadores». Sustituye nombres, palabras clave y textos por los tuyos.
Comprobado el 4 de diciembre de 2026. Los menús de Manychat cambian a menudo: si un nombre no coincide, búscalo en la ayuda (help.manychat.com).
Nivel: intermedio. Cada paso dice dónde pulsar.

## 0. Antes de empezar
- Instagram profesional (empresa o creador) y en la app: Configuración › Mensajes y respuestas a historias › Herramientas conectadas › «Permitir acceso a los mensajes» activado.
- Manychat › conecta Instagram. Sólo puedes conectar una cuenta de Instagram por cuenta de Manychat.
- Plan Pro (prueba de 14 días): External Request, API, integraciones y la IA de Manychat sólo están en Pro o superior.
- Una cuenta de Instagram de PRUEBAS (no la del negocio) para probar como si fueras clienta.

## 1. Campos personalizados (Settings › Fields › + New User Field)
| Campo | Tipo | Quién lo escribe | Para qué |
|---|---|---|---|
| ia_respuesta | Text | Make (módulo 11) | El texto que verá la persona |
| ia_intencion | Text | Make | faq, recomendacion, lead_empresa, pedido, queja, humano, fuera_de_tema, manipulacion |
| ia_historial | Text | Make | Los últimos mensajes, recortados a 1.500 caracteres |
| ia_origen | Text | Tus disparadores | reel_cafe, historia_oficina, ice_breaker, dm |
| lead_score | Number | Make | 0–100 |
| lead_estado | Text | Make | A, B o C |
| ia_escalar | True/False | Make | true = pasa a una persona |

## 2. Clave de API de Manychat
Settings › API › Generate your API Key. Cópiala UNA vez en Make › Credentials/Keychain (tipo API key, cabecera «Authorization», valor «Bearer » + clave).
Nunca la pegues en un flujo, en el prompt ni en Google Sheets. Si se filtra, genera otra (la anterior deja de valer).

## 3. Flujo «Responder IA» (el que lanza Make)
Automation › + New Automation › nombre «Responder IA» › sin disparador.
1. Instagram › Send Message › texto: {{ia_respuesta}}
2. Condition › ia_escalar is true
   - NO: fin (la conversación sigue con la IA).
   - SÍ:
     a. Send Message: «¡Gracias! Te paso con Dani, del equipo, que te escribe hoy (de lunes a viernes, de 9:00 a 18:00) con una propuesta.»
     b. Action › Pause Automations (24 horas).
     c. Action › Assign Conversation › a la persona responsable (o a un equipo).
     d. Action › Notify Admins › «Lead {{lead_estado}} · {{lead_score}} puntos · {{first_name}}».
     e. Action › Mark conversation as Open (para que aparezca en el Live Chat).
3. Copia el ID del flujo: abre el flujo › tres puntos › Copy Flow ID (o mira la URL: el valor que empieza por «content»). Pégalo en el módulo 12 de Make (flow_ns).

## 4. Flujo «Respaldo» (si OpenAI falla)
Automation › + New Automation › «Respaldo» › Send Message: «Dame un momento: te responde una persona del equipo en breve. Gracias por la paciencia.» › Pause Automations › Assign Conversation › Notify Admins.
Copia su ID en el módulo 13 de Make.

## 5. La puerta principal: Default Reply con External Request
Automation › Default Reply (Instagram) › Edit › añade un paso Actions › External Request:
- Request type: POST
- Request URL: la dirección del webhook de Make (módulo 1)
- Headers: Content-Type = application/json
- Body (JSON):
```
{
  "contacto_id": "{{user_id}}",
  "nombre": "{{first_name}}",
  "usuario_ig": "{{ig_username}}",
  "mensaje": "{{last_input_text}}",
  "historial": "{{ia_historial}}",
  "origen": "{{ia_origen}}",
  "lead_estado": "{{lead_estado}}"
}
```
- Pulsa «Test the request» con tu contacto de pruebas: debe devolver 200 y {"ok": true} en menos de un segundo.
- No añadas mensajes después del External Request: la respuesta llega sola cuando Make lanza «Responder IA».
- Limitación conocida: Manychat espera 10 segundos como mucho; por eso Make responde 200 antes de llamar a la IA.

## 6. Comentario con palabra clave ➝ DM (reel)
Automation › + New Automation › Trigger «User comments on your Post or Reel»:
- Elige el reel concreto (o «any post» con cuidado) y palabras clave: CAFÉ, CAFE, café.
- Reply to comments publicly: activa y pon 3 variantes:
  - ¡Te lo mando por mensaje privado!
  - Hecho, revisa tus mensajes.
  - ¡Va! Te escribo por privado.
- Opening DM (respuesta privada: Meta permite UN mensaje por comentario, hasta 7 días después):
```
¡Hola, {{first_name}}! Soy Raíz, el asistente automático de Raíz Tostadores. Te paso la guía de molienda que pediste en el reel.
¿Te ayudo a elegir café para tu cafetera? Pulsa el botón y te recomiendo uno en un minuto.
[Botón: Sí, recomiéndame]
```
- El botón «Sí, recomiéndame» › Actions: Set Field ia_origen = reel_cafe › luego External Request igual que en el punto 5 (o «Start another automation» › Default Reply).
- Por qué el botón: hasta que la persona responde, sólo puedes mandar ese mensaje. Al pulsar, responde y se abre la ventana de 24 horas.
- Opcional: «Ask to follow» desactivado. Pedir seguir a cambio del recurso enfada y no mejora los leads.

## 7. Respuesta a historias
Automation › + New Automation › Trigger «User replies to your Story» › palabra clave OFICINA (y «oficina»):
- Set Field ia_origen = historia_oficina › External Request (punto 5).
- Publica la historia con el texto: «¿Café para tu oficina? Responde OFICINA y te preparo una propuesta».

## 8. Ice breakers (preguntas frecuentes del chat)
Settings › Instagram › Ice Breakers (en algunos paneles, «Conversation Starters»). Máximo 4 preguntas; no se ven en el escritorio.
1. ¿Qué café me recomiendas para mi cafetera?
2. ¿Cuánto tarda el envío y cuánto cuesta?
3. Quiero café para mi oficina o cafetería
4. ¿Cómo funciona la suscripción?
Cada una › Set Field ia_origen = ice_breaker › External Request (punto 5).

## 9. Palabras clave que van antes que la IA
Automation › + New Automation › Trigger «User sends a message» (Keywords), con prioridad sobre la Default Reply:
- «persona», «humano», «agente» ➝ rama de paso a persona del flujo «Responder IA» (sin pasar por la IA: más rápido y más barato).
- «BORRAR MIS DATOS» ➝ Clear Field en los 7 campos › External Request a un segundo webhook de Make que borra sus filas en Conversaciones y Leads (filtrando por Contacto ID) › mensaje: «Hecho: hemos borrado tus datos de esta conversación y de nuestras hojas. Si vuelves a escribir, empezamos de cero.».

## 10. Live Chat: cómo atiende la persona
- Responde SIEMPRE desde Manychat › Live Chat. Si contestas desde la app de Instagram, Manychat no lo detecta y la IA puede hablar encima.
- Settings › Live Chat: activa la pausa de automatizaciones al responder un agente.
- Hasta 24 h después del último mensaje de la persona: mensajes normales.
- Entre 24 h y 7 días: sólo mensajes escritos a mano desde el Live Chat, que Manychat envía con la etiqueta Human Agent. Nada automático.
- Al terminar: Close conversation y, si quieres que vuelva la IA, Resume Automations.

## 11. Fuera de horario (opcional)
En «Responder IA», antes de la rama de paso a persona: Condition «Current time» fuera de 9:00–18:00 o fin de semana ➝ mensaje:
«Ahora el equipo está fuera de horario (lunes a viernes, de 9:00 a 18:00). El asistente te sigue ayudando y una persona te escribe el siguiente día laborable.»

## 12. Prueba
Desde la cuenta de pruebas: comenta CAFÉ en el reel, pulsa el botón, pide una recomendación, di «somos 25 en la oficina» y sigue hasta dar un email, y escribe «persona». Mira en Contacts que los campos cambian y en Live Chat la conversación asignada.
