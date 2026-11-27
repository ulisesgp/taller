/* Banco de dedicatorias: base.
   Estructura final: BANCO[ocasion][idDeForma] = [opción 1, opción 2, ...]
   Las dedicatorias de cada forma están en banco-formas-1.js … banco-formas-4.js.
   Ocasiones: madres, padre, cumpleanos, navidad, pareja, amistad, aniversario, graduacion, agradecimiento */
window.BANCO = {
  // Respaldo "_": se usa si una forma no tiene dedicatorias propias. {forma} = nombre de la forma.
  madres: { _: [
    "Mamá, te hice esta vela en forma de {forma} con mis propias manos. Cuando la enciendas, piensa en todo lo que te quiero.",
    "Para la mujer que ilumina mi vida: una vela de {forma} hecha por mí. Feliz día, mamá."
  ] },
  padre: { _: [
    "Papá, hice esta vela en forma de {forma} con mis propias manos para darte las gracias por todo. Feliz día.",
    "Una vela de {forma} para el mejor papá: que su luz te recuerde lo mucho que te quiero."
  ] },
  cumpleanos: { _: [
    "¡Feliz cumpleaños! Hice esta vela de {forma} para que la enciendas y pidas un deseo. Que se te cumpla todo.",
    "Una vela en forma de {forma}, hecha por mí, para celebrar tu día. ¡Feliz cumpleaños!"
  ] },
  navidad: { _: [
    "Feliz Navidad. Hice esta vela de {forma} para que ilumine tus noches de diciembre. Felices fiestas.",
    "Una vela en forma de {forma} para llenar tu casa de calor esta Navidad."
  ] },
  pareja: { _: [
    "Te hice esta vela en forma de {forma} pensando en ti en cada paso. Cuando la enciendas, acuérdate de mí.",
    "Una vela de {forma} hecha con mis manos y con todo mi cariño. Te quiero."
  ] },
  amistad: { _: [
    "Te hice esta vela de {forma} para darte las gracias por tu amistad. Que su luz te recuerde que aquí estoy.",
    "Una vela en forma de {forma}, hecha a mano para mi amistad favorita."
  ] },
  aniversario: { _: [
    "Feliz aniversario. Hice esta vela de {forma} para celebrar todo lo que hemos construido juntos.",
    "Una vela en forma de {forma} para celebrarnos. Gracias por cada día."
  ] },
  graduacion: { _: [
    "¡Felicidades por tu graduación! Te hice esta vela de {forma} para celebrar todo tu esfuerzo.",
    "Una vela en forma de {forma} para iluminar el camino que empiezas hoy. ¡Felicidades!"
  ] },
  agradecimiento: { _: [
    "Gracias por todo. Hice esta vela de {forma} con mis manos para que sepas lo mucho que lo valoro.",
    "Una vela en forma de {forma} para decirte gracias, con todo mi cariño."
  ] },

  /* Dedicatoria general: cuando no se reconoce la ocasión.
     {para} = lo que escribió la persona; {forma} = nombre de la forma. */
  general: [
    "Para {para}: te hice esta vela en forma de {forma} con mis propias manos. Cuando la enciendas, que te recuerde lo importante que eres para mí.",
    "Esta vela de {forma} es para {para}. La hice despacito y con cariño, para que su luz te acompañe.",
    "Para {para}, con mucho cariño: una vela en forma de {forma} hecha a mano. Que ilumine tus días como tú iluminas los míos."
  ]
};

/* Agrega las dedicatorias de una forma: agregarForma("pino", { madres: [...], padre: [...], ... }) */
window.agregarForma = function (id, porOcasion) {
  Object.keys(porOcasion).forEach(function (oc) {
    BANCO[oc] = BANCO[oc] || {};
    BANCO[oc][id] = porOcasion[oc];
  });
};
