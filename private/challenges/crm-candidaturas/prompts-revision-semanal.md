# Prompts · revisión semanal y seguimientos

45 MIN CHALLENGE · ActiveXRemote · Remote Professional · Úsalos en Claude o ChatGPT.
Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer. Cambia lo que va entre [corchetes].
Antes de pegar datos: exporta la pestaña Candidaturas como CSV (Archivo › Descargar › CSV) y borra enlaces o notas con datos de otras personas.

## 1. Revisión semanal (adjunta el CSV de Candidaturas)
```
Eres mi analista de búsqueda de empleo. Adjunto mi pipeline de candidaturas en CSV.
Columnas clave: Canal, Etapa (máx.) = la etapa más alta alcanzada (Guardada < Preparada < Enviada < Screening < Entrevistas < Prueba < Final < Oferta), Estado (Activa, Descartada, Sin respuesta, Retirada, Aceptada), Enviada (fecha), Encaje %.

Hazlo en este orden y sin inventar nada que no esté en el CSV:
1. Embudo: cuántas candidaturas llegaron AL MENOS a cada etapa desde Enviada y la tasa de conversión de cada paso.
2. La misma tasa Enviada → Screening por Canal y por tramo de Encaje (< 70 %, 70–84 %, ≥ 85 %).
3. El paso con la conversión más baja y tres hipótesis de por qué, ordenadas por probabilidad, citando las filas que lo apoyan.
4. UN solo cambio para la semana que viene, medible, y cómo sabré el viernes si ha funcionado.
5. Qué candidaturas activas necesitan acción hoy (Fecha próxima ≤ [hoy]).
Si hay menos de 20 enviadas, dilo y no saques conclusiones de tasas.
Formato: tablas cortas y viñetas. Español de España.
```

## 2. Seguimiento 1 con un dato nuevo
```
Escribe el seguimiento 1 de mi candidatura. Va en el mismo hilo del correo, máximo 90 palabras, tono profesional y cercano, sin «espero que estés bien» ni «solo quería».
Puesto: [puesto] · Empresa: [empresa] · ID de la oferta: [ID] · Enviada el: [fecha]
Persona: [nombre y rol, si lo sé; si no, «equipo de selección»]
Motivo concreto por el que me interesa esta empresa: [motivo]
Dato nuevo y útil desde que la envié: [caso publicado / métrica / curso terminado + enlace]
Termina con una sola pregunta que se responda en una línea. Dame 2 versiones y el número de palabras de cada una.
```

## 3. Seguimiento 2 que abre la puerta a un no
```
Escribe el seguimiento 2 (último) de la candidatura a [puesto] en [empresa] ([ID]). Máximo 60 palabras.
Debe: recordar el puesto, ofrecer 20 minutos y decir que también me ayuda saber si ya han avanzado con otras personas.
No debe: sonar a reproche ni repetir el primer seguimiento.
```

## 4. Agradecimiento tras la entrevista
```
Acabo de tener [screening / entrevista con hiring manager / panel] para [puesto] en [empresa] con [nombre, rol].
Notas de la conversación: [3–5 viñetas: qué les preocupa, qué proyecto mencionaron, qué prometí enviar, próximos pasos y fecha].
Escribe un agradecimiento de menos de 120 palabras que retome UNA de sus preocupaciones y la conecte con una experiencia mía concreta: [experiencia con cifra].
Incluye lo que prometí enviar y la fecha de los próximos pasos que me dieron.
```

## 5. Post mortem de un no (5 minutos)
```
Me han descartado de [puesto] en [empresa] en la etapa [etapa]. Esto es lo que sé: [motivo si lo dieron, notas de la entrevista, requisitos de la oferta pegados abajo].
Compara la oferta con mi CV (pegado abajo) y dime:
1. Los 3 requisitos donde mi CV es más débil para esta oferta, citando la frase exacta de la oferta.
2. Si el problema parece de encaje (no debía haberme postulado), de CV (no lo demuestra) o de entrevista.
3. Una regla para filtrar mejor las próximas ofertas guardadas.
No me animes: sé concreto.
[OFERTA]
[MI CV]
```

## 6. Puntuar el encaje antes de guardar una oferta
```
Puntúa de 0 a 100 mi encaje con esta oferta. Reparte así: requisitos imprescindibles (50), deseables (20), remoto compatible con [España / mi zona horaria] (15), banda salarial ≥ [mi mínimo] o desconocida (15).
Lista cada requisito imprescindible con «Cumplo / Parcial / No cumplo» y la prueba de mi CV.
Si el remoto no es compatible con mi país, pon 0 en ese bloque y avísame en la primera línea.
[OFERTA]
[MI CV]
```

## 7. Búsqueda de Gmail para el filtro «Candidaturas»
```
from:(greenhouse OR lever OR ashbyhq OR workable OR teamtailor OR personio OR smartrecruiters OR myworkday)
```
