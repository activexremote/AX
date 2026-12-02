# Prompt · Auditoría del presupuesto de un equipo remoto

> 45 MIN CHALLENGE PRO · ActiveXRemote. Úsalo en Claude o ChatGPT. No pegues datos personales de candidatos
> (nombres, DNI, direcciones): basta con el rol, el país y las cifras.

## Cómo usarlo

1. En Google Sheets, pestaña **Equipo**, selecciona **A4:Q13** y copia (⌘C / Ctrl+C).
2. Abre una conversación nueva, pega el prompt de abajo y, al final, el contenido copiado.
3. Revisa la tabla que te devuelve. Corrige la hoja y vuelve a mirar **Equipo!N12** (% del presupuesto).
4. Lo que la IA marque como dudoso, compruébalo en la calculadora de costes de empleo o con una asesoría: no lo des por bueno.

## Prompt

```
Actúa como controller financiero de una startup que contrata en remoto en varios países.
Te pego mi presupuesto de equipo (exportado de una hoja de cálculo, separado por tabuladores).
1. Señala, fila por fila, los costes que faltan o parecen bajos: cargas del empleador, pagas extra, costes obligatorios del país (seguros, revisiones médicas, compensación del teletrabajo), equipo y su envío, licencias, selección, divisa, cuota del proveedor y provisión para el fin de contrato.
2. Marca con «RIESGO DE CLASIFICACIÓN» los contractors cuya descripción se parezca a un empleo (horario fijo, exclusividad, dirección diaria, herramientas y marca de la empresa).
3. Dame tres preguntas concretas para el proveedor de EOR y tres para una asesoría laboral del país.
No inventes tipos de cotización ni importes: si no sabes una cifra, dilo y dime en qué fuente oficial mirarla.
Responde en una tabla: Fila · Problema · Por qué importa · Qué hacer.

PRESUPUESTO:
[pega aquí la hoja Equipo]
```

## Seguimiento útil

```
Ahora reescribe la tabla de países de mi pestaña Supuestos con una columna nueva «Qué comprobar», una línea por país, con la fuente oficial donde mirarlo (organismo de Seguridad Social o equivalente).
```

```
Con mi presupuesto actual, propón tres formas de bajar el total por debajo del 95 % del presupuesto sin bajar salarios: país, fecha de incorporación, modalidad u operativos. Para cada una, di el riesgo que tiene.
```

## Ejemplo de respuesta esperada (caso inventado)

| Fila | Problema | Por qué importa | Qué hacer |
|---|---|---|---|
| 5 · Backend Polonia | Cuota del proveedor a 0 | El total está infravalorado | Pide presupuesto por escrito y rellena la columna M |
| 6 · Diseño Portugal | Revisar si el bruto anual incluye las 14 pagas | Si no, el coste sale un 14 % bajo | Confirma que 34.000 € es la suma de las 14 pagas |
| 7 · Soporte Colombia | RIESGO DE CLASIFICACIÓN: horario fijo, exclusividad, fijo mensual | Puede tratarse como relación laboral | Consulta con una asesoría laboral en Colombia; compara con un presupuesto de EOR |

---
Caso de ejemplo inventado. Cifras ilustrativas. No es asesoramiento legal, laboral ni fiscal.
