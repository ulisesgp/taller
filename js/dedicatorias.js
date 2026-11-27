/* Dedicatorias sin IA: detecta la ocasión por palabras clave y elige textos del banco. */
(function () {
  "use strict";

  // Orden = prioridad (si el texto trae varias, gana la primera de la lista).
  // Las palabras van SIN acentos y en minúsculas.
  const OCASIONES = [
    { id: "aniversario", etiqueta: "Aniversario", claves: /\b(aniversario\w*|meses juntos|anos juntos|mesiversario)\b/ },
    { id: "cumpleanos", etiqueta: "Cumpleaños", claves: /\b(cumple\w*|cumpleanos|birthday|b ?day|happy birthday)\b/ },
    { id: "graduacion", etiqueta: "Graduación", claves: /\b(gradua\w*|egres\w*|titulacion|fin de curso|fin de semestre)\b/ },
    { id: "navidad", etiqueta: "Navidad", claves: /\b(navidad\w*|naviden\w*|nochebuena|posada\w*|santa claus|reyes magos|fiestas decembrinas|diciembre|ano nuevo)\b/ },
    { id: "madres", etiqueta: "Día de las Madres", claves: /\b(mama|mami|mamita|mamacita|madre|madres|jefa|jefecita|10 de mayo|diez de mayo)\b/ },
    { id: "padre", etiqueta: "Día del Padre", claves: /\b(papa|papi|papito|padre|jefe|jefecito|dia del padre)\b/ },
    { id: "pareja", etiqueta: "Pareja / San Valentín", claves: /\b(novi[oa]s?|amor|mi vida|pareja|espos[oa]|san valentin|valentin|14 de febrero|catorce de febrero|crush|te amo|enamorad\w*)\b/ },
    { id: "agradecimiento", etiqueta: "Agradecimiento", claves: /\b(maestr[oa]s?|profe\w*|docente\w*|gracias|agradec\w*|tutor\w*|asesor\w*|doctor\w*|director\w*|entrenador\w*)\b/ },
    { id: "amistad", etiqueta: "Amistad", claves: /\b(amig[oa]s?|amiguit[oa]s?|amistad|bff|bestie|compa|compas|carnal\w*|cuate\w*)\b/ }
  ];

  function normalizar(t) {
    return (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function detectarOcasion(texto) {
    const n = normalizar(texto);
    for (let i = 0; i < OCASIONES.length; i++) {
      if (OCASIONES[i].claves.test(n)) return OCASIONES[i];
    }
    return null;
  }

  // «es para mi tía Rosa.» → «mi tía Rosa»
  function limpiarPara(texto) {
    return texto.trim()
      .replace(/^(es |son |la quiero regalar a |se la voy a regalar a |quiero regalarsela a |regalo para |para )+/i, "")
      .replace(/[.!¡¿?,;:]+$/g, "")
      .trim();
  }

  function rellenar(t, forma, para) {
    return t.replace(/\{forma\}/g, forma.enFrase).replace(/\{para\}/g, para);
  }

  function sugerir(texto, forma) {
    const oc = detectarOcasion(texto);
    if (oc) {
      const grupo = BANCO[oc.id] || {};
      const lista = grupo[forma.id] || grupo._ || [];
      return { ocasion: oc.id, etiqueta: "Ocasión: " + oc.etiqueta, opciones: lista.map(function (t) { return rellenar(t, forma, ""); }) };
    }
    const para = limpiarPara(texto) || "ti";
    return {
      ocasion: "general",
      etiqueta: "Dedicatoria especial",
      opciones: BANCO.general.map(function (t) { return rellenar(t, forma, para); })
    };
  }

  window.Dedicatorias = { sugerir: sugerir, detectarOcasion: detectarOcasion, normalizar: normalizar };
})();
