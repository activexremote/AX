# Plantillas de mensajes y políticas · Chatbot de IA para Messenger

45 MIN CHALLENGE · ActiveXRemote. Caso de EJEMPLO inventado: «Mudanzas Marea». Sustituye nombre, horario, enlaces y datos.
Reglas de estilo: tuteo, sin emojis, máximo 3 frases, una sola pregunta, botones con verbos.

## Mensajes

**Bienvenida (primer contacto)**
Hola, {{first_name}}. Soy Marea, el asistente con IA de Mudanzas Marea. Te ayudo con precios orientativos, presupuestos y dudas, a cualquier hora; si prefieres a una persona, pulsa el botón.
[Pedir presupuesto] [Preguntas frecuentes] [Hablar con una persona]

**Fuera de horario (cuando escala de noche o en festivo)**
Ahora la oficina está cerrada. Una persona del equipo te contesta por aquí en la próxima franja: lunes a viernes de 9:00 a 19:00 y sábados de 9:00 a 14:00. Mientras, puedo resolverte dudas o prepararte el presupuesto.

**Paso a persona**
Te paso con una persona del equipo, que ya tiene el resumen de lo que me has contado: no tendrás que repetirlo. Te contesta por aquí {{horario}}.

**Confirmación de presupuesto**
Listo, {{first_name}}: tenemos tu mudanza de {{lead_origen}} a {{lead_destino}} para el {{lead_fecha}}. Te enviamos el presupuesto cerrado en 24 horas laborables a {{email}}. ¿Quieres que te llamemos para una videovisita de 15 minutos?
[Sí, llamadme] [No hace falta]

**Recordatorio de 23 h (sólo si el formulario quedó a medias; uno solo)**
Hola, {{first_name}}: ayer empezaste tu presupuesto de mudanza y faltan dos datos. ¿Lo terminamos ahora? Son 30 segundos.
[Terminar presupuesto] [Ya no lo necesito]

**Error técnico**
Ahora mismo no puedo responder bien. Se lo paso a una persona del equipo y te contesta en horario de oficina.

**Dato sensible**
Por seguridad, no envíes DNI, tarjetas ni números de cuenta por este chat. Te paso con una persona del equipo, que te indicará cómo hacerlo de forma segura.

**Fuera de ámbito**
Sólo puedo ayudarte con mudanzas, guardamuebles y nuestros servicios. ¿Te preparo un presupuesto o tienes alguna duda sobre tu mudanza?

**Cierre de una conversación humana**
Gracias por tu paciencia, {{first_name}}. Si necesitas algo más, escribe por aquí: te atiende Marea, nuestro asistente con IA, y una persona cuando haga falta.

## Aviso de IA (Reglamento europeo de IA, art. 50, y transparencia)

Di que es una IA en la bienvenida y en el nombre del asistente («Marea, el asistente con IA»). No imites a una persona ni uses fotos de personas reales como avatar del bot. Información, no asesoramiento legal: confírmalo con un profesional.

## Consentimiento antes de guardar datos (texto del formulario)

Para prepararte el presupuesto guardamos tu nombre, teléfono, email y los datos de la mudanza. Responsable: Mudanzas Marea (ejemplo). Finalidad: enviarte el presupuesto y contactarte sobre él. No los cedemos a terceros salvo encargados (Meta, Manychat, OpenAI, Google) que nos dan el servicio. Puedes ejercer tus derechos en privacidad@mudanzasmarea.example. Más info: [enlace a tu política]. ¿Aceptas?
[Acepto] [No, gracias]

## Política de privacidad: lo que debe añadir tu web (orientativo)

- Canal: Facebook Messenger, gestionado con Manychat; respuestas automáticas generadas con IA (OpenAI) y registro en Google Sheets mediante n8n.
- Datos: nombre de perfil, mensajes, teléfono, email y datos de la mudanza que la persona facilita.
- Finalidad y base: atender la consulta (medidas precontractuales) y enviar el presupuesto (consentimiento recogido en el chat).
- Encargados del tratamiento y transferencias internacionales: Meta, Manychat, OpenAI, Google y n8n (o tu servidor). Revisa sus acuerdos de tratamiento de datos (DPA) y las garantías de transferencia.
- Conservación: ver política de retención.
- Derechos: acceso, rectificación, supresión, oposición, limitación y portabilidad; reclamación ante la AEPD.
Esto es una plantilla informativa, no asesoramiento legal: revísala con un profesional.

## Política de escalado

1. El bot escala siempre en: petición de persona, reclamaciones, daños, cobros discutidos, urgencias (< 72 h), cambios de reservas, datos sensibles, temas legales y cuando no tiene respuesta en la base.
2. El equipo responde: prioridad alta en 2 horas laborables; normal en el mismo día laborable.
3. Mientras una persona atiende, el bot no responde (ia_estado = humano).
4. Más allá de 24 h desde el último mensaje de la persona, sólo responde una persona (HUMAN_AGENT, hasta 7 días) y sólo para atender su consulta, nunca para promocionar.
5. Al cerrar, se vuelve a bot y se revisa si la duda debe entrar en la base.

## Política de retención de datos

| Dato | Dónde | Plazo | Cómo se borra |
|---|---|---|---|
| Registro de turnos (mensaje recortado a 300 caracteres) | Sheets › Registro | 12 meses | Filtro por fecha y borrar filas cada mes |
| Leads sin contratar | Sheets › Leads | 12 meses desde el alta | Igual |
| Clientes | Tu sistema de facturación | Lo que exija la normativa | Fuera del chatbot |
| Ejecuciones de n8n | n8n | 30 días (ajústalo en Settings) | Poda automática |
| Contactos de Manychat | Manychat | Mientras haya relación; borra a petición | Contacto › Delete |
| Datos sensibles enviados por error | Ninguno | No se registran | El flujo los omite |

## Ventana de 24 horas: qué puedes enviar

| Momento | Bot | Persona |
|---|---|---|
| Menos de 24 h desde su último mensaje | Cualquier mensaje útil | Cualquier mensaje |
| Entre 24 h y 7 días | Nada | Sólo para atender su consulta (HUMAN_AGENT) |
| Más de 7 días | Nada | Nada, salvo que vuelva a escribir |
| Avisos posteriores | Sólo con notificaciones recurrentes aceptadas antes (disponibilidad según región) | — |
