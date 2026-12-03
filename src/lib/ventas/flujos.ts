// ══════════════════════════════════════════════════════════
//  Los flujos de venta por correo
//
//  Cada flujo es una situación concreta de una persona (una compra a medias,
//  un challenge terminado…) y unos pasos que salen a X horas de ese momento.
//  Qué personas están en cada situación lo calcula motor.ts; aquí está qué
//  se le dice. Sin descuentos ni urgencias inventadas: lo que hay, su precio
//  de verdad y el siguiente paso, con un botón.
// ══════════════════════════════════════════════════════════

import { withLocale } from "@/lib/i18n/routing";
import type { Correo } from "@/lib/ventas/plantilla";

export type FlujoId =
  | "carrito_challenge"
  | "carrito_programa"
  | "gratis_sin_empezar"
  | "challenge_a_medias"
  | "siguiente_challenge"
  | "al_pase"
  | "pase_movil"
  | "challenges_a_programa"
  | "programa_a_challenges"
  | "recuperar_pase";

/** Lo que el motor sabe de la persona y su situación para escribirle. */
export type Ctx = {
  nombre: string;
  locale: "es" | "en";
  /** Nombre de lo que se quedó a medias o del challenge del que se habla. */
  producto?: string;
  /** Ruta del producto (la ficha, el panel del challenge, la matrícula). */
  ruta?: string;
  /** El siguiente paso pendiente dentro de un challenge. */
  paso?: string;
  pct?: number;
  /** Un challenge que se le recomienda (el siguiente del catálogo). */
  reco?: { titulo: string; resultado: string; ruta: string; suyo: boolean };
  precio?: string;
  pase?: string;
  pasePlus?: string;
  total20?: string;
  n?: number;
  /** Programa del pedido (Remote Founder / Remote Professional). */
  programa?: string;
};

export type Flujo = {
  id: FlujoId;
  /** Orden para elegir cuando a alguien le toca más de uno a la vez. */
  prioridad: number;
  titulo: { es: string; en: string };
  descripcion: { es: string; en: string };
  /** Horas desde el momento que lo dispara. */
  pasos: number[];
  correo: (paso: number, c: Ctx) => Correo;
};

const hola = (c: Ctx) => (c.nombre ? (c.locale === "en" ? `Hi ${c.nombre},` : `Hola, ${c.nombre}:`) : c.locale === "en" ? "Hi," : "Hola:");

const pasoAPaso = (c: Ctx): Correo["bloques"] =>
  c.locale === "en"
    ? [{ t: "lista", items: ["**45 minutes** each, start to finish, including what you do yourself.", "The video **pauses at every «Your turn»** with the file and the link to the tool ready.", "You keep a **result**, a **template** and a **checklist**."] }]
    : [{ t: "lista", items: ["**45 minutos** cada uno, de principio a fin, contando lo que haces tú.", "El vídeo **se para en cada «Tu turno»** con el archivo y el enlace a la herramienta a mano.", "Te quedas un **resultado**, una **plantilla** y un **checklist**."] }];

export const FLUJOS: Record<FlujoId, Flujo> = {
  carrito_challenge: {
    id: "carrito_challenge",
    prioridad: 1,
    titulo: { es: "Compra de challenge a medias", en: "Unfinished challenge purchase" },
    descripcion: {
      es: "Empezó a pagar un challenge o el pase y no terminó. Tres avisos: 1 h, 1 día y 3 días. Se para en cuanto lo compra.",
      en: "Started paying for a challenge or the pass and didn't finish. Three reminders: 1 h, 1 day and 3 days. Stops as soon as they buy.",
    },
    pasos: [1, 24, 72],
    correo: (paso, c) => {
      const en = c.locale === "en";
      const p = c.producto ?? "45 MIN CHALLENGE";
      if (paso === 0)
        return {
          asunto: en ? `Your purchase is waiting: ${p}` : `Tu compra te espera: ${p}`,
          preheader: en ? "Pick up the purchase where you left it." : "Retoma la compra donde la dejaste.",
          titulo: en ? "You left your purchase halfway" : "Te quedaste a mitad de la compra",
          bloques: [
            { t: "p", texto: `${hola(c)} ${en ? `you were about to get **${p}** and the payment didn't go through. If something went wrong, you can finish it in one minute:` : `ibas a llevarte **${p}** y el pago no llegó a terminarse. Si algo falló, lo acabas en un minuto:`}` },
            { t: "boton", texto: en ? "Finish my purchase" : "Terminar mi compra", ruta: c.ruta ?? "/mis-challenges" },
            { t: "nota", texto: en ? "Before paying you can watch the first chapter for free." : "Antes de pagar puedes ver gratis el primer capítulo." },
          ],
        };
      if (paso === 1)
        return {
          asunto: en ? `What you get from ${p}` : `Lo que te llevas de ${p}`,
          preheader: en ? "45 minutes, hands on, with everything ready." : "45 minutos, manos a la obra, con todo preparado.",
          titulo: en ? "45 minutes and it's done" : "45 minutos y lo tienes hecho",
          bloques: [
            { t: "p", texto: `${hola(c)} ${en ? `this is what **${p}** gives you:` : `esto es lo que te da **${p}**:`}` },
            ...pasoAPaso(c),
            { t: "boton", texto: en ? "Watch the first chapter free" : "Ver gratis el primer capítulo", ruta: c.ruta ?? "/mis-challenges" },
            ...(c.pase ? [{ t: "nota" as const, texto: en ? `Or get all of them with the pass for ${c.pase}/month, no lock-in.` : `O tenlos todos con el pase por ${c.pase}/mes, sin permanencia.` }] : []),
          ],
        };
      return {
        asunto: en ? "Last reminder about your purchase" : "Último aviso de tu compra",
        preheader: en ? "We won't write about it again." : "No te volveremos a escribir sobre esto.",
        titulo: en ? "Still want it?" : "¿Todavía lo quieres?",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `this is the last time we'll remind you about **${p}**. If it isn't the right moment, no problem. If you had a doubt or the payment failed, reply to this email and we'll sort it out.` : `es la última vez que te recordamos **${p}**. Si no es el momento, sin problema. Si tenías una duda o te falló el pago, responde a este correo y lo resolvemos.`}` },
          { t: "boton", texto: en ? "Finish my purchase" : "Terminar mi compra", ruta: c.ruta ?? "/mis-challenges" },
        ],
      };
    },
  },

  carrito_programa: {
    id: "carrito_programa",
    prioridad: 2,
    titulo: { es: "Matrícula de programa a medias", en: "Unfinished programme enrolment" },
    descripcion: {
      es: "Empezó la matrícula de Remote Founder o Remote Professional y no pagó. Tres avisos: 2 h, 2 días y 5 días. Se para si se matricula, aunque haya comprado challenges.",
      en: "Started enrolling in Remote Founder or Remote Professional and didn't pay. Three reminders: 2 h, 2 days and 5 days. Stops if they enrol, even if they bought challenges.",
    },
    pasos: [2, 48, 120],
    correo: (paso, c) => {
      const en = c.locale === "en";
      const p = c.programa ?? (en ? "the programme" : "el programa");
      if (paso === 0)
        return {
          asunto: en ? `Your place in ${p}` : `Tu plaza en ${p}`,
          preheader: en ? "Your enrolment is halfway." : "Tu matrícula se quedó a medias.",
          titulo: en ? "Your enrolment is halfway" : "Tu matrícula se quedó a medias",
          bloques: [
            { t: "p", texto: `${hola(c)} ${en ? `you started enrolling in **${p}** and didn't get to pay. You can finish it here:` : `empezaste la matrícula de **${p}** y no llegaste a pagar. La terminas aquí:`}` },
            { t: "boton", texto: en ? "Finish my enrolment" : "Terminar mi matrícula", ruta: c.ruta ?? "/matricula" },
            { t: "nota", texto: en ? "You can pay in full or in monthly instalments." : "Puedes pagar de una vez o a plazos mensuales." },
          ],
        };
      if (paso === 1)
        return {
          asunto: en ? "Any questions about the programme?" : "¿Te quedó alguna duda del programa?",
          preheader: en ? "Reply and a person from the team answers." : "Responde y te contesta una persona del equipo.",
          titulo: en ? "Can we help you decide?" : "¿Te ayudamos a decidir?",
          bloques: [
            { t: "p", texto: `${hola(c)} ${en ? `choosing a programme is a big decision. If you have a question about **${p}** (schedule, payment, what you'll get out of it), reply to this email and a person from the team answers you.` : `elegir un programa es una decisión importante. Si tienes una duda sobre **${p}** (horario, pago, qué te llevas), responde a este correo y te contesta una persona del equipo.`}` },
            { t: "boton", texto: en ? "See the programme again" : "Ver de nuevo el programa", ruta: c.ruta ?? "/matricula" },
            { t: "nota", texto: en ? "Meanwhile, try a 45 MIN CHALLENGE for free from your account." : "Mientras, prueba gratis un 45 MIN CHALLENGE desde tu cuenta." },
          ],
        };
      return {
        asunto: en ? "Last reminder about your enrolment" : "Último aviso de tu matrícula",
        preheader: en ? "We won't write about it again." : "No te volveremos a escribir sobre esto.",
        titulo: en ? "Your place is still here" : "Tu plaza sigue aquí",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `this is our last reminder about **${p}**. If it's not the moment, no problem: when you want, it'll be here.` : `es nuestro último aviso sobre **${p}**. Si no es el momento, sin problema: cuando quieras, aquí estará.`}` },
          { t: "boton", texto: en ? "Finish my enrolment" : "Terminar mi matrícula", ruta: c.ruta ?? "/matricula" },
        ],
      };
    },
  },

  gratis_sin_empezar: {
    id: "gratis_sin_empezar",
    prioridad: 6,
    titulo: { es: "Challenge gratis sin empezar", en: "Free challenge not started" },
    descripcion: {
      es: "Tiene cuenta y no ha empezado el challenge gratuito. Dos avisos: 1 día y 4 días después de crear la cuenta.",
      en: "Has an account and hasn't started the free challenge. Two reminders: 1 day and 4 days after signing up.",
    },
    pasos: [24, 96],
    correo: (paso, c) => {
      const en = c.locale === "en";
      return {
        asunto: paso === 0 ? (en ? "Your free challenge is ready" : "Tu challenge gratis está listo") : en ? "45 minutes to validate your idea" : "45 minutos para validar tu idea",
        preheader: en ? "Validate a business idea in 45 minutes, free." : "Valida una idea de negocio en 45 minutos, gratis.",
        titulo: paso === 0 ? (en ? "Your first challenge is free" : "Tu primer challenge es gratis") : en ? "Still haven't started?" : "¿Aún no has empezado?",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `your account includes **${c.producto}** in full, for free. You'll measure demand, prepare interviews and publish a pre-sale page.` : `tu cuenta incluye **${c.producto}** entero, gratis. Mides la demanda, preparas las entrevistas y publicas una preventa.`}` },
          ...pasoAPaso(c),
          { t: "boton", texto: en ? "Start my free challenge" : "Empezar mi challenge gratis", ruta: c.ruta ?? "/mis-challenges" },
        ],
      };
    },
  },

  challenge_a_medias: {
    id: "challenge_a_medias",
    prioridad: 4,
    titulo: { es: "Challenge a medias", en: "Challenge in progress" },
    descripcion: {
      es: "Empezó un challenge y lleva días sin volver. Dos avisos: 3 y 10 días después de la última vez que lo vio.",
      en: "Started a challenge and hasn't come back for days. Two reminders: 3 and 10 days after they last watched it.",
    },
    pasos: [72, 240],
    correo: (paso, c) => {
      const en = c.locale === "en";
      return {
        asunto: en ? `You're at ${c.pct ?? 0}% of «${c.producto}»` : `Vas por el ${c.pct ?? 0} % de «${c.producto}»`,
        preheader: en ? "The video is waiting where you left it." : "El vídeo te espera donde lo dejaste.",
        titulo: paso === 0 ? (en ? "Shall we finish it?" : "¿Lo terminamos?") : en ? "It's still halfway" : "Sigue a medias",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `you left **${c.producto}** at ${c.pct ?? 0}%.` : `dejaste **${c.producto}** en el ${c.pct ?? 0} %.`}${c.paso ? (en ? ` Your next step is **«${c.paso}»**.` : ` Tu siguiente paso es **«${c.paso}»**.`) : ""}` },
          { t: "boton", texto: en ? "Continue where I left off" : "Seguir donde lo dejé", ruta: c.ruta ?? "/mis-challenges" },
          { t: "nota", texto: en ? "Stuck on a step? Inside the challenge, «Ask Help» knows every step, file and tool." : "¿Atascado en un paso? Dentro del challenge, «Preguntar en Ayuda» conoce cada paso, archivo y herramienta." },
        ],
      };
    },
  },

  siguiente_challenge: {
    id: "siguiente_challenge",
    prioridad: 3,
    titulo: { es: "Siguiente challenge al terminar uno", en: "Next challenge after finishing one" },
    descripcion: {
      es: "Terminó un challenge. A las 2 h, enhorabuena y el siguiente; a los 4 días, otro recordatorio del siguiente si no lo ha empezado.",
      en: "Finished a challenge. At 2 h, congratulations and the next one; at 4 days, another reminder of the next one if not started.",
    },
    pasos: [2, 96],
    correo: (paso, c) => {
      const en = c.locale === "en";
      const r = c.reco!;
      return {
        asunto: paso === 0 ? (en ? `You finished «${c.producto}»` : `Has terminado «${c.producto}»`) : en ? `Next up: «${r.titulo}»` : `El siguiente: «${r.titulo}»`,
        preheader: en ? "Here's what comes next." : "Esto es lo que viene ahora.",
        titulo: paso === 0 ? (en ? "Challenge complete!" : "¡Challenge completado!") : en ? "Ready for the next one?" : "¿Vamos a por el siguiente?",
        bloques: [
          { t: "p", texto: paso === 0 ? `${hola(c)} ${en ? `you finished **${c.producto}**. Close its checklist to confirm everything works, and keep the template: you'll reuse it.` : `has terminado **${c.producto}**. Cierra su checklist para confirmar que todo funciona y guarda la plantilla: la reutilizarás.`}` : `${hola(c)} ${en ? "the best moment to learn the next skill is while the last one is fresh." : "el mejor momento para la siguiente habilidad es con la anterior todavía fresca."}` },
          { t: "tarjeta", kicker: en ? "Your next challenge" : "Tu siguiente challenge", titulo: r.titulo, texto: r.resultado, ruta: r.ruta, cta: r.suyo ? (en ? "Start it now" : "Empezarlo ahora") : en ? `Watch the first chapter free · ${c.precio}` : `Ver gratis el primer capítulo · ${c.precio}` },
          ...(!r.suyo && c.pase ? [{ t: "nota" as const, texto: en ? `With the pass (${c.pase}/month) you get all ${c.n} and the new ones.` : `Con el pase (${c.pase}/mes) tienes los ${c.n} y los nuevos.` }] : []),
        ],
      };
    },
  },

  al_pase: {
    id: "al_pase",
    prioridad: 5,
    titulo: { es: "De sueltos al pase", en: "From singles to the pass" },
    descripcion: {
      es: "Ha comprado dos o más challenges sueltos y no tiene el pase. Un aviso, 1 día después de la segunda compra.",
      en: "Bought two or more single challenges and has no pass. One email, 1 day after the second purchase.",
    },
    pasos: [24],
    correo: (_p, c) => {
      const en = c.locale === "en";
      return {
        asunto: en ? `You already have ${c.n} challenges` : `Ya tienes ${c.n} challenges`,
        preheader: en ? "All of them, and the new ones, with the pass." : "Todos, y los nuevos, con el pase.",
        titulo: en ? "Get them all with the pass" : "Tenlos todos con el pase",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `you've bought ${c.n} challenges on their own. With the pass you'd have all of them (one by one they'd add up to ${c.total20}) and the new ones as they come out.` : `has comprado ${c.n} challenges sueltos. Con el pase los tendrías todos (sueltos sumarían ${c.total20}) y los nuevos según salen.`}` },
          { t: "lista", items: en ? [`**${c.pase}/month** on your computer, or **${c.pasePlus}/month** on computer + phone.`, "No lock-in: cancel whenever you like.", "What you bought on its own stays yours forever."] : [`**${c.pase}/mes** en tu ordenador, o **${c.pasePlus}/mes** en ordenador + móvil.`, "Sin permanencia: lo cancelas cuando quieras.", "Lo que compraste suelto sigue siendo tuyo para siempre."] },
          { t: "boton", texto: en ? "See the pass" : "Ver el pase", ruta: "/mis-challenges#pase" },
        ],
      };
    },
  },

  pase_movil: {
    id: "pase_movil",
    prioridad: 8,
    titulo: { es: "Pase de ordenador a ordenador + móvil", en: "Computer pass to computer + phone" },
    descripcion: {
      es: "Lleva 14 días con el pase de un dispositivo. Un aviso para pasar al de ordenador + móvil.",
      en: "Has had the single-device pass for 14 days. One email to move to computer + phone.",
    },
    pasos: [14 * 24],
    correo: (_p, c) => {
      const en = c.locale === "en";
      return {
        asunto: en ? "Your challenges on your phone too" : "Tus challenges también en el móvil",
        preheader: en ? "Move to the computer + phone pass in one click." : "Pasa al pase de ordenador + móvil en un clic.",
        titulo: en ? "Watch them on your phone too" : "Míralos también en el móvil",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `your pass opens the challenges on your computer. With the **computer + phone** pass (${c.pasePlus}/month) you can also watch them on your phone: for the parts you only need to watch, wherever you are.` : `tu pase abre los challenges en tu ordenador. Con el de **ordenador + móvil** (${c.pasePlus}/mes) los ves también en el móvil: para las partes que sólo hay que mirar, estés donde estés.`}` },
          { t: "boton", texto: en ? "Switch to computer + phone" : "Pasar a ordenador + móvil", ruta: "/mis-challenges#pase" },
          { t: "nota", texto: en ? "Today you only pay the difference for the days left this month (plus the card fee), and you see the exact amount before confirming." : "Hoy sólo pagas la diferencia de los días que quedan del mes (más la comisión de la tarjeta), y ves el importe exacto antes de confirmar." },
        ],
      };
    },
  },

  challenges_a_programa: {
    id: "challenges_a_programa",
    prioridad: 7,
    titulo: { es: "De los challenges al programa", en: "From challenges to the programme" },
    descripcion: {
      es: "Hace challenges y no está en ningún programa. Dos avisos: 7 y 30 días después de terminar su primer challenge o de su primera compra.",
      en: "Does challenges and isn't in any programme. Two emails: 7 and 30 days after finishing their first challenge or their first purchase.",
    },
    pasos: [7 * 24, 30 * 24],
    correo: (paso, c) => {
      const en = c.locale === "en";
      return {
        asunto: paso === 0 ? (en ? "From one challenge to the whole path" : "De un challenge al camino completo") : en ? "Ready to go further?" : "¿Te animas a ir más allá?",
        preheader: en ? "Live, with teachers, on your own goal." : "En directo, con profesorado, sobre tu propio objetivo.",
        titulo: en ? "Want to go further than a challenge?" : "¿Quieres ir más allá de un challenge?",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? "a challenge solves one task in 45 minutes. Our programmes take you from start to finish, live and with teachers, working on your own goal:" : "un challenge resuelve una tarea en 45 minutos. Nuestros programas te llevan de principio a fin, en directo y con profesorado, trabajando sobre tu propio objetivo:"}` },
          { t: "tarjeta", kicker: "Remote Founder", titulo: en ? "Build a business that sells abroad" : "Construye un negocio que vende fuera", texto: en ? "13 weeks. Validated, priced, selling and incorporated." : "13 semanas. Validado, con precio, vendiendo y constituido.", ruta: withLocale(c.locale, "/cursos/remote-founder"), cta: en ? "See the programme" : "Ver el programa" },
          { t: "tarjeta", kicker: "Remote Professional", titulo: en ? "Land your international remote job" : "Consigue tu empleo remoto internacional", texto: en ? "8 weeks. Found, interviewed, contract signed." : "8 semanas. Te encuentran, superas la entrevista, firmas el contrato.", ruta: withLocale(c.locale, "/cursos/remote-professional"), cta: en ? "See the programme" : "Ver el programa" },
          { t: "nota", texto: en ? "Questions? Reply to this email and a person from the team answers." : "¿Dudas? Responde a este correo y te contesta una persona del equipo." },
        ],
      };
    },
  },

  programa_a_challenges: {
    id: "programa_a_challenges",
    prioridad: 9,
    titulo: { es: "Del programa a los challenges", en: "From the programme to challenges" },
    descripcion: {
      es: "Está en un programa y no tiene el pase. Dos avisos: 7 y 30 días después de matricularse.",
      en: "Is in a programme and has no pass. Two emails: 7 and 30 days after enrolling.",
    },
    pasos: [7 * 24, 30 * 24],
    correo: (paso, c) => {
      const en = c.locale === "en";
      return {
        asunto: paso === 0 ? (en ? "Practise what you learn in 45 minutes" : "Practica lo que aprendes en 45 minutos") : en ? `${c.n} challenges for your programme` : `${c.n} challenges para tu programa`,
        preheader: en ? "The first one is free with your account." : "El primero es gratis con tu cuenta.",
        titulo: en ? "Take your programme further with challenges" : "Lleva tu programa más lejos con los challenges",
        bloques: [
          { t: "p", texto: `${hola(c)} ${en ? `alongside your programme you have the **45 MIN CHALLENGES**: ${c.n} hands-on videos to build something concrete (your landing page, your first leads, your first AI agent). The first one is free with your account.` : `además de tu programa tienes los **45 MIN CHALLENGES**: ${c.n} vídeos prácticos para construir algo concreto (tu landing, tus primeros leads, tu primer agente de IA). El primero es gratis con tu cuenta.`}` },
          ...pasoAPaso(c),
          { t: "boton", texto: en ? "See my challenges" : "Ver mis challenges", ruta: "/mis-challenges" },
          { t: "nota", texto: en ? `One by one for ${c.precio}, or all with the pass for ${c.pase}/month.` : `Sueltos por ${c.precio}, o todos con el pase por ${c.pase}/mes.` },
        ],
      };
    },
  },

  recuperar_pase: {
    id: "recuperar_pase",
    prioridad: 10,
    titulo: { es: "Recuperar un pase cancelado", en: "Win back a cancelled pass" },
    descripcion: {
      es: "Canceló el pase. Dos avisos: 3 y 30 días después (el segundo, con lo nuevo que haya salido).",
      en: "Cancelled the pass. Two emails: 3 and 30 days later.",
    },
    pasos: [72, 30 * 24],
    correo: (paso, c) => {
      const en = c.locale === "en";
      return {
        asunto: paso === 0 ? (en ? "Your challenges are still here" : "Tus challenges siguen aquí") : en ? "Come back whenever you want" : "Vuelve cuando quieras",
        preheader: en ? "Reactivate the pass in one minute." : "Reactiva el pase en un minuto.",
        titulo: paso === 0 ? (en ? "We're sorry to see you go" : "Sentimos que te vayas") : en ? `${c.n} challenges waiting for you` : `${c.n} challenges te esperan`,
        bloques: [
          { t: "p", texto: `${hola(c)} ${paso === 0 ? (en ? "your pass is cancelled. If something didn't work for you, reply and tell us: we read every answer. And if you want to come back, your progress is saved." : "tu pase está cancelado. Si algo no te funcionó, respóndenos y cuéntanoslo: leemos cada respuesta. Y si quieres volver, tu progreso sigue guardado.") : en ? `there are ${c.n} challenges available, with new ones as they come out. Your progress is still saved.` : `hay ${c.n} challenges disponibles, con los nuevos según salen. Tu progreso sigue guardado.`}` },
          { t: "boton", texto: en ? "Reactivate the pass" : "Reactivar el pase", ruta: "/mis-challenges#pase" },
          { t: "nota", texto: en ? `${c.pase}/month, no lock-in.` : `${c.pase}/mes, sin permanencia.` },
        ],
      };
    },
  },
};

export const FLUJOS_LISTA = Object.values(FLUJOS).sort((a, b) => a.prioridad - b.prioridad);
