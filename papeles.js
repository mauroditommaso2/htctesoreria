function toggleFirmaPersonalizada() {
  const sel = document.getElementById('pt-firma-select').value;
  const campoCustom = document.getElementById('pt-campo-firma-custom');
  campoCustom.classList.toggle('oculto', sel !== 'OTRO');
  actualizarResolucionCopres();
}

function limpiarResolucionCopres() {
  document.getElementById('pt-exp-num').value = '';
  document.getElementById('pt-importe').value = '';
  document.getElementById('pt-orden-copres').value = '4';
  document.getElementById('pt-orden-banco').value = '5';
  document.getElementById('pt-firma-select').value = 'EL SECRETARIO DE ADMINISTRACIÓN';
  document.getElementById('pt-firma-custom').value = '';
  document.getElementById('pt-campo-firma-custom').classList.add('oculto');
  actualizarResolucionCopres();
}

function actualizarResolucionCopres() {
  const anio = (document.getElementById('pt-anio').value || '2026').trim();
  const expNum = (document.getElementById('pt-exp-num').value || '').trim() || 'XXXXXXXX';
  const mes = document.getElementById('pt-mes').value;
  const resoFP = (document.getElementById('pt-reso-fp').value || '6').trim();
  const resoComb = (document.getElementById('pt-reso-comb').value || '9').trim();
  const ordenCopres = (document.getElementById('pt-orden-copres').value || '4').trim();
  const ordenBanco = (document.getElementById('pt-orden-banco').value || '5').trim();

  const selFirma = document.getElementById('pt-firma-select').value;
  const firmaCustom = (document.getElementById('pt-firma-custom').value || '').trim().toUpperCase();
  const firmante = selFirma === 'OTRO' ? (firmaCustom || 'EL FIRMANTESUBROGANTE') : selFirma;

  const rawMonto = parsearNumeroAR(document.getElementById('pt-importe').value);
  const tieneDatos = !isNaN(rawMonto) && rawMonto > 0;

  const mNum = tieneDatos
    ? rawMonto.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : 'XXXXX,XX';
  const mLetras = tieneDatos ? numeroALetrasConFraccion(rawMonto) : 'XXXXX CON XX/100';

  const textoMontoCompleto = `PESOS ${mLetras} ($ ${mNum})`;

  const resolucion = [
    `VISTO el expediente EX-${anio}-${expNum}-GDEBA-DACHTC por el cual tramita la rendición de gastos del Fondo de Anticipo de Combustible y Lubricantes por el consumo de combustible de los vehículos de este Organismo realizados en el mes de ${mes} y,`,
    '',
    'CONSIDERANDO:',
    '',
    `Que por Reso-${anio}-${resoFP}-GDEBA-HTC, se constituyó en el Honorable Tribunal de Cuentas el Fondo Permanente para el Ejercicio Económico ${anio} de conformidad con lo establecido en el Artículo 78 del Decreto N° 3260/2008, Reglamento de la Ley N° 13.767 y modificado por el Decreto N° 95/2018;`,
    '',
    `Que por Reso-${anio}-${resoComb}-GDEBA-HTC, se autorizó a la Dirección de Administración Contable a gestionar la constitución de un Fondo para la atención de Pago de Combustible;`,
    '',
    `Que la presente Rendición de Cuentas, se realiza por la suma de ${textoMontoCompleto} por el pago de gastos en combustible;`,
    '',
    `Que en el orden ${ordenCopres}, obra la documental respaldatoria de lo insumido, informado por el sistema Visa Copres, y en el orden ${ordenBanco} los movimientos bancarios por el periodo correspondiente;`,
    '',
    'Que la operatoria del Banco de la Provincia de Buenos Aires, posee un costo de comisión bancaria equivalente al dos por ciento (2%) del monto a transferir, según lo establecido en la cláusula 2° del Anexo I del Decreto N° 2918/2004;',
    '',
    'Que la presente medida se dicta en los términos de la Ley N° 13.767 y su Decreto Reglamentario N° 3260/2008, el Decreto N° 3150/2009;',
    '',
    'Por ello,',
    '',
    firmante,
    'DEL HONORABLE TRIBUNAL DE CUENTAS',
    'RESUELVE',
    '',
    `ARTÍCULO 1°: Aprobar la Rendición de Cuentas correspondiente al Fondo de Anticipo de Combustible y Lubricantes por el consumo de los vehículos de este Organismo en el mes de ${mes} por la suma de ${textoMontoCompleto}.`,
    '',
    `ARTÍCULO 2°: Autorizar a la Dirección de Administración Contable del Honorable Tribunal de Cuentas a gestionar la reposición del “Fondo para la atención de Pago de Combustible” por la suma de ${textoMontoCompleto}.`,
    '',
    'ARTÍCULO 3°: Registrar, comunicar, incorporar en el SINDMA y remitir a la Dirección de Administración Contable. Cumplido, archivar.'
  ].join('\n');

  document.getElementById('pt-texto-resolucion').value = resolucion;
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarResolucionCopres();
});
