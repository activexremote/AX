// Cómo se lee un subtítulo en voz alta.
//
// El subtítulo se queda como está; lo que se le manda a la voz se adapta para
// que siglas, marcas, comandos y cifras suenen como los diría una persona.
// Cambiar una regla cambia la huella de los clips afectados, y voz.mjs los rehace.

const LETRA = {
  A: "a", B: "be", C: "ce", D: "de", E: "e", F: "efe", G: "ge", H: "hache", I: "i", J: "jota", K: "ka", L: "ele", M: "eme",
  N: "ene", Ñ: "eñe", O: "o", P: "pe", Q: "cu", R: "erre", S: "ese", T: "te", U: "u", V: "uve", W: "uve doble", X: "equis",
  Y: "i griega", Z: "zeta",
};
const deletrea = (s) => [...s].map((c) => LETRA[c] ?? c).join(" ");
const cifras = (s) => [...s].map((c) => ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"][c]).join(" ");

// Siglas y mayúsculas que se leen como una palabra, tal cual.
const PALABRA = new Set(
  `IA API IVA NIF CIF RAKEZ SWIFT STAR CORE SEO CEO NISS PIN BOPA SEPA TAM SAM SOM CASS VIES EMEA ELSA ACRA AIMA MUP IRAS
   WISMO AMKA BAROS SEUR RETA TIE GET POST PUT PATCH REST HERR SKU DUE WEB LAB DIA DATO MIS DATOS ICE KORA BOE PAE INE ANNA
   ITIN IBAN IFICI VIP ZIP SIC TIC ISO SID SET ONE SKILL BAJA ALTA STOP CAFÉ TODOS LARGO NO AND OR NOT SI YA EORI NAP CASS
   SUMAR CONTAR CAMBIA BORRAR CIFRA LEADS BRISA AYUDA OFERTA GOV`.split(/\s+/),
);
const DICE = {
  AI: "ei ai", US: "iu es", UK: "iu kei", LTD: "límited", JSON: "yeison", README: "ridmi", YAML: "yamel", OK: "okey",
  DKIM: "de kim", DMARC: "dímarc", BUSCARV: "buscar uve", GOOGLEFINANCE: "google finance", IMPORTFEED: "import feed",
  CNAME: "ce neim", HMAC: "hache mac", SHA: "sha", PRO: "pro", UGE: "uge", MULTIPLO: "múltiplo", AADE: "aade", URL: "u erre ele",
  LTV: "ele te uve", CAC: "cac", TXT: "te equis te",
};

const EXT = {
  md: "eme de", js: "yei es", py: "pi uai", io: "i o", ai: "ei ai", ae: "a e", ee: "e e", uk: "iu kei", json: "yeison",
  fyi: "efe uai ai", html: "hache te eme ele", css: "ce ese ese", docx: "docx", gov: "gov",
};

const REGLAS = [
  [/^…\s*/, ""],
  // Marca y frases hechas
  [/\b45 MIN CHALLENGES\b/g, "challenges de cuarenta y cinco minutos"],
  [/\b45 MIN CHALLENGE\b/g, "challenge de cuarenta y cinco minutos"],
  [/\bEE\. ?UU\./g, "Estados Unidos"],
  [/\bRR\. ?HH\./g, "Recursos Humanos"],
  [/\bS\. ?L\./g, "ese ele"],
  [/\bTL;DR\b/g, "te ele de erre"],
  [/\bLtd\b/g, "límited"],
  [/\bOÜ\b/g, "o u"],
  [/\bResponde SI\b/g, "Responde sí"],
  [/\bigual a dm\b/g, "igual a de eme"],
  [/\bCl@ve\b/g, "Clave"],
  [/\bI\+D\b/g, "i más de"],
  [/\bAdvantage\+/g, "Advantage plus"],
  [/\bA\/B\b/g, "a be"],
  [/\bUX\/UI\b/g, "u equis, u i"],
  // Herramientas, modelos y términos con cifras
  [/\bn8n\b/g, "ene ocho ene"],
  [/\bGPTs\b/g, "ge pe tes"],
  [/\bgpt-(\d)(?:\.(\d))?-?/gi, (_, a, b) => `ge pe te ${a}${b ? ` punto ${b}` : ""} `],
  [/\bF5Bot\b/g, "Efe cinco Bot"],
  [/\b360dialog\b/g, "trescientos sesenta dialog"],
  [/\bB2B\b/g, "be dos be"],
  [/\bA2P\b/g, "a dos pe"],
  [/\b10DLC\b/g, "diez de ele ce"],
  [/\bOAuth2\b/g, "o auz dos"],
  [/\bIPv(\d)\b/g, "i pe versión $1"],
  [/\bDigiDoc4\b/g, "DigiDoc cuatro"],
  [/\bmd5\b/gi, "eme de cinco"],
  [/\bsha256\b/gi, "sha doscientos cincuenta y seis"],
  [/\bbase64\b/gi, "base sesenta y cuatro"],
  [/\bW-(\d)\b/g, "uve doble $1"],
  [/\bALB-10482\b/g, "a ele be, uno cero cuatro ocho dos"],
  [/\b(5472|131047|21610|10482|0187)\b/g, (_, n) => cifras(n)],
  [/\b1120\b/g, "once veinte"],
  // Cifras
  [/\b22\/78\b/g, "22 partido por 78"],
  [/\b6\/7\b/g, "seis séptimos"],
  [/(\d)\.(?=\d{3}(?!\d))/g, "$1"],
  [/(?<![\d.,])0(\d\d)\b(?![,.]\d)/g, (m) => (m === "000" ? "cero cero cero" : `cero ${Number(m)}`)],
  [/\b(\d),(0\d+)\b/g, (_, a, d) => `${a} coma ${/^0+$/.test(d) ? "cero" : cifras(d)}`],
  [/\b4:5\b/g, "cuatro cinco"],
  [/\b9:16\b/g, "nueve dieciséis"],
  [/\b10:30\b/g, "diez treinta"],
  [/\b(\d{1,2}):(\d\d)\b/g, "$1 y $2"],
  [/\b(\d+)\.(\d+)\b/g, "$1 punto $2"],
  [/\b30-60-90\b/g, "treinta, sesenta, noventa"],
  [/(\d)\/(\d)/g, "$1 barra $2"],
  [/\s?%/g, " por ciento"],
  [/\s?€/g, " euros"],
  [/\+(\d)/g, "más $1"],
  // Funciones de hoja de cálculo, dominios, rutas y comandos
  [/\b([A-Z]{3,})\.([A-Z]{2,})\b/g, "$1 $2"],
  [/\.(md|js|py|io|ai|ae|ee|uk|json|fyi|html|css|docx|gov)\b/gi, (_, e) => ` punto ${EXT[e.toLowerCase()]}`],
  [/([A-Za-z0-9])\.(?=[A-Za-z]{2,})/g, "$1 punto "],
  [/\/(?=\s|$|[.,;:])/g, ""],
  [/(^|\s)\/(?=\w)/g, "$1barra "],
  [/(\w)\/(?=\w)/g, "$1 barra "],
  [/(^|[\s«])#(?=\w)/g, "$1almohadilla "],
  [/([a-z])(?:_id|Id)\b/g, "$1 i de"],
  [/_/g, " "],
  [/\b(encode|my)(?=[A-Z]{2})/g, "$1 "],
  // Identificadores tipo getWebhookInfo
  [/\b[a-z]+(?:[A-Z][a-z]+)+\b/g, (m) => m.replace(/([a-z])([A-Z])/g, "$1 $2")],
  // Signos
  [/(\p{Lu}\p{L}+)–(?=\p{Lu})/gu, (m, a, i, t) => (t[i + m.length] === "I" ? `${a} e ` : `${a} y `)],
  [/\s[·→]\s/g, ", "],
  // Siglas: palabra, lectura propia o letra a letra. Con cifra detrás (GA4, SS-4), la cifra aparte.
  [/(?<![\p{L}\d])([A-ZÁÉÍÓÚÑ]{2,})(?:-?(\d+))?(?![\p{L}\d])/gu, (_, s, n) => {
    const base = DICE[s] ?? (PALABRA.has(s) ? (s.length > 4 ? s.toLowerCase() : s) : s.length > 5 && /[AEIOUÁÉÍÓÚ]/.test(s) ? s.toLowerCase() : deletrea(s));
    return n ? `${base} ${n}` : base;
  }],
  [/\b5([ABC])\b/g, (_, l) => `cinco ${LETRA[l]}`],
  [/\s{2,}/g, " "],
];

export const lectura = (t) => REGLAS.reduce((s, [re, by]) => s.replace(re, by), t).trim();
