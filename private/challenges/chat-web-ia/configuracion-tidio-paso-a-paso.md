# Configuración de Tidio clic a clic · Nido Reformas (EJEMPLO)

Caso inventado: cambia «Nido Reformas», precios, páginas y nombres por los tuyos. Menús comprobados el 4 de diciembre de 2026 en la ayuda oficial de Tidio
(help.tidio.com). Tidio cambia a veces el nombre de alguna pestaña: si no ves una, busca la palabra en inglés en el panel.

## 0. Cuentas (gratis para montarlo)
1. tidio.com/panel/register › email del negocio › nombre del negocio y URL de tu web. Plan Free.
2. zapier.com/sign-up (Free: 100 tareas al mes, Zaps de 2 pasos).
3. Google Sheets: sube leads-y-metricas-nido.xlsx a Drive › Abrir con Hojas de cálculo de Google.
4. Google Analytics 4 (si no lo tienes): analytics.google.com › Admin › Crear › Propiedad › flujo web. Copia el ID «G-…».
5. Seguridad: activa la verificación en dos pasos en Tidio, Zapier y Google. No hay claves de API en este challenge.

## 1. Instalar el chat
**WordPress:** Plugins › Añadir nuevo › busca «Tidio» › Instalar ahora › Activar › menú lateral «Tidio Chat» › inicia sesión. Listo.
**Cualquier otra web:** Tidio › Settings › Live Chat › Installation › Manual install › copia la línea (tiene esta forma, con TU clave):
```html
<script src="//code.tidio.co/TU_CLAVE_PUBLICA.js" async></script>
```
Pégala justo antes de `</body>` (Webflow: Site settings › Custom Code › Footer Code; Squarespace: Code Injection › Footer; Wix: con el código, porque su app de Tidio ya no tiene soporte).
**Comprueba:** abre tu web en incógnito: burbuja abajo a la derecha.
**Cookies:** si tu banner de cookies bloquea scripts por categoría, clasifica Tidio como funcional o de atención al cliente según tu política y revísalo con quien lleve tu RGPD.

## 2. Apariencia y saludo con aviso de IA
Settings › Live Chat › Appearance: color de marca, posición y, en Content, el saludo:
> ¡Hola! Soy Nido, el asistente con IA de Nido Reformas. Te respondo al momento sobre reformas, precios orientativos y plazos, y si quieres te paso con Sergio, del equipo. ¿En qué te ayudo?

Settings › Live Chat › Appearance › Content › Home: textos «Online status» y «Offline status».

## 3. Knowledge: lo que sabe Lyro
Lyro AI Agent › Knowledge › Data sources › **Add knowledge**:
- **Website URL › Scan priority pages** (hasta 100 páginas): https://nidoreformas.example y, si hace falta, cada página que vende:
  /reformas-de-bano, /reformas-de-cocina, /reforma-integral, /precios, /preguntas-frecuentes, /visita-tecnica.
  NO añadas el blog antiguo, avisos legales ni páginas con precios viejos. Si usas Cloudflare, crea la excepción de firewall que indica Tidio.
- **Upload CSV**: base-conocimiento-nido.csv (2 columnas, máx. 500 por archivo y 512 KB). Elige «Skip duplicates and import only new entries».
  Si tu panel ofrece un CSV de muestra, descárgalo y comprueba que las cabeceras coinciden.
- **Add manually**: lo que falte (la lista «FALTA INFORMACIÓN» de ChatGPT).
- **Upload PDF** (opcional): catálogo o condiciones sin formatos raros (máx. 10 archivos, 30 MB cada uno).

## 4. Behavior › Guidance (5 instrucciones en Starter)
Lyro AI Agent › Behavior › Guidance › Add guidance. Copia las 5 de prompts-guidance-y-mensajes.md (una por instrucción).

## 5. Configure y Channels
- Configure › General: idioma por defecto «Spanish» e idiomas admitidos; nombre del asistente «Nido».
- Channels › Live conversations: activa **«Lyro is active»**. En «Lyro responds», **Always** (o «Only when human agents are offline» si quieres que responda sólo fuera de horario).
- Ojo: al activar Lyro se desactivan los Flows con disparador «Visitor says». Los de página y los botones siguen.

## 6. Playground
Botón **Test Lyro**. Haz las preguntas de banco-pruebas-chat-web.xlsx. Si sale **Add missing answer**, pulsa **Add answer** y escríbela.

## 7. Flows: un saludo por página
Flows › Create from scratch (uno por página):
1. Trigger: **Visitor opens a specific page** › URL contiene la ruta › espera 15 s.
2. Action: **Send a chat message** con el texto y 3 botones (Decision):
   - `/reformas-de-bano`: «¿Pensando en reformar el baño? Te digo el precio orientativo según los metros en 1 minuto.» [¿Cuánto cuesta? · Cambiar bañera por ducha · Pedir visita técnica]
   - `/reformas-de-cocina`: «¿Cocina nueva? Te cuento qué incluye y cuánto se tarda.» [Precio orientativo · ¿Cuánto dura la obra? · Pedir visita técnica]
   - `/reforma-integral`: «Una reforma integral asusta menos con un plan. ¿Te explico cómo trabajamos?» [Precio por m² · Permisos y licencia · Pedir visita técnica]
   - `/precios`: «Los precios son «desde»: el cierre llega tras la visita gratuita. ¿Quieres saber qué incluye cada uno?» [Qué incluye · Financiación · Pedir visita técnica]
3. Cada botón de pregunta lleva a un mensaje con la respuesta (o deja que Lyro la conteste); «Pedir visita técnica» salta al Flow del punto 8.
4. Publica cada Flow (interruptor arriba a la derecha) y pruébalo en incógnito.

## 8. Flow «Pedir visita técnica» (nodo a nodo)
Flows › Create from scratch › nombre «Pedir visita técnica». Disparador: el botón de los saludos (y enlázalo desde la Guidance 3).
| # | Nodo | Contenido | Guarda en (propiedad del contacto) |
|---|------|-----------|------------------------------------|
| 1 | Decision (buttons) | «¿Qué obra tienes en mente?» Reforma integral · Baño · Cocina · Otra | obra |
| 2 | Decision (buttons) | «¿Qué presupuesto aproximado manejas?» Más de 40.000 € · 15.000–40.000 € · 5.000–15.000 € · Menos de 5.000 € | presupuesto |
| 3 | Decision (buttons) | «¿Para cuándo te gustaría empezar?» Este mes · En 1–3 meses · En más de 3 meses · Sólo mirando | plazo |
| 4 | Ask a question | «¿Cuál es el código postal de la obra?» | codigo_postal |
| 5 | Send a chat message + Decision | Aviso de consentimiento (abajo) con botones «Acepto» / «No, gracias» | consentimiento |
| 6 | (si «No, gracias») Send a chat message | Sin problema. Puedes ver precios y ejemplos en nidoreformas.example/precios y volver a escribirme cuando quieras. | — fin |
| 7 | Ask a question | «¿Cómo te llamas?» | name |
| 8 | Ask a question (validación: email) | «¿A qué email te escribimos? (si prefieres teléfono, ponlo después)» | email |
| 9 | Zapier | Envía el contacto a Zapier | — |
| 10 | Send a chat message | Cierre en horario / fuera de horario (abajo) | — |

Aviso de consentimiento:
> Para preparar tu visita guardamos tu nombre, email o teléfono y lo que nos cuentes de la obra. Lo usamos sólo para contactarte sobre este presupuesto y lo borramos a los 12 meses si no hay obra. Responsable: Nido Reformas (ejemplo). Más info: nidoreformas.example/privacidad. ¿Aceptas?

Cierre: «¡Gracias! Sergio, del equipo, te llama hoy (de lunes a viernes, 9:00–14:00 y 16:00–19:00) para fijar la visita. Si prefieres email, dímelo aquí.» · fuera de horario: «¡Gracias! Ahora estamos fuera de horario: Sergio te escribe el siguiente día laborable por la mañana.»
Los textos de los botones deben ser EXACTAMENTE los de la pestaña Reglas de la hoja: la puntuación los compara letra a letra.

## 9. Zapier: Tidio ➝ Google Sheets
zapier.com › Create › Zap:
1. Trigger: **Tidio** › Event **Contact Sent From Bot** › conecta tu cuenta de Tidio › elige el Flow «Pedir visita técnica» y el nodo Zapier.
2. Test trigger (antes manda un lead de prueba desde tu web).
3. Action: **Google Sheets** › **Create Spreadsheet Row** › tu hoja «Nido · Leads y métricas» › pestaña **Leads**.
4. Une: Fecha (fecha del trigger) · Nombre · Email · Teléfono · Obra · Presupuesto · Plazo · Código postal · Página · Consentimiento · Origen («tidio/chat»).
5. Test › Publish. Un lead = 1 tarea: el plan Free da 100 al mes.
Errores: si Zapier falla, el contacto sigue en Tidio › Contacts; revisa Zapier › Zap history cada lunes.

## 10. Persona y horario
- Settings › Operating hours: lunes a viernes 9:00–14:00 y 16:00–19:00, zona Europe/Madrid (Starter o superior).
- Lyro AI Agent › Behavior › Handoff › Behavior: Online «Transfer conversation to agent» · Offline «Create a ticket». Pestaña Messages: textos de abajo.
  - Paso a persona: «Te paso con Sergio, del equipo. Ya ve toda nuestra conversación, así que no tendrás que repetir nada.»
  - Fuera de horario: «Ahora el equipo está fuera de horario (lunes a viernes, 9:00–14:00 y 16:00–19:00). Sigo ayudándote yo y, si me dejas un email, Sergio te escribe el siguiente día laborable.»
- Settings › Notifications: web y email. Instala la app de Tidio en el móvil de quien atiende.
- Responde siempre desde Tidio (Inbox o app): así se ve toda la conversación.

## 11. Medir con GA4
- Tidio › Settings › Integrations › Google Analytics (tidio.com/panel/integrations/ga_ga4): pega tu ID «G-…» y activa. Si lo dejas vacío, Tidio envía los eventos a todas las propiedades de tu web.
- Eventos con el patrón tidio_{categoría}_{acción} (widget, prechat, conversation), p. ej. tidio_conversation_started. Pueden tardar hasta 48 h en informes; míralos antes en Admin › DebugView o en Informes › Tiempo real.
- GA4 › Admin › Events › estrella en el evento que es un lead = evento clave. Para un subconjunto: Admin › Events › Create event (p. ej. generate_lead a partir de un evento tidio_ con una condición).
- UTM en todos los enlaces que da el chat: https://nidoreformas.example/visita-tecnica?utm_source=tidio&utm_medium=chat&utm_campaign=lyro
- Conversión principal: la página de gracias de la visita técnica, con origen/medio «tidio / chat».

## 12. Rutina semanal (20 min cada lunes)
1. Lyro › Knowledge › Suggestions: añade las respuestas que faltaban (5 min).
2. Lyro › Conversations: lee 5 conversaciones enteras (7 min).
3. Hoja › KPIs: copia los datos de GA4 y Tidio; mira % conversaciones ➝ lead y leads A (4 min).
4. Si cambiaste precios o servicios: FAQ + banco de pruebas (4 min). Apúntalo en la pestaña Rutina.
