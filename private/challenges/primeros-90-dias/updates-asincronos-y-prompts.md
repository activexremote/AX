# Updates asíncronos, normas y prompts · Tus primeros 90 días en remoto

45 MIN CHALLENGE · PRO · ActiveXRemote. Caso de ejemplo inventado: Sam Ortega, analista de producto en la empresa ficticia Fjord Analytics.

## 1. El formato

```
Update semanal · [tu nombre] · semana [n] ([fechas])

Hecho
• [resultado, no actividad: «X listo, sirve para Y»]
• [máximo 3 puntos]

Siguiente
• [lo que harás la semana que viene, con día si lo tiene]

Bloqueos
• [qué te frena y desde cuándo; «ninguno» también vale]

Pido
• @[persona]: [qué necesitas] antes del [día]
```

Reglas:
- **Hecho = resultados, no actividad.** «He tenido 7 reuniones» no dice nada; «7 de 10 conversaciones; los 3 dolores que más se repiten están en Notion» sí.
- **Cada «Pido» con persona, qué y antes de cuándo.** Así se resuelve en el hilo, sin reunión.
- **Bloqueos con fecha de inicio.** Si dura más de 5 días laborables, súbelo al principio.
- **≤ 150 palabras.** El viernes antes de las 15:00 de tu equipo, en el canal (no por privado).

## 2. Tres ejemplos (caso inventado)

### Semana 1 (11–15 ene)
```
Hecho
• Accesos listos (Notion, Slack, BI). Plan 30-60-90 enviado a Ingrid para corregir.
• 3 de 10 conversaciones de escucha.

Siguiente
• 7 conversaciones más. Martes: 1:1 con Ingrid para cerrar el plan.

Bloqueos
• Ninguno.

Pido
• @Ingrid: comentarios al plan antes del martes.
```

### Semana 2 (18–22 ene)
```
Hecho
• 7 de 10 conversaciones de escucha. Resumen en Notion: los 3 dolores que más se repiten.
• Mapa de métricas de activación: 14 métricas, 3 con definición distinta en Producto y en CS.

Siguiente
• Cerrar las conversaciones con Ben y Aiko.
• Jueves: propuesta de una única definición de «cuenta activada».

Bloqueos
• Sin acceso de lectura al warehouse de producción (ticket DATA-412, desde el lunes).

Pido
• @Priya: acceso de lectura antes del miércoles.
• @Ingrid: 15 min el jueves para validar la definición.
```

### Semana 6 (15–19 feb)
```
Hecho
• Demo de 4 min en Loom sobre la nueva definición: 11 visualizaciones, decisión tomada en el hilo.
• Análisis de abandono: el 60 % del trabajo; la caída está en el paso de integración.

Siguiente
• Viernes 26: análisis completo con 3 recomendaciones.

Bloqueos
• Ninguno.

Pido
• @Tomás: 3 clientes que hayan abandonado en la integración, para entrevistar, antes del miércoles.
```

## 3. Normas de Slack (o Teams, o Google Chat)

1. **Un tema, un hilo.** El primer mensaje lleva todo el contexto. Nada de «Hola» + «¿tienes un momento?» por separado.
2. **Programa para el horario de quien lo lee.** Flecha junto a Enviar › Programar mensaje. Un mensaje a Bangalore a las 18:00 de Madrid le llega a las 22:30: prográmalo para las 9:00 de Madrid (13:30 allí).
3. **El update, en el canal.** Que lo vea quien tiene que verlo.
4. **Estado con borrado automático.** Tu foto › Actualizar tu estado › «Foco hasta las 11:00» › Borrar después de › hoy a las 11:00.
5. **Horario de notificaciones = tu jornada.** Preferencias › Notificaciones › Horario de notificaciones.
6. **Lo urgente se marca.** Mención + «urgente» en el primer mensaje, y sólo si lo es.

## 4. Guion de una demo en Loom (≤ 5 minutos)

| Tramo | Duración | Qué dices |
|---|---|---|
| Resultado | 15 s | «Os propongo una única definición de cuenta activada.» |
| Contexto | 30 s | Por qué importa y qué pasaba antes. |
| Demo | 2–3 min | Enseña sólo lo necesario para decidir. |
| Decide / pido | 30 s | «Ingrid y Tomás: ¿os vale? Respuesta en el hilo antes del martes.» |

- Graba en Pantalla y cámara. Recorta el principio. Título con la decisión y la duración: «Demo: definición de cuenta activada · 4 min».
- **Escribe 3 líneas encima del enlace** con qué se ve, qué se decide y qué pides: mucha gente no le dará al play.
- El plan gratuito de Loom (Starter) graba hasta 5 minutos por vídeo y 25 vídeos por persona.

## 5. Política de IA: comprobación antes de usarla

- [ ] He leído la política de IA de mi empresa.
- [ ] Uso la herramienta y la cuenta que aprueba (si es una cuenta de empresa, mejor).
- [ ] No pego datos de clientes, datos personales ni documentos marcados como confidenciales.
- [ ] Reviso cada cifra y cada nombre antes de enviar.
- [ ] Si la política lo pide, indico que el texto se redactó con ayuda de IA.

## 6. Instrucciones del proyecto de Claude (o de tu asistente aprobado)

```
Eres mi editor de updates semanales en el trabajo. Escribes en español de España (o en inglés si te lo pido), con frases cortas, sin emojis y sin adornos.

CONTEXTO
- Soy [rol] en [empresa]. Mi manager es [nombre]. Mis prioridades de este trimestre: [1], [2], [3].
- Formato fijo: Hecho / Siguiente / Bloqueos / Pido. Máximo 150 palabras.

REGLAS
1. «Hecho» habla de resultados, no de actividad. Si sólo te doy actividad, pregúntame qué resultado tuvo.
2. Nunca inventes cifras, nombres ni logros. Si falta un dato, escribe [CORCHETES].
3. Cada «Pido» lleva persona, qué y antes de cuándo.
4. Si un bloqueo dura más de 5 días laborables, súbelo al principio.
5. Al final, dime en una línea qué punto debería ir también a mi impact log.
6. No incluyas datos de clientes, datos personales ni nada marcado como confidencial: si los veo en mis notas, avísame.
```

## 7. Prompts

### 7.1 Update semanal
```
Aquí van mis notas sueltas de la semana [n]. Conviértelas en mi update con el formato del proyecto:

[pega tus notas: tareas, reuniones, mensajes, lo que te frenó]

Después, dame una versión de 2 líneas para el canal del equipo.
```

### 7.2 Preparar el 1:1 con tu manager
```
Mañana tengo 1:1 con [manager]. Te pego mis 4 últimos updates y mi plan 30-60-90. Prepárame: 3 cosas que quiero contar (resultados), 2 decisiones que necesito, 1 pregunta sobre prioridades y 1 cosa que debería pedir como feedback. Máximo 120 palabras.
```

### 7.3 Revisión de los 90 días
```
Te pego mi impact log (filas con fecha, qué hice, resultado, quién se benefició y competencia) y mi plan 30-60-90. Escribe mi autoevaluación de 90 días en 5 apartados (uno por competencia), con 2–3 logros cada uno, citando el resultado antes → después. Sin inventar nada que no esté en el log. Termina con 3 objetivos para los próximos 90 días.
```

### 7.4 Traducir el update al inglés
```
Traduce este update al inglés profesional, natural para un equipo internacional, sin cambiar cifras, nombres ni fechas. Mantén el formato Done / Next / Blockers / Asks.

[pega el update]
```

### 7.5 Manual de mí en 10 minutos
```
Hazme 10 preguntas, de una en una, para escribir mi «manual de mí» (horario y huso, foco, canales, urgente, feedback, lo que valoro, puntos ciegos, lo que aún no sé, algo sobre mí). Al final, júntalo en una página de menos de 200 palabras con mis palabras.
```
