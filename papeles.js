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
  const firmante = selFirma === 'OTRO' ? (firmaCustom || 'EL FIRMANTE SUBROGANTE') : selFirma;

  const rawMonto = parsearNumeroAR(document.getElementById('pt-importe').value);
  const tieneDatos = !isNaN(rawMonto) && rawMonto > 0;

  const mNum = tieneDatos
    ? rawMonto.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : 'XXXXX,XX';
  const mLetras = tieneDatos ? numeroALetrasConFraccion(rawMonto) : 'XXXXX CON XX/100';

  const textoMontoCompleto = `PESOS ${mLetras} ($ ${mNum})`;
  const estiloJust = 'margin: 0 0 10pt 0; text-align: justify; line-height: 1.5; font-family: Calibri, sans-serif; font-size: 11pt;';
  const estiloCentro = 'margin: 0 0 4pt 0; text-align: center; line-height: 1.5; font-family: Calibri, sans-serif; font-size: 11pt;';

  const htmlResolucion = `
    <p align="justify" style="${estiloJust}"><strong>VISTO</strong> el expediente EX-${anio}-${expNum}-GDEBA-DACHTC por el cual tramita la rendición de gastos del Fondo de Anticipo de Combustible y Lubricantes por el consumo de combustible de los vehículos de este Organismo realizados en el mes de ${mes} y,</p>
    <p align="justify" style="${estiloJust}"><strong>CONSIDERANDO:</strong></p>
    <p align="justify" style="${estiloJust}">Que por Reso-${anio}-${resoFP}-GDEBA-HTC, se constituyó en el Honorable Tribunal de Cuentas el Fondo Permanente para el Ejercicio Económico ${anio} de conformidad con lo establecido en el Artículo 78 del Decreto N° 3260/2008, Reglamento de la Ley N° 13.767 y modificado por el Decreto N° 95/2018;</p>
    <p align="justify" style="${estiloJust}">Que por Reso-${anio}-${resoComb}-GDEBA-HTC, se autorizó a la Dirección de Administración Contable a gestionar la constitución de un Fondo para la atención de Pago de Combustible;</p>
    <p align="justify" style="${estiloJust}">Que la presente Rendición de Cuentas, se realiza por la suma de ${textoMontoCompleto} por el pago de gastos en combustible;</p>
    <p align="justify" style="${estiloJust}">Que en el orden ${ordenCopres}, obra la documental respaldatoria de lo insumido, informado por el sistema Visa Copres, y en el orden ${ordenBanco} los movimientos bancarios por el periodo correspondiente;</p>
    <p align="justify" style="${estiloJust}">Que la operatoria del Banco de la Provincia de Buenos Aires, posee un costo de comisión bancaria equivalente al dos por ciento (2%) del monto a transferir, según lo establecido en la cláusula 2° del Anexo I del Decreto N° 2918/2004;</p>
    <p align="justify" style="${estiloJust}">Que la presente medida se dicta en los términos de la Ley N° 13.767 y su Decreto Reglamentario N° 3260/2008, el Decreto N° 3150/2009;</p>
    <p align="justify" style="${estiloJust}">Por ello,</p>
    <p align="center" style="${estiloCentro} margin-top: 14pt;"><strong>${firmante}</strong></p>
    <p align="center" style="${estiloCentro}"><strong>DEL HONORABLE TRIBUNAL DE CUENTAS</strong></p>
    <p align="center" style="${estiloCentro} margin-bottom: 14pt;"><strong>RESUELVE</strong></p>
    <p align="justify" style="${estiloJust}"><strong>ARTÍCULO 1°:</strong> Aprobar la Rendición de Cuentas correspondiente al Fondo de Anticipo de Combustible y Lubricantes por el consumo de los vehículos de este Organismo en el mes de ${mes} por la suma de ${textoMontoCompleto}.</p>
    <p align="justify" style="${estiloJust}"><strong>ARTÍCULO 2°:</strong> Autorizar a la Dirección de Administración Contable del Honorable Tribunal de Cuentas a gestionar la reposición del “Fondo para la atención de Pago de Combustible” por la suma de ${textoMontoCompleto}.</p>
    <p align="justify" style="margin: 0; text-align: justify; line-height: 1.5; font-family: Calibri, sans-serif; font-size: 11pt;"><strong>ARTÍCULO 3°:</strong> Registrar, comunicar, incorporar en el SINDMA y remitir a la Dirección de Administración Contable. Cumplido, archivar.</p>
  `;

  const contenedor = document.getElementById('pt-texto-resolucion');
  if (contenedor) {
    contenedor.innerHTML = htmlResolucion;
  }
}
async function copiarResolucionConFormato(btn) {
  const contenedor = document.getElementById('pt-texto-resolucion');
  if (!contenedor) return;

  const html = contenedor.innerHTML;
  const textoPlano = contenedor.innerText;

  try {
    const item = new ClipboardItem({
      'text/html': new Blob([html], { type: 'text/html' }),
      'text/plain': new Blob([textoPlano], { type: 'text/plain' })
    });
    await navigator.clipboard.write([item]);
  } catch (err) {
    const rango = document.createRange();
    rango.selectNodeContents(contenedor);
    const seleccion = window.getSelection();
    seleccion.removeAllRanges();
    seleccion.addRange(rango);
    document.execCommand('copy');
    seleccion.removeAllRanges();
  }

  const textoOriginal = btn.textContent;
  btn.textContent = '¡Resolución copiada con formato!';
  btn.classList.add('copiado');
  setTimeout(() => {
    btn.textContent = textoOriginal;
    btn.classList.remove('copiado');
  }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarResolucionCopres();
});
