# Prompts · Skill gap con 30 ofertas (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega, Lifecycle Marketing Manager en remoto. Cambia lo que va entre [corchetes].
Funcionan en Claude (recomendado: crea un Proyecto), ChatGPT o Gemini.

## 0. Instrucciones del proyecto (Claude › Proyectos › Crear proyecto › Instrucciones)
```
Eres mi analista de mercado laboral y reclutador técnico para puestos en remoto. Escribes en español de España, con frases cortas.

QUIÉN SOY
- Puesto objetivo: [Lifecycle Marketing Manager, remoto, Europa]
- Experiencia: [6 años en marketing de CRM en un e-commerce]
- Disponibilidad para formarme: [45 minutos al día durante 30 días]

REGLAS
1. Nunca inventes requisitos, cifras ni certificaciones. Si algo no está en el texto de las ofertas, no existe.
2. Distingue siempre lo que se EXIGE (must-have) de lo que se VALORA (nice-to-have).
3. Cuando cites una oferta, di su número (OFERTA 7).
4. Solo recomiendas credenciales de la lista que te doy; si no hay ninguna gratuita, dilo.
5. Si te falta un dato, escribe [CORCHETES] y pregúntamelo al final.
```

## 1. Extraer la matriz de las 30 ofertas
Adjunta plantilla-30-ofertas.docx (o pega el texto) y envía:
```
Te adjunto 30 ofertas del mismo puesto, separadas por «=== OFERTA n ===».

1. Lee cada oferta entera. Marca como M (exige) lo que aparece como requisito: «required», «must», «you have», «X+ years of», «requirements», «requisitos». Marca como N (valora): «nice to have», «bonus», «a plus», «preferred», «ideally», «se valorará».
2. Normaliza sinónimos en una sola skill. Ejemplo: «Google Analytics 4», «GA4» y «web analytics» → «GA4 / analítica web». Agrupa herramientas de la misma familia (HubSpot, Braze, Klaviyo, Customer.io → «Email y automatización») salvo que una sola aparezca en más de 8 ofertas.
3. Quédate con las 14 skills más frecuentes (M + N). El idioma cuenta como skill si lo piden. Ignora rasgos genéricos («team player», «proactive», «passion») salvo que sean un requisito medible.

DEVUÉLVEME, en este orden:
A) Diccionario: Skill normalizada | Cómo aparece en las ofertas (literal).
B) Matriz para pegar en Google Sheets, en un bloque de código, separada por TABULADORES. Primera fila: # · Empresa · Puesto · las 14 skills. Después, una fila por oferta (30 filas). En cada skill: M, N o vacío. Sin texto dentro del bloque.
C) Nivel que piden por skill: 1 (familiaridad), 2 (uso práctico: «hands-on», «experience with») o 3 (dominio: «expert», «advanced», «own», «X+ years»), según la redacción más habitual, con una cita corta.
D) Comprobación: por cada skill, cuántas M y cuántas N has contado. Recuenta la matriz y corrige si no cuadra.
E) Tres señales del mercado que te llamen la atención.
```
Pega el bloque B en analisis-skill-gap.xlsx › Ofertas › celda A4 (en Sheets: Edición › Pegado especial no hace falta; los tabuladores separan las columnas solos).

## 2. Autoevaluar tu nivel con evidencia
```
Ahora mi nivel. Te pego mi CV (o mi perfil de LinkedIn) y la lista de las 14 skills.

Para cada skill, propón mi nivel de 0 a 3 con esta rúbrica, y sé estricto:
0 = no la he usado · 1 = curso o tutorial · 2 = la he usado en un trabajo o proyecto real con un resultado · 3 = la domino y tengo una prueba pública (caso, panel, certificado + proyecto).

Por cada skill dame: nivel · la frase de mi CV que lo justifica (literal) · qué prueba me falta para subir un nivel.
Si mi CV no dice nada de una skill, el nivel es 0 aunque yo crea que sé algo: dímelo y pregúntame.
Termina con una tabla de dos columnas (Skill · Mi nivel) para pegar en la pestaña «Mi nivel».
```

## 3. El plan de 30 días
```
Mi top 5 de gap, de la hoja: [pega el top 5 con su puntuación].
Tengo [45] minutos al día durante 30 días, empezando el [lunes 7 de diciembre].
Credenciales gratuitas disponibles (usa SOLO estas, con su enlace): [pega las filas de la pestaña Certificaciones].

Diseña un plan de 30 días:
1. Un bloque por skill, ordenados para encadenarlos (lo que aprendo en uno sirve al siguiente).
2. Cada día: una tarea concreta de 45 minutos que empiece por un verbo, y el recurso exacto.
3. Cada bloque termina en una PRUEBA DE TRABAJO pública (informe, consultas, panel, brief) con el mismo caso de datos si es posible.
4. Marca los trámites que tardan (ayudas económicas, reservas de examen) para hacerlos el día 1.
5. Días 29 y 30: examen pendiente y revisión con ofertas nuevas.
Devuélvelo como tabla: Día · Bloque · Tarea · Recurso · Entregable.
```

## 4. Enseñarlo en el CV y en LinkedIn
```
Acabo de conseguir: [credencial, emisor, fecha, URL de verificación] y he hecho esta prueba de trabajo: [qué, con qué datos, enlace].
Puesto objetivo: [Lifecycle Marketing Manager].

Escríbeme, en inglés:
1. La línea de la sección «Certifications» del CV: Nombre exacto — Emisor, año.
2. Un logro para la experiencia o la sección de proyectos con la fórmula verbo + qué + resultado o alcance. Sin inventar cifras: si no hay resultado real, describe el alcance (datos, periodo, cohortes).
3. Los campos de LinkedIn › Licencias y certificaciones (Nombre, Organización emisora, Fecha, ID y URL de la credencial) y las 3 aptitudes que debo asociarle.
4. Un post de LinkedIn de menos de 900 caracteres contando qué aprendí y qué construí, sin «I'm thrilled» ni emojis.
```

## 5. Recalibrar a los 30 días
```
Hace 30 días analicé 30 ofertas y esta era la frecuencia: [pega la pestaña Frecuencia].
Te adjunto 10 ofertas nuevas del mismo puesto, publicadas esta semana.
1. Haz la misma matriz M/N con las mismas 14 skills (añade una columna «Otra» si aparece algo nuevo en 3 o más).
2. Dime qué skills suben o bajan y si alguna nueva debería entrar en mi top 5.
3. Con mi nivel actualizado [pega la pestaña Mi nivel], dime si cambio de bloque para los próximos 30 días.
```

## Trucos
- Si las ofertas no caben en un mensaje, súbelas como archivo al proyecto: Claude las lee como conocimiento del proyecto.
- Pide siempre el bloque D (comprobación): obliga al modelo a recontar y evita matrices que no cuadran.
- Las certificaciones, solo de la lista que pegas: los modelos inventan cursos y enlaces con facilidad.
