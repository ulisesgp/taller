/* =====================================================================
   Calculadora «¿Cuánto gano con mi vela?» (Estrategia III)
   Suma los materiales, reparte el costo entre las velas que salieron
   y sugiere un precio de venta con el porcentaje de ganancia elegido.
   ===================================================================== */
(function () {
  'use strict';

  var dlg = document.getElementById('dlg-calc');
  if (!dlg) return;
  var form = document.getElementById('calc-form');
  var res = document.getElementById('calc-res');
  var anuncio = document.getElementById('calc-anuncio');
  var aviso = document.getElementById('calc-aviso');
  var margen = document.getElementById('c-margen');
  var oMargen = document.getElementById('o-margen');

  var MATERIALES = [
    { id: 'cera', nombre: 'Cera' },
    { id: 'mecha', nombre: 'Mechas' },
    { id: 'esencia', nombre: 'Esencias' },
    { id: 'molde', nombre: 'Moldes', opcional: true },
    { id: 'otros', nombre: 'Otros', opcional: true }
  ];
  // Valores de ejemplo: ficticios, solo para mostrar cómo funciona
  var EJEMPLO = { cera: 150, mecha: 30, esencia: 60, molde: 0, otros: 20, velas: 10, margen: 50 };

  var pesos = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var tocado = {};
  var timerAnuncio = 0;

  function campo(id) { return document.getElementById('c-' + id); }

  function leer() {
    var datos = { errores: {}, total: 0, completos: true };
    MATERIALES.forEach(function (m) {
      var el = campo(m.id);
      var txt = el.value.trim();
      if (txt === '') {
        if (!m.opcional) datos.completos = false;
        datos[m.id] = 0;
        return;
      }
      var v = Number(txt);
      if (!isFinite(v) || el.validity.badInput) datos.errores[m.id] = 'Escribe solo números.';
      else if (v < 0) datos.errores[m.id] = 'No puede ser negativo.';
      else { datos[m.id] = v; datos.total += v; }
    });
    var velasTxt = campo('velas').value.trim();
    var velas = Number(velasTxt);
    if (velasTxt === '') datos.completos = false;
    else if (!Number.isInteger(velas) || velas < 1) datos.errores.velas = 'Escribe un número entero mayor que 0.';
    else datos.velas = velas;
    datos.margen = Number(margen.value);
    return datos;
  }

  function mostrarErrores(errores) {
    MATERIALES.map(function (m) { return m.id; }).concat('velas').forEach(function (id) {
      var el = campo(id);
      var p = document.getElementById('e-' + id);
      var msg = tocado[id] ? (errores[id] || '') : '';
      p.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    });
  }

  function fila(etiqueta, valor, clase) {
    return '<div class="calc__fila ' + (clase || '') + '"><dt>' + etiqueta + '</dt><dd>' + valor + '</dd></div>';
  }

  function calcular() {
    oMargen.textContent = margen.value + ' %';
    var d = leer();
    mostrarErrores(d.errores);
    var hayError = Object.keys(d.errores).length > 0;

    if (hayError || !d.completos || !d.velas) {
      res.innerHTML =
        '<div class="calc__vacio">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-calc"/></svg>' +
        '<p>' + (hayError ? 'Revisa los datos marcados en rojo.' :
          'Escribe el costo de la cera, las mechas y las esencias, y cuántas velas salieron. Aquí verás tu precio sugerido.') + '</p>' +
        '<button class="btn btn--suave" type="button" data-ejemplo>Probar con un ejemplo</button>' +
        '</div>';
      programarAnuncio('');
      return;
    }

    var costoVela = d.total / d.velas;
    var precio = costoVela * (1 + d.margen / 100);
    var redondo = Math.ceil(precio / 5) * 5;           // precio fácil de cobrar (múltiplo de $5)
    var ganVela = redondo - costoVela;
    var ganTotal = ganVela * d.velas;
    var pCosto = redondo > 0 ? Math.max(4, Math.min(100, costoVela / redondo * 100)) : 100;

    res.innerHTML =
      '<div class="calc__precio">' +
        '<p class="calc__precio-etq">Precio sugerido por vela</p>' +
        '<p class="calc__precio-num">' + pesos.format(redondo) + '</p>' +
        '<p class="calc__precio-nota">Redondeado a múltiplo de $5 (exacto: ' + pesos.format(precio) + ')</p>' +
      '</div>' +
      '<div class="calc__barra" role="img" aria-label="De cada vela, ' + pesos.format(costoVela) + ' cubren el costo y ' + pesos.format(ganVela) + ' son ganancia.">' +
        '<span class="calc__barra-costo" style="width:' + pCosto.toFixed(1) + '%"></span>' +
        '<span class="calc__barra-gan" style="width:' + (100 - pCosto).toFixed(1) + '%"></span>' +
      '</div>' +
      '<ul class="calc__leyenda" aria-hidden="true">' +
        '<li><span class="calc__punto calc__punto--costo"></span>Costo</li>' +
        '<li><span class="calc__punto calc__punto--gan"></span>Ganancia</li>' +
      '</ul>' +
      '<dl class="calc__tabla">' +
        fila('Costo total de materiales', pesos.format(d.total)) +
        fila('Costo por vela', pesos.format(costoVela)) +
        fila('Ganancia por vela', pesos.format(ganVela), 'calc__fila--gan') +
        fila('Ganancia si vendes las ' + d.velas + ' velas', pesos.format(ganTotal), 'calc__fila--total') +
      '</dl>' +
      '<p class="calc__consejo"><svg class="icon" aria-hidden="true"><use href="#i-bulb"/></svg>' +
        '<span>Compara tu precio con velas parecidas y promociona tus velas en redes sociales con herramientas digitales gratuitas para conseguir tus primeros clientes.</span></p>';

    programarAnuncio('Precio sugerido por vela: ' + pesos.format(redondo) + '. Ganancia por vela: ' + pesos.format(ganVela) + '.');
  }

  // El lector de pantalla escucha el resultado cuando la persona deja de escribir
  function programarAnuncio(texto) {
    clearTimeout(timerAnuncio);
    timerAnuncio = setTimeout(function () { anuncio.textContent = texto; }, 700);
  }

  function usarEjemplo() {
    Object.keys(EJEMPLO).forEach(function (k) {
      var el = k === 'margen' ? margen : campo(k);
      el.value = EJEMPLO[k];
      tocado[k] = true;
    });
    aviso.hidden = false;
    calcular();
    // En pantallas angostas el resultado queda abajo: lo mostramos
    if (window.innerWidth <= 900) {
      var cuerpo = dlg.querySelector('.calc__cuerpo');
      var destino = res.parentNode;
      var antes = cuerpo.scrollTop;
      destino.scrollIntoView({ behavior: window.Folleto && window.Folleto.reducido() ? 'auto' : 'smooth', block: 'start' });
      // Respaldo: si el navegador no hizo el desplazamiento suave, salta directo
      setTimeout(function () {
        if (cuerpo.scrollTop === antes) destino.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 700);
    }
  }

  form.addEventListener('input', function (e) {
    if (e.target.name && e.target.name !== 'margen') { tocado[e.target.name] = true; aviso.hidden = true; }
    calcular();
  });
  form.addEventListener('reset', function () {
    tocado = {};
    aviso.hidden = true;
    setTimeout(calcular, 0);
  });
  document.getElementById('calc-ejemplo').addEventListener('click', usarEjemplo);
  res.addEventListener('click', function (e) {
    if (e.target.closest('[data-ejemplo]')) usarEjemplo();
  });

  function abrir() {
    var abierto = document.querySelector('dialog[open]');
    if (abierto && abierto !== dlg) abierto.close();
    if (!dlg.open) dlg.showModal();
    calcular();
    if (window.matchMedia('(pointer: fine)').matches) campo('cera').focus();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-abrir-calc]')) { e.stopPropagation(); abrir(); }
  });
  dlg.querySelector('[data-cerrar]').addEventListener('click', function () { dlg.close(); });
  // Cerrar al tocar fuera de la ventana
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  calcular();
  window.Calculadora = { abrir: abrir };
})();
