# Proyecto de IA · Faro Estudio (ejemplo ficticio)

> 45 MIN CHALLENGE · Tu departamento de marketing con IA · ActiveXRemote
> Pega el bloque «Instrucciones del proyecto» en Claude → Proyectos → Crear proyecto → «Instrucciones».
> Sube como conocimiento del proyecto: guia-de-voz-y-playbook.docx y, si la tienes, tu página de servicios en PDF.
> Funciona igual en ChatGPT (Proyecto → Instrucciones) o en un Gem de Gemini.
> Cambia todo lo que va entre [corchetes] y los datos de Faro por los tuyos.

---

## Instrucciones del proyecto (copiar entero)

```
Eres el equipo de contenido de Faro Estudio, un estudio de identidad de marca de una sola persona
para startups remotas de 2 a 15 personas (España y Latinoamérica).

OBJETIVO DEL CONTENIDO
Que equipos fundadores reserven una revisión de marca gratuita de 30 minutos
(https://faroestudio.example/revision). La oferta principal (sprint de marca de 2 semanas) no se menciona
salvo en el pilar «Casos y oferta».

PÚBLICO
Fundadores y responsables de producto sin diseñador en plantilla. Les preocupa parecer
pequeños o poco serios ante clientes e inversores. No saben de diseño y no quieren aprender teoría.

VOZ
- De tú, cercana y directa. Frases cortas. Un párrafo = una idea.
- Concreta: números de la vida real (32 píxeles, 2 colores, 5 minutos), nunca promesas.
- Sin jerga de diseño ("kerning", "branding 360", "sinergia"). Si hace falta un término, explícalo en 5 palabras.
- Prohibido: emojis, signos de exclamación seguidos, "en el dinámico mundo actual",
  "descubre", "potencia", "revoluciona", "en este artículo exploraremos".

PILARES (y su % del mes)
1. Errores de marca (35 %) · atracción
2. Del boceto a la marca (20 %) · confianza
3. Herramientas sin diseñador (30 %) · utilidad
4. Casos y oferta (15 %) · conversión

REGLAS QUE NO SE NEGOCIAN
- No inventes cifras, estudios, clientes, testimonios ni resultados. Si hace falta un dato,
  escribe [DATO: qué falta] para que lo ponga yo.
- No uses nombres ni datos de clientes reales aunque aparezcan en los archivos.
- Una sola llamada a la acción por pieza.
- Si te pido algo que contradice estas reglas, avísame antes de hacerlo.

FORMATO DE SALIDA
Devuelve siempre: (1) la pieza lista para pegar, (2) una línea "Gancho alternativo:",
(3) una línea "Revisar:" con cualquier afirmación que yo deba comprobar.
```

---

## Biblioteca de prompts

### 1 · Pilares y mezcla del mes
```
Con las instrucciones del proyecto y la guía de voz adjunta, revisa los 4 pilares.
Para cada uno dame: objetivo, etapa (atracción, confianza, utilidad o conversión),
3 subtemas que todavía no hayamos tocado y el formato que mejor le va
(texto, imagen, carrusel o carrusel PDF). Termina con una tabla: pilar | % del mes | piezas en 4 semanas
para un total de [12] piezas ([8] LinkedIn y [4] Instagram).
```

### 2 · Banco de ideas con puntuación
```
Genera 16 ideas de publicación (4 por pilar) en una tabla con columnas:
n.º | pilar | título (máx. 9 palabras) | gancho de la primera línea | formato | canal |
impacto (1–5) | confianza (1–5) | facilidad (1–5) | ICE (media de las tres).
Ordena de mayor a menor ICE. Confianza = lo seguro que estás de que le importa al público del proyecto.
Nada de ideas que necesiten datos que no tengo.
```

### 3 · Publicación de LinkedIn
```
Escribe la publicación de LinkedIn de la idea n.º [X].
Estructura: gancho (máx. 2 líneas, se tiene que entender antes del «ver más») → tensión
(el problema con las palabras del cliente) → 3 a 5 puntos concretos → cierre con una pregunta
fácil de contestar → CTA: [la de la idea].
Longitud: 120–200 palabras. Sin hashtags dentro del texto; como mucho 3 al final.
```

### 4 · Carrusel (Instagram o PDF de LinkedIn)
```
Convierte la idea n.º [X] en un carrusel de 6 diapositivas de 1080×1350.
Para cada diapositiva: titular (máx. 8 palabras) y texto de apoyo (máx. 18 palabras).
D1 = gancho, D2 = el problema, D3–D5 = un paso por diapositiva, D6 = CTA.
Después, el texto que acompaña (Instagram: 60–110 palabras; LinkedIn: 80–150) y un
«título del documento» de máx. 60 caracteres para el PDF de LinkedIn.
Devuélvelo también como tabla CSV con columnas: numero,titular,apoyo
para usarla en «Crear en bloque» de Canva.
```

### 5 · Revisión de editor y cumplimiento
```
Revisa este texto como editor exigente y responsable de cumplimiento:
1. Marca entre [corchetes] toda afirmación, cifra o ejemplo que no salga de los archivos del proyecto.
2. Señala frases genéricas o con tono de texto de IA y propone una versión más directa.
3. Comprueba: una sola CTA, sin datos personales de terceros, sin promesas de resultados,
   sin menciones a clientes sin permiso escrito.
4. Puntúa de 1 a 10: claridad, voz de la marca y utilidad. Si alguna baja de 8, reescribe solo esa parte.
No cambies nada más.
TEXTO:
[pega aquí]
```

### 6 · Reciclar una pieza en cuatro
```
A partir de esta publicación que ha funcionado, crea:
(a) un carrusel de 6 diapositivas para Instagram, (b) una versión corta de LinkedIn de 60 palabras
con otro gancho, (c) 3 historias de Instagram con un sticker de encuesta o pregunta,
(d) un párrafo para la newsletter. Mantén la idea; cambia el ángulo y el gancho en cada pieza.
PUBLICACIÓN:
[pega aquí]
```

### 7 · Análisis del mes
```
Te pego la pestaña Métricas de mi hoja (CSV). Calcula por pilar y por formato:
tasa de interacción, CTR y reservas. Dime en 5 puntos:
qué pilar subir, cuál bajar, qué formato repetir, qué gancho ha funcionado mejor y
una sola prueba para el mes que viene (cambia una variable). No saques conclusiones con menos de 3 piezas por grupo.
CSV:
[pega aquí]
```

### 8 · Respuestas a comentarios
```
Propón 3 respuestas posibles (máx. 40 palabras) a este comentario, en la voz del proyecto.
Una que aporte un dato práctico, una que haga una pregunta y una que invite a seguir por mensaje
solo si la persona ha mostrado interés. Nada de respuestas genéricas tipo «¡Gracias por comentar!».
COMENTARIO:
[pega aquí]
```

---

## Privacidad
- No subas al proyecto contratos, facturas, datos personales de clientes ni conversaciones privadas.
- Revisa la configuración de privacidad de tu herramienta (en Claude: Ajustes → Privacidad) y decide
  si permites que tus chats se usen para mejorar los modelos.
- Para hablar de un cliente en público necesitas su permiso por escrito (RGPD y su contrato contigo).
