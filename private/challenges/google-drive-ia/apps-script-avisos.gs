/**
 * Gestor documental con IA · alternativa con Google Apps Script (45 MIN CHALLENGE · ActiveXRemote)
 * Caso de EJEMPLO inventado: Gestoría Albada.
 *
 * Qué hace (sin n8n y gratis con tu cuenta de Google):
 *   1. enviarAvisos(): lee la pestaña Indice y manda por correo los límites de preaviso y vencimientos
 *      de los próximos 90 días. Lunes: todo. Otros días: sólo lo urgente (≤ 15 días) o los hitos 90/60/30.
 *   2. textoConOcr(fileId): convierte un PDF escaneado en texto con el OCR de Drive (para probar).
 *
 * Instalación:
 *   - Abre la hoja del panel › Extensiones › Apps Script › pega este archivo › Guardar.
 *   - Cambia PARA por tu correo y ejecuta instalarDisparador() una vez (pide permisos: revisa que sean tuyos).
 *   - Para textoConOcr: Servicios (+) › Drive API › v3 › Añadir.
 * Cuotas: Apps Script tiene límites diarios de correos y de tiempo de ejecución. Consulta los tuyos en
 * developers.google.com/apps-script/guides/services/quotas
 */

const PARA = 'avisos@tu-dominio.es';
const HORIZONTE = 90;
const HITOS = [90, 60, 30];
const URGENTE = 15;

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Gestor documental')
    .addItem('Enviar avisos ahora', 'enviarAvisosForzado')
    .addToUi();
}

function instalarDisparador() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'enviarAvisos')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('enviarAvisos').timeBased().everyDays(1).atHour(8).create();
}

function enviarAvisosForzado() { enviarAvisos(true); }

function enviarAvisos(forzar) {
  const hoja = SpreadsheetApp.getActive().getSheetByName('Indice');
  const valores = hoja.getDataRange().getValues();
  const cab = valores.shift();
  const col = (n) => cab.indexOf(n);
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dias = (d) => Math.round((d - hoy) / 86400000);
  const avisos = [];
  valores.forEach((f) => {
    if (!f[col('ID Drive')] || f[col('Duplicado de')]) return;
    const lim = f[col('Límite preaviso')], fin = f[col('Fecha fin')];
    if (lim instanceof Date && dias(lim) >= 0 && dias(lim) <= HORIZONTE)
      avisos.push({ d: dias(lim), que: 'Límite para avisar de que no renuevas', fecha: lim, f });
    if (fin instanceof Date && dias(fin) >= 0 && dias(fin) <= HORIZONTE)
      avisos.push({ d: dias(fin), que: f[col('Tipo')] === 'presupuesto' ? 'Caduca el presupuesto' : 'Vence', fecha: fin, f });
  });
  if (!avisos.length) return;
  const lunes = hoy.getDay() === 1;
  const hito = avisos.some((a) => a.d <= URGENTE || HITOS.indexOf(a.d) >= 0);
  if (!forzar && !lunes && !hito) return;
  avisos.sort((a, b) => a.d - b.d);
  const tz = Session.getScriptTimeZone();
  const filas = avisos.map((a) =>
    '<tr><td style="padding:6px 10px;font-weight:700;color:' + (a.d <= URGENTE ? '#b3261e' : '#333') + '">' + a.d + ' días</td>' +
    '<td style="padding:6px 10px">' + a.que + '<br><small>' + Utilities.formatDate(a.fecha, tz, 'dd/MM/yyyy') + '</small></td>' +
    '<td style="padding:6px 10px"><a href="' + a.f[col('Enlace')] + '">' + a.f[col('Nombre nuevo')] + '</a></td></tr>').join('');
  const urgentes = avisos.filter((a) => a.d <= URGENTE).length;
  MailApp.sendEmail({
    to: PARA,
    subject: 'Vencimientos: ' + avisos.length + ' avisos' + (urgentes ? ', ' + urgentes + ' urgentes' : ''),
    htmlBody: '<p>Lo que vence en los próximos ' + HORIZONTE + ' días:</p><table style="border-collapse:collapse;font-family:Arial">' + filas +
      '</table><p style="color:#666;font-size:12px">Comprueba el documento antes de actuar.</p>',
  });
}

/** OCR de Drive: copia el PDF como Google Doc (con OCR), lee el texto y borra la copia. */
function textoConOcr(fileId) {
  const copia = Drive.Files.copy({ name: 'OCR_tmp', mimeType: MimeType.GOOGLE_DOCS }, fileId, { ocrLanguage: 'es' });
  try {
    return DocumentApp.openById(copia.id).getBody().getText();
  } finally {
    Drive.Files.remove(copia.id);
  }
}
