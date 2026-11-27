/* =========================================================
   CONFIGURACIÓN DE AURAM
   Aquí se cambia todo lo que es "de la marca" sin tocar el resto del código.
   ========================================================= */
window.AURAM = {
  empresa: "Auram, S.A. de C.V.",
  taller: "Del molde a tu vela",
  escuela: "CECyT 13 «Ricardo Flores Magón», IPN",
  ciudad: "Ciudad de México", // aparece junto a la fecha del diploma ("" para quitarla)
  lema: "Aromas que abrazan tu hogar",
  instagram: "@auram_.oficial",

  // Logo completo (emblema + AURAM + leyenda) y solo el emblema circular
  logo: "assets/logo/auram-logo.png",
  emblema: "assets/logo/auram-emblema.png",

  // Colores de las imágenes descargables (tomados del logo)
  colores: {
    fondo: "#FBF6EE",     // crema
    arena: "#F3E4DE",     // crema rosado
    tinta: "#3A1519",     // vino muy oscuro
    tintaSuave: "#6B4448",
    primario: "#7E1F2B",  // vino del logo
    primarioOscuro: "#5E1520",
    acento: "#C98A8F",    // rosa empolvado
    salvia: "#4E6A43"
  },

  // Formas de los moldes de Auram.
  //  id:       nombre interno, sin espacios ni acentos (se usa en las dedicatorias)
  //  nombre:   cómo se muestra en pantalla
  //  enFrase:  cómo se dice en una frase: «una vela en forma de ___»
  //  imagen:   dibujo del molde
  formas: [
    { id: "nochebuena", nombre: "Nochebuena", enFrase: "nochebuena", imagen: "assets/moldes/nochebuena.svg" },
    { id: "estrella", nombre: "Estrella", enFrase: "estrella", imagen: "assets/moldes/estrella.svg" },
    { id: "copo", nombre: "Copo de nieve", enFrase: "copo de nieve", imagen: "assets/moldes/copo.svg" },
    { id: "pinguino", nombre: "Pingüino", enFrase: "pingüino", imagen: "assets/moldes/pinguino.svg" },
    { id: "muneco", nombre: "Muñeco de nieve", enFrase: "muñeco de nieve", imagen: "assets/moldes/muneco.svg" },
    { id: "pino", nombre: "Pino", enFrase: "pino", imagen: "assets/moldes/pino.svg" },
    { id: "casita", nombre: "Casita", enFrase: "casita", imagen: "assets/moldes/casita.svg" },
    { id: "angelito", nombre: "Angelito", enFrase: "angelito", imagen: "assets/moldes/angelito.svg" },
    { id: "hoja", nombre: "Hoja", enFrase: "hoja", imagen: "assets/moldes/hoja.svg" },
    { id: "bellota", nombre: "Bellota", enFrase: "bellota", imagen: "assets/moldes/bellota.svg" },
    { id: "flor", nombre: "Flor", enFrase: "flor", imagen: "assets/moldes/flor.svg" }
  ],

  // Textos fijos
  textoDiploma: "Por haber cursado el taller «Del molde a tu vela», impartido por Auram, S.A. de C.V.",
  fraseRedes: "Yo hice mi vela en el taller de Auram",

  // Tamaño máximo (en píxeles, lado más largo) al que se reduce la foto antes de usarla
  fotoMaxLado: 1600
};
