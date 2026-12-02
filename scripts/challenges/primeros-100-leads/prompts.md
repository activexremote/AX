# Prompts de Clay y reglas de calidad · Tus primeros 100 leads

45 MIN CHALLENGE · ActiveXRemote. Caso de ejemplo inventado: «Cifra», dirección financiera a tiempo parcial (CFO fraccional) para startups de software de 10 a 50 personas en España y Portugal.

En Clay, cada prompt va en una columna **+ Add column › Use AI**. Escribe `/` dentro del prompt para insertar una columna de la tabla (aparece como una etiqueta, aquí la escribimos como `{{Columna}}`). Activa la búsqueda web (agente de investigación) sólo en el prompt 1: los otros trabajan con lo que ya hay en la fila y gastan menos.

---

## 0. Tu ICP (pégalo en el prompt 2)

```
Sector: software B2B con producto propio (SaaS)
Tamaño: de 10 a 50 personas
Zona: España y Portugal
Quién decide: CEO, cofundador/a, responsable de finanzas u operaciones
Señal de que lo necesitan ahora: ronda en los últimos 12 meses, o contratando perfiles de finanzas/administración, o abriendo otro país
A quién NO quiero: agencias, consultoras, software a medida, empresas que ya tienen CFO en plantilla, clientes actuales
```

---

## 1. Señal de compra (Use AI + búsqueda web)

**Campos de salida** (Define outputs): `categoria` (texto), `frase` (texto), `fuente_url` (texto).

```
Eres analista de prospección B2B. Investiga la empresa {{Company Name}} ({{Domain}}).
Consulta SOLO su web corporativa, su página de empleo y notas de prensa públicas.

Devuelve:
- categoria: exactamente una de estas cinco, sin cambiar ni una letra:
  "Ronda ≤ 12 meses" | "Contratando finanzas" | "Contratando (otros)" | "Expansión internacional" | "Sin señal"
  Si hay varias, elige la primera de la lista que se cumpla.
- frase: menos de 20 palabras en español. Qué hace la empresa y a quién vende; después, la señal.
  Formato: "Hace <producto> para <cliente>; <señal>."
- fuente_url: la URL donde has visto la señal.

Reglas:
- Si no encuentras información fiable o la web no carga: categoria = "Sin señal", frase = "Sin datos", fuente_url = "".
- No inventes cifras, fechas ni nombres de inversores. Si una fecha no aparece, no la pongas.
- No uses datos personales de nadie: sólo información de la empresa.
```

## 2. Encaje con el ICP (Use AI, sin búsqueda web)

**Campos de salida**: `encaje` (número), `motivo` (texto).

```
Este es mi cliente ideal (ICP):
<pega aquí tu ICP de 6 líneas>

Empresa: {{Company Name}} · Web: {{Domain}} · Empleados: {{Employees}} · País: {{Country}}
Cargo de la persona: {{Title}}
Lo que sabemos: {{Señal.frase}}

Puntúa de 1 a 5 cuánto encaja con el ICP:
5 = encaja en sector, tamaño y cargo, y tiene señal
4 = encaja en sector, tamaño y cargo, sin señal clara
3 = encaja en sector y tamaño; cargo o datos dudosos
2 = falla un criterio importante (tamaño, sector o ya tiene CFO)
1 = está en «A quién NO quiero»

Devuelve encaje (sólo el número) y motivo (menos de 12 palabras, en español).
Si falta información, no subas la nota: elige la más baja que puedas justificar.
```

## 3. Tipo de cargo (fórmula de Clay o Use AI barato)

**Campo de salida**: `tipo`.

```
Clasifica el cargo "{{Title}}" en exactamente una categoría:
"CEO / Fundador" | "Finanzas" | "Operaciones" | "Otro".
Responde sólo con la categoría.
```

## 4. Primera línea personalizada (opcional, para la invitación de LinkedIn)

**Campo de salida**: `linea`.

```
Escribe una frase de menos de 25 palabras, en español y de tú, para abrir una invitación de LinkedIn a {{First Name}}, {{Title}} en {{Company Name}}.
Usa sólo este dato: {{Señal.frase}}.
Nada de halagos genéricos, nada de vender en la primera frase, sin emojis, sin signos de exclamación.
Si {{Señal.frase}} es "Sin datos", responde: "Sin línea".
```

---

## Cómo probar sin gastar de más

1. En la configuración de cada columna, deja activado **Run 10 rows** (o selecciona 10 filas y pulsa *Run*).
2. Revisa las 10 respuestas abriendo la web de cada empresa. Si 2 o más están mal, cambia el prompt, no la tabla.
3. Añade la condición **Only run if** `{{Encaje}} >= 3` en la columna 4: no escribas líneas para quien ya descartaste.
4. Sólo entonces, **Run all rows**.

## Reglas de QA (antes de exportar)

| Control | OK si… |
|---|---|
| Categorías | Sólo aparecen las 5 categorías exactas (filtro de Clay › «is not one of»). |
| «Sin datos» | Menos del 25 % de las filas. Si hay más, revisa la columna Domain. |
| Alucinaciones | 5 filas al azar: la frase coincide con la web. |
| Encaje | Ninguna agencia ni consultora con encaje ≥ 3. |
| Export | Columnas en el orden de la pestaña Leads de `cifra-base-100-leads.xlsx` (A–S). |

## Fórmula de puntuación (Google Sheets o Excel)

```
=IF(OR(T2="Sí",U2="Sí",L2="invalid"),0,O2*Supuestos!$C$5+IFERROR(VLOOKUP(M2,Supuestos!$B$19:$C$23,2,FALSE),0)+IFERROR(VLOOKUP(E2,Supuestos!$B$13:$C$16,2,FALSE),0)+IF(L2="valid",Supuestos!$C$6,IF(L2="catch-all",Supuestos!$C$7,0)))
```

En Google Sheets con configuración regional de España, las comas se escriben como punto y coma (`;`) si pegas la fórmula a mano. Si abres el .xlsx, Sheets la traduce solo.

---

Guía práctica, no asesoría legal. Contacta sólo con datos profesionales, informa del origen del dato en el primer mensaje (art. 14 RGPD) y respeta las normas de cada canal (en España, el art. 21 de la LSSI para el email comercial). Confírmalo con un profesional.
