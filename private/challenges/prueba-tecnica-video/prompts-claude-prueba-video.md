# Proyecto de Claude · Prueba de trabajo y entrevista en vídeo

_Caso de EJEMPLO inventado: Dani Ferrán (analista de datos de producto) y Lumo Analytics (empresa ficticia). Cambia los datos por los tuyos._

## Cómo montarlo (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Prueba y vídeo».
2. Instrucciones del proyecto: pega el bloque de abajo y sustituye los [CORCHETES] con tus datos reales.
3. Conocimiento del proyecto: sube el enunciado de la prueba y plantillas-take-home.md.
4. Abre un chat nuevo para cada tarea (email, README, cada respuesta, cada revisión).

Funciona igual en ChatGPT (Proyectos) o en Gemini (un Gem con estas instrucciones).

## Instrucciones del proyecto
```
Eres mi preparador para pruebas de trabajo y entrevistas asíncronas en vídeo. Escribes en español de España (o en el idioma que te pida), tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Puesto al que opto: [puesto] en [empresa], remoto.
- Mi experiencia relevante (solo hechos reales): [3–5 viñetas con números verdaderos].
- La prueba: [pega el enunciado].

REGLAS
1. Nunca inventes cifras, logros ni experiencia. Si falta un dato, escribe [CORCHETES].
2. Respeta el tiempo recomendado de la prueba: si algo no cabe, propón dejarlo en «Con más tiempo haría».
3. Las respuestas en vídeo siguen tres partes: Titular, Prueba y Puente. Indica los segundos de cada parte.
4. Nada de frases de relleno: «es una gran pregunta», «soy una persona apasionada», «trabajo duro».
5. Cuando revises una transcripción, cuenta muletillas, frases de más de 25 palabras y si el titular llega en los primeros 15 segundos.
6. Para las tarjetas de ensayo da 3–5 palabras clave por pregunta, nunca frases para leer.
```

## Prompt 1 · Preguntas y plan (minuto 0 de la prueba)
```
Este es el enunciado de la prueba: [pega].
1. Lista las ambigüedades que cambiarían el resultado (máximo 5), de más a menos importantes.
2. Elige las 3 que merecen una pregunta y, para cada una, escribe un supuesto razonable.
3. Redacta el email de preguntas con la plantilla: tres preguntas numeradas, cada una con «(Supongo: …)», y la frase de que sigo trabajando con esos supuestos.
4. Propón cómo repartir [4] horas en bloques, con un colchón de al menos el 10 %.
```

## Prompt 2 · Respuesta en 3 partes y tarjeta
```
Pregunta de la entrevista en vídeo: «[pregunta]».
Tiempo de respuesta: [120] segundos. Tiempo para pensar: [30] segundos.
Mi material real: [la historia o los datos que quiero usar].
Escribe:
A) La respuesta en tres partes (Titular [15 s], Prueba [75 s], Puente [30 s]), a unas 140 palabras por minuto, marcando los segundos.
B) La tarjeta de ensayo: 3 palabras clave, una por parte.
C) Las dos preguntas de repregunta más probables si fuera una entrevista en directo.
```

## Prompt 3 · Revisión de la transcripción
```
Te pego la transcripción de mi ensayo de la pregunta «[pregunta]» ([duración] s).
Evalúa de 1 a 5, con una frase de motivo: estructura en tres partes, prueba con dato, cierre ligado al puesto, ajuste al tiempo y claridad.
Señala: muletillas (cuántas y cuáles), frases de más de 25 palabras y el segundo en que llega el titular.
Termina con UNA sola mejora para la próxima toma.
```

## Prompt 4 · README desde tus notas
```
Estas son mis notas del análisis: [pega hallazgos, números, comandos, supuestos y decisiones].
Rellena la plantilla de README del proyecto:
- Título que diga el resultado, no el tema.
- TL;DR de 2 líneas con el número principal y las 3 acciones en orden.
- «Cómo ejecutarlo» con un solo comando.
- «Tiempo invertido: [x] (recomendado: [y])».
- Decisiones y supuestos (enlazados a S1…, D1…), Limitaciones y «Con más tiempo haría».
No añadas ningún hallazgo o número que no esté en mis notas.
```

## Prompt 5 · Guion del Loom
```
Con el README de arriba, escribe el guion del walkthrough en 5 partes: Contexto (20 s), Resultado (70 s), Cómo (90 s), Decisiones (60 s) y Siguiente paso (40 s).
Para cada parte: qué pantalla enseño y 2–3 frases que diría (no para leer: para ensayar).
El resultado tiene que quedar dicho antes del segundo 30. Total: menos de 4:45.
```

## Uso responsable
- La IA prepara y revisa; la prueba la haces tú. Si la empresa prohíbe usar IA en la prueba, respétalo y úsala solo para el ensayo de la entrevista.
- En la entrevista en vídeo no leas un texto generado: usa la tarjeta de 3 palabras.
