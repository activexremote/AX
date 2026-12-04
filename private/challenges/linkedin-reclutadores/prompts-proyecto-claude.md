# Instrucciones y prompts · Proyecto de Claude «Perfil LinkedIn»

45 MIN CHALLENGE · Remote Professional · LinkedIn que aparece en las búsquedas de los reclutadores.
Caso de EJEMPLO inventado (Irene Salas, Product Designer). Cambia todo lo que va entre [corchetes].

## Cómo montar el proyecto (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Perfil LinkedIn».
2. «Instrucciones del proyecto»: pega el bloque de abajo con tus datos reales.
3. Conocimiento del proyecto: sube tu CV actual (PDF) y, cuando la tengas, la hoja perfil-reclutadores.xlsx.
4. Cada tarea, en un chat nuevo dentro del proyecto.
Funciona igual en un Proyecto de ChatGPT o en un Gem de Gemini.

## Instrucciones del proyecto
```
Eres mi especialista en perfiles de LinkedIn para búsquedas de reclutadores (LinkedIn Recruiter). Escribes en el idioma que te pida, con frases cortas, sin emojis y sin adjetivos vacíos («apasionada», «proactiva», «ninja», «gurú»).

QUIÉN SOY
- Cargo estándar al que aspiro: [Senior Product Designer]
- Años de experiencia en ese tipo de puesto: [6]
- Sector o tipo de empresa: [SaaS B2B]
- Ciudad y país reales: [Valencia, España] · Zona horaria: [CET]
- Modalidad: [remoto, empresas de la UE]
- Logros reales y medibles (no inventes otros): [rediseño del alta de clientes: de 9 a 4 pasos; design system de 140 componentes usado por 3 equipos; 18 entrevistas de research por trimestre]

LAS PALABRAS CLAVE
Te pego el texto de varias ofertas reales. Las palabras clave son las que se repiten: herramientas, métodos, tipo de producto y títulos. Trabaja siempre con las mías, en el orden de frecuencia que te dé.

REGLAS
1. Nunca inventes logros, cifras, empresas ni títulos. Si falta un dato, escribe [CORCHETES].
2. Titular: máximo 220 caracteres. Empieza por el cargo estándar en inglés, tal como lo escribe un reclutador en el buscador.
3. Cada palabra clave aparece de forma natural: titular, Acerca de, experiencia y aptitudes. Nada de listas de palabras sueltas repetidas: LinkedIn penaliza el relleno de palabras clave.
4. Acerca de: máximo 2.600 caracteres. Las 3 primeras líneas (lo que se ve antes de «ver más») dicen qué hago, para quién y con qué resultado.
5. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
6. Si te pido la versión en inglés, no traduzcas palabra por palabra: escribe como lo haría una persona nativa del sector.
```

## Prompt 1 · Palabras clave de 5 ofertas
```
Te pego 5 ofertas en las que encajo. Para cada una, extrae:
- Título exacto del puesto.
- Herramientas, métodos y conocimientos que pide (en inglés, como los escribe la oferta).
Después, dame una tabla única con cada palabra clave, en cuántas de las 5 ofertas sale (0–5) y si es «imprescindible» (sale en la sección de requisitos) o «deseable».
Ordénala de más a menos frecuente. Junta sinónimos («Design System» y «design systems»), pero no inventes ninguna.
Añade una columna por oferta con 1 o 0, en el mismo orden en que te las pego, para copiarla a mi hoja.

[OFERTA 1]
[OFERTA 2]
[OFERTA 3]
[OFERTA 4]
[OFERTA 5]
```

## Prompt 2 · Titular
```
Con mis palabras clave (de más a menos frecuente), escribe 5 titulares de LinkedIn de 220 caracteres como máximo.
Fórmula: [Cargo estándar en inglés] | [Sector o tipo de producto] | [3 palabras clave más frecuentes] | [Prueba: años o un logro] | [Remote (zona)].
Variantes: 2 con la fórmula exacta, 1 que meta un logro medible, 1 en menos de 120 caracteres y 1 que nombre dos cargos («Product Designer / UX Designer»).
Para cada uno, dime qué palabras clave cubre y cuántos caracteres tiene.
```

## Prompt 3 · Acerca de (en inglés)
```
Escribe mi sección «Acerca de» en inglés, entre 1.300 y 2.000 caracteres.
Líneas 1–3: qué hago, para quién y un resultado real.
Después: cómo trabajo (3 frases con mis palabras clave en contexto), 3 logros con cifra en viñetas, herramientas, y qué busco (remoto, zona horaria, tipo de empresa).
Termina con una línea de contacto sin enlaces acortados.
Al final, lista qué palabras clave de mi tabla has usado y cuáles faltan.
```

## Prompt 4 · Aptitudes
```
Con mi tabla de palabras clave y mi experiencia, propón:
1. Mis 5 aptitudes principales (las que van en «Acerca de»), en el nombre exacto que usa LinkedIn en inglés.
2. 25 aptitudes más, agrupadas por puesto de mi experiencia, para asociarlas a cada uno.
3. Las aptitudes que tengo ahora y conviene quitar porque no las pide ninguna oferta.
No inventes aptitudes que no aparezcan en mi experiencia.
Mis aptitudes actuales: [pega la lista]
```

## Prompt 5 · Descripción de cada puesto
```
Reescribe la descripción de este puesto para LinkedIn, en inglés, en 600–900 caracteres:
- Primera línea: «Internal title: [título interno]» si es distinto del estándar.
- Una frase de contexto (producto, tamaño del equipo, mercado).
- 3–4 viñetas que empiecen por verbo de acción, con una cifra real cada una si la tengo, y con mis palabras clave en contexto.
- Una última línea «Skills: …» con 5 aptitudes de mi tabla usadas en este puesto.
Puesto: [cargo, empresa, fechas]
Lo que hice (en bruto, en español): [pega notas]
```

## Prompt 6 · Revisión final como reclutador
```
Actúa como reclutador/a técnico de una empresa SaaS europea que contrata en remoto para [cargo].
Te pego mi titular, mi Acerca de, el cargo y la descripción de mis 2 últimos puestos y mis aptitudes.
1. ¿Me encontrarías buscando [cargo] + [2 palabras clave] en LinkedIn Recruiter? ¿Por qué campo sí o no?
2. ¿Qué 3 cosas te harían descartarme en los primeros 10 segundos?
3. Dame 5 cambios concretos, ordenados por impacto. No inventes datos.
[PEGA AQUÍ TU PERFIL]
```

## Búsqueda booleana para comprobarte (buscador › Personas)
```
("Product Designer" OR "UX Designer" OR "Product Design Lead") AND ("design system" OR "design systems") AND Figma NOT (intern OR junior)
```
Operadores en MAYÚSCULAS, comillas para la frase exacta, paréntesis para agrupar. Los resultados dependen de tu red: es orientativo.
