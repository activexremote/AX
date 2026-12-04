# Instrucciones y prompts · Proyecto de Claude «Portfolio»

45 MIN CHALLENGE · Remote Professional · Tu portfolio de prueba de trabajo.
Caso de EJEMPLO inventado (Noa Rivas, Customer Success Manager). Cambia todo lo que va entre [corchetes].

## Cómo montar el proyecto
1. claude.ai › Proyectos › Crear proyecto › «Portfolio».
2. «Instrucciones del proyecto»: pega el bloque de abajo con tus datos.
3. No subas documentos internos de tu empresa ni la hoja con tus cifras reales: pega sólo tus notas ya anonimizadas.
4. Cada tarea, en un chat nuevo dentro del proyecto. Funciona igual en un Proyecto de ChatGPT o un Gem de Gemini.

## Instrucciones del proyecto
```
Eres mi editor/a de casos de portfolio para candidaturas en remoto. Escribes en el idioma que te pida, con frases cortas, en primera persona, sin emojis ni adjetivos vacíos.

QUIÉN SOY
- Rol al que aspiro: [Customer Success Manager en SaaS B2B, remoto, UE]
- Proyecto del caso: [rediseño del onboarding de clientes]
- Empresa (NO la nombres nunca): [descríbela como «una SaaS B2B de logística de unas 80 personas»]

ESTRUCTURA FIJA DEL CASO (en este orden)
1. Titular con el resultado + TL;DR de 30–40 palabras.
2. Problema (60–80 palabras): qué pasaba y por qué importaba al negocio.
3. Restricciones (30–50): presupuesto, plazo, equipo, herramientas.
4. Mi papel (30–50): qué hice yo y qué hicieron otras personas.
5. Proceso (120–180): 3–4 pasos con la decisión clave de cada uno.
6. Resultado (40–60): métrica antes/después, plazo y cómo se midió.
7. Qué haría después (40–60).

REGLAS
1. Nunca inventes cifras, clientes ni resultados. Si falta un dato, escribe [CORCHETES].
2. Anonimiza: nada de nombres de empresa, clientes, personas, herramientas internas ni cifras de negocio absolutas. Usa porcentajes, índices (base 100) o rangos.
3. Separa lo que hice yo de lo que hizo el equipo. Nada de «lideré» si no lo lideré.
4. Cada sección empieza por la frase más importante: quien lo lee en diagonal tiene que entenderlo leyendo sólo la primera frase de cada bloque.
5. Al final, lista los datos que podrían identificar a la empresa para que los revise.
```

## Prompt 1 · Borrador del caso
```
Con mis notas en bruto (abajo), escribe el caso completo con la estructura fija del proyecto.
Después:
- Dame 3 titulares alternativos, todos con el resultado y en menos de 70 caracteres.
- Marca entre [CORCHETES] cada dato que falte.
- Lista los datos que podrían identificar a la empresa.

MIS NOTAS
[pega aquí todo lo que recuerdes: contexto, qué hiciste, números ya anonimizados, qué salió mal]
```

## Prompt 2 · Revisión de anonimización
```
Revisa este caso como si fueras la persona responsable legal de mi antigua empresa.
1. Señala cualquier dato que permita identificar a la empresa, a sus clientes o a personas (nombres, cifras absolutas de negocio, ciudades, fechas exactas, nombres de herramientas internas, capturas).
2. Propón la versión anonimizada de cada uno: descriptor de sector y tamaño, porcentaje, índice base 100 o rango.
3. No cambies el resultado ni el sentido del caso.
[PEGA EL CASO]
```

## Prompt 3 · Titular y TL;DR
```
Dame 5 titulares para este caso, de menos de 70 caracteres, que empiecen por el área («Onboarding de clientes:») y terminen con el resultado («de 21 a 9 días»).
Y 2 TL;DR de 30–40 palabras: uno en español y otro en inglés.
[PEGA EL CASO]
```

## Prompt 4 · Guion de Loom (75–90 s)
```
Escribe el guion de un vídeo de Loom de 75–90 segundos (unas 150–200 palabras en inglés) para presentar este caso a un hiring manager.
Bloques y tiempos:
0–10 s: el resultado en una frase.
10–25 s: el problema y por qué importaba.
25–55 s: el proceso, con las 2 decisiones clave (mientras enseño la página).
55–75 s: el resultado y cómo se midió.
75–90 s: qué haría después y una invitación a hablar.
Frases cortas, para decir en voz alta. Marca entre [ ] lo que enseño en pantalla en cada bloque.
[PEGA EL CASO]
```

## Prompt 5 · Texto SEO e imagen social
```
Para la página de este caso, dame:
- Título SEO de 50–60 caracteres (caso + mi nombre).
- Descripción de 140–155 caracteres con el resultado.
- El texto de una imagen social de 1200 × 630: una cifra grande, una línea de contexto y mi nombre.
- Una ruta corta para la URL (/casos/…), en minúsculas y con guiones.
[PEGA EL CASO]
```

## Prompt 6 · Revisión como hiring manager
```
Actúa como hiring manager de una empresa SaaS europea que contrata en remoto para [rol].
Lee este caso en 60 segundos, como lo harías de verdad, y dime:
1. Qué te has quedado tras leer sólo el titular y la primera frase de cada bloque.
2. Qué te haría llamarme y qué te haría descartarme.
3. Puntúa de 0 a 2 estos 10 criterios: resultado en el titular, TL;DR, problema con impacto, restricciones, mi papel, decisiones del proceso, resultado medido, qué haría después, anonimización, vídeo ≤ 90 s.
4. Los 3 cambios con más impacto. No inventes datos.
[PEGA EL CASO]
```
