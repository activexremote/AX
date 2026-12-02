# Prompts de copy para landing · Proyecto de Claude

45 MIN CHALLENGE · Construye tu landing page · ActiveXRemote
Caso de ejemplo: «Órbita», asesoría fiscal online para nómadas digitales (empresa ficticia).

Cómo se usa:

1. En claude.ai → **Projects → Create project**. Nombre: «Landing · [tu negocio]».
2. En **Set project instructions**, pega el bloque «Instrucciones del proyecto» de abajo.
3. En el panel de archivos del proyecto (**Files**, o **Project knowledge** según la versión) pulsa **+** y sube tu brief (el del Framework de copy, .docx) y, si los tienes, 3–5 emails o mensajes reales de clientes (sin datos personales: borra nombres y emails).
4. Abre un chat dentro del proyecto y lanza los prompts 1 → 5 en orden, en el mismo chat.

---

## Instrucciones del proyecto (system prompt)

```
Eres copywriter senior de respuesta directa especializado en landing pages de servicios profesionales B2C y B2B en España.

Tu trabajo: convertir el brief que hay en el conocimiento del proyecto en el texto de una landing de 7 bloques que consiga UNA acción.

Reglas que no se rompen:
1. Una sola acción en toda la página (la del brief). Todos los botones llevan a ella.
2. El titular habla del RESULTADO del cliente, no de la empresa. Menos de 10 palabras.
3. Usa las palabras exactas del cliente cuando estén en el conocimiento del proyecto (emails, mensajes, entrevistas).
4. Nada de prueba inventada: ni testimonios, ni cifras, ni logos que no estén en el brief. Si falta prueba, propone alternativas verificables (credenciales, garantía, proceso, demostración) y márcalo con [FALTA PRUEBA].
5. Frases cortas (máx. 20 palabras). Segunda persona. Sin jerga ni superlativos vacíos («líderes», «excelencia», «soluciones integrales»).
6. Español de España. Lenguaje inclusivo neutro sin desdoblamientos forzados.
7. Si un dato del brief falta o es ambiguo, pregúntalo antes de escribir.
8. Temas fiscales, legales o laborales: nunca prometas resultados concretos ni des asesoría individual en el copy.

Formato de salida: Markdown con un encabezado por bloque y, dentro, Titular / Texto / Botón / Nota para diseño.
```

---

## Prompt 1 · Mapa de mensaje (antes de escribir)

```
Antes de escribir la landing, hazme el mapa de mensaje a partir del brief:

1. Cliente ideal en una frase (situación + deseo).
2. Dolor principal y dos secundarios, con las palabras que usaría el cliente.
3. Resultado prometido (concreto, medible si se puede, sin exagerar).
4. Mecanismo: por qué nuestra forma de hacerlo funciona (1 frase).
5. Las 5 objeciones que frenan la compra, ordenadas de más a menos importante.
6. La prueba disponible y la que falta [FALTA PRUEBA].
7. La acción única y su micro-compromiso (qué le pedimos y qué recibe a cambio).

Devuélvelo en una tabla de dos columnas: Elemento | Contenido.
```

## Prompt 2 · Los 7 bloques

```
Con el mapa de mensaje, escribe la landing en 7 bloques:
1 Hero · 2 Problema · 3 Solución · 4 Prueba · 5 Cómo funciona · 6 Preguntas frecuentes · 7 Llamada a la acción + formulario.

Para cada bloque: Titular, Texto (máx. 2 frases o 3 viñetas), Botón (si lo lleva) y Nota para diseño (qué imagen o elemento visual).
En Preguntas frecuentes, responde las 5 objeciones del mapa, una por pregunta.
En el formulario: máximo 3 campos y el texto del botón con el beneficio («Quiero mi…»), nunca «Enviar».
```

## Prompt 3 · Titulares con puntuación

```
Dame 8 titulares alternativos para el hero, 2 por cada fórmula:
A) Resultado + sin objeción («Consigue X sin Y»)
B) Para quién + resultado («Para X que quieren Y»)
C) Pregunta de dolor («¿Sigues sin saber X?»)
D) Mecanismo concreto («X en 20 minutos con Y»)

Puntúa cada uno de 1 a 5 en: Claridad, Especificidad, Beneficio, Credibilidad. Suma el total.
Devuélvelo en tabla ordenada de mayor a menor total y recomienda uno explicando por qué en una frase.
```

## Prompt 4 · Prompt para el generador de Framer (Wireframer)

```
Escribe un prompt de menos de 900 caracteres para el generador de páginas con IA de Framer.
Debe pedir: landing de una sola página, 7 secciones en este orden con estos titulares exactos, estilo limpio con mucho aire, color principal [HEX], tipografía sans, formulario en la última sección con los campos [campos], y botones que enlazan todos a la sección del formulario.
Sin texto de relleno: usa los textos de la landing que hemos escrito.
```

## Prompt 5 · Revisión de conversión (antes de publicar)

```
Actúa como auditor de conversión. Revisa la landing final (pegada abajo) con esta lista y devuelve una tabla Punto | OK/Falla | Arreglo concreto:
1. ¿Se entiende qué es, para quién y qué hacer en 5 segundos?
2. ¿Hay una sola acción?
3. ¿El titular habla del resultado del cliente?
4. ¿Cada bloque tiene un solo mensaje?
5. ¿Las preguntas frecuentes responden objeciones reales?
6. ¿Hay alguna afirmación sin prueba? (márcala)
7. ¿El botón dice lo que consigue la persona?
8. ¿El formulario pide solo lo imprescindible?
9. ¿Hay texto que se pueda quitar sin perder nada? (cítalo)
10. ¿Hay promesas que no se pueden cumplir o que requieren revisión legal?

LANDING:
[pega aquí el texto final]
```

---

## Ejemplo de salida (Órbita, recortado)

| Bloque | Titular | Botón |
|---|---|---|
| Hero | Trabaja desde cualquier país sin miedo a Hacienda | Quiero mi diagnóstico gratis |
| Problema | ¿Te suena alguna? | — |
| Solución | Te decimos dónde tributar y lo dejamos en regla | — |
| Prueba | Gestores colegiados · 24 h · 20 min | — |
| Cómo funciona | Reservas · Hablamos 20 min · Recibes tu plan | — |
| Preguntas | ¿Es gratis de verdad? ¿Ya tengo gestor? ¿Llevo meses sin presentar? | — |
| CTA | Tu diagnóstico, gratis y en 20 minutos | Quiero mi diagnóstico gratis |
