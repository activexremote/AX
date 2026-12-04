# Plantillas para la prueba para llevar a casa (take-home)

_Caso de EJEMPLO inventado: Dani Ferrán (analista de datos de producto) y Lumo Analytics (empresa ficticia). Cambia los datos por los tuyos._

## 1. Email de preguntas (envíalo en los primeros 30 minutos)

Regla: tres preguntas como máximo, numeradas, y cada una con su supuesto. Después sigues trabajando: no esperas la respuesta.

### Plantilla
```
Asunto: Prueba de [puesto] · 3 preguntas rápidas antes de empezar

Hola, [nombre]:

Gracias por la prueba. Empiezo hoy y la entrego antes del [fecha].
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. [Pregunta de alcance] (Supongo: [supuesto 1].)
2. [Pregunta sobre los datos o el entorno] (Supongo: [supuesto 2].)
3. [Pregunta sobre el formato de entrega] (Supongo: [supuesto 3].)

Mantendré el tiempo en unas [4] horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
[Tu nombre]
```

### Ejemplo (inventado)
```
Asunto: Prueba de Product Data Analyst · 3 preguntas rápidas antes de empezar

Hola, Irene:

Gracias por la prueba. Empiezo hoy y la entrego antes del martes 8.
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. ¿«Retención del mes 2» es seguir activo a los 60 días del alta? (Supongo que sí.)
2. ¿Las cancelaciones por impago cuentan como bajas? (Supongo que no: las separo.)
3. ¿Preferís un notebook o un informe en PDF? (Supongo notebook + README.)

Mantendré el tiempo en unas 4 horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
Dani
```

## 2. Supuestos y decisiones

### Supuestos (si alguno es falso, cambia esto)
| # | Supuesto | Por qué | Si es falso… |
|---|---|---|---|
| S1 | Retención del mes 2 = seguir activo a los 60 días del alta. | Es la definición más habitual en suscripción. | Recalculo con la definición de Lumo; el resto del análisis no cambia. |
| S2 | Las bajas por impago no son bajas voluntarias. | Tienen otra causa y otra solución (cobros). | Las sumo y lo indico en Limitaciones. |
| S3 | Entrego notebook + README en un repositorio. | Es lo que permite reproducir el análisis. | Exporto el notebook a PDF. |
| S4 | | | |

### Registro de decisiones
| Hora | Decisión | Alternativa descartada | Motivo |
|---|---|---|---|
| 09:40 | Analizo por cohorte de alta mensual. | Retención global por mes. | La caída solo aparece en las cohortes de marzo a junio. |
| 10:15 | Separo las bajas por impago (S2). | Tratarlas como voluntarias. | Mezclarlas esconde el efecto del onboarding. |
| 11:30 | Dejo fuera el modelo predictivo de bajas. | Entrenar un modelo. | No cabe en 4 h; va a «Con más tiempo haría». |
| | | | |

## 3. Lista de recorte (decídela antes de que falte tiempo)

**Imprescindible**
- [ ] Responder a las dos preguntas del enunciado.
- [ ] Tres acciones priorizadas con su impacto esperado.
- [ ] README que se lee en 2 minutos y vídeo de menos de 5.

**Deseable**
- [ ] Un panel interactivo.
- [ ] Tests del código de limpieza.

**Fuera de alcance (Con más tiempo haría)**
- [ ] Un modelo predictivo de bajas.
- [ ] Cruzar con datos de soporte.

Lo que queda fuera no desaparece: pasa a «Con más tiempo haría» en el README.

## 4. README

### Plantilla
```markdown
# [Título del entregable en una frase con el resultado]

**TL;DR** · [El hallazgo principal en una línea, con su número.]
[Las tres recomendaciones, en orden, una línea cada una.]

Vídeo de 5 minutos: [enlace de Loom]
Tiempo invertido: [3 h 50 min] (recomendado: [4 h]).

## Cómo ejecutarlo
1. Requisitos: [versión, librerías].
2. `[un solo comando]`
3. Resultado: [dónde aparecen los gráficos o el informe].

## Qué he hecho
- [Pasos, en 3–5 viñetas.]

## Resultados
[Gráfico o tabla clave + una frase de lectura.]

## Decisiones y supuestos
- [S1…, D1…: enlaza al documento de supuestos.]

## Limitaciones
- [Qué no cubre y por qué.]

## Con más tiempo haría
1. [Lo siguiente más valioso.]
2. [Otra mejora concreta.]
```

### Ejemplo (inventado, recortado)
```markdown
# La retención del mes 2 cae por el onboarding de 3 pasos de las cohortes de marzo a junio

**TL;DR** · Las cohortes que pasaron por el onboarding nuevo retienen menos en el mes 2 que las anteriores. Es un resultado del EJEMPLO inventado: en tu prueba, pon tu número.
1. Volver a un onboarding de 1 paso para el plan mensual.
2. Email de activación el día 3 a quien no ha creado su primer informe.
3. Separar las bajas por impago y tratarlas con reintentos de cobro.

Vídeo de 5 minutos: [enlace de Loom]
Tiempo invertido: 3 h 50 min (recomendado: 4 h).

## Cómo ejecutarlo
1. Requisitos: Python 3.12, pandas, matplotlib (requirements.txt).
2. `make report`
3. Resultado: informe en `output/retencion.html`.

## Decisiones y supuestos
- S1: retención del mes 2 = activo a los 60 días del alta.
- S2: las bajas por impago se analizan aparte.
- D3: el modelo predictivo queda fuera por tiempo.

## Limitaciones
- Solo seis meses de datos: no se puede ver estacionalidad.

## Con más tiempo haría
1. Un modelo predictivo de bajas con las señales de la primera semana.
2. Cruzar con los tiques de soporte del primer mes.
```

## 5. Guion del walkthrough en Loom (≤ 5 minutos)

| Minuto | Parte | Segundos | Qué dices y enseñas |
|---|---|---|---|
| 0:00 | Contexto | 20 | Quién eres, qué te pidieron y en qué vas a centrar el vídeo. |
| 0:20 | Resultado | 70 | El hallazgo y las tres acciones. Lo primero, no lo último. |
| 1:30 | Cómo | 90 | El recorrido por el análisis: solo las dos o tres pantallas clave. |
| 3:00 | Decisiones | 60 | Supuestos, lo que descartaste y por qué. Aquí se ve el criterio. |
| 4:00 | Siguiente paso | 40 | Qué harías con más tiempo y una invitación a comentarlo juntos. |
| | **Total** | **280 (4:40)** | Te quedan 20 s de margen antes del corte de 5 minutos del plan gratuito. |

Antes de grabar: abre las pestañas en el orden del guion (README › análisis › gráfico clave › supuestos), cierra notificaciones y pon tu cara en la burbuja de cámara.
Después: recorta inicio y final, título «[Tu nombre] · Prueba [puesto] · [empresa]» y pega el enlace arriba del README.
