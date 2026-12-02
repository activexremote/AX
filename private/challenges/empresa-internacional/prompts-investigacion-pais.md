# Prompts · Elegir el país de tu empresa (45 MIN CHALLENGE PRO)

> Ejemplo de uso con Nómada Code (empresa inventada). La IA sirve para investigar y preparar
> preguntas, no para decidir: nada de esto es asesoramiento legal ni fiscal. Confirma con una asesoría.

## 0. Instrucciones del proyecto (ChatGPT → Proyectos → Nuevo proyecto → Instrucciones)

Pega esto como instrucciones del proyecto «País de la empresa». Todo lo que hables dentro del
proyecto las respetará, y puedes subir al proyecto la hoja matriz-pais-nomada-code.xlsx.

```
Eres analista de expansión internacional para pequeñas empresas de servicios digitales.
Reglas:
1. No das asesoramiento legal ni fiscal. Preparas resúmenes y preguntas para una asesoría.
2. Cada dato lleva su fuente oficial (registro mercantil, agencia tributaria, boletín oficial,
   programa de gobierno) con URL. Si no la encuentras, escribe «sin fuente oficial».
3. Marca con (verificar) todo dato que pueda haber cambiado o dependa de la situación personal.
4. Siempre separas tres capas: dónde se registra la sociedad, desde dónde se dirige
   (sede de dirección efectiva) y dónde viven las personas socias.
5. Cifras en la moneda original y fecha de la fuente. Nunca inventes importes.
6. Respondes en español de España, en tablas cuando compares.
```

## 1. Investigación profunda (ChatGPT → «Investigación profunda» / Deep research)

```
Compara estos países para abrir una sociedad: España (SL), Estonia (OÜ), Irlanda (Ltd),
Estados Unidos (LLC en Delaware).

Perfil (ejemplo ficticio):
- Personas socias: una vive en Valencia (España) y otra en Ciudad de México (México).
- Las decisiones se toman a medias en videollamada; la cuenta y los contratos se gestionan desde Valencia.
- Clientes: 55 % Europa (EUR) y 45 % EE. UU. (USD). Facturación prevista: 180.000 € el año 1.
- Cobros por transferencia y pasarela. Dos contractors en Latinoamérica el año 2.

Para cada país y estos seis criterios —fiscalidad y doble imposición, coste total a 3 años
(constitución + mantenimiento anual), estructura societaria (socios no residentes, capital,
administradores), banca y cobros en EUR y USD, credibilidad con clientes europeos y
americanos, gestión 100 % en remoto— dame:
1. Lo esencial en dos frases.
2. Qué depende de dónde viven las socias y desde dónde se dirige la empresa.
3. Importes oficiales (tasas, impuestos anuales) con su URL y fecha.
4. Fuente oficial (URL).
Termina con una tabla resumen país × criterio y una lista de lo que debo verificar.
```

## 2. Puntuaciones con justificación

```
Con esa investigación, puntúa de 1 a 5 cada país en cada criterio, desde el punto de vista
de mi perfil. Una línea de justificación por nota. Marca con (verificar) las notas que dependan
de un dato que aún no he comprobado. Devuélvelo como tabla con columnas:
Criterio | España | Estonia | Irlanda | EE. UU. | Justificación
para pegarla en la pestaña Matriz (C4:F9 y columna G).
```

## 3. Abogado del diablo (antes de decidir)

```
Mi matriz da como ganador [país] con [nota] y una ventaja de [x] puntos sobre [segundo].
Haz de abogado del diablo: dame los 5 motivos más fuertes por los que podría ser una mala
elección para mi perfil, ordenados por riesgo, con la fuente oficial de cada uno.
Después dime qué escenario de pesos haría ganar al segundo país.
```

## 4. Preguntas para la asesoría

```
Prepara 20 preguntas para una asesoría internacional sobre abrir la sociedad en [país elegido].
Las socias viven en España y México; la empresa se dirige desde [lugar]; clientes en UE y EE. UU.
Agrúpalas en: residencia fiscal de la sociedad, obligaciones de cada socia en su país,
convenios de doble imposición, facturación e IVA a clientes de la UE y de EE. UU.,
banca y cobros, contabilidad y calendario de declaraciones, coste anual total, contratación de
contractors y qué pasa si una socia cambia de país. Ordénalas de más a menos importante.
```

## Truco: contraste con Perplexity

Pega el prompt 1 en Perplexity con el modo de búsqueda académica o «Investigación» y compara las
fuentes: si las dos herramientas citan la misma fuente oficial con el mismo importe, márcalo como
verificado en la pestaña Fuentes; si no coinciden, conviértelo en pregunta para la asesoría.
