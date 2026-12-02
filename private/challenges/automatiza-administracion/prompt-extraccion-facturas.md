# Prompt de extracción de facturas · Gemini + Make

45 MIN CHALLENGE · Automatiza tu administración · ActiveXRemote
Caso de ejemplo ficticio: Lumen Consultoría Remota, S.L. Cambia el nombre y el NIF por los tuyos.

Este archivo tiene todo lo que necesita el módulo de IA del escenario:

1. El prompt de sistema (las reglas).
2. El esquema JSON que obliga a la IA a responder siempre con la misma forma.
3. El cuerpo de la llamada para el módulo **Google Gemini AI › Make an API call** de Make.
4. Las respuestas esperadas con los 5 PDF de prueba.

> Datos fiscales y personales: usa una clave de la API de Gemini con **facturación activada** (nivel de pago).
> En el nivel gratuito, Google indica que el contenido puede usarse para mejorar sus productos.
> Consulta los términos vigentes en https://aistudio.google.com/docs/pricing antes de enviar facturas reales.

---

## 1 · Prompt de sistema

```text
Eres el asistente de administración de Lumen Consultoría Remota, S.L. (NIF B00000000).
Recibes UN documento PDF que ha llegado por email como posible factura de un proveedor.
Tu único trabajo es leerlo y devolver un JSON que cumpla el esquema. No escribas nada más.

Reglas:
1. Copia los datos tal como aparecen en el documento. Nunca inventes ni completes un dato que no esté: usa null.
2. Importes en euros, con punto decimal y dos decimales (1234.50), sin símbolo de moneda ni separador de miles.
3. Fechas en formato AAAA-MM-DD. Si el documento usa DD/MM/AAAA, conviértela.
4. es_factura = true solo si es una factura completa o simplificada (o una rectificativa). Proformas, presupuestos, albaranes, confirmaciones de pedido, recibos sin datos fiscales, newsletters y contratos: false.
5. NIF del proveedor sin espacios ni guiones, en mayúsculas. Si es de otro país de la UE, con el prefijo del NIF-IVA (IE…, DE…). Nunca devuelvas el NIF B00000000: ése es el cliente, no el proveedor.
6. Si hay varios tipos de IVA, una entrada por tipo en lineas_iva; base_imponible y cuota_iva son la suma de todas las líneas y tipo_iva es null.
7. Retención de IRPF: si la factura la aplica, retencion_porcentaje (p. ej. 15) y retencion_importe; si no, 0 y 0.
8. inversion_sujeto_pasivo = true si el documento dice «inversión del sujeto pasivo», «reverse charge», «autoliquidación» o es de un proveedor de la UE sin IVA repercutido.
9. total = el importe a pagar que figura en el documento.
10. categoria: elige UNA de esta lista: Alquiler y coworking | Software y SaaS | Hosting y dominios | Telefonía e internet | Servicios profesionales | Diseño y freelance | Material de oficina | Viajes y desplazamientos | Formación | Otros.
11. alias_archivo: nombre comercial del proveedor en minúsculas, sin tildes ni eñes, palabras unidas por guiones, máximo 30 caracteres (p. ej. «coral-coworking»).
12. confianza: de 0 a 1. Baja de 0.85 si el PDF está escaneado, borroso o cortado, o si algún dato no cuadra.
13. avisos: lista corta de problemas (falta el NIF, la suma no cuadra, varios tipos de IVA, es una proforma…). Lista vacía si no hay ninguno.
```

## 2 · Esquema JSON (responseJsonSchema)

```json
{
  "type": "object",
  "properties": {
    "es_factura": {
      "type": "boolean"
    },
    "tipo_documento": {
      "type": "string",
      "enum": [
        "factura",
        "factura_simplificada",
        "rectificativa",
        "proforma",
        "presupuesto",
        "recibo",
        "otro"
      ]
    },
    "proveedor_nombre": {
      "type": [
        "string",
        "null"
      ]
    },
    "proveedor_nif": {
      "type": [
        "string",
        "null"
      ]
    },
    "numero_factura": {
      "type": [
        "string",
        "null"
      ]
    },
    "fecha_factura": {
      "type": [
        "string",
        "null"
      ],
      "description": "AAAA-MM-DD"
    },
    "concepto": {
      "type": [
        "string",
        "null"
      ],
      "description": "Resumen en menos de 60 caracteres"
    },
    "categoria": {
      "type": "string",
      "enum": [
        "Alquiler y coworking",
        "Software y SaaS",
        "Hosting y dominios",
        "Telefonía e internet",
        "Servicios profesionales",
        "Diseño y freelance",
        "Material de oficina",
        "Viajes y desplazamientos",
        "Formación",
        "Otros"
      ]
    },
    "base_imponible": {
      "type": [
        "number",
        "null"
      ]
    },
    "tipo_iva": {
      "type": [
        "number",
        "null"
      ],
      "description": "21, 10, 4 o 0; null si hay varios"
    },
    "cuota_iva": {
      "type": [
        "number",
        "null"
      ]
    },
    "lineas_iva": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "base": {
            "type": "number"
          },
          "tipo": {
            "type": "number"
          },
          "cuota": {
            "type": "number"
          }
        },
        "required": [
          "base",
          "tipo",
          "cuota"
        ]
      }
    },
    "retencion_porcentaje": {
      "type": "number"
    },
    "retencion_importe": {
      "type": "number"
    },
    "total": {
      "type": [
        "number",
        "null"
      ]
    },
    "moneda": {
      "type": "string"
    },
    "inversion_sujeto_pasivo": {
      "type": "boolean"
    },
    "alias_archivo": {
      "type": "string"
    },
    "confianza": {
      "type": "number"
    },
    "avisos": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  },
  "required": [
    "es_factura",
    "tipo_documento",
    "proveedor_nombre",
    "proveedor_nif",
    "numero_factura",
    "fecha_factura",
    "categoria",
    "base_imponible",
    "cuota_iva",
    "lineas_iva",
    "retencion_porcentaje",
    "retencion_importe",
    "total",
    "inversion_sujeto_pasivo",
    "alias_archivo",
    "confianza",
    "avisos"
  ]
}
```

## 3 · Llamada en Make (Google Gemini AI › Make an API call)

- **URL:** `/v1beta/models/gemini-4-hydrogen:generateContent`
  (si en AI Studio usas otro modelo, cambia solo el nombre entre `models/` y `:generateContent`)
- **Method:** POST
- **Headers:** `Content-Type: application/json` (la clave la añade la conexión de Make)
- **Body:** el JSON de abajo, sustituyendo los dos textos «pega aquí…» por el prompt de sistema
  (como cadena JSON, con los saltos de línea escapados) y por el esquema del apartado 2.

```json
{
  "systemInstruction": {
    "parts": [
      {
        "text": "«pega aquí el prompt de sistema»"
      }
    ]
  },
  "contents": [
    {
      "role": "user",
      "parts": [
        {
          "inlineData": {
            "mimeType": "application/pdf",
            "data": "{{base64(3.data)}}"
          }
        },
        {
          "text": "Extrae los datos de esta factura. Nombre del adjunto: {{3.fileName}}. Remitente: {{1.from.address}}."
        }
      ]
    }
  ],
  "generationConfig": {
    "temperature": 0,
    "responseMimeType": "application/json",
    "responseJsonSchema": "«pega aquí el esquema»"
  }
}
```

Mapeo de pastillas (los números dependen del orden de tus módulos):
- `1.` Gmail › Watch emails · `2.` Gmail › List email attachments and media · `3.` Iterator (un adjunto)
- `3.data` es el binario del PDF: «Return media or attachment file data» tiene que estar en **Yes** en el módulo 2.

Después, **JSON › Parse JSON** con:

```text
{{4.body.candidates[1].content.parts[1].text}}
```

Ojo: en Make los arrays empiezan en **1**, no en 0.
Pulsa «Generate» en «Data structure» y pega una de las respuestas esperadas de abajo para que Make cree la estructura.

## 4 · Condiciones del router

Ruta **Lista** (todas deben cumplirse):
- `es_factura` = true
- `confianza` ≥ 0.85
- `length(lineas_iva)` ≤ 1
- `abs(base_imponible + cuota_iva - retencion_importe - total)` ≤ 0.02
- `proveedor_nif` existe y no es B00000000

Ruta **REVISAR**: marcada como *fallback* (se ejecuta si la otra no se cumple).

## 5 · Respuestas esperadas con los PDF de prueba

Solo se muestran los campos que importan. Si tu prueba no coincide, ajusta el prompt (regla por regla) y vuelve a probar en AI Studio antes de tocar Make.

### prueba-01-factura-normal.pdf
Ruta esperada: **Lista → T4**

```json
{
  "es_factura": true,
  "proveedor_nif": "B00000033",
  "numero_factura": "PO-5602",
  "fecha_factura": "2026-12-02",
  "base_imponible": 52.0,
  "tipo_iva": 21,
  "cuota_iva": 10.92,
  "retencion_importe": 0,
  "total": 62.92,
  "inversion_sujeto_pasivo": false,
  "alias_archivo": "papeleria-ondas"
}
```

### prueba-02-factura-con-retencion.pdf
Ruta esperada: **Lista → T4 (retención → modelo 111)**

```json
{
  "es_factura": true,
  "proveedor_nif": "00000000T",
  "numero_factura": "2026-041",
  "base_imponible": 400.0,
  "tipo_iva": 21,
  "cuota_iva": 84.0,
  "retencion_porcentaje": 15,
  "retencion_importe": 60.0,
  "total": 424.0
}
```

### prueba-03-factura-intracomunitaria.pdf
Ruta esperada: **Lista → T4 (ISP)**

```json
{
  "es_factura": true,
  "proveedor_nif": "IE0000000AA",
  "numero_factura": "INV-4730",
  "base_imponible": 120.0,
  "tipo_iva": 0,
  "cuota_iva": 0,
  "total": 120.0,
  "inversion_sujeto_pasivo": true,
  "categoria": "Software y SaaS"
}
```

### prueba-04-dos-tipos-iva.pdf
Ruta esperada: **REVISAR (varios tipos de IVA: se registra en dos filas a mano)**

```json
{
  "es_factura": true,
  "numero_factura": "VR-78040",
  "tipo_iva": null,
  "lineas_iva": [
    {
      "base": 80.0,
      "tipo": 10,
      "cuota": 8.0
    },
    {
      "base": 20.0,
      "tipo": 21,
      "cuota": 4.2
    }
  ],
  "base_imponible": 100.0,
  "cuota_iva": 12.2,
  "total": 112.2
}
```

### prueba-05-proforma.pdf
Ruta esperada: **REVISAR (no es una factura: no se contabiliza)**

```json
{
  "es_factura": false,
  "tipo_documento": "proforma"
}
```


## 6 · Cómo probar el prompt sin Make (5 minutos)

1. Abre https://aistudio.google.com y crea un chat nuevo.
2. Pega el prompt de sistema en «System instructions».
3. En la configuración de la derecha activa «Structured output» y pega el esquema.
4. Temperatura: 0.
5. Arrastra `prueba-01-factura-normal.pdf` y escribe: «Extrae los datos de esta factura.»
6. Compara la respuesta con el apartado 5. Repite con las cinco.

## 7 · Versión para otras IA

El mismo prompt y el mismo esquema funcionan con la API de OpenAI (Structured Outputs) o con la de Claude
(herramienta con `input_schema`). Cambia solo el módulo de Make y la ruta de la respuesta en Parse JSON.

---
Ejemplo ficticio con fines formativos. Los tipos de IVA, retenciones e inversión del sujeto pasivo deben confirmarse con tu gestoría.
