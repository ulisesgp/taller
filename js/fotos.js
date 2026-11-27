/* Fotos: todo ocurre en el navegador. Nada se sube a internet.
   1) Lee la orientación EXIF (fotos de celular "acostadas").
   2) Corrige la orientación solo si el navegador no lo hizo ya.
   3) Reduce la foto a AURAM.fotoMaxLado px como máximo. */
(function () {
  "use strict";

  // Lee la etiqueta de orientación EXIF (1-8) de un JPEG. Devuelve 1 si no hay.
  function leerOrientacion(buffer) {
    const v = new DataView(buffer);
    if (v.byteLength < 4 || v.getUint16(0) !== 0xFFD8) return 1;
    let p = 2;
    while (p + 4 < v.byteLength) {
      const marca = v.getUint16(p);
      const largo = v.getUint16(p + 2);
      if (marca === 0xFFE1 && v.getUint32(p + 4) === 0x45786966) { // "Exif"
        const t = p + 10;
        const le = v.getUint16(t) === 0x4949;
        const ifd = t + v.getUint32(t + 4, le);
        const n = v.getUint16(ifd, le);
        for (let i = 0; i < n; i++) {
          const e = ifd + 2 + i * 12;
          if (e + 10 > v.byteLength) break;
          if (v.getUint16(e, le) === 0x0112) return v.getUint16(e + 8, le) || 1;
        }
        return 1;
      }
      if ((marca & 0xFF00) !== 0xFF00 || marca === 0xFFDA) break;
      p += 2 + largo;
    }
    return 1;
  }

  // ¿El navegador ya gira solo las fotos según EXIF? (Chrome 81+, Safari 13.1+ sí)
  // Se prueba con una imagen JPEG de 2×1 px marcada con orientación 6.
  let autoGiro = null;
  function navegadorGiraSolo() {
    if (autoGiro !== null) return Promise.resolve(autoGiro);
    const prueba = "data:image/jpeg;base64,/9j/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAYAAAAAAAD/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAIDASIAAhEBAxEB/8QASgABAAAAAAAAAAAAAAAAAAAACxABAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAABEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AnwB//9k=";
    return new Promise(function (res) {
      const img = new Image();
      img.onload = function () { autoGiro = img.naturalWidth === 1 && img.naturalHeight === 2; res(autoGiro); };
      img.onerror = function () { autoGiro = true; res(true); };
      img.src = prueba;
    });
  }

  function cargarImagen(url) {
    return new Promise(function (res, rej) {
      const img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { rej(new Error("No pudimos abrir esa imagen.")); };
      img.src = url;
    });
  }

  // Devuelve un <canvas> con la foto derecha y reducida.
  async function prepararFoto(archivo) {
    if (!archivo || !/^image\//.test(archivo.type || "image/")) {
      throw new Error("Ese archivo no es una foto. Elige una imagen.");
    }
    const buffer = await archivo.arrayBuffer();
    const orientacion = leerOrientacion(buffer);
    const yaGira = await navegadorGiraSolo();
    const url = URL.createObjectURL(archivo);
    let img;
    try { img = await cargarImagen(url); } finally { URL.revokeObjectURL(url); }

    const o = yaGira ? 1 : orientacion;
    const w0 = img.naturalWidth, h0 = img.naturalHeight;
    const escala = Math.min(1, AURAM.fotoMaxLado / Math.max(w0, h0));
    const w = Math.round(w0 * escala), h = Math.round(h0 * escala);
    const gira = o >= 5 && o <= 8;

    const c = document.createElement("canvas");
    c.width = gira ? h : w;
    c.height = gira ? w : h;
    const ctx = c.getContext("2d");
    switch (o) {
      case 2: ctx.transform(-1, 0, 0, 1, w, 0); break;
      case 3: ctx.transform(-1, 0, 0, -1, w, h); break;
      case 4: ctx.transform(1, 0, 0, -1, 0, h); break;
      case 5: ctx.transform(0, 1, 1, 0, 0, 0); break;
      case 6: ctx.transform(0, 1, -1, 0, h, 0); break;
      case 7: ctx.transform(0, -1, -1, 0, h, w); break;
      case 8: ctx.transform(0, -1, 1, 0, 0, w); break;
    }
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, w, h);
    return c;
  }

  window.Fotos = { prepararFoto: prepararFoto, leerOrientacion: leerOrientacion };
})();
