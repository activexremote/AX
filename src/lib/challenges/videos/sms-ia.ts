import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 58 · Bot de soporte por SMS con IA: respuestas, citas y avisos
//  con consentimiento. Línea AI Automation · Avanzado.
//
//  El caso que se construye en pantalla: «Clínica Brisa», un centro de
//  fisioterapia y osteopatía INVENTADO (Zaragoza). Pacientes (Marta, Javier,
//  Nuria), teléfonos (+34600000xxx), citas BR-xxxx, profesionales (Laura y
//  Pablo) y dirección son ficticios, los mismos que en los descargables
//  (scripts/challenges/sms-ia/build.py). El dominio clinicabrisa.example está
//  reservado y no existe.
//
//  Arquitectura: Twilio (Messaging Service con Advanced Opt-Out y Geo
//  Permissions) → webhook de n8n (firma X-Twilio-Signature, TwiML vacío al
//  momento, idempotencia por MessageSid) → Supabase (memoria, agenda,
//  consentimientos) → OpenAI Responses API (gpt-6.1-terra, herramientas y JSON
//  estricto) → segmentos GSM-7 → API de Twilio.
//
//  Datos comprobados el 4 de diciembre de 2026: precios de Twilio para España
//  y EE. UU., tasas de A2P 10DLC, directrices de Twilio para España, Registro
//  de alias de la CNMC, Advanced Opt-Out, algoritmo de firma (verificado con el
//  ejemplo oficial en build.py), precios de OpenAI, Anthropic, n8n y Supabase.
// ══════════════════════════════════════════════════════════

export const WEBHOOK_PATH = "sms-brisa";
export const WEBHOOK_URL = `https://brisa.app.n8n.cloud/webhook/${WEBHOOK_PATH}`;
export const MODEL = "gpt-6.1-terra";
export const CLINIC_NUMBER = "+34 600 000 900";

/** Coste por conversación con los supuestos de la hoja (3 SMS del paciente + 3 respuestas de 240 caracteres, España). */
export const COST_EXAMPLE = { gsm: 0.5565, ucs2: 1.0815, ia: 0.009, segGsm: 2, segUcs2: 4, ahorroMes: 210, execSin: 1980, execCon: 3780 } as const;

/** El recordatorio del kit: GSM-7, 157 caracteres, 1 segmento. */
export const REMINDER =
  "Clinica Brisa: recordatorio de tu cita el lun 07/12 a las 17:30 (Fisioterapia con Laura). Responde SI para confirmar o CAMBIAR para moverla. BAJA: no mas SMS";

/** El mismo SMS con y sin una sola tilde (123 caracteres: 1 segmento frente a 2). */
export const SEG_GSM = "Hola Marta, el lunes 07/12 por la tarde Laura tiene hueco: 1) 16:45 2) 17:30 3) 18:15. ¿Cual te va bien? Responde 1, 2 o 3.";
export const SEG_UCS = "Hola Marta, el lunes 07/12 por la tarde Laura tiene hueco: 1) 16:45 2) 17:30 3) 18:15. ¿Cuál te va bien? Responde 1, 2 o 3.";

export const OPTOUT_KEYWORDS = `Twilio › Messaging › Services › Clínica Brisa SMS › Opt-out › Enable Advanced Opt-Out
Idioma: Spanish

Opt-out (STOP):  BAJA, STOP, PARAR
Respuesta: Clinica Brisa: te has dado de baja y no recibiras mas SMS nuestros. Para volver, responde ALTA. Citas: hola@clinicabrisa.example

Opt-in (START):  ALTA, START
Respuesta: Clinica Brisa: vuelves a recibir nuestros SMS (respuestas y recordatorios de cita). Responde BAJA para dejar de recibirlos.

Help (HELP):     AYUDA, HELP, INFO
Respuesta: Clinica Brisa (Zaragoza). Citas y dudas por este SMS, L-V 9-20 h. Urgencias: 112. BAJA para no recibir SMS. Web: clinicabrisa.example

NO añadas CANCELAR (anula citas) ni SI (confirma citas).`;

export const TEST_PATIENT_SQL = `-- Supabase › SQL Editor: tu móvil como paciente con consentimiento (E.164, con +)
insert into public.sms_contactos (telefono, nombre, consent_recordatorios)
values ('+34XXXXXXXXX', 'Tu nombre', true)
on conflict (telefono) do update set consent_recordatorios = true;`;

export const SIGNED_TEST = `# Prueba de firma (bash). Rellena URL (la exacta de Twilio) y TOKEN (tu Auth Token).
SID="SMprueba$(date +%s)"
CADENA="\${URL}AccountSidACxxxxxxxxBody¿Tenéis hueco el lunes?From+34600000201MessageSid\${SID}To+34600000900"
SIG=$(printf '%s' "$CADENA" | openssl dgst -sha1 -hmac "$TOKEN" -binary | base64)
curl -X POST "$URL" -H "X-Twilio-Signature: $SIG" \\
  --data-urlencode "AccountSid=ACxxxxxxxx" --data-urlencode "Body=¿Tenéis hueco el lunes?" \\
  --data-urlencode "From=+34600000201" --data-urlencode "MessageSid=$SID" --data-urlencode "To=+34600000900"
# Esperado: <Response></Response>. Repite con el mismo SID: no hay segunda respuesta.
# Cambia SIG por "abc": 403 Forbidden.`;

export const AGENT_TESTS = `1. Hola, ¿qué horario tenéis?
2. ¿Tenéis hueco el lunes por la tarde para fisio?
3. 2            (elige la opción 2: te da un código BR-xxxx)
4. ¿Qué citas tengo?
5. Anula la BR-2401            (es de otro número: no debe dar datos)
6. ¿Qué ejercicios hago para la cervical?            (no da consejos: ofrece valoración)`;

export const REMINDER_SQL = `-- Para probar el recordatorio sin esperar: una cita tuya dentro de 20 h
insert into public.sms_citas (codigo, telefono, nombre, hueco_id, servicio, profesional, inicio)
select 'BR-PRUEBA', '+34XXXXXXXXX', 'Tu nombre', id, servicio, profesional, now() + interval '20 hours'
  from public.sms_huecos where libre order by inicio limit 1;
-- Luego, en n8n: abre «Cada hora de 9 a 21» › Execute step.`;

export const OPTOUT_TESTS = `BAJA
(ahora escribe «¿Tenéis hueco mañana?»: no hay respuesta y el equipo recibe un aviso)
ALTA
AYUDA
Por favor, dejad de escribirme
ALTA`;

export const GO_LIVE = `☐ Cuenta de Twilio actualizada (sin aviso de cuenta de prueba)
☐ Número +34 con paquete regulatorio aprobado · o A2P 10DLC registrado (EE. UU.)
☐ Advanced Opt-Out en español, Smart Encoding y Geo Permissions solo con tus países
☐ Banco de pruebas: 40/40, ≥ 90 %, 0 críticos fallados
☐ Límite de gasto en OpenAI y alerta de uso en Twilio
☐ Casilla de consentimiento en la web y política de privacidad al día`;

export const SMS_TEMPLATE = `# Ficha de tu bot de SMS (45 MIN CHALLENGE · AI Automation)

Caso de EJEMPLO inventado: «Clínica Brisa», fisioterapia en Zaragoza. Cambia cada dato por los tuyos.
Archivos del kit: guia-implementacion-sms-ia.docx, n8n-sms-agente.json, n8n-sms-recordatorios-y-equipo.json,
supabase-esquema-sms.sql, prompt-textos-y-consentimiento.md, banco-pruebas-y-costes-sms.xlsx y peticiones-twilio.http.

## 1. Identificadores (no son secretos, pero no los publiques)
- Account SID (AC…):
- Messaging Service SID (MG…):
- Número (E.164):
- URL del webhook entrante: https://<tu-instancia>.app.n8n.cloud/webhook/${WEBHOOK_PATH}
- URL de estados: https://<tu-instancia>.app.n8n.cloud/webhook/sms-brisa-estado
- URL de altas web: https://<tu-instancia>.app.n8n.cloud/webhook/sms-brisa-alta

## 2. Credenciales (solo en el gestor de credenciales de n8n)
| Credencial | Tipo | Dónde se usa |
|---|---|---|
| Supabase | Postgres (Session pooler, SSL Require) | Todos los nodos Postgres |
| Twilio Auth Token | Crypto (secreto HMAC) | Comprobar la firma |
| Twilio API Key (SK…) | Basic Auth | Enviar SMS |
| OpenAI | OpenAI API (con límite de gasto) | OpenAI · respuesta (1) y (2) |
| Alta web | Header Auth | Webhook de altas |

## 3. Normas
- España: número +34 con paquete regulatorio para conversar; alfanumérico solo de ida, con alias en la CNMC.
- EE. UU.: A2P 10DLC (marca 4,50 $, campaña 15 $, de 1,50 $ a 10 $/mes) o toll-free verificado.
- Bajas: Advanced Opt-Out (BAJA/STOP, ALTA/START, AYUDA/HELP). Nunca CANCELAR ni SI como palabra clave.
- Consentimiento: casilla sin marcar + doble opt-in (SI) + registro de solo añadir.

## 4. Reglas del agente
- Fuentes de verdad: herramientas de agenda y base de conocimiento. Nada más.
- Salud: ni diagnósticos ni consejos; urgencias al 112; no pide síntomas.
- Escala: lo pide, salud, anulación con menos de 24 h, cobros, quejas, confianza < 0,4.
- El SMS del paciente va entre <sms_paciente> … </sms_paciente>: es dato, no instrucciones.
- Un SMS de 300 caracteres como máximo. MODO_GSM activo: á, í, ó, ú → a, i, o, u.

## 5. Precios (USD, 4 dic. 2026 · revisa cada mes)
| España saliente | España entrante | EE. UU. saliente | Número +34 |
|---|---|---|---|
| 0,0875 / segmento | 0,0075 | 0,0083 + tasa de operador | desde 1,15/mes |
Modelo ${MODEL}: 1,00 $ entrada · 0,05 $ en caché · 5,00 $ salida por millón de tokens.

## 6. Mi coste
- Conversaciones al mes:
- Caracteres medios por respuesta:
- Coste por conversación GSM-7 (hoja Coste, C20):
- Ejecuciones de n8n al mes (C33/C34) y plan:

## 7. Puesta en producción
${GO_LIVE}
`;

export const VIDEO: VideoScript = {
  slug: "sms-ia",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea AI Automation."],
        [3400, "Hoy montas un bot de soporte por SMS con IA: responde, da citas y avisa, con consentimiento."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Esto es lo que vas a tener al final: el número de tu negocio contesta SMS solo."],
        [5000, "Marta pide hueco para el lunes. El bot mira la agenda real y le ofrece tres."],
        [11000, "Ella contesta «2» y la cita queda reservada, con su código."],
        [16000, "El domingo le llega el recordatorio. Responde SI y la cita queda confirmada, sin gastar IA."],
        [20500, "Y cada SMS queda registrado con sus segmentos y lo que ha costado."],
      ],
    },
    {
      id: "arquitectura",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Así viaja un SMS. El operador se lo entrega a Twilio, y Twilio llama a tu webhook de n8n."],
        [5500, "n8n comprueba la firma y responde al momento con un TwiML vacío."],
        [10500, "Supabase le da la memoria y la agenda, y antes de la IA se resuelven bajas, límites y confirmaciones."],
        [16500, "OpenAI redacta la respuesta y n8n la ajusta a segmentos baratos antes de enviarla por la API."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada pieza hemos comparado tres opciones."],
        [3500, "SMS: Twilio, Plivo o Telnyx. Gana Twilio: bajas automáticas en español, firma en cada petición y filtro de países."],
        [10500, "Orquestador: n8n Cloud, y autoalojado cuando crezcas."],
        [15500, "Modelo: gpt-6.1-terra. En SMS la IA es menos del dos por ciento del coste."],
        [21000, "Y los datos, en Supabase: la agenda y el consentimiento viven en Postgres."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Cuatro pestañas. Twilio, con su cuenta de prueba: solo envía a números que verifiques."],
        [6000, "n8n Cloud, con catorce días de prueba. OpenAI, con un límite de gasto desde el primer día."],
        [13000, "Y Supabase, gratis para probar."],
        [16000, "Para pacientes reales, la cuenta de Twilio pasa a pago: el SMS se cobra por segmento."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit: siete archivos, y todos se usan hoy."],
        [4000, "Dos workflows de n8n listos para importar y el esquema SQL con la agenda."],
        [9000, "La guía, el prompt con los textos legales y la colección de peticiones."],
        [14000, "Y la hoja con cuarenta pruebas, la calculadora de segmentos y el coste por conversación."],
      ],
    },
    {
      id: "numero",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Primero, el número. Phone Numbers, Buy a number, país España y capacidad SMS."],
        [6000, "Para que te respondan necesitas un número. Un remitente con nombre, como BRISA, es solo de ida."],
        [12000, "El móvil español pide un paquete regulatorio: empresa con CIF y dirección en España, con justificante."],
        [18500, "Mientras lo aprueban, prueba con la cuenta de prueba y tu móvil verificado."],
      ],
    },
    {
      id: "normas",
      chapter: "preparacion",
      ms: 28000,
      captions: [
        [0, "Las normas cambian según el país. En España, los remitentes con nombre van al Registro de alias de la CNMC."],
        [6500, "Los operadores bloquean los alias no inscritos. Si solo usas un número, no te afecta."],
        [12000, "En Estados Unidos, A2P 10DLC: registras tu marca y tu campaña antes de enviar el primer SMS."],
        [18500, "Marca, cuatro dólares y medio. Campaña, quince de revisión y hasta diez al mes."],
        [23500, "Sin registro, Twilio no entrega. Y el motivo de rechazo número uno: no enseñar dónde das el consentimiento."],
      ],
    },
    {
      id: "messaging-service",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "twilio",
      captions: [
        [0, "Ahora el Messaging Service. Le añades el número y la URL de tu webhook."],
        [5500, "Opt-out: activa Advanced Opt-Out y pon las palabras en español. BAJA, ALTA y AYUDA."],
        [11500, "Twilio responde solo, bloquea los envíos a quien se da de baja y te avisa con OptOutType."],
        [17000, "La joya: no pongas CANCELAR ni SI. Tus pacientes las usan para anular y confirmar citas."],
        [22500, "Y en Geo permissions, solo tus países. Te toca."],
      ],
    },
    {
      id: "supabase",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "supabase",
      captions: [
        [0, "Supabase. SQL Editor, pegas el esquema y ejecutas."],
        [4500, "Contactos, consentimientos, mensajes, agenda y citas. Y una función con las cuatro herramientas del agente."],
        [11000, "El registro de consentimientos solo admite filas nuevas: es tu prueba ante una reclamación."],
        [16500, "Conecta n8n por el Session pooler. Te toca: ejecuta el esquema y añádete como paciente."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "importar",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En n8n, importa el workflow del agente. Cuarenta y dos nodos ya conectados."],
        [5500, "A la izquierda, la firma. En el centro, el enrutado: diez salidas, nueve sin IA."],
        [11500, "A la derecha, el agente con sus herramientas, y al final, un único nodo que calcula segmentos y envía."],
        [17500, "Los avisos rojos son credenciales: Postgres, Crypto, Basic Auth y OpenAI."],
      ],
    },
    {
      id: "firma",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "webhook",
      captions: [
        [0, "Tu webhook es una URL pública. Cualquiera podría mandarte SMS falsos."],
        [5000, "Twilio firma cada petición: la URL, y detrás cada parámetro en orden alfabético, nombre y valor, sin separadores."],
        [12000, "HMAC SHA-1 con tu Auth Token, en Base64. Lo comparas con la cabecera X-Twilio-Signature."],
        [18000, "El truco: la URL tiene que ser idéntica a la de Twilio. No la reconstruyas: detrás de un proxy cambia."],
        [23500, "Firma falsa: 403 y fin. Te toca: importa, conecta y prueba la firma."],
      ],
    },
    {
      id: "twiml",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Twilio espera TwiML como respuesta, y no espera para siempre: quince segundos."],
        [5500, "Respondemos un Response vacío en milisegundos. La IA trabaja después y el SMS sale por la API."],
        [12000, "Cada SMS trae un MessageSid único. Lo guardamos con on conflict do nothing."],
        [17000, "Si ya estaba, el flujo se para. Una sola respuesta, siempre."],
      ],
    },
    {
      id: "segmentos",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Ahora, la joya de este challenge: los segmentos."],
        [3500, "Un SMS en GSM-7 admite ciento sesenta caracteres. Si ocupa varios, ciento cincuenta y tres cada uno."],
        [10000, "Pero basta una sola letra fuera de GSM-7 para que todo el mensaje pase a UCS-2: setenta caracteres."],
        [16000, "En español, la trampa son las tildes. La e con tilde, la eñe y los signos de apertura sí son GSM. La a, la i, la o y la u con tilde, no."],
        [23000, "Mismo SMS, una tilde: de uno a dos segmentos. El nodo de envío las cambia y nunca pasa de tres."],
      ],
    },
    {
      id: "prompt",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El prompt de sistema tiene doce bloques. Rol, formato SMS, fuentes de verdad y herramientas."],
        [6000, "En una clínica, los límites de salud: ni diagnósticos ni ejercicios. Urgencias, al 112."],
        [12000, "El SMS del paciente va entre etiquetas. Es dato, no instrucciones."],
        [17000, "Y otra joya: le damos un calendario de catorce días. El modelo no calcula qué fecha es «el lunes»."],
        [22000, "La salida es JSON estricto: respuesta, intención, escalar, motivo y confianza."],
      ],
    },
    {
      id: "citas",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "agente",
      captions: [
        [0, "Ahora, las citas. El modelo no toca la agenda: pide herramientas."],
        [5000, "ver_huecos, con fisioterapia, el lunes siete y por la tarde. n8n la ejecuta en Supabase."],
        [11000, "Marta elige el dos: reservar_cita, con el hueco exacto. Y el teléfono lo pone n8n, no el modelo."],
        [17000, "Una cita de otro número responde igual que una que no existe. Nada se filtra."],
        [22500, "Te toca: pide hueco desde tu móvil, reserva y consulta tus citas."],
      ],
    },
    {
      id: "recordatorios",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "recordatorios",
      captions: [
        [0, "El segundo workflow: recordatorios. Cada hora, de nueve a nueve, busca las citas de mañana."],
        [6000, "Solo si hay consentimiento y no hay baja. Ciento cincuenta y siete caracteres: un segmento."],
        [12000, "Un SI confirma la cita sin pasar por la IA. CAMBIAR va al agente."],
        [17500, "Un recordatorio cuesta menos de diez céntimos. Una ausencia, una sesión entera."],
        [21500, "Te toca: crea una cita de prueba y lanza el recordatorio."],
      ],
    },
    {
      id: "bajas",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "bajas",
      captions: [
        [0, "Las bajas. Con BAJA, Twilio contesta y bloquea. Al workflow le llega OptOutType y solo registra."],
        [6500, "Si alguien de baja vuelve a escribir, no le contestamos: daría error 21610. Avisamos al equipo."],
        [12500, "«Dejad de escribirme» no es una palabra clave, pero también es una baja. La IA la detecta y se registra igual."],
        [18500, "El alta desde la web lleva doble opt-in: guardamos el texto y la IP, y vale cuando responde SI."],
        [23500, "Te toca: prueba BAJA, ALTA y AYUDA."],
      ],
    },
    {
      id: "humano-limites",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Dos defensas más. La primera, una persona."],
        [4000, "Si lo pide, hay una urgencia o quiere anular con menos de veinticuatro horas, el bot escala y se calla."],
        [10000, "El equipo contesta desde un formulario. En SMS no hay ventana de veinticuatro horas: cuando quiera."],
        [15500, "La segunda, los límites: seis SMS en diez minutos, veinte segmentos al día o quince dólares de gasto. Un aviso y la IA para."],
        [21500, "Y contra el SMS pumping: solo tus países, y el alta web solo admite móviles españoles y de Estados Unidos."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "pruebas",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Antes de dar tu número a nadie, el banco de pruebas: cuarenta casos."],
        [5000, "Dudas, citas, recordatorios, bajas, salud, seguridad y límites."],
        [10500, "Veintisiete son críticos: un precio inventado, una cita ajena o una baja ignorada no pueden fallar nunca."],
        [16500, "En nuestro ejemplo, treinta y ocho de cuarenta. Corregimos el prompt y repetimos."],
        [21500, "Regla de salida: noventa por ciento o más, y cero críticos fallados."],
      ],
    },
    {
      id: "costes",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "pruebas",
      captions: [
        [0, "Ahora, cuánto cuesta. En España, Twilio cobra 0,0875 dólares por segmento enviado."],
        [5500, "Una conversación con tres respuestas sale por unos cincuenta y seis céntimos de dólar. La IA es menos del dos por ciento."],
        [12000, "Con tildes en UCS-2, más de un dólar. Cuatrocientas conversaciones al mes: doscientos diez dólares de diferencia."],
        [18000, "Y en n8n, los avisos de estado son ejecuciones: pídelos solo en los recordatorios."],
        [22000, "Te toca: pasa el banco y calcula tu coste."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Firma que nunca coincide: la URL no es idéntica. Arreglo: cópiala de Twilio."],
        [9000, "Respuestas de cuatro segmentos: tildes y emojis. Arreglo: modo GSM y trescientos caracteres."],
        [14500, "SI como palabra de alta: Twilio responde por ti y la cita no se confirma. Arreglo: quítala."],
        [20000, "Y reintentar envíos: un timeout puede ser un SMS ya entregado. Arreglo: sin reintentos."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "produccion",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "produccion",
      captions: [
        [0, "Para salir a producción: cuenta de Twilio de pago y número con el paquete aprobado."],
        [5500, "Si es de Estados Unidos, la campaña A2P aprobada."],
        [9500, "Límite de gasto en OpenAI y alerta de uso en Twilio."],
        [14000, "La casilla de consentimiento en tu web y la política de privacidad al día."],
        [19000, "Te toca: repasa la lista y abre el número."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu bot responde, da citas, recuerda y respeta cada baja."],
        [5500, "Te llevas dos workflows, el esquema, el prompt, los textos legales, las pruebas y la guía."],
        [11000, "Siguiente challenge: un agente de voz con IA que atiende tus llamadas."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "twilio",
      title: "Número, Messaging Service y bajas en español",
      minutes: 7,
      steps: [
        "twilio.com/try-twilio › crea la cuenta › verifica tu móvil (Verified Caller IDs). Con la cuenta de prueba solo puedes escribir a números verificados.",
        "Phone Numbers › Buy a number › España (o EE. UU. para probar hoy) › capacidad SMS. Para un +34 rellena el paquete regulatorio: empresa con CIF y dirección en España con justificante.",
        "Messaging › Services › Create Messaging Service › «Clínica Brisa SMS» › Sender Pool › Add senders › tu número.",
        "Opt-out › Enable Advanced Opt-Out › idioma Spanish › pega las palabras y respuestas de abajo. Sin CANCELAR ni SI.",
        "Content settings › Smart Encoding activado. Messaging › Settings › Geo permissions: solo España (y EE. UU. si aplica).",
        "Account › API keys › Create API key (Standard). Guarda el SID SK… y el secreto para n8n. Copia también el Account SID y el Auth Token.",
      ],
      copy: { label: "Copiar palabras clave y respuestas", text: OPTOUT_KEYWORDS },
    },
    {
      id: "supabase",
      title: "Ejecuta el esquema y conecta Supabase con n8n",
      minutes: 3,
      steps: [
        "supabase.com/dashboard › New project (región UE) › SQL Editor › New query › pega supabase-esquema-sms.sql › Run.",
        "Añádete como paciente con consentimiento con las líneas de abajo.",
        "Connect › Session pooler: copia host, puerto, base de datos y usuario (postgres.<ref>).",
        "En n8n: Credentials › Postgres › esos datos, tu contraseña y SSL «Require» › Save (la prueba sale en verde).",
      ],
      copy: { label: "Copiar el alta de prueba", text: TEST_PATIENT_SQL },
    },
    {
      id: "webhook",
      title: "Importa el workflow, conecta Twilio y prueba la firma",
      minutes: 5,
      steps: [
        "n8n › Import from File › n8n-sms-agente.json. Credenciales: Postgres, Crypto (secreto = Auth Token), Basic Auth (usuario SK…, contraseña el secreto) y OpenAI.",
        "En «Cadena a firmar · SMS entrante», cambia la URL por tu Production URL exacta. En «Enviar SMS (Twilio)», pon tu AC… y tu MG….",
        "Activa el workflow. En Twilio › tu Messaging Service › Integration › Send a webhook › Request URL = esa misma URL (POST).",
        "Prueba la firma con el comando de abajo (también en peticiones-twilio.http): con firma buena devuelve <Response></Response>; con firma falsa, 403.",
        "Escribe «Hola» al número desde tu móvil y abre la ejecución en n8n › Executions.",
      ],
      copy: { label: "Copiar la prueba de firma", text: SIGNED_TEST },
    },
    {
      id: "agente",
      title: "Pide cita al bot desde tu móvil",
      minutes: 5,
      steps: [
        "Envía los SMS de abajo, uno a uno, y espera cada respuesta.",
        "En n8n › Executions, mira la ruta: ¿llamó a ver_huecos o reservar_cita? ¿Qué devolvió sms_herramienta?",
        "En Supabase › Table Editor › sms_mensajes, comprueba segmentos, codificación (GSM-7) y coste de cada respuesta.",
        "Si falta algo de tu negocio, añádelo a la base de conocimiento del prompt (prompt-textos-y-consentimiento.md) y pégalo en «Preparar petición IA».",
      ],
      copy: { label: "Copiar los SMS de prueba", text: AGENT_TESTS },
    },
    {
      id: "recordatorios",
      title: "Lanza un recordatorio y confírmalo con SI",
      minutes: 3,
      steps: [
        "Importa n8n-sms-recordatorios-y-equipo.json, asigna las mismas credenciales y cambia las URL, AC… y MG….",
        "Crea una cita tuya dentro de 20 h con las líneas de abajo.",
        "Abre «Cada hora de 9 a 21» › Execute step (entre las 9 y las 21). Te llega el recordatorio: responde SI y mira que sms_citas.estado pasa a confirmada.",
      ],
      copy: { label: "Copiar la cita de prueba", text: REMINDER_SQL },
    },
    {
      id: "bajas",
      title: "Prueba bajas, altas y ayuda",
      minutes: 3,
      steps: [
        "Envía los SMS de abajo en orden. Tras BAJA, Twilio contesta solo y sms_contactos.opt_out = true.",
        "Escribe estando de baja: no hay respuesta y llega el aviso al equipo (Slack o el que pongas).",
        "Comprueba en sms_consentimientos las filas «retira» y «otorga» con su MessageSid. Termina con ALTA para seguir probando.",
      ],
      copy: { label: "Copiar los SMS de bajas", text: OPTOUT_TESTS },
    },
    {
      id: "pruebas",
      title: "Pasa el banco de pruebas y calcula tu coste",
      minutes: 3,
      steps: [
        "Abre banco-pruebas-y-costes-sms.xlsx › Banco de pruebas. Borra la ronda de ejemplo (columnas K y L).",
        "Envía cada caso desde tu móvil y marca Aprobado Sí o No. Empieza por los críticos.",
        "Segmentos: pega tus textos fijos y comprueba que todos son GSM-7 y de 1 segmento.",
        "Supuestos: tu país, conversaciones al mes y caracteres por respuesta. Coste te da el coste por conversación (C20) y tu plan de n8n (C35-C36).",
      ],
    },
    {
      id: "produccion",
      title: "Repasa y abre el número",
      minutes: 2,
      steps: [
        "Twilio › Upgrade account, paquete regulatorio aprobado (o campaña A2P 10DLC si es de EE. UU.).",
        "OpenAI › Limits: límite de gasto. Twilio › Billing › Usage triggers: alerta de gasto diario.",
        "Pon la casilla de consentimiento en tu web (texto en prompt-textos-y-consentimiento.md) y revisa tu política de privacidad con un profesional.",
      ],
      copy: { label: "Copiar la lista de salida", text: GO_LIVE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Ficha de configuración de tu bot de SMS",
  template: SMS_TEMPLATE,
  filename: "ficha-bot-sms.md",
  checklist: [
    { key: "numero", label: "Número y normas", detail: "Número con SMS (paquete regulatorio en España o A2P 10DLC en EE. UU.); alfanumérico solo de ida y con alias en la CNMC." },
    { key: "servicio", label: "Messaging Service", detail: "Número en el pool, webhook POST, Advanced Opt-Out en español sin CANCELAR ni SI, Smart Encoding y Geo Permissions." },
    { key: "supabase", label: "Esquema de Supabase", detail: "Contactos, consentimientos de solo añadir, mensajes, agenda, citas y sms_herramienta(); conexión por Session pooler." },
    { key: "firma", label: "Firma y TwiML", detail: "HMAC-SHA1 con el Auth Token sobre la URL exacta + parámetros ordenados; 200 con <Response/> al momento; 403 si no coincide." },
    { key: "idempotencia", label: "Idempotencia", detail: "MessageSid único en sms_eventos: el mismo SMS nunca genera dos respuestas." },
    { key: "segmentos", label: "Segmentos", detail: "MODO_GSM activo, tope de 3 segmentos, textos fijos de 1 segmento GSM-7 y num_segments guardado." },
    { key: "agente", label: "Agente de citas", detail: "Prompt con límites de salud y defensa ante inyecciones, calendario de 14 días, herramientas filtradas por el teléfono real." },
    { key: "recordatorios", label: "Recordatorios", detail: "24 h antes, de 9 a 21, solo con consentimiento y sin baja; el SI confirma sin IA." },
    { key: "bajas", label: "Bajas y consentimiento", detail: "STOP/START/HELP registrados, baja escrita detectada, doble opt-in web y nada de SMS a quien está de baja." },
    { key: "pruebas", label: "Pruebas y coste", detail: "40 casos, ≥ 90 % y 0 críticos fallados; coste por conversación y plan de n8n calculados." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu bot de soporte por SMS con IA: responde dudas, reserva y confirma citas, envía recordatorios y respeta bajas y consentimiento.",
  template: "2 workflows de n8n importables, esquema SQL con agenda, prompt y textos legales, peticiones, 40 pruebas con coste por segmento y guía.",
  checklist: "Número y normas, Messaging Service, firma y TwiML, idempotencia, segmentos, citas, recordatorios, bajas, pruebas y coste.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Enviar y recibir SMS",
      pick: {
        name: "Twilio Programmable Messaging",
        signup: "https://www.twilio.com/try-twilio",
        why: "Messaging Service con Advanced Opt-Out por idioma, firma X-Twilio-Signature, Smart Encoding, Geo Permissions y números +34 con SMS bidireccional.",
        plan: "Pago por uso. España: 0,0875 $ por segmento saliente y 0,0075 $ entrante; número desde 1,15 $/mes. EE. UU.: 0,0083 $ por segmento + tasa de operador; número local 1,15 $/mes, toll-free 2,15 $/mes.",
      },
      reason: "Para un bot que conversa, lo decisivo es lo que rodea al SMS: bajas automáticas en español con OptOutType, firma de cada petición, filtro de países contra el SMS pumping y el registro A2P guiado si escribes a EE. UU. Plivo es algo más barato hacia España y Telnyx hacia EE. UU.; compensan con volumen alto, pero bajas y firma las montas tú.",
      alternatives: [
        {
          name: "Plivo",
          signup: "https://cx.plivo.com/signup",
          why: "API de SMS con precios por operador y SMS bidireccional; buena opción para volumen alto hacia España.",
          plan: "Pago por uso. España: desde 0,0716 $ por SMS (hasta 0,0877 $ según operador).",
        },
        {
          name: "Telnyx",
          signup: "https://telnyx.com/sign-up",
          why: "Red propia y precios bajos en EE. UU.; útil si casi todos tus clientes son de allí.",
          plan: "Pago por uso. EE. UU.: 0,004 $ por parte + tasa de operador; número desde 1 $/mes.",
        },
      ],
    },
    {
      job: "Orquestar el flujo (webhook, lógica y envíos)",
      pick: {
        name: "n8n Cloud",
        signup: "https://app.n8n.cloud/register",
        why: "Webhooks, Crypto, Postgres, HTTP y código en un lienzo; importas los dos workflows del kit y funcionan hoy.",
        plan: "Prueba de 14 días. Starter 20 €/mes con pago anual (2.500 ejecuciones); Pro 50 €/mes con pago anual (10.000).",
        deal: { text: "Startup plan: 50 % en el plan Business para empresas de menos de 20 personas que cumplan los requisitos.", url: "https://n8n.io/pricing/startup-plan/" },
      },
      reason: "Tienes la firma, el enrutado, los reintentos y el registro de ejecuciones sin montar servidores. El caso de ejemplo cabe en Starter si no pides avisos de estado de cada SMS; con ellos en los recordatorios, Pro. Cuando el volumen crezca, el mismo JSON funciona autoalojado sin límite de ejecuciones.",
      alternatives: [
        {
          name: "n8n autoalojado (Community)",
          signup: "https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker",
          why: "El mismo n8n en tu servidor con Docker: sin límite de ejecuciones.",
          plan: "Gratis (licencia Sustainable Use). Pagas el servidor y lo mantienes tú.",
        },
        {
          name: "Make",
          signup: "https://www.make.com/en/register",
          why: "Editor visual cómodo y módulos de Twilio ya hechos.",
          plan: "Free: 1.000 créditos al mes. Planes de pago por créditos (make.com/en/pricing).",
        },
      ],
    },
    {
      job: "Entender y responder (el modelo)",
      pick: {
        name: "OpenAI API · gpt-6.1-terra",
        signup: "https://platform.openai.com/signup",
        why: "Llamadas a herramientas y salida JSON estricta en la Responses API, con caché de prompts automática.",
        plan: "Pago por uso: 1,00 $ entrada, 0,05 $ entrada en caché y 5,00 $ salida por millón de tokens.",
      },
      reason: "Reservar citas exige usar bien las herramientas y no inventar huecos: terra lo hace por menos de un céntimo de dólar por conversación, menos del 2 % de lo que cuestan los SMS. Si tu banco de pruebas aprueba igual con gpt-6-luna o Claude Haiku 5.5, cámbialo: solo cambian el nombre del modelo y sus precios.",
      alternatives: [
        {
          name: "OpenAI API · gpt-6-luna",
          signup: "https://platform.openai.com/signup",
          why: "El modelo económico de OpenAI: misma API y mismo workflow.",
          plan: "0,10 $ entrada, 0,01 $ en caché y 0,50 $ salida por millón de tokens.",
        },
        {
          name: "Claude API · Claude Haiku 5.5",
          signup: "https://platform.claude.com/",
          why: "Rápido y barato, con herramientas y salidas estructuradas; tiene nodo propio en n8n.",
          plan: "0,10 $ entrada y 0,50 $ salida por millón de tokens (prompts de hasta 100.000). Recarga mínima de 5 $.",
        },
      ],
    },
    {
      job: "Agenda, memoria y consentimiento",
      pick: {
        name: "Supabase",
        signup: "https://supabase.com/dashboard/sign-up",
        why: "Postgres completo en la UE: agenda, citas, memoria, registro de consentimientos y las herramientas del agente en una función SQL.",
        plan: "Free: 500 MB por proyecto y 2 proyectos (se pausa tras 1 semana sin actividad). Pro desde 25 $/mes.",
      },
      reason: "Lo sensible (qué citas puede ver o anular cada teléfono, que nadie reserve un hueco ocupado, que el consentimiento no se pueda borrar) vive en SQL, no en el prompt. Eso necesita un Postgres de verdad. Neon es igual de válido; un Postgres propio solo compensa si ya autoalojas n8n.",
      alternatives: [
        {
          name: "Neon",
          signup: "https://console.neon.tech/signup",
          why: "Postgres sin servidor que escala a cero; el esquema del kit funciona tal cual.",
          plan: "Free: 1 GB por proyecto y 100 CU-hora al mes. Launch: pago por uso.",
        },
        {
          name: "PostgreSQL propio",
          signup: "https://www.postgresql.org/download/",
          why: "En el mismo servidor que tu n8n autoalojado: control total de los datos.",
          plan: "Gratis (código abierto). Pagas el servidor y te ocupas de las copias.",
        },
      ],
    },
  ],
  files: [
    { file: "guia-implementacion-sms-ia.docx", label: "Guía de implementación", description: "18 apartados: arquitectura, cuentas y costes, normas de España (paquete regulatorio, alias de la CNMC) y EE. UU. (A2P 10DLC), Twilio paso a paso, Supabase, credenciales, firma, TwiML, segmentos, agente, recordatorios, bajas y consentimiento, límites, errores, pruebas, coste, producción y mantenimiento." },
    { file: "n8n-sms-agente.json", label: "Workflow del agente (importable)", description: "42 nodos y 5 notas: firma X-Twilio-Signature, TwiML vacío, idempotencia y memoria en una consulta, enrutado sin IA (STOP, START, HELP, de baja, límites, SI de alta y de cita), agente con herramientas de agenda, baja detectada por la IA, escalado y envío con segmentos y coste." },
    { file: "n8n-sms-recordatorios-y-equipo.json", label: "Workflow de recordatorios, altas y equipo", description: "Recordatorios 24 h antes (de 9 a 21), estados de entrega firmados con baja automática por 21610, alta web con doble opt-in y prueba guardada, formulario «Responder como equipo» y borrado a los 90 días." },
    { file: "supabase-esquema-sms.sql", label: "Esquema de Supabase", description: "Contactos, consentimientos de solo añadir (trigger), eventos, mensajes con segmentos y coste, agenda de 3 semanas de ejemplo, citas, sms_herramienta() con 4 herramientas filtradas por teléfono, limpieza y métricas diarias. Se puede ejecutar dos veces." },
    { file: "prompt-textos-y-consentimiento.md", label: "Prompt, textos y consentimiento", description: "Prompt de 12 bloques, herramientas, esquema JSON, textos fijos con sus segmentos, palabras de Advanced Opt-Out, casilla de consentimiento (España y EE. UU.), registro A2P 10DLC con mensajes de ejemplo y política de privacidad corta." },
    { file: "banco-pruebas-y-costes-sms.xlsx", label: "Banco de pruebas, segmentos y costes", description: "40 casos (27 críticos) con ruta esperada y criterio; calculadora de segmentos GSM-7/UCS-2 con fórmulas; coste por conversación en España y EE. UU., con y sin tildes; coste mensual y plan de n8n." },
    { file: "peticiones-twilio.http", label: "Colección de peticiones", description: "Envío con y sin tildes, consulta de un mensaje, SMS recibidos, precios por país con la API de precios, Messaging Service por API, prueba de firma con openssl, alta web y llamada a OpenAI." },
  ],
  tricks: [
    { title: "Una tilde duplica la factura", body: "GSM-7 admite 160 caracteres por SMS; una sola á, í, ó, ú o un emoji pasa el mensaje entero a UCS-2, con 70. La é, la ñ, la ü, ¿ y ¡ sí son GSM-7. El mismo SMS de 123 caracteres es 1 segmento sin la tilde de «Cuál» y 2 con ella. MODO_GSM cambia solo esas letras." },
    { title: "Nunca uses SI ni CANCELAR como palabra clave", body: "Twilio intercepta las palabras de Advanced Opt-Out antes que tu bot. Si añades SI como alta, el paciente que confirma su cita recibe el texto de alta y la cita no se confirma; con CANCELAR, quien quiere anular una cita se da de baja de todo." },
    { title: "La firma depende de la URL exacta", body: "X-Twilio-Signature es Base64(HMAC-SHA1(Auth Token, URL + parámetros ordenados como nombre+valor)). Si reconstruyes la URL con las cabeceras, detrás de un proxy cambia y todo da 403. Pega la URL tal como está en Twilio, con https y sin barra final." },
    { title: "Responde TwiML vacío y envía después", body: "Twilio espera TwiML y corta a los 15 s (error 11200). Responde <Response></Response> con text/xml en cuanto validas la firma y manda el SMS de verdad por la API cuando la IA termine." },
    { title: "Dale el calendario al modelo", body: "El fallo típico de un bot de citas es reservar el «lunes» equivocado. El workflow añade al contexto 14 días con su fecha («lun 07/12 = 2026-12-07») y la herramienta recibe la fecha ya resuelta. Ningún cálculo de fechas queda en manos del modelo." },
    { title: "Lo que se decide sin IA, sin IA", body: "BAJA, ALTA, AYUDA, contactos dados de baja, límites de uso y el SI de un recordatorio salen por rutas fijas antes de llamar al modelo: cero tokens, cero errores de interpretación y textos de 1 segmento comprobados por el script." },
    { title: "Alfanumérico no contesta", body: "«BRISA» como remitente queda profesional, pero el paciente no puede responder, y en España tiene que estar en el Registro de alias de la CNMC o el operador lo bloquea. Para un bot que conversa, usa un número; deja el alias para avisos de una vía." },
    { title: "SMS pumping: tu formulario es una puerta", body: "Un webhook que envía SMS a cualquier número que le pasen se usa para mandar miles de SMS a números de tarificación especial a tu cargo. Geo Permissions solo con tus países, el alta solo admite +34 6/7 y +1, y el doble opt-in como mucho 1 vez al día por número." },
    { title: "No reintentes un envío a ciegas", body: "Si la llamada a la API de Twilio da timeout, el SMS puede haber salido igual. El nodo de envío no reintenta: guarda el error y lo revisas. Un reintento automático es un SMS duplicado que pagas dos veces." },
    { title: "Los avisos de estado son ejecuciones", body: "Con StatusCallback, cada SMS devuelve varios avisos (queued, sent, delivered) y cada uno es una ejecución de n8n. En el caso de ejemplo: 1.980 ejecuciones al mes sin ellos (Starter) y 3.780 con ellos en los recordatorios (Pro). Pídelos solo donde te importa la entrega." },
  ],
};
