// ══════════════════════════════════════════════════════════
//  Kit del afiliado: textos listos, argumentos y consejos (es / en)
//
//  Todo lo que se afirma es cierto del producto: 45 minutos, vídeo con
//  pausas «Tu turno», archivos de trabajo, checklist, herramientas con plan
//  gratis, el primero gratis con cuenta, sueltos para siempre, pase sin
//  permanencia. Nada de cifras de alumnos, testimonios ni descuentos.
//
//  Marcadores: {link} el enlace del afiliado, {title} el challenge elegido,
//  {n} cuántos challenges hay, {price} el precio suelto, {pass} el del pase.
// ══════════════════════════════════════════════════════════

export type Plantilla = { canal: string; etiqueta: string; utm: string; texto: string };

export const kitCopy = {
  es: {
    tabs: { resumen: "Resumen", enlaces: "Enlaces", recursos: "Banners", textos: "Textos", vender: "Cómo vender", comisiones: "Comisiones", cobro: "Cobro" },
    bannersTitle: "Banners con tu enlace dentro",
    bannersLead: "Cada banner lleva un QR con tu enlace y tu código. Elige qué anunciar, descárgalo y publícalo tal cual.",
    bannersWhat: "Qué anuncia",
    bannersDownload: "Descargar PNG",
    bannersOpen: "Ver en grande",
    qrTitle: "Tu QR",
    qrLead: "Para presentaciones, eventos, tarjetas o la pantalla final de un vídeo. Lleva a la página que tengas elegida en «Enlaces».",
    qrDownload: "Descargar QR",
    textsTitle: "Textos listos para publicar",
    textsLead: "Con tu enlace ya puesto y el canal etiquetado, para que veas en tu panel de dónde vienen los clics. Cópialos y ajústalos a tu voz: funcionan mejor si cuentas tu experiencia.",
    textsFor: "Sobre",
    copy: "Copiar texto",
    copied: "Copiado",
    sellTitle: "Por qué se vende bien",
    sellLead: "Los argumentos que más pesan, con los datos reales del producto. Úsalos en tus palabras.",
    objTitle: "Respuestas a las dudas típicas",
    whoTitle: "A quién recomendarlo",
    tipsTitle: "Lo que mejor funciona",
    rulesTitle: "Lo que no se puede hacer",
    rulesLead: "Para que tus comisiones sean válidas (resumen de las condiciones).",
    templates: [
      { canal: "Instagram", etiqueta: "Post o historia", utm: "instagram", texto: "Esta semana he hecho «{title}» en 45 minutos con los 45 MIN CHALLENGES de ActiveXRemote.\n\nNo es un curso de horas: es un vídeo corto que se para en cada «Tu turno» para que lo vayas haciendo, con las plantillas y una checklist para darlo por terminado.\n\nSi te interesa, aquí lo tienes (el primero es gratis con cuenta): {link}" },
      { canal: "LinkedIn", etiqueta: "Publicación", utm: "linkedin", texto: "Una forma de aprender que me está funcionando: un resultado concreto en 45 minutos.\n\nLos 45 MIN CHALLENGES de ActiveXRemote son {n} talleres cortos de negocio, growth, IA y trabajo remoto. Cada uno es un vídeo con pausas para que lo construyas a la vez, archivos de trabajo (hojas con fórmulas, plantillas, prompts) y una checklist final.\n\nSe compran sueltos desde {price} o todos con el pase mensual, sin permanencia. El primero es gratis.\n\n{link}" },
      { canal: "WhatsApp", etiqueta: "Mensaje a un contacto", utm: "whatsapp", texto: "Oye, me acordé de ti: hay un challenge de 45 minutos que es justo lo que me contabas, «{title}». Lo haces a la vez que el vídeo y acabas con ello hecho. Te dejo el enlace: {link}" },
      { canal: "Email / newsletter", etiqueta: "Bloque para tu newsletter", utm: "newsletter", texto: "Asunto: «{title}» en 45 minutos\n\nEsta semana te recomiendo algo práctico: los 45 MIN CHALLENGES de ActiveXRemote.\n\nCada challenge es un taller de 45 minutos con un resultado concreto. El vídeo te enseña cada paso y se para en cada «Tu turno» para que lo hagas tú. Incluye los archivos de trabajo y una checklist.\n\n- {n} challenges de negocio, growth, IA y remote\n- Sueltos desde {price}, tuyos para siempre\n- O todos con el pase por {pass}/mes, sin permanencia\n- El primero es gratis con cuenta\n\nEmpieza aquí: {link}" },
      { canal: "X / Threads", etiqueta: "Post corto", utm: "x", texto: "Aprender algo y tenerlo hecho en 45 minutos: «{title}».\n\nVídeo con pausas para hacerlo a la vez + plantillas + checklist. El primero es gratis.\n\n{link}" },
      { canal: "YouTube / TikTok", etiqueta: "Descripción del vídeo", utm: "youtube", texto: "En este vídeo te cuento cómo hice «{title}» con los 45 MIN CHALLENGES de ActiveXRemote.\n\nEnlace al challenge: {link}\n\n(Enlace de afiliado: si compras con él, recibo una comisión sin que pagues nada más.)" },
    ] satisfies Plantilla[],
    disclosure: "Si publicas en redes, indica que es un enlace de afiliado (por ejemplo «enlace de afiliado» o #afiliado). Es lo que piden la ley de publicidad y las propias plataformas.",
    sell: [
      ["Resultado, no teoría", "Cada challenge acaba con algo hecho: una landing publicada, un plan de negocio, un sistema de ventas, tus primeros leads. Es lo que la gente quiere comprar."],
      ["45 minutos de verdad", "Un vídeo animado de 8-9 minutos que se para en cada «Tu turno» para que construyas a la vez. Cabe en una tarde, no en un trimestre."],
      ["Todo incluido para terminarlo", "Archivos de trabajo (hojas con fórmulas, plantillas web, frameworks y prompts), tres herramientas por paso con plan gratis y una checklist final."],
      ["Riesgo bajo", "El primer challenge es gratis con cuenta. Los sueltos son de pago único y quedan para siempre. El pase se cancela cuando se quiera, sin permanencia."],
      ["Precio fácil de decir que sí", "{price} un challenge suelto. Con el pase, {pass}/mes por los {n} y los nuevos que salgan."],
    ] as [string, string][],
    objections: [
      ["«No tengo tiempo»", "Justo por eso: son 45 minutos y acabas con el resultado. No hay módulos pendientes."],
      ["«No sé si es para mí»", "Que empiece por el gratuito: con una cuenta lo ve entero, con sus archivos, sin tarjeta."],
      ["«¿Y si no me sirve?»", "Que compre uno suelto antes que el pase. Si luego quiere más, lo que compró sigue siendo suyo."],
      ["«¿Necesito pagar herramientas?»", "No. Todas las herramientas de cada challenge tienen plan gratuito suficiente para terminarlo."],
      ["«¿Es un curso largo más?»", "No: no hay horas de teoría. Cada challenge es un taller corto con un entregable concreto."],
    ] as [string, string][],
    who: [
      ["Quien emprende o quiere empezar", "Validar una idea, poner precio, hacer un plan de negocio, lanzar su primera landing."],
      ["Freelance y profesionales independientes", "Captar clientes en LinkedIn, automatizar ventas, propuestas y precios."],
      ["Equipos de marketing y ventas", "Leads con IA, campañas en Meta Ads, embudos y analítica."],
      ["Quien trabaja en remoto o quiere hacerlo", "Los challenges de remote y operaciones globales."],
    ] as [string, string][],
    tips: [
      "Enlaza al challenge concreto del que hablas, no solo al catálogo: convierte mejor.",
      "Cuenta qué hiciste tú: una captura de tu resultado vale más que cualquier texto.",
      "Etiqueta cada canal en «Enlaces» y mira en tu panel cuál trae clics; repite lo que funciona.",
      "El pase es lo que más comisión genera a la larga: el {first} del primer mes y el {renewal} de cada renovación durante {months} meses.",
      "Fija el enlace en tu bio, en la descripción de tus vídeos y en la firma de tu correo.",
    ],
    rules: [
      "No envíes spam ni mensajes masivos a quien no te lo ha pedido.",
      "No pujes en anuncios por la marca «ActiveXRemote» ni la uses en dominios o perfiles que confundan.",
      "No prometas descuentos, resultados ni condiciones que no ofrecemos.",
      "No te hagas pasar por ActiveXRemote: habla siempre en tu nombre.",
    ],
  },
  en: {
    tabs: { resumen: "Overview", enlaces: "Links", recursos: "Banners", textos: "Copy", vender: "How to sell", comisiones: "Commissions", cobro: "Payouts" },
    bannersTitle: "Banners with your link inside",
    bannersLead: "Every banner has a QR code with your link and your code. Choose what to promote, download it and post it as is.",
    bannersWhat: "Promotes",
    bannersDownload: "Download PNG",
    bannersOpen: "View full size",
    qrTitle: "Your QR code",
    qrLead: "For slides, events, business cards or the end screen of a video. It goes to the page you chose in «Links».",
    qrDownload: "Download QR",
    textsTitle: "Ready-to-post copy",
    textsLead: "With your link already in and the channel tagged, so your dashboard shows where the clicks come from. Copy them and adapt them to your voice: they work better when you share your own experience.",
    textsFor: "About",
    copy: "Copy text",
    copied: "Copied",
    sellTitle: "Why it sells",
    sellLead: "The arguments that matter most, with the real product facts. Use them in your own words.",
    objTitle: "Answers to the usual doubts",
    whoTitle: "Who to recommend it to",
    tipsTitle: "What works best",
    rulesTitle: "What is not allowed",
    rulesLead: "So your commissions are valid (a summary of the terms).",
    templates: [
      { canal: "Instagram", etiqueta: "Post or story", utm: "instagram", texto: "This week I did «{title}» in 45 minutes with ActiveXRemote's 45 MIN CHALLENGES.\n\nIt's not an hours-long course: it's a short video that stops at every «Your turn» so you build as you go, with the templates and a checklist to finish it.\n\nIf you're curious, here it is (the first one is free with an account): {link}" },
      { canal: "LinkedIn", etiqueta: "Post", utm: "linkedin", texto: "A way of learning that's working for me: one concrete result in 45 minutes.\n\nActiveXRemote's 45 MIN CHALLENGES are {n} short workshops on business, growth, AI and remote work. Each one is a video with pauses so you build along, working files (spreadsheets with formulas, templates, prompts) and a final checklist.\n\nBuy them one by one from {price} or get them all with the monthly pass, no commitment. The first one is free.\n\n{link}" },
      { canal: "WhatsApp", etiqueta: "Message to a contact", utm: "whatsapp", texto: "Hey, this made me think of you: there's a 45-minute challenge that's exactly what you were telling me about, «{title}». You do it while watching and you end up with it done. Here's the link: {link}" },
      { canal: "Email / newsletter", etiqueta: "Newsletter block", utm: "newsletter", texto: "Subject: «{title}» in 45 minutes\n\nThis week I recommend something practical: ActiveXRemote's 45 MIN CHALLENGES.\n\nEach challenge is a 45-minute workshop with a concrete result. The video shows you every step and stops at each «Your turn» so you do it yourself. Working files and a checklist included.\n\n- {n} challenges on business, growth, AI and remote\n- One by one from {price}, yours forever\n- Or all of them with the pass for {pass}/month, no commitment\n- The first one is free with an account\n\nStart here: {link}" },
      { canal: "X / Threads", etiqueta: "Short post", utm: "x", texto: "Learn something and have it built in 45 minutes: «{title}».\n\nVideo with pauses to do it as you go + templates + checklist. The first one is free.\n\n{link}" },
      { canal: "YouTube / TikTok", etiqueta: "Video description", utm: "youtube", texto: "In this video I show how I did «{title}» with ActiveXRemote's 45 MIN CHALLENGES.\n\nLink to the challenge: {link}\n\n(Affiliate link: if you buy through it, I get a commission at no extra cost to you.)" },
    ] satisfies Plantilla[],
    disclosure: "If you post on social media, say it's an affiliate link (for example «affiliate link» or #ad). Advertising law and the platforms themselves require it.",
    sell: [
      ["Results, not theory", "Every challenge ends with something done: a published landing page, a business plan, a sales system, your first leads. That's what people want to buy."],
      ["Truly 45 minutes", "An 8–9 minute animated video that stops at each «Your turn» so you build along. It fits in an afternoon, not a quarter."],
      ["Everything needed to finish", "Working files (spreadsheets with formulas, web templates, frameworks and prompts), three tools per step with free plans, and a final checklist."],
      ["Low risk", "The first challenge is free with an account. Singles are a one-off payment and yours forever. The pass can be cancelled any time, no commitment."],
      ["An easy yes", "{price} for a single challenge. With the pass, {pass}/month for all {n} and every new one."],
    ] as [string, string][],
    objections: [
      ["«I don't have time»", "That's the point: it's 45 minutes and you finish with the result. No modules left pending."],
      ["«Not sure it's for me»", "Start with the free one: with an account they see it all, files included, no card."],
      ["«What if it doesn't help?»", "Buy one single before the pass. If they want more later, what they bought stays theirs."],
      ["«Do I need paid tools?»", "No. Every tool in each challenge has a free plan good enough to finish it."],
      ["«Is it another long course?»", "No: there are no hours of theory. Each challenge is a short workshop with a concrete deliverable."],
    ] as [string, string][],
    who: [
      ["People starting a business", "Validate an idea, price their services, write a business plan, launch a first landing page."],
      ["Freelancers and independent professionals", "Win clients on LinkedIn, automate sales, proposals and pricing."],
      ["Marketing and sales teams", "AI leads, Meta Ads campaigns, funnels and analytics."],
      ["Remote workers and those who want to be", "The remote and global operations challenges."],
    ] as [string, string][],
    tips: [
      "Link to the specific challenge you talk about, not just the catalogue: it converts better.",
      "Share what you built: a screenshot of your result is worth more than any copy.",
      "Tag each channel in «Links» and check which one brings clicks; repeat what works.",
      "The pass earns the most over time: {first} of the first month and {renewal} of every renewal for {months} months.",
      "Pin the link in your bio, your video descriptions and your email signature.",
    ],
    rules: [
      "Don't send spam or mass messages to people who didn't ask.",
      "Don't bid on the «ActiveXRemote» brand in ads or use it in confusing domains or profiles.",
      "Don't promise discounts, results or conditions we don't offer.",
      "Don't pose as ActiveXRemote: always speak in your own name.",
    ],
  },
};

export type KitCopy = (typeof kitCopy)["es"];
