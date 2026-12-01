/* =====================================================================
   Vela · asistente programado de Auram
   No usa inteligencia artificial: reconoce palabras clave de la pregunta
   y responde SOLO con los datos del folleto (así nunca inventa nada).
   Para agregar o cambiar respuestas, edita la lista TEMAS de abajo.
   ===================================================================== */
(function () {
  'use strict';

  var dlg = document.getElementById('dlg-vela');
  if (!dlg) return;

  var IG = 'https://www.instagram.com/auram_.oficial/';
  var TALLER = 'https://ulisesgp.github.io/taller/';

  /* ---------------------------------------------------------------
     Temas que Vela conoce.
     - claves: palabras o frases que activan el tema (sin acentos).
     - texto: párrafos de la respuesta.  lista: viñetas (opcional).
     - acciones: botones (ir a un panel, abrir enlace o calculadora).
     - sug: preguntas sugeridas después de responder.
     --------------------------------------------------------------- */
  var TEMAS = [
    { id: 'saludo', claves: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que tal', 'que onda', 'saludos'],
      texto: ['¡Hola! Soy Vela, la asistente de Auram. Te ayudo con dudas sobre el taller «Del molde a tu vela» y sobre nuestra propuesta. ¿Qué te gustaría saber?'] },

    { id: 'gracias', claves: ['gracias', 'muchas gracias', 'genial', 'excelente', 'perfecto', 'muy bien'],
      texto: ['¡Con gusto! Si tienes otra duda, aquí estoy.'] },

    { id: 'adios', claves: ['adios', 'bye', 'hasta luego', 'nos vemos', 'chao'],
      texto: ['¡Hasta pronto! Gracias por leer nuestro folleto.'] },

    { id: 'taller', generico: true, claves: ['taller', 'curso', 'de que trata', 'que es el taller', 'del molde', 'clase', 'clases', 'aprender', 'aprendo', 'que se aprende', 'ensenan'],
      texto: ['«Del molde a tu vela» es un taller gratuito y en línea.',
              'Aprendes a hacer velas aromáticas desde casa, con poca inversión, sin gastar en traslados y a tu propio ritmo, usando cera, mecha, esencias y moldes caseros o reutilizables.',
              'La idea es que te sirva como base para iniciar un pequeño emprendimiento.'],
      acciones: [{ ir: 'propuesta', texto: 'Ver la propuesta' }],
      sug: ['¿Cuánto cuesta?', '¿Cuándo es?', '¿Qué materiales necesito?'] },

    { id: 'costo', claves: ['cuanto cuesta', 'cuesta', 'costo del taller', 'gratis', 'gratuito', 'pagar', 'pago', 'cobran', 'precio del taller', 'tiene costo', 'es gratis'],
      texto: ['¡Es gratuito! No pagas por inscribirte ni por tomar el taller.',
              'Solo necesitas tus materiales: cera, mecha, esencias y moldes caseros o reutilizables.'],
      sug: ['¿Cómo me inscribo?', '¿Qué materiales necesito?'] },

    { id: 'fecha', claves: ['cuando', 'fecha', 'dia', 'dias', 'diciembre', 'semana', 'empieza', 'inicia', 'horario', 'hora', 'sesiones'],
      texto: ['El taller será durante la tercera semana de diciembre de 2026.',
              'Al inscribirte recibirás con anticipación el acceso a las sesiones.'],
      sug: ['¿Cómo me inscribo?', '¿Es en línea?'] },

    { id: 'lugar', claves: ['donde', 'lugar', 'presencial', 'en linea', 'online', 'virtual', 'desde casa', 'internet', 'ir a algun lado'],
      texto: ['Es en línea: lo tomas desde casa, sin gastar en traslados y a tu propio ritmo.'],
      sug: ['¿Cuándo es?', '¿Qué materiales necesito?'] },

    { id: 'paraquien', claves: ['para quien', 'quien puede', 'puedo participar', 'puedo entrar', 'dirigido', 'requisito', 'requisitos', 'edad', 'cupo', 'lugares', 'cuantas personas', 'cuantos participantes'],
      texto: ['Buscamos capacitar a 15 personas de nuestra comunidad, con especial enfoque en quienes no tienen empleo o no cuentan con un oficio.'],
      acciones: [{ ir: 'propuesta', texto: 'Ver el objetivo' }],
      sug: ['¿Cómo me inscribo?', '¿Cuánto cuesta?'] },

    { id: 'inscripcion', claves: ['inscrib', 'inscripcion', 'registr', 'apunt', 'formulario', 'como entro', 'como participo', 'unirme', 'anotarme'],
      texto: ['Te inscribes con un formulario de inscripción rápida y gratuita que vamos a difundir en redes sociales y grupos escolares.',
              'Al registrarte recibes con anticipación el acceso a las sesiones. Síguenos en Instagram para enterarte.'],
      acciones: [{ enlace: IG, texto: 'Ir a @auram_.oficial' }],
      sug: ['¿Cuándo es?', '¿Qué materiales necesito?'] },

    { id: 'materiales', claves: ['material', 'materiales', 'necesito', 'ocupo', 'cera', 'mecha', 'mechas', 'molde', 'moldes', 'herramienta', 'herramientas', 'que llevo'],
      texto: ['Para hacer tus velas necesitas:'],
      lista: ['Cera', 'Mecha', 'Esencias', 'Moldes caseros o reutilizables'],
      despues: ['En la página para participantes habrá una guía de elaboración con los materiales necesarios.'],
      sug: ['Calcular el precio de mi vela', '¿Qué aromas tienen?'] },

    { id: 'constancia', claves: ['constancia', 'certificado', 'diploma', 'reconocimiento', 'qr', 'codigo qr'],
      texto: ['Al terminar el taller puedes obtener tu constancia en la página del taller. También puedes escanear el código QR de la contraportada.'],
      acciones: [{ enlace: TALLER, texto: 'Abrir la página del taller' }, { ir: 'contraportada', texto: 'Ver el QR' }],
      sug: ['¿Cuándo es?', '¿Quiénes hicieron el folleto?'] },

    { id: 'objetivo', claves: ['objetivo', 'meta', 'proposito', 'finalidad', 'para que'],
      cita: '«Capacitar de forma gratuita y en línea a 15 personas de nuestra comunidad en la elaboración de velas aromáticas, con especial enfoque en quienes no tienen empleo o no cuentan con un oficio, durante la tercera semana de diciembre de 2026.»',
      texto: ['Este es nuestro objetivo:'],
      acciones: [{ ir: 'propuesta', texto: 'Verlo en el folleto' }],
      sug: ['¿Por qué hacen este taller?', '¿Cuáles son las estrategias?'] },

    { id: 'diagnostico', claves: ['por que', 'porque', 'problema', 'diagnostico', 'motivo', 'necesidad', 'razon', 'situacion'],
      texto: ['Muchos estudiantes y jóvenes de nuestra comunidad enfrentan dificultades económicas.',
              'Necesitan generar ingresos, pero los empleos no se adaptan a sus horarios, y quienes quieren emprender no tienen los conocimientos, la orientación ni los recursos para iniciar un pequeño negocio.'],
      acciones: [{ ir: 'diagnostico', texto: 'Ver el diagnóstico' }],
      sug: ['¿Qué datos lo respaldan?', '¿Por qué importa?'] },

    { id: 'datos', claves: ['datos', 'dato', 'cifras', 'estadistica', 'estadisticas', 'numeros', 'inegi', 'jovenes', 'informalidad', 'informal', 'empleo', 'desempleo', 'ingreso', 'ingresos', 'fundamentacion', 'millones', 'respaldan'],
      texto: ['Estos son los datos de nuestra fundamentación:'],
      lista: ['30.4 millones de jóvenes de 15 a 29 años en México (1.er trimestre de 2025): 15.9 millones económicamente activos y 14.5 millones sin actividad económica.',
              '58.8 % de los jóvenes ocupados trabajaba en la informalidad en el 1.er trimestre de 2025, y 59.3 % en el 2.º trimestre.',
              'En la Ciudad de México había más de 2 millones de jóvenes de 15 a 29 años.',
              '$7,870 de ingreso promedio mensual de los jóvenes trabajadores mayores de edad en 2023 (CNBV); poco más de la mitad, en empleos informales.'],
      acciones: [{ ir: 'fundamentacion', texto: 'Ver la fundamentación' }],
      sug: ['¿Qué es la ISO 26000?', '¿De dónde salen los datos?'] },

    { id: 'iso', claves: ['iso', '26000', 'norma', 'responsabilidad social'],
      texto: ['Nuestro programa se basa en la ISO 26000, en el tema fundamental «Participación activa y desarrollo de la comunidad», en específico la creación de empleo y el desarrollo de habilidades.'],
      acciones: [{ ir: 'fundamentacion', texto: 'Ver en el folleto' }],
      sug: ['¿Por qué importa?', '¿Cuál es el objetivo?'] },

    { id: 'importancia', claves: ['por que importa', 'importa', 'importancia', 'consecuencia', 'consecuencias', 'abandono', 'afecta'],
      texto: ['La falta de ingresos propios limita el acceso a materiales escolares, aumenta la presión económica en las familias y eleva el riesgo de abandono escolar.'],
      sug: ['¿Cuál es el objetivo?', '¿Cuáles son las estrategias?'] },

    { id: 'estrategias', claves: ['estrategia', 'estrategias', 'como lo van', 'como lo lograran', 'plan', 'difusion', 'pagina web', 'asesoria', 'asesorias'],
      texto: ['Tenemos 3 estrategias:'],
      lista: ['I. Difusión digital: campaña en redes sociales y grupos escolares con banners y un formulario de inscripción rápida y gratuita.',
              'II. Página web del taller: guía de elaboración, materiales necesarios y opción de obtener un certificado del curso.',
              'III. Asesorías: cálculo de costos, fijación de precios y promoción en redes sociales, con ejemplos sencillos y herramientas digitales gratuitas.'],
      acciones: [{ ir: 'estrategias', texto: 'Ver las estrategias' }, { calc: true, texto: 'Probar la calculadora' }],
      sug: ['¿Cómo me inscribo?', 'Calcular el precio de mi vela'] },

    { id: 'calculadora', claves: ['calcul', 'precio de venta', 'ganancia', 'ganar', 'gano', 'cuanto cobrar', 'cuanto vender', 'costos', 'costo de mi vela', 'precio a mi vela', 'precio de mi vela', 'precio sugerido', 'vender mis velas', 'emprender', 'emprendimiento', 'negocio'],
      texto: ['¡Te ayudo con eso! En la calculadora escribes lo que gastaste en materiales y cuántas velas salieron, y te sugiere un precio de venta y tu ganancia.'],
      acciones: [{ calc: true, texto: 'Abrir la calculadora' }],
      sug: ['¿Qué materiales necesito?', '¿Cuáles son las estrategias?'] },

    { id: 'auram', generico: true, claves: ['auram', 'empresa', 'quienes son', 'que es auram', 'ustedes', 'microempresa', 'sobre ustedes', 'quienes somos'],
      texto: ['Auram, S.A. de C.V. es una microempresa de velas aromáticas artesanales con figuras y diseños originales, creada en 2026 por estudiantes del CECyT 13 «Ricardo Flores Magón» del IPN.',
              'Nació al identificar el estrés, la presión académica y el agotamiento que viven los estudiantes, para ofrecer productos que generen ambientes relajantes.'],
      acciones: [{ ir: 'quienes-a', texto: 'Ver Quiénes somos' }],
      sug: ['¿Cuál es su misión?', '¿Cuáles son sus valores?', '¿Qué diseños tienen?'] },

    { id: 'mision', claves: ['mision'],
      texto: ['Nuestra misión: producir y comercializar velas aromáticas artesanales para jóvenes de 15 a 20 años que buscan un estilo y diseño únicos para ambientar sus espacios, con una gran variedad de formas y esencias exclusivas, guiados por la responsabilidad ambiental y el respeto a las necesidades de nuestros clientes.'],
      sug: ['¿Cuál es su visión?', '¿Cuáles son sus valores?'] },

    { id: 'vision', claves: ['vision', 'futuro', '2028', 'cobertura'],
      texto: ['Nuestra visión: consolidarnos como una pequeña empresa líder y referente en velas aromáticas a nivel local y juvenil, con un posicionamiento sólido e incrementando nuestra cobertura en un 60 % con productos artesanales de alta calidad. Meta: 2028.'],
      sug: ['¿Cuál es su misión?', '¿Cuáles son sus valores?'] },

    { id: 'valores', claves: ['valor', 'valores', 'sustentab', 'calidad', 'respeto', 'trabajo en equipo'],
      texto: ['Nuestros valores son:'],
      lista: ['Sustentabilidad: material biodegradable y procesos artesanales que no dañan el medio ambiente.',
              'Calidad: cuidamos minuciosamente el aroma y el diseño de cada vela.',
              'Respeto: tratamos con dignidad y valor a todas las personas, especialmente a nuestros clientes.',
              'Trabajo en equipo: colaboración, respeto y comunicación entre todos los integrantes.'],
      acciones: [{ ir: 'quienes-b', texto: 'Ver los valores' }],
      sug: ['¿Cuál es su misión?', '¿Qué aromas tienen?'] },

    { id: 'aromas', claves: ['aroma', 'aromas', 'olor', 'olores', 'esencia', 'esencias', 'fragancia', 'fragancias', 'lavanda', 'vainilla', 'naranja', 'menta', 'limon', 'romero', 'huelen'],
      texto: ['Nuestros aromas son:'],
      lista: ['Lavanda', 'Vainilla', 'Naranja', 'Menta', 'Limón', 'Romero'],
      sug: ['¿Qué diseños tienen?', '¿Dónde puedo comprar?'] },

    { id: 'disenos', claves: ['diseno', 'disenos', 'figura', 'figuras', 'forma', 'formas', 'modelo', 'modelos', 'nochebuena', 'estrella', 'copo', 'pinguino', 'muneco', 'pino', 'casita', 'casitas', 'angel', 'angelito'],
      texto: ['Nuestros diseños de velas son:'],
      lista: ['Nochebuena', 'Estrella', 'Copo de nieve', 'Pingüino', 'Muñeco de nieve', 'Pino', 'Casitas', 'Angelito'],
      sug: ['¿Qué aromas tienen?', '¿Dónde puedo comprar?'] },

    { id: 'comprar', claves: ['donde puedo comprar', 'donde compro', 'comprar', 'compro', 'pedido', 'pedidos', 'venden', 'vendes', 'cuanto cuestan las velas', 'precio de las velas', 'encargar', 'adquirir', 'conseguir una vela'],
      texto: ['Puedes hacer tu pedido por mensaje directo en nuestro Instagram @auram_.oficial. Nuestras velas están disponibles en el CECyT 13.'],
      acciones: [{ enlace: IG, texto: 'Ir a @auram_.oficial' }],
      sug: ['¿Qué aromas tienen?', '¿Qué diseños tienen?'] },

    { id: 'contacto', claves: ['instagram', 'redes', 'red social', 'contacto', 'contactar', 'facebook', 'tiktok', 'whatsapp', 'seguir', 'siguen'],
      texto: ['Nos encuentras en Instagram como @auram_.oficial. Ahí también recibimos pedidos por mensaje directo.'],
      acciones: [{ enlace: IG, texto: 'Ir a @auram_.oficial' }] },

    { id: 'equipo', claves: ['equipo', 'integrantes', 'quien hizo', 'quienes hicieron', 'alumnos', 'autores', 'creadores', 'hicieron el folleto', '5im3'],
      texto: ['Somos el Equipo 6 del grupo 5IM3:'],
      lista: ['Castro Matías María Fernanda', 'Espinosa Alvarado Atala Geraldine', 'Guerrero Pareja Ulises Aaron', 'López Segundo Valeria', 'Mancilla Hernández Rebeca', 'Quintero Flores Brandon Manuel', 'Sandoval Mata Saraí'],
      acciones: [{ ir: 'contraportada', texto: 'Ver la contraportada' }] },

    { id: 'escuela', claves: ['escuela', 'materia', 'cecyt', 'ipn', 'politecnico', 'ricardo flores magon', 'etica', 'practica'],
      texto: ['Este folleto es la Práctica No. 4 · Guía de responsabilidad social para mi empresa, de Ética y Responsabilidad Social, grupo 5IM3, en el Instituto Politécnico Nacional, CECyT No. 13 «Ricardo Flores Magón».'] },

    { id: 'fuentes', claves: ['fuente', 'fuentes', 'referencia', 'referencias', 'bibliografia', 'de donde salen', 'de donde sacaron'],
      texto: ['Las cifras vienen de INEGI, la DEET de la Ciudad de México, la CNBV y el IESE. Todos los enlaces están en «Fuentes de información», en la contraportada.'],
      acciones: [{ ir: 'contraportada', texto: 'Ver las fuentes' }] },

    { id: 'ayuda', claves: ['ayuda', 'que puedes', 'que sabes', 'opciones', 'menu', 'que te puedo preguntar'],
      texto: ['Puedo responderte sobre:'],
      lista: ['El taller: qué es, costo, fecha, materiales e inscripción', 'La constancia y el código QR', 'Los datos, la ISO 26000 y las estrategias', 'Auram: misión, visión, valores, aromas y diseños', 'La calculadora para poner precio a tus velas'] }
  ];

  var SUG_INICIO = ['¿Qué es el taller?', '¿Cuánto cuesta?', '¿Cuándo es?', 'Calcular el precio de mi vela', '¿Cómo obtengo mi constancia?', '¿Qué aromas tienen?'];

  /* ---------- Entender la pregunta ---------- */
  function normalizar(t) {
    return (' ' + t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9%$ ]+/g, ' ').replace(/\s+/g, ' ') + ' ');
  }
  var temasNorm = TEMAS.map(function (t) {
    return { tema: t, claves: t.claves.map(function (c) { return normalizar(c).trim(); }) };
  });

  function buscarTema(pregunta) {
    var texto = normalizar(pregunta);
    var palabras = texto.trim().split(' ');
    var mejor = null, mejorPuntos = 0;
    temasNorm.forEach(function (tn) {
      var puntos = 0;
      tn.claves.forEach(function (c) {
        if (c.indexOf(' ') !== -1) { if (texto.indexOf(' ' + c + ' ') !== -1) puntos += 3; return; }
        palabras.forEach(function (p) {
          if (p === c) puntos += 2;
          else if (c.length >= 5 && p.indexOf(c) === 0) puntos += 1.5;
        });
      });
      if (tn.tema.generico) puntos *= 0.9; // si empata, gana el tema más específico
      if (puntos > mejorPuntos) { mejor = tn.tema; mejorPuntos = puntos; }
    });
    return mejor;
  }

  /* ---------- Interfaz ---------- */
  var log = document.getElementById('chat-mensajes');
  var sugBox = document.getElementById('chat-sugerencias');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-texto');
  var iniciado = false;
  var ocupado = false;

  function reducido() { return window.Folleto && window.Folleto.reducido ? window.Folleto.reducido() : false; }

  function bajar() {
    log.scrollTo({ top: log.scrollHeight, behavior: reducido() ? 'auto' : 'smooth' });
    // Respaldo: asegura que el último mensaje quede a la vista
    setTimeout(function () { log.scrollTop = log.scrollHeight; }, 600);
  }

  function burbuja(quien) {
    var fila = document.createElement('div');
    fila.className = 'chat__fila chat__fila--' + quien;
    if (quien === 'bot') {
      var av = document.createElement('span');
      av.className = 'chat__mini';
      av.setAttribute('aria-hidden', 'true');
      av.innerHTML = '<svg class="icon"><use href="#i-flame"/></svg>';
      fila.appendChild(av);
    }
    var b = document.createElement('div');
    b.className = 'chat__burbuja';
    fila.appendChild(b);
    log.appendChild(fila);
    return { fila: fila, b: b };
  }

  function agregarUsuario(texto) {
    var x = burbuja('yo');
    x.b.textContent = texto;
    var sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = 'Tú: ';
    x.b.prepend(sr);
    bajar();
  }

  function parrafo(t) { var p = document.createElement('p'); p.textContent = t; return p; }

  function pintarRespuesta(b, r) {
    var sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = 'Vela: ';
    b.appendChild(sr);
    (r.texto || []).forEach(function (t) { b.appendChild(parrafo(t)); });
    if (r.cita) {
      var q = document.createElement('blockquote');
      q.className = 'chat__cita';
      q.textContent = r.cita;
      b.appendChild(q);
    }
    if (r.lista) {
      var ul = document.createElement('ul');
      r.lista.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      b.appendChild(ul);
    }
    (r.despues || []).forEach(function (t) { b.appendChild(parrafo(t)); });
    if (r.acciones && r.acciones.length) {
      var acc = document.createElement('div');
      acc.className = 'chat__acciones';
      r.acciones.forEach(function (a) {
        var el;
        if (a.enlace) {
          el = document.createElement('a');
          el.href = a.enlace; el.target = '_blank'; el.rel = 'noopener';
          el.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-ext"/></svg>';
          el.appendChild(document.createTextNode(a.texto));
          var nt = document.createElement('span'); nt.className = 'visually-hidden'; nt.textContent = ' (se abre en una pestaña nueva)';
          el.appendChild(nt);
        } else {
          el = document.createElement('button');
          el.type = 'button';
          el.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + (a.calc ? 'i-calc' : 'i-open') + '"/></svg>';
          el.appendChild(document.createTextNode(a.texto));
          el.addEventListener('click', function () {
            dlg.close();
            if (a.calc && window.Calculadora) window.Calculadora.abrir();
            else if (a.ir && window.Folleto) setTimeout(function () { window.Folleto.irA(a.ir); }, 120);
          });
        }
        el.className = 'chat__accion';
        acc.appendChild(el);
      });
      b.appendChild(acc);
    }
  }

  function mostrarSugerencias(lista, excepto) {
    sugBox.innerHTML = '';
    lista.filter(function (s) { return s !== excepto; }).slice(0, 4).forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat__chip';
      btn.textContent = s;
      btn.addEventListener('click', function () { preguntar(s); });
      sugBox.appendChild(btn);
    });
  }

  function responder(r, excepto) {
    ocupado = true;
    var x = burbuja('bot');
    x.b.classList.add('chat__burbuja--escribiendo');
    x.b.innerHTML = '<span class="chat__puntos" aria-label="Vela está escribiendo"><i></i><i></i><i></i></span>';
    bajar();
    var largo = (r.texto || []).join(' ').length + (r.lista || []).join(' ').length + (r.cita || '').length;
    var espera = reducido() ? 150 : Math.min(1300, 450 + largo * 2.5);
    setTimeout(function () {
      x.b.classList.remove('chat__burbuja--escribiendo');
      x.b.innerHTML = '';
      pintarRespuesta(x.b, r);
      mostrarSugerencias(r.sug || SUG_INICIO, excepto);
      bajar();
      ocupado = false;
    }, espera);
  }

  var NO_SE = {
    texto: ['Mmm, eso no viene en el folleto, así que prefiero no inventarte una respuesta.',
            'Puedo ayudarte con el taller, la constancia, los datos, las estrategias, Auram o la calculadora. Prueba con alguna de estas preguntas:']
  };

  function preguntar(texto) {
    texto = (texto || '').trim();
    if (!texto || ocupado) return;
    agregarUsuario(texto);
    sugBox.innerHTML = '';
    var tema = buscarTema(texto);
    responder(tema || NO_SE, texto);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = input.value;
    input.value = '';
    preguntar(t);
  });

  function abrir() {
    var abierto = document.querySelector('dialog[open]');
    if (abierto && abierto !== dlg) abierto.close();
    ocultarSaludo(true);
    if (!dlg.open) dlg.showModal();
    if (!iniciado) {
      iniciado = true;
      responder({ texto: ['¡Hola! Soy Vela, la asistente de Auram.',
                          'Pregúntame lo que quieras sobre el taller «Del molde a tu vela»: costo, fecha, materiales, constancia, datos, estrategias o nuestros aromas y diseños.'] });
    }
    if (window.matchMedia('(pointer: fine)').matches) input.focus();
  }

  document.getElementById('btn-vela').addEventListener('click', abrir);
  dlg.querySelector('[data-cerrar]').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Saludo que aparece solo una vez ---------- */
  var saludo = document.getElementById('vela-saludo');
  var timerSaludo = 0;
  function ocultarSaludo(recordar) {
    clearTimeout(timerSaludo);
    if (saludo) saludo.hidden = true;
    if (recordar) { try { sessionStorage.setItem('vela-saludo', '1'); } catch (e) { /* sin almacenamiento */ } }
  }
  if (saludo) {
    var visto = false;
    try { visto = sessionStorage.getItem('vela-saludo') === '1'; } catch (e) { /* nada */ }
    if (!visto) {
      setTimeout(function () {
        if (dlg.open) return;
        saludo.hidden = false;
        timerSaludo = setTimeout(function () { ocultarSaludo(true); }, 9000);
      }, 2500);
    }
    saludo.querySelector('.vela-saludo__cerrar').addEventListener('click', function (e) { e.stopPropagation(); ocultarSaludo(true); });
    saludo.addEventListener('click', function () { abrir(); });
  }

  window.Vela = { abrir: abrir, preguntar: preguntar, buscarTema: buscarTema };
})();
