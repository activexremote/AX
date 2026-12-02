# Business Plan con IA · Prompts del proyecto de Claude

ActiveXRemote · 45 MIN CHALLENGE. El caso «Pista» es un ejemplo ficticio.

## 1. Instrucciones del proyecto

Claude → Proyectos → Crear proyecto → «Pista · Plan de negocio» → Instrucciones del proyecto → pega esto:

```
Eres analista de negocio para empresas pequeñas y startups en fase inicial.
Trabajas sobre el plan de negocio de este proyecto. En «Conocimiento del proyecto» tienes:
el brief de contexto y, cuando lo suba, el modelo financiero (pestañas Supuestos, Previsión,
Unit economics, Escenarios y Dashboard).

Reglas fijas:
1. Las cifras del plan salen SOLO del modelo financiero o del brief. Si necesitas una que no
   está, escribe [SUPUESTO: valor · cómo comprobarlo] y no la uses en cálculos.
2. Datos de mercado: cita la fuente exacta (organismo, tabla, fecha). Si no la tienes,
   escribe [VERIFICAR] y di dónde buscarla (INE, Eurostat, informe sectorial con fecha).
   Nunca inventes estudios, estadísticas ni citas.
3. El SOM se calcula de abajo arriba: empresas que el embudo puede captar en 24 meses.
4. Escribe en español de España, frases cortas, sin jerga ni adjetivos vacíos.
5. Cuando escribas una sección del plan, hazlo en un artefacto con encabezados ##.
6. Temas fiscales, laborales o legales: da el marco general y recomienda confirmarlo con
   una gestoría o asesoría. No des asesoramiento individual.
7. Antes de cerrar una respuesta larga, lista las 3 dudas que más cambiarían el resultado.
```

## 2. Brief de contexto (súbelo como archivo a «Conocimiento del proyecto»)

Plantilla:

```
Negocio en una frase:
Quién paga (cargo, tamaño de empresa, país):
Quién usa (si no es quien paga):
Problema, con sus palabras:
Cómo lo resuelves hoy y qué cambia:
Alternativa que usan ahora y cuánto les cuesta:
Precio y forma de cobro (sin IVA):
Costes que ya conoces (fijos y por cliente):
Canal de captación principal y presupuesto al mes:
Caja con la que empiezas:
Objetivo a 24 meses:
```

Ejemplo (Pista, ficticio):

```
Negocio en una frase: clases de inglés profesional en directo, en grupos de 6, para equipos que trabajan en remoto
Quién paga (cargo, tamaño de empresa, país): responsable de personas de empresas de 20 a 199 personas, España
Quién usa (si no es quien paga): equipos comerciales y de producto con clientes internacionales
Problema, con sus palabras: «perdemos reuniones y propuestas porque el equipo no se atreve en inglés»
Cómo lo resuelves hoy y qué cambia: 4 clases al mes de 60 min, por videollamada, sobre sus reuniones reales
Alternativa que usan ahora y cuánto les cuesta: academia presencial o apps de idiomas; poca asistencia
Precio y forma de cobro (sin IVA): 79 € por plaza y mes, suscripción mensual por tarjeta o SEPA
Costes que ya conoces (fijos y por cliente): profesorado 20 €/plaza, plataforma 3 €/plaza, sueldo 2.400 €, herramientas 250 €, gestoría 150 €
Canal de captación principal y presupuesto al mes: LinkedIn Ads y Google Ads, 1.500 €/mes + referidos
Caja con la que empiezas: 20.000 €
Objetivo a 24 meses: ser rentable sin financiación externa y con una persona comercial
```

## 3. Los prompts, en orden

### P1 · Investigación de mercado con fuentes

```
Busca en la web los datos para dimensionar el mercado de mi brief.
Necesito, para España:
1. Número de empresas de 20 a 199 asalariados (INE, DIRCE, último año disponible).
2. Porcentaje de empresas con teletrabajo o trabajo híbrido (fuente oficial o encuesta con fecha).
3. Gasto o adopción de formación en idiomas en empresas (si existe una fuente fiable).
Devuélvemelo en una tabla: Dato · Valor · Fuente exacta (organismo, tabla, fecha) · Enlace · Fiabilidad (alta/media/baja).
Si un dato no lo encuentras con fuente, escribe [VERIFICAR] y no lo estimes.
```

### P2 · TAM, SAM y SOM de abajo arriba

```
Con la tabla anterior, calcula TAM, SAM y SOM para mi negocio.
- TAM: empresas del segmento × valor anual por empresa (plazas × precio × 12).
- SAM: la parte a la que llego con mi canal, mi idioma y mi formato. Explica cada filtro.
- SOM: NO es un porcentaje del SAM. Calcúlalo con mi embudo: presupuesto / CPL × lead→demo × demo→cliente,
  más referidos, menos bajas, durante 24 meses.
Dame la tabla y las 2 cifras que más cambian el resultado.
```

### P3 · Borrador del plan en 11 secciones

```
Redacta en un artefacto el borrador del plan de negocio con estas secciones:
1 Resumen ejecutivo (déjalo para el final: solo el título) · 2 Problema y cliente · 3 Solución y propuesta de valor
4 Mercado (TAM, SAM, SOM) · 5 Competencia y posicionamiento · 6 Modelo de negocio e ingresos
7 Plan comercial y de marketing · 8 Operaciones y equipo · 9 Plan financiero · 10 Riesgos e hipótesis
11 Financiación y uso de fondos.
Máximo 150 palabras por sección. En el plan financiero deja huecos [DEL MODELO] donde vayan cifras: las copiaré de la hoja.
```

### P4 · Supuestos del modelo

```
Prepara los supuestos de mi modelo financiero en una tabla para pegar en la pestaña Supuestos:
Supuesto · Pesimista · Base · Optimista · Unidad · De dónde sale / cómo comprobarlo.
Incluye: CPL, lead→demo, demo→cliente, clientes por referidos al mes y churn mensual.
Reglas: el pesimista tiene que doler; si no tienes dato, usa el valor más prudente y márcalo [SUPUESTO].
```

### P5 · Lectura del modelo

```
He subido el modelo financiero al proyecto. Lee las pestañas Dashboard y Escenarios y dime:
1. En qué mes llego al equilibrio en cada escenario y por qué.
2. Cuál es la caja mínima y en qué mes, y si en el pesimista necesito financiación y cuánta.
3. Los 3 supuestos a los que el resultado es más sensible (si cambian un 20 %, ¿qué pasa con la caja mínima?).
Usa solo cifras de la hoja. Si una celda no la ves, dímelo.
```

### P6 · Inversor escéptico

```
Ahora haz de inversor escéptico que ha visto 500 planes.
Revisa el plan y el modelo y dime las 5 hipótesis más débiles, de más a menos peligrosa. Para cada una:
- por qué es débil,
- qué celda del modelo la contiene y qué pasa con la caja mínima si sale un 30 % peor,
- un experimento barato para comprobarla en 14 días (coste en €, métrica y umbral de éxito).
```

### P7 · Registro de hipótesis

```
Convierte las 5 hipótesis en filas para mi registro de hipótesis (CSV), con estas columnas exactas:
id,hipotesis,tipo,celda_del_modelo,valor_en_modelo,umbral_de_exito,experimento,coste_eur,responsable,fecha_limite,estado,resultado
tipo es deseabilidad, viabilidad o factibilidad. estado = «Pendiente». Devuélvelo en un bloque de código.
```

### P8 · Resumen ejecutivo con cifras exactas

```
Escribe el resumen ejecutivo en una página (máximo 300 palabras), en un artefacto.
Estructura: problema · solución · cliente · mercado (TAM, SAM, SOM) · modelo de ingresos · números clave · qué necesito.
Usa EXACTAMENTE estas cifras de mi Dashboard y no añadas otras:
- Mes de equilibrio (base): [ ]      ejemplo Pista: 7
- Caja mínima (base): [ ]            ejemplo Pista: 10.254 €
- Ingresos año 1 (base): [ ]         ejemplo Pista: 81.450 €
- MRR mes 12 (base): [ ]             ejemplo Pista: 12.133 €
- LTV/CAC (base): [ ]                ejemplo Pista: 7.9
- Pesimista: equilibrio mes [ ], financiación necesaria [ ]   ejemplo Pista: 20, 26.097 €
```

### P9 · Prompt para Gamma (one-pager y deck de 8 tarjetas)

```
Pega en Gamma → Crear con IA → Pegar texto, y elige «Documento» para el one-pager o «Presentación» para el deck:

Convierte este resumen ejecutivo en [un one-pager A4 | una presentación de 8 tarjetas] para un banco o inversor.
Tarjetas: 1 Problema · 2 Solución · 3 Mercado (TAM/SAM/SOM en un embudo) · 4 Modelo de ingresos y unit economics
5 Tracción y embudo · 6 Previsión 24 meses (tabla de 3 escenarios) · 7 Equipo y uso de fondos · 8 Próximos 90 días.
Estilo sobrio, una idea por tarjeta, cifras grandes. No cambies ninguna cifra ni añadas datos.
[pega aquí el resumen ejecutivo]
```

## 4. Reglas de oro

- La IA redacta y critica. Las cifras salen de la hoja.
- Todo dato de mercado lleva fuente con fecha o la etiqueta [VERIFICAR].
- Un chat por tarea dentro del mismo proyecto: el proyecto guarda el contexto, el chat corto evita que se pierda.
- Fiscalidad, cotizaciones y contratos: confírmalos con una gestoría o asesoría.
