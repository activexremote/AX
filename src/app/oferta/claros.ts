// ══════════════════════════════════════════════════════════
//  Título y descripción claros de cada challenge para las landings de
//  anuncios (/oferta/<slug>), y para su <title> y meta description.
//
//  Para alguien que no conoce ActiveXRemote: el título dice qué consigues,
//  con un verbo en segunda persona y sin jerga; la descripción empieza
//  por «Curso en vídeo de 45 minutos» y dice para quién es, qué haces y
//  con qué terminas, en dos frases como máximo. El nombre oficial del
//  catálogo se sigue viendo en pequeño, para que coincida con el pago.
//
//  Solo lo que ya promete el catálogo (title / outcome / delivers): nada
//  de cifras ni promesas nuevas.
// ══════════════════════════════════════════════════════════

import type { Challenge } from "@/lib/challenges/catalog";

export type TextoClaro = { titulo: string; desc: string };

export const CLAROS: Record<string, TextoClaro> = {
  // ── Founder: negocio ──
  "valida-tu-idea": {
    titulo: "Comprueba si tu idea de negocio tiene clientes antes de invertir en ella",
    desc: "Curso en vídeo de 45 minutos para quien tiene una idea y no sabe si funcionará. Defines el problema y a tu cliente, y compruebas paso a paso si alguien estaría dispuesto a pagar.",
  },
  "landing-page": {
    titulo: "Crea y publica la página web de tu oferta con IA",
    desc: "Curso en vídeo de 45 minutos para quien necesita una página que capte clientes. La creas con IA, la publicas y la dejas conectada con un formulario y con la medición de visitas.",
  },
  "precios-servicios": {
    titulo: "Pon precio a tus servicios sin perder dinero",
    desc: "Curso en vídeo de 45 minutos para freelances y pequeños negocios. Calculas tus márgenes paso a paso y terminas con tres niveles de precio y tu oferta lista para enseñar.",
  },
  "producto-digital": {
    titulo: "Crea tu primer producto digital y déjalo listo para vender",
    desc: "Curso en vídeo de 45 minutos para quien quiere vender lo que sabe. Diseñas el producto, ordenas su contenido y preparas cómo vas a venderlo.",
  },
  "business-plan-ia": {
    titulo: "Haz el plan de negocio de tu proyecto con ayuda de la IA",
    desc: "Curso en vídeo de 45 minutos para emprendedores. Con IA preparas paso a paso tu plan con ingresos, costes, mercado y previsiones.",
  },
  // ── Founder: growth ──
  "primeros-100-leads": {
    titulo: "Consigue tus primeros 100 contactos de posibles clientes con IA",
    desc: "Curso en vídeo de 45 minutos para quien empieza a vender. Montas paso a paso un sistema que encuentra empresas y personas a las que ofrecer tu servicio y completa sus datos de contacto.",
  },
  "sistema-ventas-automatizado": {
    titulo: "Automatiza tus ventas, desde el primer contacto hasta el seguimiento",
    desc: "Curso en vídeo de 45 minutos para negocios que pierden clientes por el camino. Montas paso a paso el recorrido completo: cómo llega cada contacto, qué recibe y cuándo le haces seguimiento.",
  },
  "meta-ads": {
    titulo: "Lanza tu primera campaña de anuncios en Instagram y Facebook",
    desc: "Curso en vídeo de 45 minutos para quien nunca ha hecho publicidad en Meta. Creas la campaña, instalas la medición de resultados y publicas tus anuncios, paso a paso.",
  },
  "linkedin-b2b": {
    titulo: "Encuentra a tus primeros 20 clientes potenciales en LinkedIn",
    desc: "Curso en vídeo de 45 minutos para quien vende a empresas. Mejoras tu perfil, localizas a las personas que deciden la compra y preparas los mensajes para contactarlas.",
  },
  newsletter: {
    titulo: "Crea la newsletter de tu negocio y envía el primer correo",
    desc: "Curso en vídeo de 45 minutos para quien quiere mantener el contacto con sus clientes. Configuras la plataforma, diseñas la plantilla y preparas tu primer envío.",
  },
  // ── Founder: IA ──
  "agente-ia": {
    titulo: "Crea un asistente con IA que trabaja con los documentos de tu negocio",
    desc: "Curso en vídeo de 45 minutos para negocios que quieren delegar tareas en la IA. Montas paso a paso un asistente que hace una tarea concreta con tus documentos y tus instrucciones.",
  },
  "make-chatgpt": {
    titulo: "Automatiza tareas repetitivas de tu empresa con ChatGPT",
    desc: "Curso en vídeo de 45 minutos para quien pierde horas copiando datos de un sitio a otro. Conectas formularios, correo, tus bases de datos e IA en un flujo que trabaja solo.",
  },
  "web-con-ia": {
    titulo: "Crea la web de tu negocio con IA sin saber programar",
    desc: "Curso en vídeo de 45 minutos para quien necesita una web y no programa. La construyes, la personalizas y la publicas paso a paso con herramientas sin código.",
  },
  "marketing-con-ia": {
    titulo: "Usa la IA para crear todo el contenido de marketing de tu negocio",
    desc: "Curso en vídeo de 45 minutos para negocios sin equipo de marketing. Montas un sistema que te da ideas, textos, publicaciones y un calendario de contenido.",
  },
  "automatiza-administracion": {
    titulo: "Automatiza tus facturas, correos y papeleo con IA",
    desc: "Curso en vídeo de 45 minutos para quien pierde tiempo en administración. Montas paso a paso un flujo que ordena documentos, saca sus datos y hace solo las tareas repetitivas.",
  },
  // ── Founder: remote ──
  "coste-equipo-remoto": {
    titulo: "Calcula cuánto te cuesta de verdad contratar en cada país",
    desc: "Curso en vídeo de 45 minutos para empresas que quieren contratar en remoto. Terminas con una calculadora de costes por país que incluye sueldo, contratación y gastos.",
  },
  "talento-internacional": {
    titulo: "Contrata a personas de otros países sin abrir oficina allí",
    desc: "Curso en vídeo de 45 minutos para empresas que buscan talento fuera. Entiendes las opciones para contratar en otro país y preparas paso a paso la incorporación con Deel.",
  },
  "primer-equipo-remoto": {
    titulo: "Diseña tu primer equipo remoto: puestos, sueldos y organización",
    desc: "Curso en vídeo de 45 minutos para fundadores que van a contratar. Defines los primeros puestos, sus responsabilidades y las bandas salariales, y terminas con tu organigrama.",
  },
  "empresa-internacional": {
    titulo: "Elige en qué país abrir tu empresa internacional",
    desc: "Curso en vídeo de 45 minutos para quien quiere crear su empresa fuera. Comparas países por impuestos, costes y forma de la sociedad, según lo que necesita tu negocio.",
  },
  "gestion-empresa-remota": {
    titulo: "Organiza tu empresa remota en un único espacio de trabajo",
    desc: "Curso en vídeo de 45 minutos para equipos que trabajan a distancia. Montas paso a paso un espacio con tareas, responsables, documentación, reuniones y objetivos.",
  },
  // ── Professional: estrategia ──
  "mapa-mercado-remoto": {
    titulo: "Descubre qué empresas pueden contratarte en remoto desde tu país",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo en remoto. Filtras ofertas que admiten tu país, comparas sueldos publicados y terminas con una lista de 30 empresas a las que apuntar.",
  },
  "sueldo-neto-remoto": {
    titulo: "Calcula cuánto te queda limpio de un sueldo en remoto",
    desc: "Curso en vídeo de 45 minutos para quien va a trabajar para una empresa de fuera. Calculas tu rango de sueldo y comparas lo que te queda en tu país como empleado, como autónomo o como contractor.",
  },
  "skill-gap-ofertas": {
    titulo: "Descubre qué te falta para el trabajo que quieres y cómo conseguirlo gratis",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo. Con IA lees 30 ofertas reales, ves qué conocimientos te piden que aún no tienes y terminas con un plan de 30 días con certificaciones gratuitas.",
  },
  // ── Professional: visibilidad ──
  "cv-ats": {
    titulo: "Adapta tu CV para que pase los filtros automáticos de las empresas",
    desc: "Muchas empresas usan un programa que lee y descarta los CV antes de que los vea una persona. En este curso en vídeo de 45 minutos rehaces el tuyo paso a paso para pasar ese filtro, con una oferta real y nuestra plantilla.",
  },
  "linkedin-reclutadores": {
    titulo: "Haz que los reclutadores te encuentren cuando buscan candidatos en LinkedIn",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo. Cambias paso a paso tu titular, tus aptitudes y el aviso de que buscas empleo (visible solo para reclutadores) para salir en las búsquedas que hacen las empresas.",
  },
  "portfolio-prueba": {
    titulo: "Publica un ejemplo real de tu trabajo que demuestre lo que sabes hacer",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo. Conviertes un proyecto tuyo en un caso con el problema, lo que hiciste y el resultado, y lo publicas en una web con tu dominio.",
  },
  "mercado-oculto": {
    titulo: "Encuentra ofertas de trabajo en remoto que no aparecen en LinkedIn",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo en remoto. Aprendes a buscar en las webs de empleo de las propias empresas y en portales especializados, con búsquedas avanzadas.",
  },
  "agente-busca-empleo": {
    titulo: "Crea un asistente con IA que busca ofertas por ti y te avisa de las que encajan",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo. Montas paso a paso un flujo que lee las ofertas nuevas, las compara con tu perfil y te envía las mejores cada mañana.",
  },
  "crm-candidaturas": {
    titulo: "Lleva el control de todas tus candidaturas y no olvides ningún seguimiento",
    desc: "Curso en vídeo de 45 minutos para quien se presenta a muchas ofertas. Montas un tablero con cada fase del proceso, ves qué funciona y recibes avisos para hacer seguimiento a tiempo.",
  },
  "referencias-internas": {
    titulo: "Consigue que alguien de dentro de la empresa te recomiende",
    desc: "Curso en vídeo de 45 minutos para quien busca trabajo. Encuentras a la persona adecuada, le escribes con ayuda de la IA y le pides la recomendación sin incomodar.",
  },
  "freelance-puente": {
    titulo: "Consigue tu primer cliente internacional como freelance",
    desc: "Curso en vídeo de 45 minutos para quien quiere trabajar con clientes de fuera mientras busca empleo. Creas tu perfil en Upwork o Contra, un servicio con precio cerrado y una propuesta que destaca.",
  },
  // ── Professional: entrevistas ──
  "simulador-entrevistas": {
    titulo: "Practica tus entrevistas de trabajo con una IA que te corrige",
    desc: "Curso en vídeo de 45 minutos para quien tiene entrevistas por delante. Configuras un entrevistador de IA para tu puesto, respondes en voz alta y recibes una nota con mejoras concretas.",
  },
  "historias-star": {
    titulo: "Prepara ejemplos de tu experiencia para responder cualquier pregunta de entrevista",
    desc: "Curso en vídeo de 45 minutos para quien tiene entrevistas por delante. Conviertes tu experiencia en 12 historias con un resultado concreto y las asignas a las preguntas más habituales.",
  },
  "prueba-tecnica-video": {
    titulo: "Supera la prueba práctica y la entrevista grabada en vídeo",
    desc: "Curso en vídeo de 45 minutos para quien está en un proceso de selección. Planificas la prueba práctica para entregarla en 4 horas con buen acabado y grabas respuestas en vídeo que transmiten seguridad.",
  },
  "ingles-entrevistas": {
    titulo: "Haz tu entrevista de trabajo en inglés sin bloquearte",
    desc: "Curso en vídeo de 45 minutos para quien tiene una entrevista en inglés. Preparas tu presentación y tus respuestas clave, y las practicas con una IA de voz que te corrige la pronunciación y la fluidez.",
  },
  "negocia-oferta": {
    titulo: "Negocia tu sueldo antes de aceptar una oferta de trabajo",
    desc: "Curso en vídeo de 45 minutos para quien tiene una oferta encima de la mesa. Preparas tu contraoferta con datos públicos y un guion palabra por palabra, y negocias más allá del sueldo.",
  },
  "contrato-remoto": {
    titulo: "Revisa tu contrato de trabajo en remoto antes de firmarlo",
    desc: "Curso en vídeo de 45 minutos para quien va a firmar con una empresa de fuera. Entiendes qué tipo de contrato te ofrecen, lo revisas con IA y preparas tus preguntas para recursos humanos.",
  },
  // ── Professional: vida remota ──
  "cobra-multidivisa": {
    titulo: "Cobra en dólares u otra moneda y pierde menos en el cambio",
    desc: "Curso en vídeo de 45 minutos para quien cobra de una empresa extranjera. Comparas Wise, Revolut y los cobros desde Deel, calculas lo que te cuesta cada cobro y preparas tu calendario de impuestos básico.",
  },
  "nomada-digital": {
    titulo: "Trabaja desde otro país de forma legal: visado, seguro e impuestos",
    desc: "Curso en vídeo de 45 minutos para quien quiere teletrabajar desde el extranjero. Comparas visados de nómada digital, eliges seguro y entiendes dónde pagas impuestos antes de mudarte.",
  },
  "primeros-90-dias": {
    titulo: "Empieza con buen pie tu nuevo trabajo en remoto",
    desc: "Curso en vídeo de 45 minutos para quien acaba de entrar en una empresa remota. Preparas tu plan para los primeros 90 días, tu informe semanal y un sistema para que tu trabajo se vea.",
  },
  // ── AI Automation: redes sociales ──
  "instagram-dm-ia": {
    titulo: "Crea un asistente con IA que contesta los mensajes de Instagram de tu negocio",
    desc: "Curso en vídeo de 45 minutos para negocios que reciben consultas por Instagram. Montas paso a paso un asistente que responde las preguntas habituales, recomienda productos y guarda los contactos interesados.",
  },
  "messenger-ia": {
    titulo: "Crea un asistente con IA que atiende a tus clientes en Facebook las 24 horas",
    desc: "Curso en vídeo de 45 minutos para negocios con página de Facebook. Montas un asistente que responde consultas, recoge datos de contacto y te pasa lo que no sabe resolver.",
  },
  "whatsapp-ia": {
    titulo: "Crea un asistente con IA que contesta el WhatsApp de tu negocio las 24 horas",
    desc: "Curso en vídeo de 45 minutos para negocios que atienden a sus clientes por WhatsApp. Montas paso a paso un asistente que responde las preguntas habituales, enseña tu catálogo, consulta pedidos y te pasa la conversación cuando hace falta una persona.",
  },
  "x-respuestas-ia": {
    titulo: "Detecta lo que dicen de tu marca en X y responde a tiempo con ayuda de la IA",
    desc: "Curso en vídeo de 45 minutos para marcas activas en X (antes Twitter). Montas un sistema que encuentra las menciones importantes y te prepara respuestas que apruebas antes de publicar.",
  },
  "linkedin-mensajes-ia": {
    titulo: "Organiza tus conversaciones de venta en LinkedIn con un asistente de IA",
    desc: "Curso en vídeo de 45 minutos para quien vende por LinkedIn. Montas un asistente que clasifica tus conversaciones, te prepara respuestas que envías tú y apunta cada oportunidad en HubSpot.",
  },
  // ── AI Automation: email ──
  "gmail-ia": {
    titulo: "Deja que la IA ordene tu Gmail y te prepare las respuestas",
    desc: "Curso en vídeo de 45 minutos para quien vive en el correo. Montas un asistente que lee lo que entra, lo etiqueta, detecta peticiones de clientes y te deja borradores listos para enviar.",
  },
  "outlook-ia": {
    titulo: "Deja que la IA priorice tu Outlook y te prepare respuestas y tareas",
    desc: "Curso en vídeo de 45 minutos para equipos que trabajan con Microsoft. Automatizas paso a paso la clasificación del correo, los borradores con IA y las tareas de seguimiento.",
  },
  // ── AI Automation: trabajo en equipo ──
  "slack-ia": {
    titulo: "Crea un asistente en Slack que responde a tu equipo con la documentación de la empresa",
    desc: "Curso en vídeo de 45 minutos para equipos que repiten las mismas preguntas. Montas un asistente que contesta con lo que hay en Notion o Drive, cita de dónde lo saca y no se inventa nada.",
  },
  "discord-ia": {
    titulo: "Crea un bot con IA que da la bienvenida y ayuda a moderar tu comunidad de Discord",
    desc: "Curso en vídeo de 45 minutos para quien gestiona una comunidad. Programas paso a paso un bot que da la bienvenida, responde con tu información y te ayuda a moderar.",
  },
  "telegram-ia": {
    titulo: "Crea un bot de Telegram con IA que conversa y recuerda cada chat",
    desc: "Curso en vídeo de 45 minutos para negocios y comunidades en Telegram. Montas un bot que responde con IA, entiende comandos y guarda el historial de cada conversación.",
  },
  // ── AI Automation: e-commerce ──
  "shopify-soporte-ia": {
    titulo: "Crea un asistente con IA que atiende a los clientes de tu tienda Shopify",
    desc: "Curso en vídeo de 45 minutos para tiendas online en Shopify. Montas paso a paso un asistente que responde sobre productos, consulta pedidos y explica tus condiciones de envío y devolución.",
  },
  "woocommerce-ia": {
    titulo: "Crea un asistente con IA que ayuda a comprar en tu tienda WooCommerce",
    desc: "Curso en vídeo de 45 minutos para tiendas online en WordPress. Montas un chat que responde sobre precios, stock, pedidos y devoluciones con los datos reales de tu tienda.",
  },
  "seguimiento-pedidos-ia": {
    titulo: "Responde solo al «¿dónde está mi pedido?» con un asistente de IA",
    desc: "Curso en vídeo de 45 minutos para tiendas online. Montas un asistente que localiza el pedido, consulta el envío y le dice al cliente en qué estado está y qué pasará después.",
  },
  "resenas-ia": {
    titulo: "Contesta a tus reseñas de Google con ayuda de la IA",
    desc: "Curso en vídeo de 45 minutos para negocios con ficha en Google. Montas un sistema que lee cada reseña, detecta si es buena o mala y te propone una respuesta personal que publicas tras revisarla.",
  },
  // ── AI Automation: soporte ──
  "chat-web-ia": {
    titulo: "Pon en tu web un chat con IA que responde y convierte visitas en clientes",
    desc: "Curso en vídeo de 45 minutos para negocios con web. Instalas un chat que aprende de tu contenido, responde dudas, recomienda el servicio adecuado y recoge los datos de quien está interesado.",
  },
  "zendesk-ia": {
    titulo: "Deja que la IA clasifique tus tickets de soporte y proponga la solución",
    desc: "Curso en vídeo de 45 minutos para equipos de soporte en Zendesk. Montas un flujo que asigna categoría y prioridad a cada ticket, busca el artículo de ayuda adecuado y deja una respuesta propuesta.",
  },
  "hubspot-soporte-ia": {
    titulo: "Conecta un asistente con IA a HubSpot que atiende y hace el seguimiento por ti",
    desc: "Curso en vídeo de 45 minutos para equipos que usan HubSpot. Montas un asistente que responde consultas, actualiza la ficha del cliente, valora su interés y crea la tarea de seguimiento.",
  },
  // ── AI Automation: comunicaciones ──
  "sms-ia": {
    titulo: "Atiende a tus clientes por SMS con un asistente de IA",
    desc: "Curso en vídeo de 45 minutos para negocios que se comunican por SMS. Conectas un número de teléfono a un asistente que responde, gestiona las bajas y pasa a una persona lo que hace falta.",
  },
  "voz-ia": {
    titulo: "Crea un asistente de voz con IA que atiende las llamadas de tu negocio",
    desc: "Curso en vídeo de 45 minutos para negocios que no llegan a coger todas las llamadas. Configuras un número de teléfono con un asistente que responde, agenda citas y te pasa la llamada cuando hace falta.",
  },
  "omnicanal-ia": {
    titulo: "Atiende WhatsApp, correo y tu web con un único asistente de IA",
    desc: "Curso en vídeo de 45 minutos para negocios que atienden por varios canales. Montas un asistente que reconoce a cada cliente, recuerda lo que habló antes y sigue las mismas reglas en todos.",
  },
  // ── AI Automation: documentos ──
  "google-drive-ia": {
    titulo: "Deja que la IA ordene tus documentos de Google Drive y te avise de lo importante",
    desc: "Curso en vídeo de 45 minutos para quien acumula PDF sin orden. Montas un asistente que lee cada documento nuevo, saca sus datos, lo renombra y archiva, y te avisa de los vencimientos.",
  },
  "dropbox-ia": {
    titulo: "Deja que la IA ordene tu Dropbox y vigile tus contratos",
    desc: "Curso en vídeo de 45 minutos para quien guarda sus documentos en Dropbox. Montas un asistente que clasifica y renombra lo que entra, pasa sus datos a una hoja y te avisa de las renovaciones.",
  },
  // ── Global: empresas ──
  "dubai-free-zone": {
    titulo: "Abre tu empresa en Dubái con licencia y visado de residencia",
    desc: "Curso en vídeo de 45 minutos para quien quiere montar su empresa en Emiratos. Eliges la zona franca adecuada, sigues los pasos para constituirla, sacar el visado y abrir el banco, y entiendes el impuesto de sociedades.",
  },
  "singapur-pte": {
    titulo: "Abre tu empresa en Singapur y su cuenta bancaria, paso a paso",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad en Asia. Ves cómo constituirla con un proveedor de precio cerrado, cumplir el requisito de director residente, abrir la cuenta y organizar tus impuestos.",
  },
  "hong-kong-ltd": {
    titulo: "Abre tu empresa en Hong Kong y entiende qué beneficios no tributan allí",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad en Hong Kong. Ves cómo constituirla, cuándo un beneficio de fuera no tributa allí, cómo justificarlo y cómo evitar los problemas típicos con los bancos.",
  },
  "estonia-ou": {
    titulo: "Abre y gestiona una empresa en Estonia sin viajar allí",
    desc: "Curso en vídeo de 45 minutos para quien quiere una empresa europea 100 % online. Pides la residencia electrónica, constituyes la sociedad, abres la cuenta y organizas la contabilidad mensual a distancia.",
  },
  "irlanda-ltd": {
    titulo: "Abre tu empresa en Irlanda para facturar a toda la Unión Europea",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad en Irlanda. Ves cómo constituirla, cumplir el requisito de residencia, darte de alta en Hacienda y tener la actividad real que exige la ley.",
  },
  "chipre-ltd": {
    titulo: "Abre tu empresa en Chipre y entiende cómo hacerte residente fiscal allí",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad en Chipre. Ves cómo constituirla, cómo tributan la empresa y los dividendos y qué exige exactamente la regla de los 60 días.",
  },
  "malta-ltd": {
    titulo: "Abre tu empresa en Malta y entiende su sistema de devoluciones de impuestos",
    desc: "Curso en vídeo de 45 minutos para quien valora una sociedad en Malta. Ves cómo constituirla, cómo funcionan las devoluciones a los socios, cuánto cuesta mantenerla y para quién tiene sentido.",
  },
  "andorra-sl": {
    titulo: "Abre tu empresa en Andorra y consigue la residencia",
    desc: "Curso en vídeo de 45 minutos para quien quiere vivir y facturar desde Andorra. Sigues los pasos para pedir la autorización de inversión, constituir la sociedad y obtener la residencia, y ves qué estancia y capital te piden.",
  },
  "llc-eeuu": {
    titulo: "Abre una LLC en Estados Unidos sin vivir allí y sin multas",
    desc: "Curso en vídeo de 45 minutos para quien quiere una empresa americana desde fuera. Eliges el estado, la constituyes, sacas el número fiscal, abres el banco y presentas cada año los formularios obligatorios.",
  },
  "uk-ltd": {
    titulo: "Abre tu empresa en Reino Unido desde fuera en 24 horas",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad británica. Ves cómo constituirla en el registro oficial, darte de alta en Hacienda, abrir una cuenta en libras y cumplir cada año.",
  },
  "georgia-ie": {
    titulo: "Hazte autónomo en Georgia y tributa como pequeño negocio",
    desc: "Curso en vídeo de 45 minutos para freelances que valoran Georgia. Te registras como autónomo, pides el régimen de pequeño negocio, abres la cuenta y aprendes a presentar la declaración mensual sin errores.",
  },
  "bulgaria-eood": {
    titulo: "Abre tu empresa en Bulgaria y decide cómo pagarte",
    desc: "Curso en vídeo de 45 minutos para quien quiere una sociedad en la Unión Europea con impuestos bajos. Ves cómo constituirla, contratar la contabilidad, darte de alta para facturar en Europa y pagarte con nómina o dividendos.",
  },
  // ── Global: residencia ──
  "visado-espana-teletrabajo": {
    titulo: "Consigue el visado para teletrabajar desde España y paga menos impuestos",
    desc: "Curso en vídeo de 45 minutos para quien quiere vivir en España trabajando para fuera. Preparas la solicitud del visado de teletrabajo, cumples los requisitos de ingresos y seguro, y pides a tiempo el régimen especial de impatriados.",
  },
  "portugal-d8": {
    titulo: "Consigue el visado de nómada digital para vivir en Portugal",
    desc: "Curso en vídeo de 45 minutos para quien quiere teletrabajar desde Portugal. Eliges el tipo de visado, cumples el ingreso mínimo, sacas tus números fiscal y de Seguridad Social, y ves si puedes acogerte a su régimen fiscal especial.",
  },
  "tailandia-dtv": {
    titulo: "Consigue el visado de 5 años para teletrabajar desde Tailandia",
    desc: "Curso en vídeo de 45 minutos para quien quiere vivir en Tailandia trabajando en remoto. Pides el visado en línea, demuestras tus fondos y tu actividad, y entiendes cuándo pagas impuestos allí por el dinero que traes.",
  },
  "emiratos-residencia": {
    titulo: "Consigue la residencia en Emiratos y el certificado de residente fiscal",
    desc: "Curso en vídeo de 45 minutos para quien quiere vivir en Dubái. Eliges el visado que te encaja (trabajo remoto, golden visa o inversor) y obtienes el certificado de residencia fiscal que pide tu país.",
  },
  "malta-nomada": {
    titulo: "Consigue el permiso de nómada digital para vivir en Malta",
    desc: "Curso en vídeo de 45 minutos para quien quiere teletrabajar desde Malta. Pides el permiso, cumples los requisitos de ingresos, seguro y vivienda, y entiendes cómo tributas allí.",
  },
  "croacia-nomada": {
    titulo: "Vive en Croacia como nómada digital sin pagar impuestos allí por tu sueldo de fuera",
    desc: "Curso en vídeo de 45 minutos para quien quiere teletrabajar desde Croacia. Solicitas la residencia de nómada, demuestras ingresos y seguro, registras tu domicilio y la renuevas sin perder la exención.",
  },
  "grecia-nomada": {
    titulo: "Consigue el visado de nómada digital en Grecia y paga la mitad de impuestos",
    desc: "Curso en vídeo de 45 minutos para quien quiere teletrabajar desde Grecia. Pides el visado, sacas tu número fiscal y compruebas si cumples para la rebaja del 50 % del impuesto durante 7 años.",
  },
  "salir-espana": {
    titulo: "Deja de ser residente fiscal en España sin sorpresas con Hacienda",
    desc: "Curso en vídeo de 45 minutos para quien se va a vivir fuera. Entiendes cuándo dejas de tributar en España, qué certificado necesitas y qué riesgos hay según el país al que vas y lo que tienes.",
  },
};

/** El título y la descripción claros de un challenge (los del catálogo, si faltara alguno). */
export function textoClaro(ch: Pick<Challenge, "slug" | "title" | "outcome">): TextoClaro {
  return CLAROS[ch.slug] ?? { titulo: ch.title, desc: ch.outcome };
}
