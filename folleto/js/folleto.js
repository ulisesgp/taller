/* =====================================================================
   Folleto interactivo · Auram «Del molde a tu vela»
   - Computadora / proyector: tríptico en 3D que se abre, se voltea y se cierra.
   - Celular / pantallas angostas: un panel a la vez con vuelta de página.
   - Teclado (← →, Inicio, Fin), deslizamiento con el dedo y botones.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Configuración ---------- */
  var TALLER_URL = 'https://ulisesgp.github.io/taller/'; // destino del QR y del botón

  var STEPS_SHEET = [
    { id: 'portada', faces: ['portada'], view: 'closed', label: 'Portada' },
    { id: 'diagnostico', faces: ['diagnostico'], view: 'interior', label: 'Diagnóstico' },
    { id: 'fundamentacion', faces: ['fundamentacion'], view: 'interior', label: 'Fundamentación' },
    { id: 'propuesta', faces: ['propuesta'], view: 'interior', label: 'Propuesta y objetivo' },
    { id: 'estrategias', faces: ['estrategias'], view: 'interior', label: 'Estrategias' },
    { id: 'quienes', faces: ['quienes-a', 'quienes-b'], view: 'exterior', label: 'Quiénes somos' },
    { id: 'contraportada', faces: ['contraportada'], view: 'exterior', label: 'Contraportada' }
  ];
  var STEPS_PAGES = [
    { id: 'portada', faces: ['portada'], view: 'closed', label: 'Portada' },
    { id: 'diagnostico', faces: ['diagnostico'], view: 'interior', label: 'Diagnóstico' },
    { id: 'fundamentacion', faces: ['fundamentacion'], view: 'interior', label: 'Fundamentación' },
    { id: 'propuesta', faces: ['propuesta'], view: 'interior', label: 'Propuesta y objetivo' },
    { id: 'estrategias', faces: ['estrategias'], view: 'interior', label: 'Estrategias' },
    { id: 'quienes', faces: ['quienes-a'], view: 'exterior', label: 'Quiénes somos' },
    { id: 'valores', faces: ['quienes-b'], view: 'exterior', label: 'Visión y valores' },
    { id: 'contraportada', faces: ['contraportada'], view: 'exterior', label: 'Contraportada' }
  ];

  var FOLDED = { a0: '180deg', a1: '-180deg', a2: '180deg', z0: '2px', z1: '-2px', z2: '2px' };
  var FLAT = { a0: '0deg', a1: '0deg', a2: '0deg', z0: '0px', z1: '0px', z2: '0px' };

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var html = document.documentElement;
  var stage = $('#folleto');
  var sheet = $('#sheet');
  var faces = {};
  $$('.face').forEach(function (f) { faces[f.dataset.face] = f; });

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var sheetMQ = window.matchMedia('(min-width: 1180px) and (min-height: 600px)');
  function reduced() { return reduceMQ.matches; }

  var btnPrev = $('#btn-anterior');
  var btnNext = $('#btn-siguiente');
  var btnCara = $('#btn-cara');
  var btnCaraTxt = $('#btn-cara-texto');
  var btnCerrar = $('#btn-cerrar');
  var btnAbrir = $('#btn-abrir');
  var btnAbrirTxt = $('#btn-abrir-texto');
  var dotsList = $('#puntos-nav');
  var stepText = $('#paso-texto');

  var state = { mode: null, steps: STEPS_SHEET, index: 0, view: 'closed' };
  var showTimers = [];
  var pageAnims = [];

  html.classList.add('js');
  if (!reduced()) html.classList.add('anima');

  /* =====================================================================
     QR (generado aquí mismo, sin servicios externos)
     ===================================================================== */
  function buildQR() {
    var box = $('#qr');
    if (!box || !window.AuramQR) return;
    var qr = window.AuramQR.create(TALLER_URL, 'Q');
    var margin = 4;
    var n = qr.size + margin * 2;
    var c = n / 2;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + n + ' ' + n);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.innerHTML =
      '<rect width="' + n + '" height="' + n + '" fill="#FFFAF2"/>' +
      '<path fill="#2E1015" d="' + window.AuramQR.toSvgPath(qr, margin) + '"/>' +
      // Emblema central (el nivel de corrección Q permite cubrir esta zona)
      '<g shape-rendering="geometricPrecision">' +
      '<rect x="' + (c - 3.5) + '" y="' + (c - 3.5) + '" width="7" height="7" rx="1.6" fill="#FFFAF2"/>' +
      '<circle cx="' + c + '" cy="' + c + '" r="2.9" fill="#7E1F2B"/>' +
      '<path transform="translate(' + (c - 1.5) + ' ' + (c - 2.1) + ') scale(.125)" fill="#F0B24A" ' +
      'd="M12 0c5 5 8 10 8 18a8 8 0 0 1-16 0c0-4 2-7 4-9 0 3 1 5 3 6 1-5 0-10 1-15z"/>' +
      '</g>';
    box.appendChild(svg);
  }

  /* SVG de la portada dentro de la página (así la flama respeta «reducir movimiento») */
  function inlineSvgs() {
    if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.DOMParser) return;
    $$('img[data-svg-inline]').forEach(function (img) {
      var src = img.getAttribute('src');
      if (!/\.svg($|\?)/i.test(src)) return; // si la cambian por una foto, se queda como imagen
      fetch(src).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (text) {
        var doc = new DOMParser().parseFromString(text, 'image/svg+xml');
        var svg = doc.documentElement;
        if (!svg || svg.nodeName.toLowerCase() !== 'svg') return;
        svg = document.importNode(svg, true);
        svg.setAttribute('class', img.className);
        svg.setAttribute('role', 'img');
        svg.removeAttribute('aria-labelledby');
        svg.setAttribute('aria-label', img.getAttribute('alt') || '');
        var t = svg.querySelector('title'); if (t) t.remove();
        img.replaceWith(svg);
      }).catch(function () { /* se queda la imagen normal */ });
    });
  }

  /* =====================================================================
     Contadores (fundamentación)
     ===================================================================== */
  var counters = $$('.contador').map(function (el) {
    var dec = parseInt(el.dataset.decimales || '0', 10);
    var fmt = new Intl.NumberFormat('es-MX', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    var c = {
      el: el,
      target: parseFloat(el.dataset.valor),
      pre: el.dataset.prefijo || '',
      suf: el.dataset.sufijo || '',
      fmt: fmt,
      raf: 0
    };
    c.text = function (v) { return c.pre + c.fmt.format(v) + c.suf; };
    // Lectores de pantalla: leen el valor final, no los números en movimiento
    var sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = c.text(c.target);
    el.setAttribute('aria-hidden', 'true');
    el.parentNode.insertBefore(sr, el);
    return c;
  });

  function countersIn(face) { return counters.filter(function (c) { return face.contains(c.el); }); }

  function runCounters(face) {
    countersIn(face).forEach(function (c, i) {
      cancelAnimationFrame(c.raf);
      c.el.textContent = c.text(c.target);
      c.el.style.minWidth = '';
      if (reduced()) return;
      c.el.style.minWidth = c.el.getBoundingClientRect().width / parseFloat(getComputedStyle(c.el).fontSize) + 'em';
      var start = null, delay = i * 140, dur = 1500;
      c.el.textContent = c.text(0);
      function tick(t) {
        if (start === null) start = t + delay;
        var p = Math.min(1, Math.max(0, (t - start) / dur));
        var eased = 1 - Math.pow(1 - p, 3);
        c.el.textContent = c.text(c.target * eased);
        if (p < 1) c.raf = requestAnimationFrame(tick);
      }
      c.raf = requestAnimationFrame(tick);
    });
  }
  function resetCounters(face) {
    if (reduced()) return;
    countersIn(face).forEach(function (c) { cancelAnimationFrame(c.raf); c.el.textContent = c.text(0); });
  }

  /* =====================================================================
     Visibilidad de los paneles
     ===================================================================== */
  function onShown(face) {
    if (face.classList.contains('is-shown')) return;
    face.classList.add('is-shown');
    runCounters(face);
  }
  function onHidden(face) {
    if (!face.classList.contains('is-shown')) return;
    face.classList.remove('is-shown');
    resetCounters(face);
    closePops(face);
  }

  function visibleFaceIds() {
    var step = state.steps[state.index];
    if (state.mode === 'pages') return step.faces.slice();
    if (state.view === 'closed') return ['portada'];
    return Object.keys(faces).filter(function (id) {
      var isBack = faces[id].classList.contains('face--back');
      return state.view === 'exterior' ? isBack : !isBack;
    });
  }

  function syncFaces(showDelay) {
    showTimers.forEach(clearTimeout);
    showTimers = [];
    var visible = visibleFaceIds();
    var current = state.steps[state.index].faces;
    var active = document.activeElement;
    var lostFocus = false;

    Object.keys(faces).forEach(function (id) {
      var f = faces[id];
      var isVisible = visible.indexOf(id) !== -1;
      if (isVisible) {
        f.removeAttribute('inert');
        showTimers.push(setTimeout(function () { onShown(f); }, showDelay));
      } else {
        if (f.contains(active)) lostFocus = true;
        f.setAttribute('inert', '');
        onHidden(f);
      }
      f.classList.toggle('is-current', current.indexOf(id) !== -1 && state.view !== 'closed');
      f.classList.toggle('is-dimmed', isVisible && current.indexOf(id) === -1);
      f.classList.toggle('is-active', state.mode === 'pages' && isVisible);
    });

    if (lostFocus) focusCurrentHeading();
  }

  function focusCurrentHeading() {
    var f = faces[state.steps[state.index].faces[0]];
    var h = f && f.querySelector('h2');
    if (!h) { stage.focus({ preventScroll: true }); return; }
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }

  /* =====================================================================
     Modo tríptico 3D
     ===================================================================== */
  function setVars(obj) {
    Object.keys(obj).forEach(function (k) { sheet.style.setProperty('--' + k, obj[k]); });
  }

  // Devuelve cuánto tarda la transición (ms) para saber cuándo «se muestra» el panel
  function applyView(to, from, instant) {
    var d = { d0: '0s', d1: '0s', d2: '0s', 'd-sheet': '0s', 'd-tx': '0s', 'd-sombra': '0s' };
    var wait = 0;

    if (!instant && !reduced() && to !== from) {
      if (from === 'closed') {             // abrir: la portada se levanta y los pliegues se despliegan
        d = { d0: '0s', d1: '.24s', d2: '.48s', 'd-tx': '.1s', 'd-sombra': '.15s',
              'd-sheet': to === 'exterior' ? '1.2s' : '0s' };
        wait = to === 'exterior' ? 2150 : 1350;
      } else if (to === 'closed') {        // cerrar: se dobla por sus pliegues
        var base = from === 'exterior' ? 0.6 : 0;
        d = { d0: base + 's', d1: (base + 0.24) + 's', d2: (base + 0.48) + 's',
              'd-tx': (base + 0.3) + 's', 'd-sombra': (base + 0.4) + 's', 'd-sheet': '0s' };
        wait = (base + 1.4) * 1000;
      } else {                             // voltear la hoja (exterior ↔ interior)
        wait = 900;
      }
    }

    if (instant) sheet.classList.add('sin-transicion');
    setVars(d);
    setVars(to === 'closed' ? FOLDED : FLAT);
    sheet.style.setProperty('--tx', to === 'closed' ? 'calc(var(--pw) * -1.5)' : '0px');
    sheet.style.setProperty('--ry', to === 'exterior' ? '180deg' : '0deg');
    stage.style.setProperty('--sombra-x', to === 'closed' ? '.27' : '1');
    sheet.classList.toggle('is-open', to !== 'closed');
    sheet.dataset.view = to;
    if (instant) { void sheet.offsetWidth; sheet.classList.remove('sin-transicion'); }

    if (reduced() && !instant && to !== from) {
      stage.classList.add('is-fading');
      setTimeout(function () { stage.classList.remove('is-fading'); }, 30);
    }
    return wait;
  }

  /* =====================================================================
     Modo «un panel a la vez» (vuelta de página)
     ===================================================================== */
  function finishPageAnims() {
    pageAnims.forEach(function (a) { try { a.finish(); } catch (e) { /* nada */ } });
    pageAnims = [];
  }

  function turnPage(fromId, toId, dir) {
    finishPageAnims();
    var from = faces[fromId], to = faces[toId];
    if (!from || !to || from === to) return;
    var cleanup = function () {
      [from, to].forEach(function (f) { f.classList.remove('is-turning', 'is-turning-top'); });
    };
    from.classList.add('is-turning');
    to.classList.add('is-turning');

    if (reduced() || !from.animate) {
      if (to.animate) pageAnims.push(to.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }));
      cleanup();
      return;
    }

    var turned = [
      { transform: 'perspective(1800px) rotateY(0deg)', opacity: 1 },
      { transform: 'perspective(1800px) rotateY(-72deg)', opacity: 1, offset: 0.62 },
      { transform: 'perspective(1800px) rotateY(-100deg)', opacity: 0 }
    ];
    var under = [
      { transform: 'scale(.965)', opacity: 0.55 },
      { transform: 'scale(1)', opacity: 1 }
    ];
    var opts = { duration: 680, easing: 'cubic-bezier(.45,.05,.3,1)' };
    var a1, a2;
    if (dir > 0) {
      from.classList.add('is-turning-top');
      a1 = from.animate(turned, opts);
      a2 = to.animate(under, opts);
    } else {
      to.classList.add('is-turning-top');
      a1 = to.animate(turned.slice().reverse().map(function (k, i, arr) {
        var o = Object.assign({}, k); delete o.offset;
        if (i === 1) o.offset = 1 - 0.62;
        return o;
      }), opts);
      a2 = from.animate(under.slice().reverse(), opts);
    }
    pageAnims = [a1, a2];
    a1.onfinish = cleanup;
    // Respaldo: si el navegador pausa la animación (pestaña en segundo plano), se completa igual
    clearTimeout(turnPage.timer);
    turnPage.timer = setTimeout(finishPageAnims, opts.duration + 150);
  }

  /* =====================================================================
     Navegación
     ===================================================================== */
  function buildDots() {
    dotsList.innerHTML = '';
    state.steps.forEach(function (s, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'punto';
      b.setAttribute('aria-label', 'Ir a ' + s.label + ' (' + (i + 1) + ' de ' + state.steps.length + ')');
      b.addEventListener('click', function () { goTo(i); });
      li.appendChild(b);
      dotsList.appendChild(li);
    });
  }

  function setDisabled(btn, off) {
    btn.setAttribute('aria-disabled', off ? 'true' : 'false');
  }

  function updateControls() {
    var s = state.steps[state.index];
    var n = state.steps.length;
    $$('.punto', dotsList).forEach(function (b, i) {
      if (i === state.index) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    stepText.textContent = s.label + ' · ' + (state.index + 1) + ' de ' + n;
    setDisabled(btnPrev, state.index === 0);
    setDisabled(btnNext, state.index === n - 1);
    setDisabled(btnCerrar, state.view === 'closed');
    btnCaraTxt.textContent = state.view === 'exterior' ? 'Ver interior' : 'Ver exterior';
    btnCara.setAttribute('aria-label', state.view === 'exterior' ? 'Ver interior del folleto' : 'Ver exterior del folleto');
    btnAbrirTxt.textContent = state.view === 'closed' ? 'Abrir folleto' : 'Ver interior';
    html.dataset.vista = state.view;
    if (history.replaceState) history.replaceState(null, '', '#' + s.id);
  }

  function goTo(i, opts) {
    opts = opts || {};
    var n = state.steps.length;
    if (i < 0 || i >= n) return;
    if (i === state.index && !opts.force) return;
    var prevIndex = state.index;
    var prevStep = state.steps[prevIndex];
    var next = state.steps[i];
    var fromView = state.view;
    state.index = i;
    state.view = next.view;
    closePops();

    var wait = 0;
    if (state.mode === 'sheet') {
      wait = applyView(next.view, fromView, opts.instant);
    } else if (!opts.instant) {
      turnPage(prevStep.faces[0], next.faces[0], i > prevIndex ? 1 : -1);
      wait = reduced() ? 0 : 320;
    }
    syncFaces(opts.instant ? 0 : wait);
    updateControls();
  }

  function next() { goTo(state.index + 1); }
  function prev() { goTo(state.index - 1); }
  function firstIndex(view) {
    for (var i = 0; i < state.steps.length; i++) if (state.steps[i].view === view) return i;
    return 0;
  }
  function indexForFace(faceId) {
    for (var i = 0; i < state.steps.length; i++) if (state.steps[i].faces.indexOf(faceId) !== -1) return i;
    return 0;
  }
  function indexForHash(hash) {
    var id = (hash || '').replace('#', '');
    for (var i = 0; i < state.steps.length; i++) if (state.steps[i].id === id) return i;
    if (id === 'valores') return indexForFace('quienes-b');
    return 0;
  }

  function setMode(mode, keepFace) {
    if (mode === state.mode) return;
    finishPageAnims();
    var faceId = keepFace || (state.mode ? state.steps[state.index].faces[0] : null);
    state.mode = mode;
    state.steps = mode === 'sheet' ? STEPS_SHEET : STEPS_PAGES;
    html.classList.toggle('is-pages', mode === 'pages');
    html.classList.toggle('is-sheet', mode === 'sheet');
    buildDots();
    var idx = faceId ? indexForFace(faceId) : indexForHash(location.hash);
    state.index = idx;
    state.view = state.steps[idx].view;
    if (mode === 'sheet') applyView(state.view, state.view, true);
    Object.keys(faces).forEach(function (id) { onHidden(faces[id]); });
    syncFaces(150);
    updateControls();
  }

  /* =====================================================================
     Ventanitas (ISO 26000 y fuentes)
     ===================================================================== */
  function closePops(scope) {
    $$('[data-pop]', scope || document).forEach(function (btn) {
      var pop = document.getElementById(btn.dataset.pop);
      if (!pop || pop.hidden) return;
      var hadFocus = pop.contains(document.activeElement);
      pop.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (hadFocus) btn.focus();
    });
  }

  $$('[data-pop]').forEach(function (btn) {
    var pop = document.getElementById(btn.dataset.pop);
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = pop.hidden;
      closePops();
      if (open) { pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
    });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    var x = $('.pop__cerrar', pop);
    if (x) x.addEventListener('click', function () { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
  });
  document.addEventListener('click', function () { closePops(); });

  /* =====================================================================
     Tarjetas que se voltean y valores
     ===================================================================== */
  $$('.tarjeta__boton').forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });

  var valorTexto = $('#valor-texto');
  $$('.valor').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.valor').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var nombre = b.textContent.trim();
      valorTexto.innerHTML = '';
      var strong = document.createElement('strong');
      strong.textContent = nombre + ': ';
      valorTexto.appendChild(strong);
      valorTexto.appendChild(document.createTextNode(b.dataset.texto));
      valorTexto.classList.remove('is-new'); void valorTexto.offsetWidth; valorTexto.classList.add('is-new');
    });
  });

  /* =====================================================================
     Controles, teclado y gestos
     ===================================================================== */
  function guard(btn, fn) {
    btn.addEventListener('click', function () { if (btn.getAttribute('aria-disabled') !== 'true') fn(); });
  }
  guard(btnPrev, prev);
  guard(btnNext, next);
  guard(btnCerrar, function () { goTo(0); });
  btnCara.addEventListener('click', function () {
    goTo(state.view === 'exterior' ? firstIndex('interior') : firstIndex('exterior'));
  });
  btnAbrir.addEventListener('click', function () { goTo(firstIndex('interior')); });

  // En el tríptico, tocar un panel lo pone en foco
  Object.keys(faces).forEach(function (id) {
    faces[id].addEventListener('click', function () {
      if (state.mode !== 'sheet' || state.view === 'closed') return;
      var i = indexForFace(id);
      if (state.steps[i].view === state.view && i !== state.index) goTo(i);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector('dialog[open]')) return; // el asistente o la calculadora están abiertos
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': next(); e.preventDefault(); break;
      case 'ArrowLeft': case 'PageUp': prev(); e.preventDefault(); break;
      case 'Home': goTo(0); e.preventDefault(); break;
      case 'End': goTo(state.steps.length - 1); e.preventDefault(); break;
      case 'Escape': closePops(); break;
    }
  });

  // Deslizar con el dedo (izquierda = siguiente, derecha = anterior)
  var swipe = null, suppressClick = false;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    swipe = { x: e.clientX, y: e.clientY, t: Date.now() };
  });
  stage.addEventListener('pointerup', function (e) {
    if (!swipe) return;
    var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, dt = Date.now() - swipe.t;
    swipe = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4 && dt < 900) {
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 400);
      if (dx < 0) next(); else prev();
    }
  });
  stage.addEventListener('pointercancel', function () { swipe = null; });
  stage.addEventListener('click', function (e) {
    if (suppressClick) { e.stopPropagation(); e.preventDefault(); suppressClick = false; }
  }, true);

  // Pantalla completa (útil con proyector)
  var btnPantalla = $('#btn-pantalla');
  if (document.fullscreenEnabled && btnPantalla) {
    btnPantalla.hidden = false;
    btnPantalla.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(function () {});
    });
    document.addEventListener('fullscreenchange', function () {
      var on = !!document.fullscreenElement;
      btnPantalla.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa');
      var t = $('span', btnPantalla); if (t) t.textContent = on ? 'Salir de pantalla completa' : 'Pantalla completa';
    });
  }

  window.addEventListener('hashchange', function () {
    var i = indexForHash(location.hash);
    if (location.hash && i !== state.index) goTo(i);
  });

  function onMQ(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else mq.addListener(fn); }
  onMQ(sheetMQ, function () { setMode(sheetMQ.matches ? 'sheet' : 'pages'); });
  onMQ(reduceMQ, function () { html.classList.toggle('anima', !reduced()); });

  /* =====================================================================
     Fondo animado: copos de nieve, destellos, chispas de vela y aromas
     (lavanda, naranja y menta) que se mueven solos sobre la mesa.
     ===================================================================== */
  function buildAmbiente() {
    var capa = $('#ambiente');
    if (!capa) return;
    capa.innerHTML = '';
    if (reduced()) return;
    var poco = window.innerWidth < 720;
    var r = function (a, b) { return a + Math.random() * (b - a); };
    var tipos = [
      { clase: 'copo', icono: 'a-copo', n: poco ? 8 : 14, tam: [8, 16], dur: [14, 26], y: [-10, -5], o: [.3, .6] },
      { clase: 'destello', icono: 'a-destello', n: poco ? 7 : 12, tam: [6, 13], dur: [3, 6], y: [4, 92], o: [.5, .9] },
      { clase: 'chispa', icono: null, n: poco ? 5 : 9, tam: [4, 8], dur: [7, 12], y: [95, 105], o: [.6, 1] },
      { clase: 'aroma', icono: ['a-lavanda', 'a-naranja', 'a-menta'], n: poco ? 3 : 6, tam: [18, 28], dur: [22, 34], y: [102, 110], o: [.35, .55] }
    ];
    var frag = document.createDocumentFragment();
    tipos.forEach(function (t) {
      for (var i = 0; i < t.n; i++) {
        var el = document.createElement('span');
        el.className = 'amb amb--' + t.clase;
        var dur = r(t.dur[0], t.dur[1]);
        el.style.cssText =
          '--x:' + r(1, 97).toFixed(1) + '%;' +
          '--y:' + r(t.y[0], t.y[1]).toFixed(1) + '%;' +
          '--t:' + r(t.tam[0], t.tam[1]).toFixed(1) + 'px;' +
          '--d:' + dur.toFixed(1) + 's;' +
          '--delay:' + (-r(0, dur)).toFixed(1) + 's;' +
          '--sx:' + r(-40, 40).toFixed(0) + 'px;' +
          '--o:' + r(t.o[0], t.o[1]).toFixed(2) + ';';
        var icono = Array.isArray(t.icono) ? t.icono[i % t.icono.length] : t.icono;
        if (icono) el.innerHTML = '<svg focusable="false"><use href="#' + icono + '"/></svg>';
        frag.appendChild(el);
      }
    });
    capa.appendChild(frag);
  }

  /* ---------- Inicio ---------- */
  buildAmbiente();
  onMQ(reduceMQ, buildAmbiente);
  buildQR();
  inlineSvgs();
  counters.forEach(function (c) { if (!reduced()) c.el.textContent = c.text(0); });
  setMode(sheetMQ.matches ? 'sheet' : 'pages');

  // Para el asistente y la calculadora: ir a un panel desde fuera del folleto
  window.Folleto = {
    irA: function (faceId) { goTo(indexForFace(faceId)); },
    reducido: reduced
  };
})();
