import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 17 · Contrata talento internacional sin abrir una oficina
//  (versión PRO)
//
//  El caso que se construye en pantalla: «Marea Cerámica», una tienda online
//  de cerámica hecha a mano con sede en Bilbao. Incorpora a dos personas
//  fuera de España: Valentina R., marketing de contenidos desde Buenos Aires
//  (proyecto de 6 meses, contractor) y Tomás F., operaciones desde Oporto
//  (indefinido, jornada completa, EOR). Todo es inventado y se dice en
//  pantalla.
//
//  Herramientas, por orden: Deel (contratar, firmar y pagar), su calculadora
//  pública de costes (más una segunda para contrastar), Excel o Google Sheets
//  con nuestra calculadora y Notion (plan de incorporación).
//
//  Deel: ActiveXRemote es Deel Platinum Partner y Global Partner
//  (app/bienvenida/deel.ts). Se dibuja con trazo propio y genérico, sin
//  logotipo ni badges; no se habla de sus precios; los enlaces llevan UTM.
//  Las cifras legales y fiscales son ilustrativas, con fuente oficial y con
//  el aviso de confirmarlas con una asesoría: no es asesoramiento.
// ══════════════════════════════════════════════════════════

const UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";
export const DEEL_SIGNUP = `https://app.deel.com/signup?${UTM}`;
export const DEEL_CALC = `https://www.deel.com/es/employee-cost-calculator/?${UTM}`;
export const DEEL_GUIDE_PT = `https://www.deel.com/es/hiring/employees/portugal/?${UTM}`;
export const DEEL_GUIDE_AR = `https://www.deel.com/es/hiring/contractors/argentina/?${UTM}`;

export const PUESTO_TEMPLATE = `FICHA DEL PUESTO (una por persona)
Puesto:
País y ciudad donde vive la persona (zona horaria):
Dedicación (horas a la semana):
Duración (proyecto con fecha de fin / indefinida):
Cómo se dirige el trabajo (entregables con autonomía / horario y tareas del día a día):
Herramientas que usará (propias / de la empresa):
Entregables de los primeros 30 días (3, medibles):
Retribución prevista, moneda y frecuencia:
Fecha de inicio deseada:`;

export const PUESTO_EXAMPLE = `Puesto: Marketing de contenidos · Operaciones y atención al cliente
País: Argentina, Buenos Aires (UTC−3) · Portugal, Oporto (UTC+0)
Dedicación: 20 h/semana · 40 h/semana
Duración: proyecto de 6 meses · indefinida
Cómo se dirige: por entregables · horario y tareas diarias
Herramientas: propias · portátil y cuentas de la empresa
Primeros 30 días: calendario editorial + 2 artículos · flujo de pedidos y devoluciones documentado
Retribución: 1.600 USD/mes fijos · 26.000 € brutos/año en 14 pagas
Inicio: 11 de enero de 2027 · 11 de enero de 2027`;

export const PROMPT_FICHA = `Actúa como responsable de personas de una pyme que contrata en remoto.
Con la ficha de abajo, redáctame:
1. Una descripción del puesto de 120 palabras (misión, 5 responsabilidades, requisitos).
2. Un alcance del trabajo (Statement of Work) en tabla: entregable, detalle, frecuencia y criterio de aceptación.
3. Tres frases de la ficha que podrían hacer que una relación de contractor parezca un empleo (horario, exclusividad, dirección diaria) y cómo reformularlas si de verdad es un proyecto.
No des asesoramiento legal: marca con (consultar) lo que dependa de la ley del país.

FICHA:
[pega aquí tu ficha]`;

export const CALC_STEPS = `CALCULADORA DE COSTES (pública, sin cuenta)
1. País: Portugal · Moneda: EUR · Salario bruto anual: 26.000
2. Calcula y abre el desglose de costes del empleador.
3. Copia en «Supuestos» de la hoja: seguridad social de la empresa, seguros y otros costes obligatorios.
4. Repite la simulación en una segunda calculadora pública y quédate con la cifra más alta.
5. La cuota del proveedor, sólo de TU cotización. No la inventes ni copies la del ejemplo.`;

export const FORMULAS = `Hoja «Cálculo» (fórmulas en inglés; Excel y Sheets las traducen solas)
B6  =Supuestos!$B$7*Supuestos!$B$5        honorario USD × tipo de cambio
C9  =SUM(C6:C8)                           total contractor del periodo
C12 =Supuestos!$B$12*Supuestos!$B$14      salario × TSU de la empresa
C18 =SUM(C11:C17)                         total EOR del año
C28 =C18/Supuestos!$B$12-1                sobrecoste del EOR sobre el bruto
Hoja «Test»
C18 =SUMPRODUCT(--(C5:C16="Sí"),$B$5:$B$16)   puntuación de relación laboral (0–100)`;

export const SOW_EXAMPLE = `Alcance del trabajo · Marketing de contenidos (ejemplo)
- Calendario editorial: 12 piezas al mes (8 posts, 2 reels, 2 artículos). Entrega: día 25 del mes anterior.
- Artículos de blog: 2 al mes, 1.000–1.400 palabras, con palabra clave y enlaces internos.
- Newsletter: 2 envíos al mes a la lista de la tienda.
- Informe mensual: alcance, tráfico desde contenidos, suscripciones y ventas atribuidas. Entrega: día 5.
- Fuera del alcance: fotografía de producto, anuncios de pago y atención al cliente.
Criterio de aceptación: aprobado por la Empresa en un máximo de 3 días laborables.
La Profesional organiza libremente cómo, cuándo y desde dónde trabaja, con sus propios medios.`;

export const WELCOME_MESSAGE = `Asunto: Bienvenida a Marea Cerámica · tu primer día, el lunes 11

Hola, [nombre]:

Nos alegra muchísimo que empieces con nosotros el lunes 11 de enero.

Antes del lunes te llegará:
- La invitación de la plataforma de contratación para completar tu perfil y firmar (si no la ves, mira en spam).
- Tus accesos: correo, Slack y Notion, con tu propio usuario.
- [Sólo empleo] El portátil, con entrega prevista el jueves 7.

Tu primer día:
- 10:00 en tu hora ([Lisboa / Buenos Aires]) · 30 min de bienvenida conmigo.
- Tu persona de referencia será [buddy]: escríbele lo que necesites, sin filtro.
- Tu primer objetivo pequeño, para el viernes: [entregable de la semana 1].

Todo el plan de tus primeros 30 días está en Notion: [enlace].
¡Hasta el lunes!
[tu nombre]`;

export const REVIEW_LIST = `ANTES DE ENVIAR CADA CONTRATO
- [ ] Test de clasificación hecho y modalidad confirmada con una asesoría o con el equipo de cumplimiento del proveedor
- [ ] Coste total calculado y contrastado en una segunda calculadora
- [ ] Contractor: alcance concreto, sin horario, sin exclusividad, sin vacaciones a aprobar
- [ ] Cesión de propiedad intelectual de todos los entregables
- [ ] Confidencialidad y encargo de tratamiento de datos (art. 28 RGPD) si accede a datos de clientes
- [ ] EOR: salario bruto, jornada, periodo de prueba y descripción del puesto revisados
- [ ] Permiso de trabajo en su país de residencia
- [ ] España: IVA por inversión del sujeto pasivo y posible retención de no residentes revisados con tu asesoría
- [ ] Accesos con usuario propio y permisos mínimos`;

export const TEMPLATE = `# Kit PRO · Contratar e incorporar talento internacional (45 MIN CHALLENGE)

> Caso de ejemplo inventado: Marea Cerámica (Bilbao), Valentina R. (Argentina) y Tomás F. (Portugal).
> Criterios generales, no asesoramiento legal, fiscal ni laboral. Las cifras son ilustrativas:
> compruébalas en la fuente oficial y confirma la modalidad y el contrato con una asesoría del país.

## Archivos del kit
- calculadora-coste-contractor-vs-eor.xlsx · coste total con fórmulas: Supuestos, Cálculo, Escenarios, Dashboard y Fuentes.
- matriz-clasificacion-y-modalidad.xlsx · test de 12 indicadores (contractor o empleo) y matriz ponderada contractor / EOR / entidad propia.
- contrato-servicios-contractor-orientativo.docx · cláusulas a revisar + alcance del trabajo (SOW) listo para pegar.
- plan-incorporacion-30-dias.csv · 30 tareas con fase, responsable y fecha, para importar en Notion.
- fichas-pais-y-checklist-cumplimiento.pdf · Portugal, Argentina y lo que mira tu empresa en España, con fuentes oficiales.

## 1. Ficha del puesto

${PUESTO_TEMPLATE}

Ejemplo:
${PUESTO_EXAMPLE}

Prompt para convertir la ficha en descripción y alcance:
${PROMPT_FICHA}

## 2. ¿Contractor, EOR o entidad propia?

| | Contractor | EOR (Employer of Record) | Entidad propia |
|---|---|---|---|
| Quién emplea | Nadie: la persona factura | El proveedor, con su entidad en el país | Tu sociedad local |
| Encaja con | Proyectos y entregables, con autonomía | Relación estable y dirigida | 5 o más personas en un país, a largo plazo |
| Tiempo hasta empezar | Días | Días o pocas semanas | Meses |
| Riesgo principal | Que en la práctica sea un empleo | Coste y límites legales del modelo en algunos países | Coste fijo y cierre lento |

Usa el test de 12 indicadores (matriz-clasificacion-y-modalidad.xlsx):
- Menos de 35 puntos: encaja como contractor.
- De 35 a 59: zona gris, consúltalo.
- 60 o más: se parece a un empleo; EOR o entidad propia.
En el ejemplo: Valentina 14 puntos (contractor); Tomás 100 (empleo → EOR, que gana la matriz con 4,10 sobre 5).

## 3. Coste real

${CALC_STEPS}

Resultados del ejemplo (ilustrativos, tipo de cambio 0,86 €/USD):
- Valentina, 6 meses como contractor: unos 8.488 € (1.415 €/mes).
- Tomás, año 1 con EOR: unos 41.555 € (salario 26.000 € + 23,75 % de TSU + seguros, subsidio de alimentación y cuota del proveedor de ejemplo).
- Tomás con entidad propia, año 1: unos 42.255 €, y 3 meses de retraso.

Fórmulas clave:
${FORMULAS}

## 4. Pasos en la plataforma de contratación (los nombres de los menús pueden variar)

Cuenta y organización
1. Alta con tu email de trabajo: ${DEEL_SIGNUP}
2. Datos de la organización: razón social, NIF, dirección fiscal, persona firmante y método de pago.

Contractor (Valentina)
1. Crear contrato → Contratista independiente → Tarifa fija.
2. Cargo, país (Argentina), fecha de inicio y de fin.
3. Alcance del trabajo: pega el SOW (abajo).
4. 1.600 USD al mes, ciclo mensual, primera factura el 31 de enero.
5. Revisa propiedad intelectual y confidencialidad, firma y envía la invitación.

EOR (Tomás)
1. Crear contrato → Empleado a través de EOR → Portugal.
2. Cargo, jornada completa (40 h), indefinido, inicio el 11 de enero.
3. Salario bruto anual: 26.000 € (14 pagas). Revisa el coste estimado y el desglose.
4. Descripción del puesto, periodo de prueba y beneficios. El proveedor revisa el cumplimiento local y prepara la oferta.
5. La persona completa su incorporación: datos, documentos y firma.

Alcance del trabajo (SOW):
${SOW_EXAMPLE}

## 5. Incorporación en Notion

1. Notion → Importar → CSV → plan-incorporacion-30-dias.csv.
2. Cambia «Fase» y «Estado» a propiedad de tipo Selección y «Fecha» a Fecha.
3. Vista Tablero agrupada por Fase; filtro por Persona.
4. Para la siguiente persona: menú ··· de la base de datos → Combinar con CSV.

Mensaje de bienvenida:
${WELCOME_MESSAGE}

## 6. Antes de enviar

${REVIEW_LIST}

## Fuentes
- Guía de contratación en Portugal: ${DEEL_GUIDE_PT}
- Guía para contractors en Argentina: ${DEEL_GUIDE_AR}
- Calculadora de costes: ${DEEL_CALC}
- Segunda calculadora: https://remote.com/resources/employee-cost-calculator
- Segurança Social (TSU): https://www.seg-social.pt/
- ARCA (Argentina): https://www.arca.gob.ar/
- Agencia Tributaria (España): https://sede.agenciatributaria.gob.es/
- Protección de datos, decisiones de adecuación: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en
`;

export const CHECKLIST = [
  { key: "ficha", label: "Ficha del puesto", detail: "Una por persona: país y zona horaria, dedicación, duración, cómo se dirige y 3 entregables medibles de 30 días." },
  { key: "test", label: "Test de clasificación", detail: "Los 12 indicadores respondidos en la matriz; puntuación y modalidad anotadas (contractor < 35, empleo ≥ 60)." },
  { key: "coste", label: "Coste total calculado", detail: "Desglose de la calculadora pública copiado en «Supuestos», contrastado en una segunda y cuota del proveedor de tu cotización." },
  { key: "organizacion", label: "Organización creada", detail: "Cuenta de empresa con razón social, NIF, dirección fiscal, persona firmante y método de pago." },
  { key: "contractor", label: "Contrato de contractor", detail: "Tarifa fija, fechas, SOW pegado en el alcance, cesión de propiedad intelectual y confidencialidad revisadas." },
  { key: "eor", label: "Contrato por EOR", detail: "País, jornada, salario bruto anual, periodo de prueba y descripción del puesto; coste estimado revisado." },
  { key: "invitacion", label: "Invitaciones enviadas", detail: "Cada persona ha recibido el email, completa su perfil y firma; estado visible en la lista de personas." },
  { key: "notion", label: "Plan de 30 días en Notion", detail: "CSV importado, propiedades tipadas, vista Tablero por fase y buddy asignado." },
  { key: "espana", label: "Fiscalidad en España", detail: "IVA por inversión del sujeto pasivo y certificado de residencia fiscal del contractor, revisados con tu asesoría." },
  { key: "bienvenida", label: "Bienvenida y día 1", detail: "Mensaje enviado y llamada del día 1 en el calendario, con la hora en su zona horaria." },
] as const;

export const VIDEO: VideoScript = {
  slug: "talento-internacional",
  scenes: [
    // ── Objetivo ────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "En 45 minutos vas a dejar lista tu primera contratación internacional, sin abrir una oficina."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: dos personas en dos países, cada una con la modalidad que le encaja."],
        [5500, "Valentina, en Buenos Aires, como contractor. Tomás, en Oporto, empleado a través de un EOR."],
        [11500, "Con el coste real de cada una calculado antes de firmar."],
        [16000, "Y un plan de 30 días en Notion, para que el primer día no sea sólo papeleo."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para contratar y pagar hemos comparado tres plataformas muy usadas: Deel, Remote y Oyster."],
        [6000, "Las tres hacen contractor y EOR. Remote y Oyster publican sus tarifas; Deel cotiza según país y modalidad."],
        [13000, "Elegimos Deel: contractor y EOR en la misma cuenta, guías de país en español y calculadora pública."],
        [20000, "Y ActiveXRemote es Deel Platinum Partner: la trabajas en clase."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, en pestañas."],
        [3500, "El alta de empresa de Deel, con tu email de trabajo."],
        [7500, "Su calculadora de costes, y una segunda para contrastar."],
        [12000, "Notion, para el plan de incorporación. El plan gratuito te basta."],
        [16500, "Y ten a mano los datos legales: razón social, NIF, dirección y quién firma."],
      ],
    },
    {
      id: "ficha",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "ficha",
      captions: [
        [0, "Nuestro caso de ejemplo: Marea Cerámica, una tienda online inventada, con sede en Bilbao."],
        [5500, "Una ficha por persona: país y zona horaria, horas, duración y cómo se dirige el trabajo."],
        [12000, "La línea que más pesa es ésa: entregables con autonomía, o tareas y horario."],
        [17500, "Y tres entregables medibles para los primeros 30 días."],
        [21000, "Te toca: rellena tu ficha."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "modalidades",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Tienes tres caminos para contratar fuera sin oficina."],
        [4000, "Contractor: la persona trabaja por su cuenta y te factura. Empieza en días."],
        [9500, "EOR: un proveedor la emplea con su entidad en el país, y tú diriges el trabajo."],
        [15000, "Entidad propia: tu sociedad allí y tu nómina. Compensa con cinco o más personas en un país."],
        [20500, "La pregunta no es qué es más barato, sino qué relación es de verdad."],
      ],
    },
    {
      id: "test",
      chapter: "workshop",
      ms: 30000,
      checkpoint: "clasifica",
      captions: [
        [0, "Para saberlo, abrimos la matriz de clasificación. Doce indicadores con su peso."],
        [6000, "Cada «sí» apunta a empleo: horario fijado, instrucciones diarias, sin fecha de fin, exclusividad…"],
        [13000, "Valentina suma 14 de 100: encaja como contractor."],
        [17500, "Tomás suma 100: es un empleo. Y en la matriz de modalidad, el EOR gana con 4,1 sobre 5."],
        [24000, "Son criterios generales. Confírmalo con una asesoría del país. Te toca."],
      ],
    },
    {
      id: "calculadora",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Antes de firmar, el coste real. Abrimos la calculadora pública de costes de Deel."],
        [5500, "Portugal, euros, 26.000 brutos al año."],
        [10000, "Y abrimos el desglose: seguridad social de la empresa, seguro de accidentes, subsidio de comida…"],
        [17000, "Los porcentajes son de ejemplo y cambian cada año: compruébalos en la Segurança Social."],
        [22000, "Copiamos cada línea en nuestra hoja."],
      ],
    },
    {
      id: "hoja-coste",
      chapter: "workshop",
      ms: 30000,
      checkpoint: "coste",
      captions: [
        [0, "La calculadora del kit. En «Supuestos», sólo tocas las celdas amarillas."],
        [5500, "Seguridad social: salario por la tasa. Fórmula visible, nada de cajas negras."],
        [11500, "Tomás con EOR, el primer año: unos 41.500 euros, con una cuota de proveedor de ejemplo."],
        [17500, "Con entidad propia saldría algo más, y tres meses más tarde."],
        [22500, "Valentina, seis meses: unos 8.500 euros. Te toca: calcula los tuyos."],
      ],
    },
    {
      id: "organizacion",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Entramos en Deel con la cuenta de empresa."],
        [3500, "Primero, la organización: razón social, NIF y dirección fiscal."],
        [9000, "La persona que firma los contratos y el método de pago."],
        [14500, "Sin esto completo, los contratos se quedan en borrador."],
        [18500, "Lo haces una vez y vale para todas las contrataciones."],
      ],
    },
    {
      id: "contractor",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Contrato de Valentina: crear contrato, contratista independiente."],
        [5000, "Tipo de pago: tarifa fija. Por horas exige aprobar partes; por hitos, definir cada entrega."],
        [12000, "Cargo, país, Argentina, y las dos fechas: inicio el 11 de enero, fin el 10 de julio."],
        [18500, "1.600 dólares al mes, ciclo mensual."],
        [23500, "Fíjate en que no hay horario ni jornada: eso es de un empleo."],
      ],
    },
    {
      id: "alcance",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "contractor",
      captions: [
        [0, "El campo que más protege: el alcance del trabajo."],
        [4000, "Pegamos el del contrato orientativo del kit: entregables, frecuencia y criterio de aceptación."],
        [11000, "Concreto es defendible. «Ayudar con marketing», no."],
        [15500, "Y revisamos dos cláusulas: propiedad intelectual de todo lo que entregue, y confidencialidad."],
        [21500, "Te toca: prepara el contrato de tu contractor."],
      ],
    },
    {
      id: "eor",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora Tomás: crear contrato, empleado a través de EOR, Portugal."],
        [5000, "Cargo, jornada completa, indefinido, inicio el 11 de enero."],
        [10000, "Salario bruto anual: 26.000 euros, en catorce pagas."],
        [15000, "La plataforma te enseña el coste estimado. Compáralo con tu hoja: tiene que cuadrar."],
        [21500, "El proveedor revisa el cumplimiento local y prepara la oferta. Tú no abres nada en Portugal."],
      ],
    },
    {
      id: "invitacion",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "eor",
      captions: [
        [0, "Enviamos las dos invitaciones."],
        [3000, "Cada persona crea su cuenta, sube sus documentos y elige cómo cobrar."],
        [8500, "En la lista de personas ves el estado: invitado, pendiente de firma, activo."],
        [14000, "Cuando firmáis las dos partes, el contrato queda activo."],
        [18000, "Te toca: prepara tu contrato por EOR y envía las invitaciones."],
      ],
    },
    {
      id: "notion",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "El contrato es la mitad. La otra mitad es la incorporación."],
        [4000, "En Notion: Importar, CSV, y elegimos el plan de 30 días del kit."],
        [10000, "Treinta tareas, con fase, persona, responsable y fecha."],
        [15500, "Cambiamos la vista a Tablero, agrupado por fase, y filtramos por persona."],
        [21500, "Para la próxima contratación: Combinar con CSV, y el plan se repite solo."],
      ],
    },
    {
      id: "bienvenida",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "onboarding",
      captions: [
        [0, "La bienvenida sale antes del día uno."],
        [3500, "Fecha, accesos y la llamada a las diez de su hora, no de la tuya."],
        [9000, "En el calendario, con dos zonas horarias: Lisboa y Madrid."],
        [13500, "Y una persona de referencia para lo que no se pregunta al jefe."],
        [16500, "Te toca: importa tu plan y escribe la bienvenida."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Lo que tiene que mirar tu empresa en España, con tu asesoría."],
        [4500, "La factura de Valentina viene de fuera: normalmente, el IVA se autorrepercute en el modelo 303."],
        [11500, "Pídele su certificado de residencia fiscal: con convenio, puede evitar la retención."],
        [18000, "Y si trata datos de tus clientes, firma un encargo de tratamiento."],
        [22000, "Son pautas generales. Confírmalas con una persona experta."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores típicos, y su arreglo."],
        [3500, "Contractor con horario y vacaciones. Arreglo: si el test da empleo, pasa a EOR."],
        [9000, "Un alcance vago. Arreglo: entregables, frecuencia y criterio de aceptación."],
        [14500, "Presupuestar sin la cuota y sin el depósito. Arreglo: dos calculadoras y tu cotización."],
        [20000, "Y olvidar el fin del periodo de prueba. Arreglo: fecha en el calendario el primer día."],
      ],
    },
    {
      id: "cumplimiento",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Antes de enviar, la checklist del kit, contrato por contrato."],
        [3500, "Modalidad confirmada, coste contrastado, alcance concreto y propiedad intelectual."],
        [9500, "Datos personales, permiso de trabajo y fiscalidad en España."],
        [14500, "Si una casilla no la puedes marcar, todavía no se envía."],
        [18500, "Te toca: repasa tus contratos."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final, persona por persona."],
        [3500, "Valentina: contrato firmado, alcance pegado, primera factura el 31 de enero."],
        [9000, "Tomás: oferta aceptada, coste cuadrado con la hoja, prueba apuntada."],
        [14500, "Y en Notion, treinta tareas en marcha."],
        [18000, "Dos países, cero oficinas."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu contratación internacional, decidida, calculada y lista para firmar."],
        [5500, "Te llevas la calculadora, la matriz, el contrato orientativo, el plan de Notion y las fichas de país."],
        [11500, "Siguiente challenge: construye tu primer equipo remoto."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "ficha",
      title: "Rellena la ficha de cada puesto",
      minutes: 4,
      steps: [
        "Copia la ficha y rellena una por persona, con país, ciudad y zona horaria.",
        "En «Cómo se dirige el trabajo», sé honesto: entregables con autonomía, o tareas y horario.",
        "Escribe 3 entregables medibles para los primeros 30 días (con número y fecha).",
        "Opcional: pega la ficha en tu asistente de IA con el prompt de la plantilla para sacar la descripción y el alcance.",
      ],
      copy: { label: "Copiar ficha del puesto", text: PUESTO_TEMPLATE },
    },
    {
      id: "clasifica",
      title: "Haz el test de clasificación",
      minutes: 5,
      steps: [
        "Abre matriz-clasificacion-y-modalidad.xlsx → pestaña «Test».",
        "En la columna «Tu puesto», responde Sí / No en el desplegable a los 12 indicadores.",
        "Lee la fila «Resultado»: < 35 contractor; 35–59 zona gris; ≥ 60 empleo.",
        "Si sale empleo, puntúa de 1 a 5 las tres modalidades en «Modalidad» y anota la que gana.",
        "Apunta tus dudas para la asesoría del país.",
      ],
    },
    {
      id: "coste",
      title: "Calcula el coste real",
      minutes: 7,
      steps: [
        "Abre la calculadora pública de costes de Deel (enlace en Recursos): país, moneda y salario bruto anual.",
        "Abre el desglose y copia cada coste del empleador en «Supuestos» de calculadora-coste-contractor-vs-eor.xlsx.",
        "Repite la simulación en una segunda calculadora (Remote u Oyster) y quédate con la más alta.",
        "Sustituye la cuota del proveedor de ejemplo por la de tu cotización.",
        "Mira «Dashboard»: coste anual, sobrecoste sobre el bruto y comparación con entidad propia.",
      ],
      copy: { label: "Copiar pasos de la calculadora", text: CALC_STEPS },
    },
    {
      id: "contractor",
      title: "Prepara el contrato de tu contractor",
      minutes: 8,
      steps: [
        "Alta de empresa en Deel con tu email de trabajo y completa la organización: razón social, NIF, dirección, firmante y método de pago.",
        "Crear contrato → Contratista independiente → Tarifa fija (o por hitos si el trabajo son entregas cerradas).",
        "Cargo, país, fecha de inicio y de fin, importe, moneda y ciclo de pago.",
        "En el alcance, pega tu SOW (adapta el del contrato orientativo del kit).",
        "Revisa propiedad intelectual y confidencialidad antes de firmar.",
      ],
      copy: { label: "Copiar alcance de ejemplo (SOW)", text: SOW_EXAMPLE },
    },
    {
      id: "eor",
      title: "Prepara el contrato por EOR y envía las invitaciones",
      minutes: 7,
      steps: [
        "Crear contrato → Empleado a través de EOR → país de la persona.",
        "Cargo, jornada, duración, fecha de inicio y salario bruto anual.",
        "Compara el coste estimado con tu hoja: si no cuadra, revisa los supuestos.",
        "Descripción del puesto, periodo de prueba y beneficios; envía la solicitud.",
        "Envía las invitaciones y comprueba el estado en la lista de personas.",
      ],
    },
    {
      id: "onboarding",
      title: "Importa el plan de 30 días y escribe la bienvenida",
      minutes: 6,
      steps: [
        "Notion → Importar → CSV → plan-incorporacion-30-dias.csv.",
        "Propiedades: Fase y Estado como Selección; Fecha como Fecha.",
        "Añade una vista Tablero agrupada por Fase y filtra por Persona.",
        "Cambia las fechas al inicio real y asigna buddy y responsables.",
        "Personaliza la bienvenida con la hora en su zona horaria y envíala.",
      ],
      copy: { label: "Copiar mensaje de bienvenida", text: WELCOME_MESSAGE },
    },
    {
      id: "revisa",
      title: "Repasa cada contrato con la checklist",
      minutes: 4,
      steps: [
        "Abre fichas-pais-y-checklist-cumplimiento.pdf → página 2.",
        "Marca las 10 casillas para cada persona.",
        "Lo que no puedas marcar, llévalo a tu asesoría antes de enviar.",
      ],
      copy: { label: "Copiar lista de revisión", text: REVIEW_LIST },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Kit PRO de contratación internacional: ficha, test, coste, contrato y plan de 30 días",
  template: TEMPLATE,
  filename: "kit-contratacion-internacional.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Dos contrataciones internacionales listas para firmar: modalidad decidida, coste real calculado y plan de 30 días en Notion.",
  template: "Calculadora de coste con fórmulas, test de clasificación y matriz de modalidad, contrato orientativo con SOW, plan importable y fichas de país.",
  checklist: "Ficha, test, coste contrastado, organización, contratos de contractor y EOR, invitaciones, Notion, fiscalidad en España y bienvenida.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Contratar, firmar y pagar a contractors y a empleados por EOR",
      pick: {
        name: "Deel",
        signup: DEEL_SIGNUP,
        why: "Contractor y EOR en la misma cuenta, en más de 150 países, con guías de país en español.",
        plan: "Precio según país y modalidad: cotización en la web de Deel.",
      },
      reason:
        "Para una pyme que empieza con dos personas en dos países, hacer el contrato de contractor y el de EOR desde la misma organización ahorra duplicar altas, firmantes y métodos de pago. Tiene calculadora de costes pública y guías de contratación por país en español, que son las que usas para comprobar el desglose. ActiveXRemote es Deel Platinum Partner y Global Partner, y la plataforma se trabaja en clase.",
      alternatives: [
        {
          name: "Remote",
          signup: "https://employ.remote.com/sign-up",
          why: "Tarifas publicadas y sin costes de alta; buena opción para comparar con precio cerrado.",
          plan: "EOR desde 599 USD por empleado/mes (contrato anual); Contractor Management desde 29 USD por contractor/mes.",
        },
        {
          name: "Oyster",
          signup: "https://app.oysterhr.com/users/sign_up?company=true",
          why: "Muy orientada a startups, con 30 días gratis de gestión de contractors.",
          plan: "EOR desde 599 USD por empleado/mes (contrato anual); Global Contractors 29 USD por contractor/mes, gratis los primeros 30 días.",
          deal: {
            text: "Oyster for Startups: hasta 1.200 USD de ahorro por persona en la suscripción de EOR durante 12 meses (startups pre-seed a Serie A, o bootstrapped de menos de 50 personas). Se pide al darse de alta.",
            url: "https://www.oysterhr.com/startups",
          },
        },
      ],
    },
    {
      job: "Calcular el coste real por país antes de decidir",
      pick: {
        name: "Calculadora de costes de empleo de Deel",
        signup: DEEL_CALC,
        why: "Pública, en español y con el desglose del coste del empleador por concepto.",
        plan: "Gratis. Puede pedirte un email para ver el desglose completo.",
      },
      reason:
        "Necesitas el desglose línea a línea (seguridad social, seguros, subsidios) para copiarlo en la hoja y auditarlo contra la fuente oficial: una cifra total no basta para presupuestar ni para discutir con la asesoría. Es la misma plataforma con la que vas a contratar, así que el coste estimado del contrato debería cuadrar con tu hoja.",
      alternatives: [
        {
          name: "Calculadora de costes de Remote",
          signup: "https://remote.com/resources/employee-cost-calculator",
          why: "Rápida para contrastar el total; ideal como segunda opinión.",
          plan: "Gratis. La versión pública da el total; el desglose detallado requiere cuenta.",
        },
        {
          name: "Calculadora de costes de Oyster",
          signup: "https://www.oysterhr.com/cost-of-hiring",
          why: "Otra referencia independiente para quedarte con la cifra más prudente.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Plan de incorporación de 30 días y manual del equipo",
      pick: {
        name: "Notion",
        signup: "https://www.notion.so/signup",
        why: "Importa el CSV del kit como base de datos con vistas de tablero, calendario y filtros por persona.",
        plan: "Free 0 €; Plus 9,50 € por miembro/mes; Business 19,50 € por miembro/mes (hasta un 20 % menos con pago anual).",
        deal: {
          text: "Notion para startups: hasta 6 meses gratis del plan Business con Notion AI (menos de 100 personas, email de empresa y sin promociones previas; de 1 a 6 meses según perfil).",
          url: "https://www.notion.com/startups",
        },
      },
      reason:
        "El plan de 30 días es una base de datos, no un documento: con Notion importas las 30 tareas en un minuto, las ves por fase o por persona y lo reutilizas con «Combinar con CSV» en cada contratación. El plan gratuito basta para una pyme, y el manual de cómo trabajáis vive en el mismo sitio.",
      alternatives: [
        {
          name: "Confluence",
          signup: "https://www.atlassian.com/try/cloud/signup?bundle=confluence",
          why: "Si tu equipo ya trabaja con Jira, el manual vive junto a los proyectos.",
          plan: "Free hasta 10 usuarios; Standard y Premium de pago por usuario/mes (precio en su página).",
        },
        {
          name: "Trainual",
          signup: "https://trainual.com/pricing",
          why: "Especializada en manuales y formación de incorporación, con seguimiento de quién ha leído qué.",
          plan: "De pago, precio por cotización según tamaño; su FAQ indica una cuota de implantación única de 1.000 USD.",
        },
      ],
    },
  ],
  files: [
    {
      file: "calculadora-coste-contractor-vs-eor.xlsx",
      label: "Calculadora de coste: contractor vs. EOR vs. entidad propia",
      description:
        "Excel con fórmulas en 6 pestañas (Instrucciones, Supuestos, Cálculo, Escenarios, Dashboard, Fuentes). Cambia sólo las celdas amarillas: copia el desglose de la calculadora pública, pon la cuota de tu cotización y obtén el coste anual, el sobrecoste sobre el bruto y la comparación con abrir sociedad. Funciona también en Google Sheets.",
    },
    {
      file: "matriz-clasificacion-y-modalidad.xlsx",
      label: "Test de clasificación y matriz de modalidad",
      description:
        "12 indicadores ponderados con desplegable Sí / No que dan una puntuación de relación laboral de 0 a 100 por persona, y una matriz ponderada que puntúa contractor, EOR y entidad propia para un puesto. Con las normas de referencia de cada país en «Fuentes».",
    },
    {
      file: "contrato-servicios-contractor-orientativo.docx",
      label: "Contrato orientativo de contractor + alcance (SOW)",
      description:
        "Word con las cláusulas que debes revisar (independencia, alcance, honorarios, propiedad intelectual, confidencialidad, RGPD, ley aplicable), el anexo de alcance en tabla listo para pegar en la plataforma y la lista de revisión. Modelo orientativo: revísalo con una persona abogada.",
    },
    {
      file: "plan-incorporacion-30-dias.csv",
      label: "Plan de incorporación de 30 días (importable en Notion)",
      description:
        "30 tareas del ejemplo (antes del día 1, día 1, semana 1 y mes 1) con fase, persona, modalidad, responsable, fecha y herramienta. Notion → Importar → CSV; también se abre en Sheets, Excel, Airtable o ClickUp.",
    },
    {
      file: "fichas-pais-y-checklist-cumplimiento.pdf",
      label: "Fichas de país y checklist de cumplimiento",
      description:
        "PDF de 2 páginas: datos ilustrativos de Portugal (empleo) y Argentina (contractor), lo que revisa tu empresa en España (IVA, retenciones) con sus fuentes oficiales, y la checklist de 10 puntos para marcar antes de enviar cada contrato.",
    },
  ],
  tricks: [
    {
      title: "Presupuesta con la calculadora más prudente",
      body: "Haz la misma simulación en dos calculadoras públicas y usa la cifra más alta. Suma aparte la cuota de tu cotización y reserva caja para el depósito reembolsable que piden muchos proveedores de EOR: no es gasto, pero sale de tu cuenta el primer mes.",
    },
    {
      title: "El alcance es tu mejor cláusula",
      body: "En el contrato de contractor, describe entregables con frecuencia y criterio de aceptación, y no escribas «jornada», «horario», «vacaciones» ni «exclusividad». Si necesitas eso para que funcione, el test te está diciendo que es un empleo.",
    },
    {
      title: "Tarifa fija, por horas o por hitos",
      body: "Tarifa fija con ciclo mensual para un servicio continuo; por hitos para entregas cerradas (pagas al aprobar cada una); por horas sólo si vas a revisar partes cada semana, porque cada parte hay que aprobarlo antes del pago.",
    },
    {
      title: "Pide el certificado de residencia fiscal",
      body: "Si pagas a un profesional de un país con convenio de doble imposición con España (Argentina lo tiene), su certificado de residencia fiscal es lo que tu asesoría necesita para valorar si procede retención. Pídelo antes de la primera factura y renuévalo cada año.",
    },
    {
      title: "Apunta el fin del periodo de prueba el día 1",
      body: "En Portugal la prueba general es de 90 días (más larga en puestos técnicos o de dirección). Crea el evento en el calendario el primer día, con un aviso dos semanas antes y una revisión 1:1: decidir tarde sale caro.",
    },
    {
      title: "Notion: combina, no dupliques",
      body: "Importa el CSV una sola vez. Para la siguiente persona, menú ··· de la base de datos → Combinar con CSV: las tareas nuevas caen en la misma base, con tus vistas y filtros. Guarda el plan como plantilla de base de datos y cambia sólo las fechas.",
    },
    {
      title: "Dos zonas horarias en el calendario",
      body: "En Google Calendar → Configuración → Zona horaria → Mostrar zona horaria secundaria. Pon la de la persona y agenda la llamada del día 1 a las 10:00 de SU hora: con Buenos Aires hay 4 h de diferencia con Madrid en invierno.",
    },
    {
      title: "Ahorra en la herramienta de incorporación",
      body: "Si tu empresa tiene menos de 100 personas y email propio, solicita el programa de startups de Notion antes de pagar: puede darte de 1 a 6 meses del plan Business con IA. Y si eliges Oyster como alternativa, pide su descuento para startups al darte de alta.",
    },
  ],
};
