import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 17 · Contrata talento internacional sin abrir una oficina
//
//  El caso que se construye en pantalla: «Marea Cerámica», una tienda online
//  de cerámica hecha a mano con sede en Bilbao que quiere incorporar a dos
//  personas fuera de España: marketing en Argentina (por proyecto) y
//  operaciones en Portugal (estable, a jornada completa). Es inventada a
//  propósito, igual que las dos personas que aparecen.
//
//  Herramienta: Deel. Se dibuja con trazo propio y genérico (ni el logotipo
//  ni capturas) y los nombres de los menús se describen de forma general:
//  pueden cambiar. No se habla de precios de Deel. La elección entre
//  contractor y EOR se presenta como criterio general y siempre se manda a
//  confirmarla con Deel o una asesoría: no es asesoramiento legal.
// ══════════════════════════════════════════════════════════

export const PUESTO_TEMPLATE = `Puesto:
País donde vive la persona:
Dedicación (horas a la semana):
Duración (proyecto con fecha de fin / indefinida):
Cómo se dirige el trabajo (entregables con autonomía / horario y tareas del día a día):
Qué entrega en sus primeros 30 días:
Retribución prevista y moneda:`;

export const PUESTO_EXAMPLE = `Puesto: Marketing de contenidos · Operaciones y atención
País: Argentina · Portugal
Dedicación: 20 h/semana · jornada completa
Duración: proyecto de 6 meses · indefinida
Cómo se dirige: por entregables · horario y tareas diarias
Primeros 30 días: calendario editorial · flujo de pedidos y devoluciones`;

export const DECISION_QUESTIONS = `1. ¿Trabaja por proyecto o entregables, con fecha de fin, y decide cómo y cuándo trabaja?
   → Encaja con un contrato de contractor (contratista independiente).
2. ¿Es una relación estable, con horario, dirección diaria y dedicación casi exclusiva?
   → Se parece a un empleo: valora un EOR (el proveedor la emplea en su país por ti).
3. ¿Vas a tener varias personas en el mismo país y a largo plazo?
   → Puede compensar una entidad propia con nómina local. Pídelo a una asesoría.

Las reglas cambian por país: confirma la modalidad con Deel o con una asesoría local
antes de enviar el contrato. Esto no es asesoramiento legal.`;

export const WELCOME_MESSAGE = `Hola, [nombre]:

¡Te damos la bienvenida a [empresa]! Nos alegra mucho que empieces el [fecha].

Antes de tu primer día te llegará:
- La invitación de Deel para completar tu perfil y firmar el contrato.
- Tus accesos a [correo, chat, gestor de tareas].
- [El equipo o el presupuesto para el equipo], si aplica.

Tu primer día:
- [hora y zona horaria]: llamada de bienvenida con [persona].
- Tu persona de referencia (buddy) será [nombre].
- Tu primer objetivo pequeño: [entregable de la primera semana].

Cualquier duda, escríbeme por aquí.
[tu nombre]`;

export const ONBOARDING_PLAN = `ANTES DEL DÍA 1
- [ ] Contrato firmado por las dos partes en Deel
- [ ] Perfil y documentos de la persona completos en Deel
- [ ] Accesos creados: correo, chat, gestor de tareas, carpetas
- [ ] Equipo enviado o presupuesto para comprarlo
- [ ] Mensaje de bienvenida enviado

DÍA 1
- [ ] Llamada de bienvenida (30 min), en su horario
- [ ] Presentación al equipo y persona de referencia (buddy)
- [ ] Recorrido por el manual de cómo trabajamos

SEMANA 1
- [ ] Un primer entregable pequeño y visible
- [ ] Reunión 1:1 al final de la semana

MES 1
- [ ] Objetivos de los primeros 90 días acordados
- [ ] Revisión de los 30 días: qué va bien, qué falta`;

export const REVIEW_LIST = `- [ ] Modalidad confirmada con Deel o una asesoría
- [ ] Cláusula de propiedad intelectual revisada
- [ ] Confidencialidad y protección de datos
- [ ] Vacaciones, festivos y preaviso del país (si es empleo)
- [ ] Permiso de trabajo, si la persona lo necesita`;

export const TEMPLATE = `# Plantilla · Contratar e incorporar talento internacional (45 MIN CHALLENGE)

> Criterios generales, no asesoramiento legal ni fiscal. Confirma la modalidad,
> el contrato y los plazos con Deel o con una asesoría del país antes de enviar nada.

## 1. Ficha del puesto (una por persona)

${PUESTO_TEMPLATE}

## 2. ¿Contractor, EOR o entidad propia?

${DECISION_QUESTIONS}

| | Contractor | EOR | Entidad propia |
|---|---|---|---|
| Quién emplea | Nadie: la persona factura | El proveedor, en su país | Tu empresa local |
| Encaja con | Proyectos y entregables | Relación estable y dirigida | Equipo grande en un país |
| Tú necesitas | Contrato y pagos | Contrato y oferta vía proveedor | Constituir sociedad y nómina |

## 3. Pasos en Deel (los nombres de los menús pueden variar)

Contractor
1. Crea la cuenta de tu empresa y completa los datos de la organización.
2. Crea un contrato nuevo y elige contratista independiente.
3. Elige el tipo de pago: tarifa fija, por horas o por hitos.
4. Rellena cargo, alcance del trabajo y fecha de inicio.
5. Importe, moneda y frecuencia de pago.
6. Revisa el contrato (propiedad intelectual y confidencialidad) y fírmalo.
7. Invita a la persona por email: completa su perfil y firma.

EOR
1. Crea un contrato nuevo y elige empleo a través de EOR.
2. País, cargo, jornada, fecha de inicio y salario bruto.
3. Revisa el coste estimado que muestra Deel y la descripción del puesto.
4. Deel revisa el cumplimiento local y prepara la oferta.
5. La persona completa su incorporación: datos, documentos y firma.

## 4. Plan de incorporación de 30 días

${ONBOARDING_PLAN}

## 5. Mensaje de bienvenida

${WELCOME_MESSAGE}

## 6. Antes de enviar el contrato

${REVIEW_LIST}
`;

export const CHECKLIST = [
  { key: "ficha", label: "Ficha del puesto", detail: "País, dedicación, duración, forma de dirigir y entregables de los primeros 30 días, por escrito." },
  { key: "modalidad", label: "Modalidad elegida", detail: "Contractor, EOR o entidad propia, con las tres preguntas respondidas para cada persona." },
  { key: "confirmada", label: "Modalidad confirmada", detail: "Revisada con Deel o una asesoría del país antes de enviar el contrato." },
  { key: "cuenta", label: "Cuenta de empresa en Deel", detail: "Organización creada con los datos legales de tu empresa." },
  { key: "contrato", label: "Contrato preparado", detail: "Cargo, alcance, fecha de inicio y pago completos; propiedad intelectual y confidencialidad revisadas." },
  { key: "invitacion", label: "Invitación enviada", detail: "La persona ha recibido el email de Deel y puede completar su perfil y firmar." },
  { key: "plan", label: "Plan de 30 días", detail: "Antes del día 1, día 1, semana 1 y mes 1, con accesos y persona de referencia." },
  { key: "bienvenida", label: "Bienvenida", detail: "Mensaje enviado con fecha, hora en su zona horaria y primer objetivo." },
] as const;

export const VIDEO: VideoScript = {
  slug: "talento-internacional",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a preparar tu primera contratación internacional, sin abrir una oficina."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: dos personas en dos países, cada una con la modalidad que le encaja."],
        [5500, "Una por proyecto, como contractor. Otra estable, a través de un EOR."],
        [11000, "Sus contratos, preparados en Deel."],
        [15000, "Y un plan de incorporación de 30 días, para que el primer día no sea sólo papeleo."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "La herramienta principal es Deel: contratos, incorporación y pagos en un solo sitio."],
        [6000, "Las condiciones de cada servicio las revisas directamente con Deel."],
        [11000, "Y nuestra plantilla, para decidir y para incorporar."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 16000,
      captions: [
        [0, "Antes de empezar, prepara tres cosas."],
        [3000, "La cuenta de tu empresa en Deel, con tu email de trabajo."],
        [7000, "Los datos legales de tu empresa: razón social, número fiscal y dirección."],
        [11500, "Y la descripción de cada puesto."],
      ],
    },
    {
      id: "puesto",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "puesto",
      captions: [
        [0, "Nuestro caso es Marea Cerámica, una tienda online inventada, con sede en Bilbao."],
        [5500, "Busca marketing en Argentina, por proyecto, y operaciones en Portugal, a jornada completa."],
        [11500, "Para cada puesto: dedicación, duración, cómo se dirige y qué entrega en 30 días."],
        [17500, "Te toca: rellena la ficha de tu puesto."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "opciones",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Para contratar en otro país sin oficina tienes, sobre todo, tres caminos."],
        [5000, "Contractor: la persona trabaja por su cuenta y te factura."],
        [10000, "EOR: un proveedor la emplea legalmente en su país y tú diriges el trabajo."],
        [16000, "Y entidad propia: abres una sociedad allí y haces la nómina tú."],
        [20500, "Para empezar con una o dos personas, los dos primeros son los habituales."],
      ],
    },
    {
      id: "decision",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "modalidad",
      captions: [
        [0, "¿Cuál te toca? Tres preguntas."],
        [3500, "¿Trabaja por entregables, con autonomía y fecha de fin? Encaja como contractor."],
        [9000, "¿Relación estable, con horario y dirección diaria? Se parece a un empleo: EOR."],
        [14500, "Marketing en Argentina sale contractor. Operaciones en Portugal, EOR."],
        [19500, "Te toca: decide la tuya y confírmala con Deel o una asesoría."],
      ],
    },
    {
      id: "contrato-contractor",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En Deel, creamos un contrato nuevo y elegimos contratista independiente."],
        [5500, "Tipo de pago: tarifa fija, por horas o por hitos. Elegimos tarifa fija."],
        [11000, "Cargo, alcance del trabajo y fecha de inicio. El alcance, concreto."],
        [16500, "Importe, moneda y frecuencia de pago."],
        [21000, "Y revisamos el contrato antes de firmarlo."],
      ],
    },
    {
      id: "contrato-eor",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora el EOR, para operaciones en Portugal."],
        [4000, "País, cargo, jornada, fecha de inicio y salario bruto."],
        [10000, "Deel te enseña un coste estimado del empleador. La cifra de ejemplo no es la tuya."],
        [16000, "Deel revisa que cumpla la normativa local y prepara la oferta."],
        [20500, "Tú no abres nada en Portugal."],
      ],
    },
    {
      id: "invitacion",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "contrato",
      captions: [
        [0, "Enviamos la invitación por email."],
        [3500, "La persona crea su cuenta y completa sus datos."],
        [8000, "Sube sus documentos y elige cómo quiere cobrar."],
        [12500, "Y firma. Cuando firmáis las dos partes, el contrato queda activo."],
        [17500, "Te toca: prepara tu contrato en Deel."],
      ],
    },
    {
      id: "plan-onboarding",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "onboarding",
      captions: [
        [0, "El contrato es la mitad. La otra mitad es la incorporación."],
        [4500, "Antes del día uno: accesos, equipo y un mensaje de bienvenida."],
        [9500, "El día uno: una llamada en su horario y una persona de referencia."],
        [14000, "La primera semana, un entregable pequeño. Y al mes, una revisión."],
        [19500, "Te toca: escribe tu plan de 30 días."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Elegir contractor sólo porque sale más barato."],
        [8000, "Firmar sin mirar quién se queda la propiedad intelectual."],
        [12500, "Y una incorporación que es sólo papeleo: firma y silencio."],
        [17000, "Los tres se evitan con lo que ya tienes."],
      ],
    },
    {
      id: "cumplimiento",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "revisa",
      captions: [
        [0, "Antes de enviar, una última revisión."],
        [3000, "Propiedad intelectual y confidencialidad, en el contrato."],
        [7000, "Si es empleo: vacaciones, festivos y preaviso del país. Las guías de país de Deel ayudan."],
        [12500, "Y si la persona necesita permiso de trabajo, compruébalo antes."],
        [16000, "Te toca: repasa tu contrato con esta lista."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final, persona por persona."],
        [3500, "Contrato firmado. Perfil completo."],
        [8000, "Accesos creados y bienvenida enviada."],
        [12500, "Y la llamada del día uno, en el calendario, en su zona horaria."],
        [17000, "Dos países, cero oficinas."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 17000,
      captions: [
        [0, "Ya está: tu proceso de contratación internacional, listo para usar."],
        [5000, "Te llevas la plantilla con las preguntas, los pasos en Deel, el plan de 30 días y el checklist."],
        [10000, "Siguiente challenge: construye tu primer equipo remoto."],
        [14000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "puesto",
      title: "Rellena la ficha del puesto",
      minutes: 4,
      steps: [
        "Copia la ficha y rellena una por cada persona que quieras incorporar.",
        "Detalla bien «cómo se dirige el trabajo»: es lo que decidirá la modalidad.",
        "Escribe qué entrega en sus primeros 30 días.",
      ],
      copy: { label: "Copiar ficha del puesto", text: PUESTO_TEMPLATE },
    },
    {
      id: "modalidad",
      title: "Elige la modalidad",
      minutes: 5,
      steps: [
        "Responde las tres preguntas para cada puesto.",
        "Apunta la modalidad: contractor, EOR o entidad propia.",
        "Anota tus dudas para confirmarlas con Deel o con una asesoría del país.",
      ],
      copy: { label: "Copiar las tres preguntas", text: DECISION_QUESTIONS },
    },
    {
      id: "contrato",
      title: "Prepara el contrato en Deel",
      minutes: 12,
      steps: [
        "Entra en deel.com y crea la cuenta de tu empresa con tu email de trabajo.",
        "Completa los datos de la organización: razón social, número fiscal y dirección.",
        "Crea un contrato nuevo con la modalidad que elegiste y rellena cargo, alcance, fecha y pago.",
        "Revisa las condiciones con Deel antes de enviar la invitación.",
      ],
    },
    {
      id: "onboarding",
      title: "Escribe tu plan de 30 días",
      minutes: 6,
      steps: [
        "Copia el plan y adapta cada casilla a tu puesto.",
        "Elige la persona de referencia (buddy) y el primer entregable pequeño.",
        "Personaliza el mensaje de bienvenida con la hora en su zona horaria.",
      ],
      copy: { label: "Copiar plan de 30 días", text: ONBOARDING_PLAN },
    },
    {
      id: "revisa",
      title: "Repasa el contrato antes de enviarlo",
      minutes: 4,
      steps: [
        "Propiedad intelectual: el trabajo que se haga para ti es tuyo.",
        "Confidencialidad y protección de datos.",
        "Si es empleo: vacaciones, festivos y preaviso del país (consulta la guía de país de Deel).",
        "Permiso de trabajo, si la persona lo necesita.",
      ],
      copy: { label: "Copiar lista de revisión", text: REVIEW_LIST },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-contratacion-internacional.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu contratación internacional preparada en Deel, con la modalidad elegida y un plan de incorporación.",
  template: "Ficha del puesto, las tres preguntas para elegir modalidad, pasos en Deel, plan de 30 días y bienvenida.",
  checklist: "Ficha, modalidad confirmada, cuenta, contrato, invitación, plan de 30 días y bienvenida.",
};
