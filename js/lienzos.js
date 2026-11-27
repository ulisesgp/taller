/* Lienzos: dibuja las imágenes descargables con <canvas>. */
(function () {
  "use strict";
  const C = AURAM.colores;
  const F_TIT = '"Fraunces", Georgia, serif';
  const F_TXT = '"Nunito", system-ui, sans-serif';
  const F_MANO = '"Caveat", "Nunito", cursive';

  /* ---------- utilidades ---------- */
  const imagenes = {};
  function cargarImagen(src) {
    if (!imagenes[src]) {
      imagenes[src] = new Promise(function (res) {
        const img = new Image();
        img.onload = function () { res(img); };
        img.onerror = function () { res(null); };
        img.src = src;
      });
    }
    return imagenes[src];
  }
  function cargarLogo() { return cargarImagen(AURAM.logo); }
  function cargarEmblema() { return cargarImagen(AURAM.emblema); }

  // Destello de 4 puntas (como los del arte de Auram)
  function destello(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx + r * .18, cy - r * .18, cx + r, cy);
    ctx.quadraticCurveTo(cx + r * .18, cy + r * .18, cx, cy + r);
    ctx.quadraticCurveTo(cx - r * .18, cy + r * .18, cx - r, cy);
    ctx.quadraticCurveTo(cx - r * .18, cy - r * .18, cx, cy - r);
    ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }

  // Firma de marca: emblema + «AURAM» en serif, centrada en cx
  function firmaMarca(ctx, emblema, cx, cy, alto) {
    ctx.save();
    ctx.font = "700 " + Math.round(alto * .5) + "px " + F_TIT;
    if ("letterSpacing" in ctx) ctx.letterSpacing = Math.round(alto * .06) + "px";
    const tw = ctx.measureText("AURAM").width;
    const gap = alto * .22;
    const total = (emblema ? alto + gap : 0) + tw;
    let x = cx - total / 2;
    if (emblema) { ctx.drawImage(emblema, x, cy - alto / 2, alto, alto); x += alto + gap; }
    ctx.fillStyle = C.primario; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText("AURAM", x, cy + alto * .03);
    ctx.restore();
  }

  let fuentesListas = null;
  function cargarFuentes() {
    if (!fuentesListas) {
      const lista = ['700 80px "Fraunces"', '600 80px "Fraunces"', '400 40px "Nunito"', '700 40px "Nunito"', '800 40px "Nunito"', '700 60px "Caveat"'];
      fuentesListas = document.fonts && document.fonts.load
        ? Promise.race([
            Promise.all(lista.map(function (f) { return document.fonts.load(f, "Áéíóúñ"); })),
            new Promise(function (r) { setTimeout(r, 3000); }) // sin internet: usa fuentes del sistema
          ]).catch(function () {})
        : Promise.resolve();
    }
    return fuentesListas;
  }

  function lienzo(w, h) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    return [c, c.getContext("2d")];
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Ajusta el tamaño de letra para que el texto quepa en maxW (una línea).
  function ajustarFuente(ctx, texto, peso, familia, maxPx, minPx, maxW) {
    let px = maxPx;
    ctx.font = peso + " " + px + "px " + familia;
    while (ctx.measureText(texto).width > maxW && px > minPx) {
      px -= 2;
      ctx.font = peso + " " + px + "px " + familia;
    }
    return px;
  }

  // Parte el texto en líneas que quepan en maxW.
  function lineas(ctx, texto, maxW) {
    const res = [];
    texto.split(/\n/).forEach(function (parrafo) {
      let linea = "";
      parrafo.split(/\s+/).filter(Boolean).forEach(function (pal) {
        const prueba = linea ? linea + " " + pal : pal;
        if (ctx.measureText(prueba).width > maxW && linea) { res.push(linea); linea = pal; }
        else linea = prueba;
      });
      if (linea) res.push(linea);
    });
    return res;
  }

  // Texto en párrafo que se encoge hasta caber en la caja (maxW × maxH).
  function parrafoAjustado(ctx, texto, peso, familia, maxPx, minPx, maxW, maxH, interlineado) {
    let px = maxPx, ls;
    do {
      ctx.font = peso + " " + px + "px " + familia;
      ls = lineas(ctx, texto, maxW);
      if (ls.length * px * interlineado <= maxH) break;
      px -= 2;
    } while (px > minPx);
    return { px: px, lineas: ls, alto: ls.length * px * interlineado };
  }

  function dibujarLineas(ctx, ls, x, yCentro, px, interlineado) {
    const alto = ls.length * px * interlineado;
    let y = yCentro - alto / 2 + px * interlineado / 2;
    ls.forEach(function (l) { ctx.fillText(l, x, y); y += px * interlineado; });
  }

  // Foto "cover": recorta para llenar la caja sin deformar.
  function fotoCover(ctx, foto, x, y, w, h) {
    const s = Math.max(w / foto.width, h / foto.height);
    const sw = w / s, sh = h / s;
    ctx.drawImage(foto, (foto.width - sw) / 2, (foto.height - sh) / 2, sw, sh, x, y, w, h);
  }

  function dibujarLogo(ctx, logo, cx, y, altoMax, anchoMax) {
    if (!logo) {
      ctx.fillStyle = C.primario; ctx.font = "700 " + altoMax * .7 + "px " + F_TIT;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillText("AURAM", cx, y);
      return altoMax;
    }
    const r = logo.naturalWidth / logo.naturalHeight || 3;
    let h = altoMax, w = h * r;
    if (w > anchoMax) { w = anchoMax; h = w / r; }
    ctx.drawImage(logo, cx - w / 2, y, w, h);
    return h;
  }

  // Llamita decorativa
  function llama(ctx, cx, cy, s, color) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s / 40, s / 40);
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.bezierCurveTo(8, -8, 14, 0, 14, 8);
    ctx.bezierCurveTo(14, 16, 7, 20, 0, 20);
    ctx.bezierCurveTo(-7, 20, -14, 16, -14, 8);
    ctx.bezierCurveTo(-14, 0, -6, -6, 0, -20);
    ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }

  // Textura suave de "papel" con puntitos
  function grano(ctx, w, h, alfa) {
    ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = C.tinta;
    let semilla = 7;
    function azar() { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; }
    for (let i = 0; i < (w * h) / 900; i++) ctx.fillRect(azar() * w, azar() * h, 1.6, 1.6);
    ctx.restore();
  }

  function fechaHoy() {
    return new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
  }

  function aBlob(canvas, tipo, calidad) {
    return new Promise(function (res, rej) {
      canvas.toBlob(function (b) { b ? res(b) : rej(new Error("No se pudo crear la imagen.")); }, tipo, calidad);
    });
  }

  /* ---------- 1) Diploma 2000 × 1414 (horizontal) ---------- */
  async function diploma(nombre) {
    await cargarFuentes();
    const logo = await cargarLogo();
    const W = 2000, H = 1414;
    const [c, ctx] = lienzo(W, H);

    // Fondo crema con textura de papel
    const g = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, W * .7);
    g.addColorStop(0, "#FFFCF7"); g.addColorStop(1, C.fondo);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    grano(ctx, W, H, .04);

    // Marco de doble línea (como el arte de Auram)
    ctx.strokeStyle = C.primario;
    ctx.lineWidth = 6; ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.lineWidth = 2.5; ctx.strokeRect(66, 66, W - 132, H - 132);
    ctx.strokeStyle = C.acento; ctx.lineWidth = 2;
    ctx.strokeRect(96, 96, W - 192, H - 192);
    // Destellos en las esquinas y algunos sueltos
    [[96, 96], [W - 96, 96], [96, H - 96], [W - 96, H - 96]].forEach(function (p) {
      ctx.fillStyle = C.fondo; ctx.fillRect(p[0] - 26, p[1] - 26, 52, 52);
      destello(ctx, p[0], p[1], 26, C.primario);
    });
    [[230, 260, 14], [1780, 300, 18], [260, 1120, 16], [1750, 1100, 12], [1660, 200, 9], [340, 200, 8]].forEach(function (p) {
      destello(ctx, p[0], p[1], p[2], C.acento);
    });

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    dibujarLogo(ctx, logo, W / 2, 120, 290, 400);

    ctx.fillStyle = C.primario;
    ctx.font = "800 36px " + F_TXT;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "12px";
    ctx.fillText("RECONOCIMIENTO", W / 2, 470);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    ctx.fillStyle = C.tintaSuave; ctx.font = "400 42px " + F_TXT;
    ctx.fillText("Se otorga el presente a", W / 2, 540);

    // Nombre (lo único que cambia). Se encoge si es largo; si es muy largo, usa 2 líneas.
    ctx.fillStyle = C.tinta;
    let yLinea = 760;
    ajustarFuente(ctx, nombre, "700", F_TIT, 140, 84, W - 440);
    if (ctx.measureText(nombre).width > W - 440) {
      const p = parrafoAjustado(ctx, nombre, "700", F_TIT, 104, 60, W - 440, 230, 1.1);
      dibujarLineas(ctx, p.lineas, W / 2, 655, p.px, 1.1);
      yLinea = Math.max(760, 655 + p.alto / 2 + 22);
    } else {
      ctx.fillText(nombre, W / 2, 660);
    }
    // Línea con destello al centro bajo el nombre
    ctx.strokeStyle = C.primario; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(W / 2 - 520, yLinea); ctx.lineTo(W / 2 - 40, yLinea); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 + 40, yLinea); ctx.lineTo(W / 2 + 520, yLinea); ctx.stroke();
    destello(ctx, W / 2, yLinea, 20, C.primario);

    // Texto fijo
    ctx.fillStyle = C.tinta;
    const t = parrafoAjustado(ctx, AURAM.textoDiploma, "400", F_TXT, 48, 34, 1360, 140, 1.4);
    dibujarLineas(ctx, t.lineas, W / 2, yLinea + 105, t.px, 1.4);

    // Fecha y firma
    ctx.fillStyle = C.tintaSuave; ctx.font = "700 36px " + F_TXT;
    ctx.fillText((AURAM.ciudad ? AURAM.ciudad + ", a " : "") + fechaHoy(), W / 2, 1035);

    ctx.strokeStyle = C.tintaSuave; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(W / 2 - 260, 1160); ctx.lineTo(W / 2 + 260, 1160); ctx.stroke();
    ctx.fillStyle = C.primario; ctx.font = "700 36px " + F_TIT;
    ctx.fillText(AURAM.empresa, W / 2, 1203);
    ctx.fillStyle = C.tintaSuave; ctx.font = "400 30px " + F_TXT;
    ctx.fillText(AURAM.escuela, W / 2, 1250);
    return c;
  }

  window.Lienzos = {
    diploma: diploma,
    _u: { cargarFuentes, cargarLogo, cargarEmblema, destello, firmaMarca, lienzo, rr, ajustarFuente, parrafoAjustado, dibujarLineas, fotoCover, dibujarLogo, llama, grano, fechaHoy, F_TIT, F_TXT, F_MANO },
    aBlob: aBlob
  };
})();
