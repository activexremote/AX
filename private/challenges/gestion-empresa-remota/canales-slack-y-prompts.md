# Canales de Slack, recordatorios y prompts · Ruta Norte

> EJEMPLO ficticio: Ruta Norte es una agencia inventada. Personas, cifras y objetivos son ilustrativos.

## 1. Canales (nombre · descripción para pegar en «Acerca de»)

| Canal | Descripción |
|---|---|
| #anuncios | Avisos importantes de dirección. Solo publica dirección; se responde en hilo. |
| #general | El día a día del equipo. Fijado: enlace a Ruta Norte OS (Notion). |
| #urgente | Solo clientes en viaje con un problema real. Guardia rotativa: respuesta en 30 min. |
| #proy-islandia | Viaje Islandia 2027. Se archiva al cerrar el proyecto. |
| #proy-japon | Japón primavera 2027. Se archiva al cerrar el proyecto. |
| #ops-proveedores | Operación recurrente con hoteles, guías y transporte. |
| #ayuda | Preguntas para cualquiera. Si se repite, va al manual. |
| #decisiones | Avisos automáticos desde Notion. No se escribe a mano. |
| #cafe | Lo que no es trabajo. |

Regla: máximo 10 canales activos con 6 personas. Prefijos `proy-` y `ops-` para que se ordenen solos.

## 2. Recordatorios

```
/remind #general "Check-in semanal: responde EN EL HILO con 1) lo hecho 2) lo próximo 3) lo que te bloquea. Si es largo, un Loom." every Monday at 9:00
/remind #general "Agenda de la semanal: añade tus temas en Notion antes de las 18:00 (Madrid)." every Monday at 15:00
/remind #general "Demo del viernes: un Loom de 3 min con lo que has terminado." every Friday at 12:00
/remind list
```

## 3. Plantillas de mensaje

**Check-in (respuesta en el hilo)**
```
Lo hecho: propuesta Islandia enviada (Ortega) · plantilla de 48 h terminada
Lo próximo: itinerario Japón v2 · seguimiento de 3 propuestas
Me bloquea: necesito precio del ryokan de Kioto (@Duarte, antes del miércoles)
```

**Traspaso de guardia de #urgente (viernes)**
```
Traspaso de guardia → @Mariana
Clientes en viaje: Ortega (Islandia, 14–24 ene.), Sato (Tokio, 18–27 ene.)
Abierto: traslado aeropuerto Keflavík sin confirmar (proveedor avisado)
Teléfonos y reservas: Notion › Operaciones › Viajes en curso
```

**Aviso de ausencia**
```
Estaré fuera del 3 al 7 de febrero. Me cubre @Andrés en propuestas.
Lo urgente: #urgente. Vuelvo el lunes 10.
```

## 4. Prompts

**Mapa del sistema** (pega la pestaña «Equipo» de la hoja)
```
Actúa como consultor de operaciones de empresas 100 % remotas.
Con mi equipo y cómo trabajamos hoy, dame en tablas: 1) el mapa (pieza, herramienta, dueño, regla),
2) los 5 agujeros más probables y cómo los tapa cada pieza, 3) qué reunión puedo pasar a asíncrona.
Solo con Notion, Slack, Loom y Zapier.
```

**Resumen semanal del hilo de check-in** (pega las respuestas del hilo)
```
Resume este hilo de check-in en: 1) bloqueos con la persona que puede desbloquear cada uno,
2) riesgos para los objetivos del trimestre (O1, O2, O3), 3) temas que merecen la reunión del martes (máx. 3).
No inventes nada que no esté en el hilo.
```

**Acta a partir de la transcripción** (pega la transcripción de la reunión)
```
Convierte esta transcripción en un acta con: decisiones (título con verbo, quién decide, por qué),
acciones (tarea, responsable único, fecha) y temas abiertos. Formato de tabla, para pegar en Notion.
Si una acción no tiene responsable o fecha, márcala con (falta).
```

**Pregunta repetida → página del manual**
```
Estas son 5 preguntas que se repiten en #ayuda y sus respuestas. Escribe una página del manual
«Cómo trabajamos» con un título que empiece por verbo, pasos numerados y un ejemplo.
```
