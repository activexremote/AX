/**
 * Recordatorios de seguimiento · CRM de candidaturas
 * 45 MIN CHALLENGE · ActiveXRemote · Remote Professional
 *
 * Qué hace: cada mañana lee la pestaña «Candidaturas» y te envía UN correo con
 * las candidaturas cuya Alerta es «Vencido» u «Hoy» (columna U de la hoja),
 * con la acción, la fecha y el enlace a la oferta. Si no hay nada, no escribe.
 *
 * Cómo se instala (5 minutos):
 *  1. Abre tu hoja en Google Sheets (no en Excel) › Extensiones › Apps Script.
 *  2. Borra lo que haya en Código.gs y pega este archivo entero. Guarda (icono del disquete).
 *  3. Arriba, en el desplegable de funciones, elige «crearDisparador» y pulsa Ejecutar.
 *  4. Google te pide permiso: Revisar permisos › tu cuenta › Configuración avanzada ›
 *     Ir a (nombre del proyecto) › Permitir. Es tu propio script sobre tu propia hoja.
 *  5. Para probarlo ya: elige «enviarResumen» y pulsa Ejecutar. Mira tu bandeja de entrada.
 *
 * Para pararlo: Apps Script › Activadores (icono del reloj) › borra el activador.
 * Usa sólo tu cuenta: no envía nada a nadie más que a ti.
 */

const HOJA = 'Candidaturas';
const FILA_CABECERA = 4;
const HORA = 8; // entre las 8 y las 9 de la mañana, en la zona horaria del proyecto

function crearDisparador() {
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'enviarResumen'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('enviarResumen').timeBased().everyDays(1).atHour(HORA).create();
}

function enviarResumen() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(HOJA);
  if (!hoja) throw new Error('No encuentro la pestaña ' + HOJA);
  const datos = hoja.getDataRange().getDisplayValues();
  const cab = datos[FILA_CABECERA - 1];
  const col = function (nombre) {
    const i = cab.indexOf(nombre);
    if (i < 0) throw new Error('Falta la columna «' + nombre + '»');
    return i;
  };
  const c = {
    empresa: col('Empresa'), puesto: col('Puesto'), enlace: col('Enlace a la oferta'),
    canal: col('Canal'), accion: col('Próxima acción'), fecha: col('Fecha próxima'), alerta: col('Alerta'),
  };
  const filas = datos.slice(FILA_CABECERA).filter(function (f) {
    return f[c.empresa] && (f[c.alerta] === 'Vencido' || f[c.alerta] === 'Hoy');
  });
  if (filas.length === 0) return;

  filas.sort(function (a, b) { return a[c.alerta] === b[c.alerta] ? 0 : a[c.alerta] === 'Vencido' ? -1 : 1; });
  const vencidas = filas.filter(function (f) { return f[c.alerta] === 'Vencido'; }).length;
  const asunto = 'Candidaturas: ' + filas.length + ' acciones hoy' + (vencidas ? ' (' + vencidas + ' vencidas)' : '');
  const lineas = filas.map(function (f) {
    return '• [' + f[c.alerta] + '] ' + f[c.empresa] + ' · ' + f[c.puesto] + ' — ' + f[c.accion] +
      ' (' + f[c.fecha] + ', ' + f[c.canal] + ')' + (f[c.enlace] ? '\n  ' + f[c.enlace] : '');
  });
  const cuerpo = 'Esto toca hoy:\n\n' + lineas.join('\n') +
    '\n\nCuando envíes un seguimiento, suma 1 en «Seg. hechos».\nHoja: ' + libro.getUrl();
  MailApp.sendEmail(Session.getActiveUser().getEmail(), asunto, cuerpo);
}
