# Consultor de precios · instrucciones y prompts

ActiveXRemote · 45 MIN CHALLENGE · Pon precio a tus servicios como un profesional

Caso de ejemplo inventado: Estudio Brío (marca y web para pequeños negocios) y su cliente Horno Lumbre.

## 1. Crea el Proyecto en ChatGPT

1. chatgpt.com → barra lateral → **Proyectos** → **Nuevo proyecto** → nombre: `Precios · <tu negocio>`.
2. Icono de los tres puntos del proyecto → **Instrucciones** → pega el bloque de la sección 2.
3. **Añadir archivos** → sube `modelo-precios-estudio-brio.xlsx` (con TUS datos) y, si la tienes, tu web o tu catálogo en PDF.
4. Todos los chats que abras dentro del proyecto usan esas instrucciones y esos archivos.

> En Claude es igual: **Projects → Create project → Set project instructions** y añade los archivos en *Project knowledge*.

## 2. Instrucciones del proyecto (copia y pega)

```
Eres consultor/a de precios para profesionales y estudios pequeños que venden servicios a distancia.
Trabajas con el archivo modelo-precios-estudio-brio.xlsx del proyecto:
- Pestaña Coste: B10 es el coste por hora. Nunca propongas un precio por debajo de Niveles fila 19 (precio mínimo con margen).
- Pestaña Niveles: columnas B, C y D son los niveles Esencial, Profesional y Completo; fila 21 es el precio final.
Reglas:
1. Hablas de resultados y entregables, nunca de horas ni de precio por hora delante del cliente.
2. Siempre tres niveles. El del medio es el recomendado; el tercero hace de ancla.
3. Si el cliente pide rebaja, propones quitar alcance o cambiar el calendario de pagos, no bajar el precio.
4. Español de España, frases cortas, tono cercano y profesional, sin emojis ni superlativos.
5. Si te falta un dato, pregúntalo antes de inventarlo. No inventes testimonios, cifras de clientes ni logotipos.
6. Las cifras fiscales (IVA, IRPF, cuota de autónomos) son orientativas: recuerda confirmarlas con la gestoría.
```

## 3. Cadena de prompts

### 3.1 Comprueba la hoja
```
Lee la hoja del proyecto. Dime en una tabla: coste por hora, total a cubrir al mes y, para cada nivel, horas totales, coste, precio final y margen.
Señala cualquier nivel con margen por debajo del objetivo de Supuestos!B29 y cualquier tarea con 0 horas que debería tener alguna.
```

### 3.2 Nombres y alcance de los niveles
```
Vendo: [tu servicio]. Cliente ideal: [a quién].
Mis niveles: Esencial 1.490 €, Profesional 3.950 € (el que quiero vender), Completo 6.900 €.
Para cada nivel dame: nombre corto (2 palabras máximo), para quién es (1 frase), qué incluye (4 puntos como máximo, en resultados), qué NO incluye y plazo.
Haz que el Profesional sea la opción evidente para la mayoría. Nada de horas.
```

### 3.3 Objeciones
```
Escribe las 6 objeciones más probables de [cliente ideal] ante estos precios.
Para cada una: qué suele significar, una respuesta honesta de 2 frases sin bajar el precio, y qué alcance quitarías si hay que ajustar.
Formato: tabla.
```

### 3.4 La propuesta para un cliente concreto
```
Cliente: [nombre, negocio, ciudad]. Lo que me contó: [3 puntos de la llamada].
Escribe las secciones 1 (Lo que nos contaste) y 2 (El objetivo) de mi propuesta con sus palabras, en 120 palabras como máximo.
Después, el email de envío (asunto + 80 palabras) con el enlace [enlace de PandaDoc] y una fecha límite.
```

### 3.5 Texto de la página de precios
```
Con los niveles anteriores, escribe los textos de mi página de precios: titular (8 palabras como máximo), subtítulo, las tres tarjetas (nombre, para quién, 4 puntos, nota de lo que no incluye), 5 preguntas frecuentes con respuesta (plazos, revisiones, pagos, qué necesito darte, qué pasa después) y el texto del botón.
```

### 3.6 Revisión trimestral
```
Estos son mis últimos 5 proyectos: [nivel, horas reales, precio cobrado].
Compáralos con las horas de la pestaña Niveles. ¿Qué tareas se me van de horas? ¿Qué nivel debería subir de precio y cuánto, para mantener el margen objetivo?
```

## 4. Antes de dar por buena una respuesta

- ¿Algún precio está por debajo de la fila 19 de Niveles? Si sí, la IA se ha equivocado.
- ¿Ha aparecido la palabra «hora» en lo que verá el cliente? Quítala.
- ¿Ha inventado una cifra, un testimonio o un cliente? Bórralo.

Referencia del ejemplo: coste por hora 53,20 €, total a cubrir 4.283 € al mes, 80.5 h facturables al mes.
