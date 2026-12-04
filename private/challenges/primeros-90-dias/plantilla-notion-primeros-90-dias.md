# Mis primeros 90 días

> Plantilla del 45 MIN CHALLENGE «Tus primeros 90 días en remoto» (ActiveXRemote). Caso de ejemplo inventado: Sam Ortega, Fjord Analytics. Sustituye lo que está entre [corchetes].

**Inicio:** [11/01/2027] · **Manager:** [nombre] · **Huso:** [Madrid, UTC+1] · **Hitos:** fin de las semanas 4, 8 y 13

---

## 1. Primer 1:1 y conversaciones de escucha

### Primer 1:1 con tu manager (30 min)
1. ¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?
2. ¿Cuáles son las 3 prioridades del equipo este trimestre, en orden?
3. ¿Qué decisiones puedo tomar sin preguntarte y cuáles no?
4. ¿Cómo prefieres que te cuente avances: update escrito, 1:1, canal?
5. ¿Qué ha salido mal antes con personas nuevas en este puesto?

**Respuestas literales:**
- 1.
- 2.
- 3.

### Conversaciones de escucha (20 min, en las 2 primeras semanas)
1. ¿Qué tendría que conseguir en 90 días para que te ayude de verdad?
2. ¿Qué es lo que nadie me va a contar y debería saber?
3. ¿Con quién más debería hablar?

| Persona | Fecha | Lo que más le preocupa | Me recomienda hablar con |
|---|---|---|---|
| | | | |

## 2. Plan 30-60-90

### Aprender · hasta el fin de la semana 4
- [ ] 10 conversaciones de escucha con las 3 preguntas
- [ ] Mapa de métricas de activación documentado
- [ ] Manual de mí publicado y update cada viernes
- Victoria rápida: Una única definición de «cuenta activada»

### Contribuir · hasta el fin de la semana 8
- [ ] Análisis de abandono en el onboarding con 3 recomendaciones
- [ ] Demo de 4 minutos en Loom para el equipo
- [ ] 2 objetivos medibles acordados con Ingrid
- Victoria rápida: Entregable propio, con fecha y con dueño

### Liderar · hasta el fin de la semana 13
- [ ] Experimento A/B del onboarding lanzado con producto
- [ ] Panel semanal de activación que usan otros equipos
- [ ] Revisión de 90 días con el impact log
- Victoria rápida: Algo que el equipo usa sin pedírtelo

## 3. Stakeholders

Importa **stakeholders-notion.csv** aquí (/ › Importar › CSV). Cambia «Influencia» e «Interés» a Número y «Cuadrante» a Selección.

## 4. Manual de mí

Crea una subpágina «Manual de mí» con la plantilla de **manual-de-mi.docx** y publícala (Compartir › Publicar) para enlazarla en Slack.

## 5. Updates e impact log

### Updates
Crea una base de datos «Updates» con las propiedades Semana (número), Viernes (fecha), Enviado (casilla).
Plantilla de la base de datos: «Update semanal», con este contenido, y en el menú de la plantilla › **Repetir** › cada semana › viernes:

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

### Impact log
Importa **impact-log-notion.csv** (/ › Importar › CSV). Después:
- «Fecha» → tipo Fecha. «Competencia» → Selección (Impacto, Ejecución, Colaboración, Comunicación, Liderazgo). «Lo sabe tu manager» → Casilla o Selección.
- Añade la propiedad **Fórmula** «Línea para la evaluación»:

```
prop("Qué hice") + " → " + prop("Resultado") + " (" + prop("Quién se benefició") + ")"
```

- Vista «Para la evaluación»: tabla agrupada por Competencia y ordenada por Fecha.

## Ritmo
- Lunes: 3 prioridades en el canal del equipo.
- Cada día: estado de Slack al empezar y al terminar.
- Viernes: update (≤ 150 palabras, antes de las 15:00 de tu equipo) + 10 minutos de impact log.
- Una vez al mes: 30 minutos con tu manager para revisar este plan.
