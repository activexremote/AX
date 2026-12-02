import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 18 · Construye tu primer equipo remoto: roles, salarios y estructura
//  (versión PRO)
//
//  El caso que se construye en pantalla: «Tilde», una agencia de traducción
//  y localización online de Sevilla que factura 310.000 € con la fundadora y
//  nueve traductores freelance, y quiere pasar a un equipo de seis personas en
//  España, Portugal y Colombia. Es inventada a propósito, igual que todas sus
//  cifras: ninguna es un dato real de mercado ni de ActiveXRemote.
//
//  Herramientas, por orden: Miro (inventario y organigrama), la calculadora
//  salarial de la Guía Hays 2026 (benchmark), Google Sheets (el modelo) y la
//  calculadora de costes de empleo de Deel (contraste del coste empleador).
//  Deel se dibuja con trazo genérico, sin logotipo ni badges, y no se habla de
//  sus precios. Los porcentajes de coste empleador son ILUSTRATIVOS y se
//  mandan a comprobar en la fuente oficial y con una asesoría.
//
//  Los descargables se generan con scripts/challenges/primer-equipo-remoto/
//  build.py y viven en private/challenges/primer-equipo-remoto/. Las cifras
//  que dice la narración (37,5 %, 157.538 €…) son las que calcula esa hoja.
// ══════════════════════════════════════════════════════════

const DEEL_UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";

export const ROLE_CARD = `ROL:
Misión (una frase: para qué existe este rol):
Resultados a 30 · 60 · 90 días (medibles):
Responsabilidades (máximo 5):
Decide sin pedir permiso:
Se mide por (1–2 indicadores):
Reporta a:
Horas de solape (con zona horaria):
País · modalidad · fase · mes de inicio:
Banda (mínimo · medio · máximo):`;

export const ROLE_CARD_EXAMPLE = `Rol: Operaciones y proyectos
Misión: que cada encargo llegue a tiempo, con calidad y con margen.
Resultados 90 días: entregas a tiempo ≥ 95 % · margen por proyecto visible
Decide sin pedir permiso: asignación de encargos y descuentos ≤ 5 %
Se mide por: % entregas a tiempo · margen bruto por proyecto
Horas de solape: 10:00–14:00 CET
Banda: 29.300 € · 34.500 € · 39.700 €`;

export const PROMPT_AREAS = `Te paso el inventario de tareas de mi negocio en CSV (tarea, frecuencia, horas_semana,
quien_lo_hace_hoy). Agrúpalas en 4-6 áreas por afinidad. Para cada área dame:
1. nombre, 2. tareas que incluye, 3. horas a la semana que suma,
4. qué rol la cubriría y si puede compartir rol con otra área al principio.
Al final, dime cuántas horas semanales hace hoy la persona fundadora y cuáles
liberaría primero para recuperar tiempo de dirección.

[pega aquí inventario-tareas-tilde.csv o el tuyo]`;

export const BAND_FORMULAS = `Hoja «Benchmark» (fila 5 = primer rol)
E5  =ROUND(MEDIAN(B5:D5),-2)                         punto medio = mediana de 3 fuentes
F5  =(MAX(B5:D5)-MIN(B5:D5))/E5                      dispersión: si pasa del 20 %, revisa el nivel

Hoja «Roles» (fila 5 = primer rol)
I5  =VLOOKUP(B5,Benchmark!$A$5:$E$9,5,FALSE)         punto medio de referencia
J5  =VLOOKUP(F5,Supuestos!$A$23:$B$25,2,FALSE)       zona del país
K5  =VLOOKUP(J5,Supuestos!$A$16:$C$18,3,FALSE)       factor de la zona
L5  =ROUND(I5*K5,-2)                                 medio ajustado
M5  =ROUND(L5*(1-Supuestos!$B$12),-2)                mínimo (−15 %)
N5  =ROUND(L5*(1+Supuestos!$B$12),-2)                máximo (+15 %)
P5  =O5/L5                                           compa-ratio de la oferta (objetivo 0,95–1,05)
Q5  =IF(O5>N5,"Fuera de banda (alto)",IF(O5<M5,"Bajo el mínimo","En banda"))

En Google Sheets en español, las fórmulas se traducen solas al abrir el .xlsx
(BUSCARV, MEDIANA, REDONDEAR, SI…) y el separador pasa a «;».`;

export const COST_FORMULAS = `Hoja «Coste» (fila 5 = primer rol)
D5  =Roles!O5+Roles!R5                                          salario + variable
E5  =IF(C5="Contractor",0,VLOOKUP(B5,Supuestos!$A$23:$C$25,3,FALSE))   % coste empleador
F5  =D5*E5                                                      cotización de empresa
G5  =IF(C5="EOR",Supuestos!$B$11*12,0)                          cuota EOR (pide la tuya)
J5  =D5+F5+G5+H5+I5                                             coste total anual
K5  =J5/12                                                      coste mensual

Hoja «Plan 12 meses»
C5  =IF(C$4>=Roles!$S5,Coste!$K5,0)        el rol cuesta desde su mes de inicio (arrastra a N9)
C10 =SUM(C5:C9)                            total del mes
C12 =COUNTIF(Roles!$S$5:$S$9,"<="&C$4)+1   personas en plantilla (con la fundadora)`;

export const JOB_AD = `Puesto: Responsable de operaciones y proyectos (remoto desde España)
Qué harás: planificar y entregar a tiempo los encargos de traducción de clientes SaaS
y e-commerce, con una red de 9 traductores freelance.
Retribución inicial: 34.000 € brutos al año en 14 pagas (banda 29.300 €–39.700 €).
Convenio colectivo aplicable: [nombre del convenio: búscalo en REGCON].
Jornada: completa, con solape de 10:00 a 14:00 (CET). El resto, asíncrono.
Proceso: llamada de 20 min · ejercicio práctico pagado de 2 h · entrevista con Dirección.
Respuesta en 10 días. No te preguntaremos cuánto cobras ahora ni cobrabas antes.`;

export const OUT_OF_BAND_REPLY = `Gracias por decírnoslo con claridad. La banda de este puesto es de 29.300 € a 39.700 €,
calculada con datos de mercado de este año, y es la misma para cualquier persona en este nivel.
Podemos ofrecerte 36.500 € y una revisión a los 6 meses ligada a los resultados de la ficha
del rol. Si tu experiencia encaja en el nivel superior, lo valoramos con el ejercicio práctico.`;

export const TEMPLATE = `# Plantilla PRO · Tu primer equipo remoto (45 MIN CHALLENGE)

> Caso de ejemplo inventado: «Tilde», agencia de traducción online de Sevilla.
> Las bandas y los % de coste empleador son ILUSTRATIVOS. Compruébalos en la fuente oficial
> de cada país o con la calculadora de coste de tu proveedor, y confírmalos con una asesoría.
> No es asesoramiento laboral, fiscal ni legal.

## 0. Archivos del kit

| Archivo | Para qué |
|---|---|
| modelo-primer-equipo-remoto.xlsx | Dashboard, Supuestos, Benchmark, Roles, Coste, Plan 12 meses y Escenarios |
| inventario-tareas-tilde.csv | 23 tareas del caso para pegar en Miro como notas |
| organigrama-roles.csv | El organigrama en datos (id, rol, reporta_a…), importable en Lucidchart |
| fichas-de-rol.docx | 5 fichas completas + plantilla en blanco |
| politica-retributiva-y-oferta.docx | Política de bandas y zonas, anuncio con retribución inicial y respuesta fuera de banda |
| prompts-primer-equipo.md | Prompt de sistema + 6 prompts: áreas, fichas, auditoría, anuncio, respuesta, costes |

## 1. Inventario de trabajo (antes de pensar en personas)

- Repasa tu agenda del último mes y apunta cada tarea con su frecuencia y horas/semana.
- Pega la columna «tarea» en Miro (Ctrl/Cmd+V → «Sticky notes»): una nota por celda.
- Ni un nombre de persona: sólo trabajo. Mínimo 20 notas.

## 2. Áreas y organigrama

- Agrupa las notas en 4–6 áreas con un marco (Frame) por área. Cada área tiene UNA persona responsable.
- Una caja por ROL. Flechas = a quién reporta. Color = fase (verde 1, amarillo 2, gris 3).
- Los freelancers van en caja discontinua: son proveedores, no plantilla.

${PROMPT_AREAS}

## 3. Ficha de rol (una por caja)

${ROLE_CARD}

Ejemplo:
${ROLE_CARD_EXAMPLE}

## 4. Benchmark y bandas

1. Tres fuentes por rol: calculadora de una guía salarial (puesto, sector, ciudad,
   experiencia), otra guía salarial y la mediana de 5 ofertas publicadas con salario.
2. Punto medio = mediana. Banda = ± 15 %. Política por zona con factor.

${BAND_FORMULAS}

## 5. Coste real y plan de 12 meses

Salario no es coste. Contrasta el % de cada país con la fuente oficial o con la
calculadora de coste de tu proveedor.

${COST_FORMULAS}

## 6. Escenarios (caso de ejemplo)

| Escenario | Ingresos | Coste equipo año 1 | Coste / ingresos | Objetivo 40 % |
|---|---|---|---|---|
| Conservador | 360.000 € | 157.538 € | 43,8 % | Revisar |
| Base | 420.000 € | 157.538 € | 37,5 % | OK |
| Optimista | 480.000 € | 157.538 € | 32,8 % | OK |

Ojo al ritmo: el coste de diciembre × 12 es 212.244 € (50,5 % de los ingresos base).

## 7. Oferta con retribución inicial (España)

Desde el 19/11/2026, el RDL 39/2026 (BOE-A-2026-24121) añade a la Ley 3/2023 de Empleo
(art. 5 g) que las ofertas incluyan la retribución inicial y el convenio aplicable, y
prohíbe preguntar por el historial retributivo. Confírmalo con tu asesoría.

${JOB_AD}

Respuesta a una petición fuera de banda:
${OUT_OF_BAND_REPLY}

## 8. Comprobaciones

- [ ] Inventario con frecuencia y horas, sin nombres de personas
- [ ] Cada área con una sola persona responsable
- [ ] Ficha de rol con resultados a 30/60/90 días y horas de solape
- [ ] Punto medio con 3 fuentes y fecha; dispersión < 20 %
- [ ] Banda, zona y compa-ratio de cada oferta entre 0,95 y 1,05
- [ ] Coste con cotización de empresa, cuota EOR, herramientas y equipo
- [ ] Plan de 12 meses con fecha de inicio por rol
- [ ] Escenario conservador revisado y ritmo de diciembre anualizado
- [ ] Anuncio con retribución inicial y convenio, sin pedir historial salarial
`;

export const CHECKLIST = [
  { key: "inventario", label: "Inventario con horas", detail: "Mínimo 20 tareas con frecuencia y horas/semana, sin nombres de personas, pegadas en Miro como notas." },
  { key: "organigrama", label: "Organigrama por roles", detail: "Una caja por rol, flechas de reporte, color por fase y una sola persona responsable por área." },
  { key: "fichas", label: "Fichas de rol", detail: "Misión, resultados a 30/60/90 días, decisiones, indicadores y horas de solape con zona horaria." },
  { key: "benchmark", label: "Benchmark con 3 fuentes", detail: "Mediana de tres fuentes por rol, con fecha de consulta y dispersión por debajo del 20 %." },
  { key: "bandas", label: "Bandas y zonas", detail: "Mínimo, medio ajustado y máximo con fórmulas; factor de zona por país o 1,00 si pagas global." },
  { key: "compa", label: "Compa-ratio de cada oferta", detail: "Cada salario ofertado entre 0,95 y 1,05 del medio ajustado; las excepciones, por escrito." },
  { key: "coste", label: "Coste real por rol", detail: "Salario + variable + cotización de empresa + cuota EOR + herramientas + equipo, contrastado por país." },
  { key: "plan", label: "Plan de 12 meses", detail: "Mes de inicio por rol, coste mensual, acumulado y personas en plantilla." },
  { key: "escenarios", label: "Escenarios", detail: "Coste/ingresos en conservador, base y optimista frente a tu objetivo, y ritmo de diciembre × 12." },
  { key: "oferta", label: "Oferta transparente", detail: "Anuncio con retribución inicial y convenio, denominación neutra y sin preguntar historial salarial." },
] as const;

export const VIDEO: VideoScript = {
  slug: "primer-equipo-remoto",
  scenes: [
    // ── El objetivo ─────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Vas a diseñar tu primer equipo remoto: roles, salarios, coste y orden de contratación."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado, con un caso de ejemplo inventado: Tilde, una agencia de traducción online de Sevilla."],
        [6500, "A la izquierda, el organigrama: cinco roles nuevos, a quién reporta cada uno y en qué fase entra."],
        [13000, "A la derecha, el modelo: bandas salariales, coste real y plan mes a mes."],
        [18500, "Seis personas a final de año y un coste del 37,5 % de los ingresos. Todo con fórmulas."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas y nos quedamos con la mejor."],
        [5000, "Inventario y organigrama: Miro. Gana a Lucidchart y Whimsical porque pega celdas como notas y trae plantilla de organigrama."],
        [12000, "Benchmark salarial: la calculadora de la Guía Hays 2026. Gratis, por puesto, ciudad y experiencia."],
        [18000, "El modelo: Google Sheets, frente a Excel y Rows. Y para contrastar el coste empleador, la calculadora pública de Deel."],
        [24000, "En la ficha del challenge tienes las alternativas, sus enlaces y sus planes."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Enlaces y cuentas. Abre cuatro pestañas."],
        [3500, "miro.com/signup: el plan gratuito te da tres tableros editables."],
        [8000, "La calculadora salarial de Hays: guiasalarial.hays.es, empresa, calculadora salarial."],
        [12500, "Google Sheets con tu cuenta de Google. Y la calculadora de costes de empleo de Deel."],
        [16500, "Sin tarjeta en ninguna. Si tu startup tiene financiación, mira el programa de créditos de Miro."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos y los usarás en este orden."],
        [4000, "El inventario de tareas en CSV y el modelo en Excel, con ocho pestañas."],
        [9000, "El organigrama en CSV, las fichas de rol en Word y la política retributiva."],
        [14000, "Y los prompts. En el modelo, las celdas amarillas son las únicas que se tocan."],
      ],
    },
    {
      id: "inventario",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "inventario",
      captions: [
        [0, "Empezamos sin personas: sólo trabajo."],
        [3500, "Abrimos el CSV del inventario en Sheets: tarea, frecuencia, horas a la semana y quién lo hace hoy."],
        [10000, "Copiamos la columna de tareas y en Miro pegamos con Ctrl V. Elegimos: notas adhesivas."],
        [16000, "Veintitrés notas en un segundo. Y un dato que duele: la fundadora hace 62 horas a la semana."],
        [22000, "Te toca: haz tu inventario y pégalo en Miro."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "areas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Agrupamos las notas por afinidad, con un marco por área: tecla F."],
        [4500, "Operaciones. Traducción y calidad. Ventas. Atención. Marketing."],
        [10000, "En la hoja, SUMAR.SI por área te dice cuánto pesa cada una: Operaciones, 19 horas a la semana."],
        [16000, "Una persona puede cubrir dos áreas al principio. Un área no puede quedarse sin dueño."],
      ],
    },
    {
      id: "organigrama",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, el organigrama. En Miro: Plantillas, buscar «Org chart»."],
        [5000, "Arriba, Dirección. Debajo, una caja por rol: el nombre del rol, nunca el de una persona."],
        [11500, "Atención reporta a Operaciones, y Marketing a Ventas. Nadie con más de tres reportes."],
        [17000, "La red de traductores, en caja discontinua: son proveedores, no plantilla."],
        [21500, "Y color por fase: verde ahora, amarillo en el mes cuatro, gris en el segundo semestre."],
      ],
    },
    {
      id: "fichas",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "organigrama",
      captions: [
        [0, "Cada caja lleva su ficha de rol. Abre fichas-de-rol.docx."],
        [4000, "Misión en una frase. Y resultados a treinta, sesenta y noventa días, medibles."],
        [10000, "Qué decide sin pedir permiso. En remoto, esto evita la mitad de las reuniones."],
        [15500, "Y las horas de solape con su zona horaria: de diez a dos, hora de Madrid."],
        [21500, "Te toca: dibuja tu organigrama y escribe tus fichas."],
      ],
    },
    {
      id: "benchmark",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Antes de poner un sueldo, mercado. Calculadora salarial de Hays."],
        [4500, "Puesto, sector, ciudad y años de experiencia. Te da un rango."],
        [10000, "Una fuente no basta. En la hoja Benchmark ponemos tres: ésta, otra guía y la mediana de cinco ofertas publicadas."],
        [17000, "El punto medio es la mediana. Y si las fuentes se separan más de un veinte por ciento, revisa el nivel del puesto."],
        [22500, "Las cifras de Tilde son de ejemplo."],
      ],
    },
    {
      id: "bandas",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Pestaña Roles. BUSCARV trae el punto medio del benchmark."],
        [5500, "Otro BUSCARV trae la zona del país y su factor: Portugal 0,80, Latinoamérica 0,55."],
        [12000, "Medio ajustado: punto medio por factor, redondeado a la centena."],
        [17000, "Mínimo y máximo: quince por ciento abajo y arriba, desde la celda de Supuestos."],
        [22500, "Y el compa-ratio: la oferta entre el medio. Lo sano al contratar, entre 0,95 y 1,05."],
      ],
    },
    {
      id: "zonas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "bandas",
      captions: [
        [0, "La decisión de fondo en un equipo remoto: ¿pagas igual en todas partes o por zona?"],
        [5500, "Global es simple y atrae talento, pero encarece. Por zona ajusta al mercado local."],
        [11500, "Tilde elige por zona, con un suelo: nunca por debajo del mínimo legal ni del convenio del país."],
        [17000, "Si eliges global, pon 1 en todos los factores y el modelo sigue funcionando."],
        [20500, "Te toca: monta tu benchmark y tus bandas."],
      ],
    },
    {
      id: "coste",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Salario no es coste. Pestaña Coste."],
        [3500, "Si es empleo o EOR, se suma la cotización de empresa. En el ejemplo, un 32 % en España y un 26 % en Portugal."],
        [10500, "Son cifras ilustrativas: contrástalas en la calculadora de costes de empleo con el país y el salario."],
        [16500, "Portugal va por EOR porque Tilde no tiene sociedad allí: suma la cuota de tu proveedor."],
        [22000, "Colombia es contractor: factura, sin cotización de empresa. Y a todos, herramientas y equipo."],
      ],
    },
    {
      id: "plan",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "coste",
      captions: [
        [0, "Pestaña Plan 12 meses: cada rol cuesta desde su mes de inicio."],
        [4500, "SI el mes es mayor o igual que el de inicio, coste mensual; si no, cero. Arrastramos a toda la tabla."],
        [11000, "Total del mes, acumulado y personas en plantilla con CONTAR.SI."],
        [16500, "Fase uno en enero y febrero, Ventas en abril, Atención en julio y Marketing en septiembre."],
        [21500, "Te toca: rellena tu coste y tu plan de doce meses."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "escenarios",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "¿Y si el año va peor? Pestaña Escenarios."],
        [4000, "Base: 420.000 euros de ingresos, coste del equipo 37,5 %. Por debajo del objetivo del 40."],
        [10000, "Conservador: 360.000. Sube al 43,8 % y el semáforo dice revisar."],
        [15500, "Y mira el ritmo: diciembre por doce es el 50,5 %. El año dos, los ingresos tienen que crecer."],
        [20500, "Si no cuadra, retrasa la fase tres o empieza ese rol a media jornada."],
      ],
    },
    {
      id: "oferta",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "oferta",
      captions: [
        [0, "Con la banda, la oferta. Y en España hay una novedad."],
        [4000, "Desde el 19 de noviembre de 2026, el Real Decreto-ley 39/2026 modifica la Ley de Empleo."],
        [9500, "Las ofertas incluyen la retribución inicial y el convenio aplicable. Y no se pregunta por el historial salarial."],
        [16000, "El anuncio del kit ya lo cumple. Confírmalo con tu asesoría y revisa cómo aplica en cada país."],
        [21500, "Te toca: escribe el anuncio de tu primer rol."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Organigrama con personas: cajas por rol."],
        [8000, "Presupuesto con salarios: suma la cotización y la cuota EOR."],
        [12500, "Un contractor con horario y jefe directo: revisa la modalidad con una asesoría."],
        [17500, "Y regatear cada sueldo: banda, compa-ratio y la misma respuesta para todos."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Prueba final con una candidatura de ejemplo para Operaciones."],
        [3500, "Pide 41.000 euros. Lo escribimos en la columna Petición."],
        [8000, "La hoja lo marca: fuera de banda, 1.300 euros por encima del máximo."],
        [13000, "Respondemos con la plantilla: la banda, su fuente, 36.500 y revisión a los seis meses."],
        [19000, "Compa-ratio de 1,06: justo por encima del rango sano, así que va aprobado por escrito."],
      ],
    },
    {
      id: "dashboard",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "dashboard",
      captions: [
        [0, "Y el Dashboard, con todo enlazado."],
        [3500, "Seis personas a final de año. Masa salarial de 146.200 euros."],
        [8500, "Coste del año uno: 157.538 euros, el 37,5 % de los ingresos base."],
        [14000, "Cambia una celda amarilla y todo se recalcula."],
        [18000, "Te toca: revisa tu dashboard."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu primer equipo remoto, con estructura, bandas, coste y plan."],
        [5500, "Te llevas el modelo, los CSV, las fichas, la política retributiva y los prompts."],
        [11000, "Siguiente challenge: crea tu sistema de gestión de una empresa remota."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "inventario",
      title: "Haz tu inventario y pégalo en Miro",
      minutes: 6,
      steps: [
        "Abre inventario-tareas-tilde.csv en Google Sheets (Archivo → Importar → Subir) como modelo, o crea tu hoja con las mismas columnas: tarea, frecuencia, horas_semana, quien_lo_hace_hoy, area_propuesta.",
        "Repasa tu agenda del último mes y escribe al menos 20 tareas con su frecuencia y horas por semana. Ni un nombre de persona en la columna «tarea».",
        "En miro.com: crea un tablero → en Sheets selecciona las celdas de la columna «tarea» → Ctrl/Cmd+C → en Miro Ctrl/Cmd+V → elige «Sticky notes».",
        "Suma las horas que haces tú: =SUMAR.SI(D:D;\"Fundadora\";C:C). Ése es el tiempo que vas a liberar.",
      ],
      copy: { label: "Copiar prompt para agrupar en áreas", text: PROMPT_AREAS },
    },
    {
      id: "organigrama",
      title: "Dibuja tu organigrama y escribe las fichas",
      minutes: 9,
      steps: [
        "En Miro, agrupa las notas con un marco por área (tecla F) y ponle nombre a cada marco. Entre 4 y 6 áreas.",
        "Plantillas → busca «Org chart» → insértala. Arriba «Dirección»; debajo, una caja por rol con el nombre del ROL.",
        "Conecta cada caja con su responsable (tecla L). Nadie con más de 3 reportes directos. Freelancers en caja de borde discontinuo.",
        "Colorea por fase: verde (fase 1), amarillo (fase 2), gris (fase 3).",
        "Abre fichas-de-rol.docx y rellena una ficha por caja: misión, resultados a 30/60/90 días, decisiones, indicadores y horas de solape con zona horaria.",
      ],
      copy: { label: "Copiar ficha de rol", text: ROLE_CARD },
    },
    {
      id: "bandas",
      title: "Monta tu benchmark y tus bandas",
      minutes: 9,
      steps: [
        "Sube modelo-primer-equipo-remoto.xlsx a Google Drive y ábrelo con Sheets (Archivo → Guardar como hoja de cálculo de Google).",
        "En guiasalarial.hays.es/empresa/calculadora-salarial busca cada rol por puesto, sector, ciudad y experiencia, y escribe la cifra en Benchmark, columna B.",
        "Completa la columna C (otra guía salarial), la D (mediana de 5 ofertas con salario publicado) y la fecha. Si la dispersión (F) sale en rojo, revisa el nivel.",
        "En Supuestos, decide tus factores de zona (o 1,00 en todas si pagas global) y el ancho de banda (B12).",
        "En Roles, rellena las celdas amarillas: rol, área, reporta a, fase, país, modalidad, nivel y salario ofertado. Mira el compa-ratio (columna P).",
      ],
      copy: { label: "Copiar fórmulas de bandas", text: BAND_FORMULAS },
    },
    {
      id: "coste",
      title: "Rellena tu coste y tu plan de 12 meses",
      minutes: 7,
      steps: [
        "En la calculadora de costes de empleo, introduce país y salario de cada rol y anota el % de coste empleador. Escríbelo en Supuestos, tabla Países, columna C.",
        "Si vas por EOR, pide la cotización a tu proveedor y escribe la cuota mensual en Supuestos!B11 (la del ejemplo es ficticia).",
        "Escribe el coste de herramientas por persona y mes (B8) y el del equipo (B9).",
        "En Roles, columna S, pon el mes de inicio (1–12) de cada rol y revisa la pestaña Plan 12 meses.",
      ],
      copy: { label: "Copiar fórmulas de coste y plan", text: COST_FORMULAS },
    },
    {
      id: "oferta",
      title: "Escribe el anuncio de tu primer rol",
      minutes: 4,
      steps: [
        "Abre politica-retributiva-y-oferta.docx, apartado 3, y adapta el anuncio a tu rol de fase 1.",
        "Incluye la retribución inicial (y la banda) y el convenio colectivo aplicable: búscalo en REGCON (expinterweb.mites.gob.es/regcon).",
        "Revisa que la denominación del puesto sea neutra y que el proceso no pida el salario actual ni el anterior.",
        "Antes de publicar, confírmalo con tu asesoría laboral; en otros países, con la norma local.",
      ],
      copy: { label: "Copiar anuncio de ejemplo", text: JOB_AD },
    },
    {
      id: "dashboard",
      title: "Revisa tu dashboard y tus escenarios",
      minutes: 3,
      steps: [
        "Pestaña Escenarios: escribe tus ingresos conservador y optimista (B5 y B7).",
        "Si el conservador sale «Revisar», retrasa un mes de inicio en Roles, columna S, y vuelve a mirar.",
        "Pestaña Dashboard: personas a final de año, masa salarial, coste del año 1 y % sobre ingresos. Haz una captura y guárdala con la fecha.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Kit PRO del primer equipo remoto: modelo, fichas y política retributiva",
  template: TEMPLATE,
  filename: "plantilla-pro-primer-equipo-remoto.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu primer equipo remoto diseñado: organigrama por roles, bandas por zona, coste real y plan de 12 meses.",
  template: "Modelo en Excel de 8 pestañas, inventario y organigrama en CSV, fichas de rol, política retributiva con anuncio y prompts.",
  checklist: "Inventario, organigrama, fichas, benchmark, bandas, compa-ratio, coste, plan, escenarios y oferta transparente.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Inventario de trabajo y organigrama",
      pick: {
        name: "Miro",
        signup: "https://miro.com/signup/",
        why: "Pegas celdas de una hoja y cada una se convierte en una nota; marcos por área y plantilla de organigrama.",
        plan: "Free: 3 tableros editables. Starter: 8 $/miembro/mes con pago anual.",
        deal: {
          text: "Programa para startups: 500 $ en créditos (1.000 $ si llegas a través de una aceleradora, incubadora o inversor partner), para startups de menos de 30 personas con financiación verificada y sin suscripción de pago a Miro.",
          url: "https://miro.com/startups/",
        },
      },
      reason: "El taller de inventario necesita pizarra, no diagramador: Miro pega hasta 625 celdas de golpe como notas, agrupa con marcos y tiene plantilla de organigrama. Lucidchart es mejor si sólo quieres generar el organigrama desde datos, y Whimsical se queda corto en el plan gratuito (50 objetos de tablero al mes).",
      alternatives: [
        {
          name: "Lucidchart",
          signup: "https://lucid.app/users/registerLevel",
          why: "Genera el organigrama importando un CSV o una hoja de Google (columna id y columna de a quién reporta).",
          plan: "Free: 3 documentos editables. Planes de pago en su página de precios.",
        },
        {
          name: "Whimsical",
          signup: "https://whimsical.com/signup",
          why: "Diagramas limpios y rápidos, con buenos conectores automáticos.",
          plan: "Free: 50 objetos de tablero al mes. Pro: 10 $/editor/mes con pago anual (12 $ mensual).",
        },
      ],
    },
    {
      job: "Benchmark salarial por puesto",
      pick: {
        name: "Calculadora salarial · Guía Hays 2026",
        signup: "https://guiasalarial.hays.es/empresa/calculadora-salarial",
        why: "Salario por puesto, sector, ciudad y experiencia en España; la guía completa analiza más de 7.400 salarios en más de 680 posiciones.",
        plan: "Gratis. La guía completa se descarga gratis con un formulario.",
      },
      reason: "Para los roles de una pyme española (operaciones, ventas, atención, marketing) es la fuente gratuita más granular: filtra por ciudad y experiencia. Pave da benchmarks globales pero espera que conectes tu sistema de RR. HH., y la guía de LHH es un PDF sin filtros.",
      alternatives: [
        {
          name: "Pave · Market Data Lite",
          signup: "https://app.pave.com/signup",
          why: "Benchmarks en tiempo real de más de 9.000 empresas; ideal si ya tienes nómina o HRIS que conectar.",
          plan: "Lite gratis: EE. UU. más un mercado a elegir. Pro, con precio a consultar.",
        },
        {
          name: "Guía Salarial LHH 2026",
          signup: "https://www.lhh.com/es-es/guia-salarial",
          why: "Bandas por puesto en España, en PDF descargable.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Modelo de bandas, coste y plan de 12 meses",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Abre el .xlsx del kit con fórmulas, validaciones y gráficos, y se comparte con tu asesoría con un enlace.",
        plan: "Gratis con una cuenta de Google. Google Workspace Business Starter: 6,80 €/usuario/mes en plan flexible.",
        deal: { text: "Google Workspace: prueba gratuita de 14 días.", url: "https://workspace.google.com/pricing?hl=es" },
      },
      reason: "Gratis, colaborativo y traduce las fórmulas al español al abrir el archivo. Excel es igual de bueno si ya pagas Microsoft 365; Rows añade IA e integraciones, pero su plan gratuito limita la importación de archivos a 1 MB.",
      alternatives: [
        {
          name: "Microsoft Excel (Microsoft 365)",
          signup: "https://www.microsoft.com/es-es/microsoft-365/business/microsoft-365-business-basic",
          why: "El estándar de las asesorías; abre el modelo tal cual.",
          plan: "Excel para la web, gratis con cuenta Microsoft; Microsoft 365 Empresa, de pago (precio en la web oficial).",
        },
        {
          name: "Rows",
          signup: "https://rows.com/pricing",
          why: "Hoja de cálculo con IA e integraciones con datos externos.",
          plan: "Free. Plus: 6 $/usuario/mes con pago anual (8 $ mensual).",
        },
      ],
    },
    {
      job: "Contrastar el coste empleador por país",
      pick: {
        name: "Deel · calculadora de costes de empleo",
        signup: `https://www.deel.com/es/employee-cost-calculator/?${DEEL_UTM}`,
        why: "Estima el coste total por empleado según el país: cotizaciones, seguridad social, beneficios y contribuciones.",
        plan: "Herramienta pública en la web de Deel.",
      },
      reason: "Reúne en una pantalla las cargas de empresa de cada país para contrastar los % del modelo. Remote da una estimación parecida sólo con las contribuciones obligatorias, y Oyster incluye su propia cuota en el resultado.",
      alternatives: [
        {
          name: "Remote · Employee cost calculator",
          signup: "https://remote.com/resources/employee-cost-calculator",
          why: "Coste por país con las contribuciones obligatorias; versión ampliada dentro de su panel.",
          plan: "Pública y gratuita.",
        },
        {
          name: "Oyster · Cost calculator",
          signup: "https://www.oysterhr.com/cost-calculator",
          why: "Coste total mensual o anual por país, con desglose línea a línea.",
          plan: "Pública y gratuita.",
        },
      ],
    },
  ],
  files: [
    {
      file: "modelo-primer-equipo-remoto.xlsx",
      label: "Modelo del primer equipo remoto (Excel, 8 pestañas)",
      description: "Instrucciones, Dashboard, Supuestos, Benchmark, Roles, Coste, Plan 12 meses y Escenarios, con el caso Tilde. Celdas amarillas de entrada, listas desplegables, formato condicional de fuera de banda y gráficos. Súbelo a Drive y ábrelo con Google Sheets.",
    },
    {
      file: "inventario-tareas-tilde.csv",
      label: "Inventario de tareas (CSV)",
      description: "23 tareas del caso con frecuencia, horas/semana, quién lo hace hoy y área propuesta. Ábrelo en Sheets, copia la columna «tarea» y pégala en Miro como notas adhesivas.",
    },
    {
      file: "organigrama-roles.csv",
      label: "Organigrama en datos (CSV)",
      description: "Roles con id, a quién reportan, área, fase, país, modalidad y color. Impórtalo en Lucidchart (Import Data) o úsalo de guion para el organigrama de Miro.",
    },
    {
      file: "fichas-de-rol.docx",
      label: "Fichas de rol (Word)",
      description: "Cinco fichas completas (misión, resultados a 30/60/90 días, responsabilidades, decisiones, indicadores, solape horario y banda) y una plantilla en blanco.",
    },
    {
      file: "politica-retributiva-y-oferta.docx",
      label: "Política retributiva y anuncio (Word)",
      description: "Principios de bandas y zonas, resumen de la transparencia retributiva en la oferta (RDL 39/2026), anuncio de ejemplo, respuesta a una petición fuera de banda y registro retributivo. Orientativo: revísalo con tu asesoría.",
    },
    {
      file: "prompts-primer-equipo.md",
      label: "Prompts (Markdown)",
      description: "Prompt de sistema de consultora de equipos remotos y seis prompts: áreas, fichas, auditoría del organigrama, anuncio, respuesta fuera de banda y revisión de costes.",
    },
  ],
  tricks: [
    {
      title: "Pega una hoja entera como notas en Miro",
      body: "Selecciona celdas en Sheets o Excel, Ctrl/Cmd+V en el tablero y elige «Sticky notes»: una nota por celda, hasta 625 celdas y 6.000 caracteres por pegado. Si desde Sheets te pega texto plano, copia desde Excel o desde una tabla de Miro.",
    },
    {
      title: "Mediana de tres, no la cifra que te gusta",
      body: "Usa =MEDIANA() de tres fuentes y vigila la dispersión: si pasa del 20 %, las fuentes no miden el mismo puesto. Anota la fecha de cada dato; en enero, actualiza sólo la hoja Benchmark y todo lo demás se recalcula.",
    },
    {
      title: "Compa-ratio entre 0,95 y 1,05",
      body: "Contratar por encima de 1,05 deja a esa persona sin recorrido de subida y crea agravios con la siguiente. Si alguien vale más, súbele de nivel con criterio, no de banda.",
    },
    {
      title: "Anualiza diciembre",
      body: "El coste del año 1 engaña porque los roles entran escalonados. Multiplica el coste de diciembre por 12: en el ejemplo pasa del 37,5 % al 50,5 % de los ingresos. Ése es el número del año 2.",
    },
    {
      title: "Las horas de solape van en la ficha",
      body: "Fija una franja común (en el ejemplo, de 10:00 a 14:00 CET) y escríbela con su zona horaria. Con Colombia, de 15:00 a 18:00 CET son de 9:00 a 12:00 en Medellín en invierno; con el horario de verano europeo la diferencia cambia una hora.",
    },
    {
      title: "La modalidad depende de cómo se dirige el trabajo",
      body: "Si un contractor tiene horario, jefe directo y dedicación exclusiva, se parece a un empleo. Revísalo con una asesoría del país antes de firmar: es el riesgo más caro de un primer equipo internacional.",
    },
    {
      title: "Créditos de Miro para startups",
      body: "Si tu empresa tiene financiación verificable en Crunchbase y todavía no paga Miro, solicita 500 $ en créditos en miro.com/startups (1.000 $ si llegas a través de tu aceleradora o inversor). Actívalos con el mismo email de la solicitud: el crédito va ligado a él.",
    },
    {
      title: "La oferta transparente también filtra",
      body: "Publicar la retribución inicial ahorra entrevistas que no van a cerrar. En España ya es obligatorio en la oferta (Ley 3/2023, art. 5 g, tras el RDL 39/2026), junto con el convenio aplicable. Confírmalo con tu asesoría.",
    },
  ],
};
