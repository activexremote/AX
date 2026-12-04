# Tu CRM de candidaturas en Notion · guía de montaje

45 MIN CHALLENGE · ActiveXRemote · Remote Professional
Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer (persona y empresas ficticias).
Archivo que acompaña a esta guía: `notion-candidaturas.csv` (30 candidaturas de ejemplo).

## 1. Importar la base de datos (3 min)
1. En Notion: barra lateral › **Settings** (Configuración) › **Import** › **CSV**. También puedes escribir `/csv` en una página.
2. Sube `notion-candidaturas.csv` y elige **crear una base de datos nueva**.
3. En el mapeo de columnas, fija el tipo de cada propiedad:

| Propiedad | Tipo | Opciones |
|---|---|---|
| Candidatura | Título | «Empresa · Puesto» |
| Empresa, Puesto, Zona, ATS, Notas | Texto | |
| Enlace | URL | |
| Canal | Select | Easy Apply · Web / ATS · Referencia · Recruiter · Red / evento |
| Etapa | Select (o Status) | Guardada · Preparada · Enviada · Screening · Entrevistas · Prueba · Final · Oferta |
| Estado | Select | Activa · Descartada · Sin respuesta · Retirada · Aceptada |
| Encaje | Número (formato %) si lo divides entre 100, o número 0–100 | |
| Guardada, Enviada, Último contacto | Fecha | |
| Seguimientos hechos | Número | 0, 1 o 2 |

Si una fecha se importa como texto, cambia el tipo de la propiedad a **Fecha**: Notion convierte `2026-11-27` sin perder el dato.
Para añadir más filas otro día desde un CSV: abre la base de datos a página completa › `••` › **Merge with CSV**. Ojo: añade filas, no actualiza las que ya existen, y las cabeceras deben llamarse igual que las propiedades.

## 2. Fórmulas (copiar y pegar)
Crea cada propiedad como **Fórmula** con estos nombres exactos.

**Seguimiento 1** (+5 días laborables). En Notion `day()` devuelve 1 = lunes … 7 = domingo. Si envías entre semana, +5 laborables son exactamente +7 naturales; si envías en sábado, +6; en domingo, +5.
```
dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 6, if(day(prop("Enviada")) == 7, 5, 7)), "days")
```

**Seguimiento 2** (+10 días laborables = +14 naturales entre semana):
```
dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 13, if(day(prop("Enviada")) == 7, 12, 14)), "days")
```
Notion no conoce tus festivos: si entre medias hay uno (8 de diciembre, por ejemplo), suma un día a mano o fíate de la hoja de Google Sheets, que sí los salta.

**Próximo seguimiento** (sólo cuenta si la candidatura está viva y en «Enviada»; si no, la manda lejos para que no salga en la vista de hoy):
```
if(prop("Estado") == "Activa" and prop("Etapa") == "Enviada", if(prop("Seguimientos hechos") == 0, prop("Seguimiento 1"), prop("Seguimiento 2")), dateAdd(now(), 3650, "days"))
```

**Alerta**:
```
if(prop("Estado") != "Activa" or prop("Etapa") != "Enviada", "", if(prop("Seguimientos hechos") >= 2, "Cerrar", if(formatDate(prop("Próximo seguimiento"), "YYYY-MM-DD") < formatDate(now(), "YYYY-MM-DD"), "Vencido", if(formatDate(prop("Próximo seguimiento"), "YYYY-MM-DD") == formatDate(now(), "YYYY-MM-DD"), "Hoy", ""))))
```

**Nº etapa** (para ordenar y para el embudo):
```
ifs(prop("Etapa") == "Guardada", 1, prop("Etapa") == "Preparada", 2, prop("Etapa") == "Enviada", 3, prop("Etapa") == "Screening", 4, prop("Etapa") == "Entrevistas", 5, prop("Etapa") == "Prueba", 6, prop("Etapa") == "Final", 7, prop("Etapa") == "Oferta", 8, 0)
```

**Días sin respuesta**:
```
if(empty(prop("Último contacto")), 0, dateBetween(now(), prop("Último contacto"), "days"))
```

## 3. Vistas (5 min)
1. **Pipeline** · Tablero agrupado por **Etapa**. Filtro: Estado = Activa. Ordena por Nº etapa. Arrastra cada tarjeta cuando cumpla el criterio de salida (abajo).
2. **Hoy toca seguir** · Tabla. Filtros: Estado = Activa · Etapa = Enviada · Próximo seguimiento **es igual o anterior a** Hoy. Propiedades visibles: Candidatura, Canal, Enviada, Seguimientos hechos, Próximo seguimiento, Alerta, Enlace.
3. **Cerradas** · Tabla. Filtro: Estado no es Activa. Agrupa por Estado. Es tu archivo: no lo borres, lo necesitas para el embudo.
4. **Por canal** · Tabla agrupada por **Canal** con el cálculo «Contar» al pie y filtro Nº etapa ≥ 3. Cambia el filtro a ≥ 4 para ver cuántas llegaron a screening en cada canal.
5. Si tu plan incluye vistas de **Gráfico**, crea uno de barras con eje X = Etapa y filtro Nº etapa ≥ 3. Si no, usa la pestaña Embudo de la hoja.

## 4. Recordatorio dentro de Notion
Las fórmulas no admiten recordatorio. Si quieres que Notion te avise, añade una propiedad **Fecha** «Recordar» y, al enviar, copia ahí el Seguimiento 1 y elige en el calendario **Recordatorio › El día del evento (9:00)**. El aviso automático diario sin tocar nada está en la hoja: `recordatorios-seguimiento.gs`.

## 5. Plantilla de página para cada candidatura
En la base de datos: flecha junto a **Nuevo** › **+ Nueva plantilla** › «Candidatura». Dentro:
- **Oferta (copia literal)**: pega aquí el texto completo de la oferta el día que la guardas. Las ofertas se borran cuando cierran y lo necesitarás para preparar la entrevista. El Web Clipper de Notion (notion.com/web-clipper) la guarda en un clic.
- **Por qué encajo (3 viñetas con cifras)**.
- **Persona de dentro**: nombre, rol, cómo la encontré, fecha del mensaje.
- **Registro**: fecha · qué pasó · siguiente paso.
- **Preguntas que me hicieron** (después de cada entrevista, en 5 minutos).

## 6. Criterios de salida de cada etapa
| Etapa | Pasa a la siguiente cuando… |
|---|---|
| Guardada | La oferta encaja (≥ 70 % de requisitos), es remota de verdad para tu país y sabes la fecha límite o la has guardado hoy. |
| Preparada | CV adaptado a las palabras clave de la oferta, respuestas del formulario escritas y una persona de dentro buscada. |
| Enviada | Enviada por el mejor canal disponible, con fecha. Sale de aquí cuando responde una persona (no un correo automático). |
| Screening | Llamada con recruiter hecha o agendada. Sale con el siguiente paso confirmado por escrito. |
| Entrevistas | Entrevista con hiring manager o panel. Sale con invitación a prueba o a la ronda final. |
| Prueba | Caso, ejercicio o prueba técnica entregada dentro de plazo. |
| Final | Última ronda o referencias pedidas. Sale con oferta o con un no. |
| Oferta | Oferta por escrito con sueldo, tipo de contrato y fecha de inicio. |

Cierres: **Descartada** (te dicen que no), **Sin respuesta** (dos seguimientos y 5 días laborables más sin nada), **Retirada** (te retiras tú: anota por qué), **Aceptada**.
Regla: la Etapa nunca baja. Un «no» cambia el Estado, no la Etapa. Así sabes hasta dónde llegaste.

## 7. Alternativa: Teal
Si prefieres no montar nada, el tracker gratuito de Teal (extensión de Chrome «Teal - Job Search Companion») guarda ofertas de los portales con un clic y tiene su propio tablero por etapas. Exporta o copia tus datos cada viernes a la hoja para mantener el embudo por canal, que es lo que de verdad te dice dónde fallas.
