/* Recorrido de la página: un paso por pantalla. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const TOTAL = 5;

  const estado = {
    paso: 1,
    nombre: "",
    foto: null,        // <canvas> con la foto ya corregida
    fotoVersion: 0,
    forma: null,       // objeto de AURAM.formas
    blobs: {},         // imágenes generadas
    claves: {},        // para no regenerar si nada cambió
    sugerencia: null,  // { ocasion, etiqueta, opciones, idx }
    dedicatoria: "",
    editando: false
  };

  /* ---------- utilidades ---------- */
  function avisar(msg) {
    const t = $("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(avisar._t);
    avisar._t = setTimeout(function () { t.hidden = true; }, 3800);
  }
  function debounce(fn, ms) {
    let t; return function () { const a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms); };
  }
  function slug(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "auram";
  }
  function descargar(blob, archivo) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = archivo; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function puedeCompartirArchivo(file) {
    try { return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [file] })); }
    catch (e) { return false; }
  }
  async function compartir(blob, archivo, texto, alFallar) {
    const file = new File([blob], archivo, { type: blob.type });
    if (puedeCompartirArchivo(file)) {
      try { await navigator.share({ files: [file], text: texto }); return; }
      catch (e) { if (e && e.name === "AbortError") return; } // la persona canceló
    }
    alFallar();
  }

  /* ---------- navegación ---------- */
  function puedeEntrar(n) {
    if (n >= 2 && !estado.nombre) return 1;
    if (n >= 3 && (!estado.foto || !estado.forma)) return 2;
    return n;
  }

  function irA(n, opciones) {
    opciones = opciones || {};
    n = puedeEntrar(Math.max(1, Math.min(TOTAL, n)));
    const atras = n < estado.paso;
    estado.paso = n;
    document.querySelectorAll(".step").forEach(function (s) {
      const activo = Number(s.dataset.step) === n;
      s.hidden = !activo;
      s.classList.toggle("is-back", activo && atras);
    });
    $("progreso-texto").textContent = "Paso " + n + " de " + TOTAL;
    $("progreso-barra").style.width = (n / TOTAL * 100) + "%";
    document.querySelector(".progress__track").setAttribute("aria-valuenow", String(n));
    if (opciones.push !== false) history.pushState({ paso: n }, "", "#paso-" + n);
    window.scrollTo(0, 0);
    if (!opciones.sinFoco) {
      const titulo = document.querySelector("#paso-" + n + " h1, #paso-" + n + " h2");
      if (titulo) { titulo.setAttribute("tabindex", "-1"); titulo.focus({ preventScroll: true }); }
    }
    if (n === 3) generarDiploma();
    if (n === 4) generarHistoria();
  }

  window.addEventListener("popstate", function (e) {
    irA(e.state && e.state.paso ? e.state.paso : 1, { push: false });
  });
  document.querySelectorAll("[data-back]").forEach(function (b) { b.addEventListener("click", function () { history.back(); }); });
  document.querySelectorAll("[data-next]").forEach(function (b) { b.addEventListener("click", function () { irA(estado.paso + 1); }); });

  /* ---------- paso 1: nombre ---------- */
  $("form-nombre").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = $("nombre");
    const valor = input.value.replace(/\s+/g, " ").trim();
    const error = $("nombre-error");
    if (valor.length < 2) {
      error.hidden = false; input.setAttribute("aria-invalid", "true"); input.focus();
      return;
    }
    error.hidden = true; input.removeAttribute("aria-invalid");
    input.value = valor;
    estado.nombre = valor;
    irA(2);
  });
  $("nombre").addEventListener("input", function () {
    if (this.value.trim()) { $("nombre-error").hidden = true; this.removeAttribute("aria-invalid"); }
  });

  /* ---------- paso 2: foto y forma ---------- */
  function pintarFormas() {
    const cont = $("formas");
    AURAM.formas.forEach(function (f) {
      const d = document.createElement("div");
      d.className = "shape";
      d.innerHTML = '<input type="radio" name="forma" id="forma-' + f.id + '" value="' + f.id + '">' +
        '<label for="forma-' + f.id + '"><img src="' + f.imagen + '" alt="" width="52" height="52">' + f.nombre + "</label>";
      cont.appendChild(d);
    });
    cont.addEventListener("change", function (e) {
      estado.forma = AURAM.formas.find(function (f) { return f.id === e.target.value; }) || null;
      $("forma-error").hidden = true;
      estado.sugerencia = null;
    });
  }

  async function alElegirFoto(e) {
    const archivo = e.target.files && e.target.files[0];
    e.target.value = ""; // permite volver a elegir la misma foto
    if (!archivo) return;
    const err = $("foto-error");
    err.hidden = true;
    $("foto-cargando").hidden = false;
    try {
      const canvas = await Fotos.prepararFoto(archivo);
      estado.foto = canvas;
      estado.fotoVersion++;
      const img = $("foto-preview");
      img.src = canvas.toDataURL("image/jpeg", .85);
      img.hidden = false;
      $("foto-vacia").hidden = true;
      $("foto-slot").classList.add("has-photo");
    } catch (ex) {
      err.textContent = (ex && ex.message) || "No pudimos abrir esa foto. Intenta con otra.";
      err.hidden = false;
    } finally {
      $("foto-cargando").hidden = true;
    }
  }
  $("foto-camara").addEventListener("change", alElegirFoto);
  $("foto-galeria").addEventListener("change", alElegirFoto);

  $("ir-paso-3").addEventListener("click", function () {
    let ok = true;
    if (!estado.foto) {
      const err = $("foto-error");
      err.textContent = "Agrega una foto de tu vela para continuar.";
      err.hidden = false; ok = false;
    }
    if (!estado.forma) { $("forma-error").hidden = false; ok = false; }
    if (!ok) { (estado.foto ? $("formas").querySelector("input") : $("foto-camara").previousElementSibling).focus(); return; }
    irA(3);
  });

  /* ---------- generar y mostrar imágenes ---------- */
  async function mostrar(clave, llave, crear, imgId, botones, tipo) {
    if (estado.claves[clave] === llave && estado.blobs[clave]) return;
    const img = $(imgId);
    img.hidden = true;
    botones.forEach(function (b) { $(b).disabled = true; });
    try {
      const canvas = await crear();
      const blob = await Lienzos.aBlob(canvas, tipo, .92);
      if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
      img.dataset.url = URL.createObjectURL(blob);
      img.src = img.dataset.url;
      img.hidden = false;
      estado.blobs[clave] = blob;
      estado.claves[clave] = llave;
      botones.forEach(function (b) { $(b).disabled = false; });
    } catch (ex) {
      console.error(ex);
      avisar("Algo falló al crear la imagen. Intenta de nuevo.");
    }
  }

  function generarDiploma() {
    return mostrar("diploma", estado.nombre, function () { return Lienzos.diploma(estado.nombre); },
      "img-diploma", ["descargar-diploma"], "image/png");
  }
  function generarHistoria() {
    return mostrar("historia", estado.nombre + "|" + estado.fotoVersion,
      function () { return Lienzos.historia(estado.nombre, estado.foto); },
      "img-historia", ["descargar-historia", "compartir-historia"], "image/png");
  }
  function generarRecuerdo() {
    return mostrar("recuerdo", estado.nombre + "|" + estado.fotoVersion + "|" + estado.forma.id,
      function () { return Lienzos.recuerdo(estado.nombre, estado.foto, estado.forma); },
      "img-recuerdo", ["descargar-recuerdo"], "image/png");
  }
  function generarRegalo() {
    return mostrar("regalo", estado.nombre + "|" + estado.fotoVersion + "|" + estado.dedicatoria,
      function () { return Lienzos.regalo(estado.nombre, estado.foto, estado.dedicatoria); },
      "img-regalo", ["descargar-regalo", "compartir-regalo"], "image/png");
  }

  /* ---------- paso 3 y 4: descargar / compartir ---------- */
  $("descargar-diploma").addEventListener("click", function () {
    descargar(estado.blobs.diploma, "diploma-auram-" + slug(estado.nombre) + ".png");
    avisar("¡Listo! Tu diploma se está descargando.");
  });
  $("descargar-historia").addEventListener("click", function () {
    descargar(estado.blobs.historia, "historia-auram-" + slug(estado.nombre) + ".png");
    avisar("¡Listo! Búscala en tus descargas o en tu galería.");
  });
  $("compartir-historia").addEventListener("click", function () {
    const archivo = "historia-auram-" + slug(estado.nombre) + ".png";
    compartir(estado.blobs.historia, archivo, AURAM.fraseRedes + " ✨", function () {
      descargar(estado.blobs.historia, archivo);
      avisar("Tu navegador no deja compartir directo. La descargamos: súbela a tus historias.");
    });
  });

  /* ---------- paso 5 ---------- */
  function elegir(opcion) {
    const mi = opcion === "mi";
    $("opcion-mi").setAttribute("aria-pressed", String(mi));
    $("opcion-regalo").setAttribute("aria-pressed", String(!mi));
    $("panel-mi").hidden = !mi;
    $("panel-regalo").hidden = mi;
    if (mi) generarRecuerdo();
    else { $("ocasion").focus(); if ($("ocasion").value.trim()) actualizarSugerencia(); }
  }
  $("opcion-mi").addEventListener("click", function () { elegir("mi"); });
  $("opcion-regalo").addEventListener("click", function () { elegir("regalo"); });

  $("descargar-recuerdo").addEventListener("click", function () {
    descargar(estado.blobs.recuerdo, "mi-vela-auram-" + slug(estado.nombre) + ".png");
    avisar("¡Listo! Tu recuerdo se está descargando.");
  });

  function pintarDedicatoria() {
    $("dedicatoria-texto").textContent = estado.dedicatoria;
    $("dedicatoria-edit").value = estado.dedicatoria;
    $("dedicatoria-contador").textContent = estado.dedicatoria.length;
    $("ocasion-detectada").textContent = estado.sugerencia.etiqueta;
  }

  function actualizarSugerencia() {
    const texto = $("ocasion").value.trim();
    if (!texto) { $("regalo-resultado").hidden = true; return; }
    const s = Dedicatorias.sugerir(texto, estado.forma, estado.nombre);
    // Si sigue siendo la misma ocasión (y no depende del texto), se conserva la dedicatoria actual.
    const misma = estado.sugerencia && estado.sugerencia.ocasion === s.ocasion && s.ocasion !== "general";
    if (!misma) {
      s.idx = 0;
      estado.sugerencia = s;
      estado.dedicatoria = s.opciones[0];
      cerrarEditor();
    }
    $("regalo-resultado").hidden = false;
    pintarDedicatoria();
    generarRegalo();
  }
  $("ocasion").addEventListener("input", debounce(actualizarSugerencia, 450));

  $("otra-sugerencia").addEventListener("click", function () {
    const s = estado.sugerencia;
    if (!s) return;
    s.idx = (s.idx + 1) % s.opciones.length;
    estado.dedicatoria = s.opciones[s.idx];
    cerrarEditor();
    pintarDedicatoria();
    generarRegalo();
  });

  function cerrarEditor() {
    estado.editando = false;
    $("dedicatoria-editor").hidden = true;
    $("dedicatoria-texto").hidden = false;
    $("editar-texto").setAttribute("aria-expanded", "false");
    $("editar-texto").querySelector("span").textContent = "Editar texto";
  }
  $("editar-texto").addEventListener("click", function () {
    if (estado.editando) { cerrarEditor(); return; }
    estado.editando = true;
    $("dedicatoria-editor").hidden = false;
    $("dedicatoria-texto").hidden = true;
    this.setAttribute("aria-expanded", "true");
    this.querySelector("span").textContent = "Listo";
    $("dedicatoria-edit").focus();
  });
  $("dedicatoria-edit").addEventListener("input", function () {
    estado.dedicatoria = this.value.trim() || " ";
    $("dedicatoria-texto").textContent = this.value;
    $("dedicatoria-contador").textContent = this.value.length;
    regaloLento();
  });
  const regaloLento = debounce(generarRegalo, 500);

  $("descargar-regalo").addEventListener("click", function () {
    descargar(estado.blobs.regalo, "regalo-auram-" + slug(estado.nombre) + ".png");
    avisar("¡Listo! Tu imagen se está descargando.");
  });
  $("compartir-regalo").addEventListener("click", function () {
    const archivo = "regalo-auram-" + slug(estado.nombre) + ".png";
    const texto = estado.dedicatoria.trim();
    compartir(estado.blobs.regalo, archivo, texto, function () {
      descargar(estado.blobs.regalo, archivo);
      window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener");
      avisar("Descargamos la imagen. Adjúntala en WhatsApp junto con tu mensaje.");
    });
  });

  $("reiniciar").addEventListener("click", function () {
    if (!window.confirm("¿Quieres empezar de nuevo? Se borrarán tu nombre y tu foto de esta página.")) return;
    location.href = location.pathname;
  });

  /* ---------- inicio ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  pintarFormas();
  Lienzos._u.cargarFuentes();
  Lienzos._u.cargarLogo();
  history.replaceState({ paso: 1 }, "", location.pathname + location.search);
  irA(1, { push: false, sinFoco: true });
})();
