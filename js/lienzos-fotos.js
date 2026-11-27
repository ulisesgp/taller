/* Lienzos con la foto de la vela: historia, recuerdo y regalo. */
(function () {
  "use strict";
  const C = AURAM.colores;
  const u = Lienzos._u;

  function fondoCalido(ctx, W, H) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#FCF8F2"); g.addColorStop(1, "#F2DCD6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Manchas suaves de luz de vela
    [[W * .92, H * .06, W * .6, "rgba(201,138,143,.30)"], [W * .04, H * .75, W * .65, "rgba(126,31,43,.09)"]].forEach(function (b) {
      const r = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
      r.addColorStop(0, b[3]); r.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    });
    u.grano(ctx, W, H, .04);
    // Marco fino de doble línea
    ctx.strokeStyle = C.primario; ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.lineWidth = 1.5; ctx.strokeRect(40, 40, W - 80, H - 80);
  }

  // Foto en marco blanco tipo instantánea, un poquito girada.
  function marcoFoto(ctx, foto, x, y, w, h, grados) {
    const borde = 22;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(grados * Math.PI / 180);
    ctx.shadowColor = "rgba(58,21,25,.26)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.fillStyle = "#FFFFFF";
    u.rr(ctx, -w / 2, -h / 2, w, h, 26); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.save();
    u.rr(ctx, -w / 2 + borde, -h / 2 + borde, w - borde * 2, h - borde * 2, 14); ctx.clip();
    u.fotoCover(ctx, foto, -w / 2 + borde, -h / 2 + borde, w - borde * 2, h - borde * 2);
    ctx.restore();
    ctx.restore();
  }

  function destellos(ctx, lista) {
    lista.forEach(function (p) { u.destello(ctx, p[0], p[1], p[2], p[3] || C.acento); });
  }

  /* ---------- 2) Historia 1080 × 1920 ---------- */
  async function historia(nombre, foto) {
    await u.cargarFuentes();
    const emblema = await u.cargarEmblema();
    const W = 1080, H = 1920;
    const [c, ctx] = u.lienzo(W, H);
    fondoCalido(ctx, W, H);

    u.firmaMarca(ctx, emblema, W / 2, 270, 120);
    marcoFoto(ctx, foto, 110, 380, 860, 960, -2.5);
    destellos(ctx, [[120, 380, 34, C.primario], [985, 1330, 28, C.primario], [960, 420, 16], [90, 1250, 14]]);

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = C.tinta;
    const f = u.parrafoAjustado(ctx, AURAM.fraseRedes, "700", u.F_TIT, 80, 52, 900, 210, 1.15);
    u.dibujarLineas(ctx, f.lineas, W / 2, 1490, f.px, 1.15);

    ctx.fillStyle = C.primario;
    u.ajustarFuente(ctx, nombre, "700", u.F_MANO, 104, 56, 900);
    ctx.fillText(nombre, W / 2, 1640);

    ctx.fillStyle = C.tintaSuave; ctx.font = "800 32px " + u.F_TXT;
    ctx.fillText("Taller «" + AURAM.taller + "» · " + AURAM.instagram, W / 2, 1735);
    return c;
  }

  /* ---------- 3a) Recuerdo 1080 × 1350 ---------- */
  async function recuerdo(nombre, foto, forma) {
    await u.cargarFuentes();
    const emblema = await u.cargarEmblema();
    const W = 1080, H = 1350;
    const [c, ctx] = u.lienzo(W, H);
    fondoCalido(ctx, W, H);

    marcoFoto(ctx, foto, 120, 80, 840, 860, 1.5);
    destellos(ctx, [[110, 120, 26, C.primario], [975, 900, 22, C.primario], [990, 160, 12]]);

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = C.tinta;
    const titulo = "Mi vela en forma de " + forma.enFrase;
    u.ajustarFuente(ctx, titulo, "700", u.F_MANO, 92, 54, 920);
    ctx.fillText(titulo, W / 2, 1030);

    ctx.fillStyle = C.tintaSuave;
    const sub = "Hecha a mano por " + nombre;
    u.ajustarFuente(ctx, sub, "700", u.F_TXT, 38, 26, 920);
    ctx.fillText(sub, W / 2, 1102);
    ctx.font = "400 30px " + u.F_TXT;
    ctx.fillText(u.fechaHoy(), W / 2, 1150);

    u.firmaMarca(ctx, emblema, W / 2, 1238, 78);
    return c;
  }

  /* ---------- 3b) Regalo 1080 × 1350 ---------- */
  async function regalo(nombre, foto, dedicatoria) {
    await u.cargarFuentes();
    const emblema = await u.cargarEmblema();
    const W = 1080, H = 1350;
    const [c, ctx] = u.lienzo(W, H);
    fondoCalido(ctx, W, H);

    marcoFoto(ctx, foto, 160, 70, 760, 620, -1.5);

    // Tarjeta de la dedicatoria
    ctx.save();
    ctx.shadowColor = "rgba(58,21,25,.14)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = "#FFFDFB";
    u.rr(ctx, 80, 730, W - 160, 450, 30); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = C.acento; ctx.lineWidth = 2.5;
    u.rr(ctx, 100, 750, W - 200, 410, 20); ctx.stroke();
    ctx.fillStyle = "#FFFDFB"; ctx.fillRect(W / 2 - 34, 735, 68, 30);
    u.destello(ctx, W / 2, 750, 24, C.primario);

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = C.tinta;
    const d = u.parrafoAjustado(ctx, "«" + dedicatoria + "»", "700", u.F_MANO, 62, 34, W - 300, 290, 1.2);
    u.dibujarLineas(ctx, d.lineas, W / 2, 935, d.px, 1.2);

    ctx.fillStyle = C.primario;
    const firma = "Con cariño, " + nombre;
    u.ajustarFuente(ctx, firma, "800", u.F_TXT, 36, 24, W - 320);
    ctx.fillText(firma, W / 2, 1120);

    u.firmaMarca(ctx, emblema, W / 2, 1255, 70);
    return c;
  }

  Lienzos.historia = historia;
  Lienzos.recuerdo = recuerdo;
  Lienzos.regalo = regalo;
})();
