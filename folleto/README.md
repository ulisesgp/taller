# Folleto interactivo · Auram «Del molde a tu vela»

Folleto en línea, tipo **tríptico**, del programa de responsabilidad social de **Auram, S.A. de C.V.**

- **Práctica No. 4** · Guía de responsabilidad social para mi empresa
- **Ética y Responsabilidad Social** · Grupo 5IM3 · Equipo 6
- Instituto Politécnico Nacional · CECyT No. 13 «Ricardo Flores Magón»

El folleto se abre, se voltea y se cierra con animaciones en 3D. Se recorre con botones, con las flechas del teclado o deslizando el dedo en el celular.

---

## 1. Qué hay en cada carpeta

```
folleto-auram/
├── index.html            ← la página del folleto (todos los textos están aquí)
├── css/
│   └── estilos.css       ← colores, letras, tamaños y animaciones
├── js/
│   ├── folleto.js        ← abrir, cerrar, voltear y navegar el folleto
│   ├── asistente.js      ← Vela, la asistente (preguntas y respuestas)
│   ├── calculadora.js    ← calculadora «¿Cuánto gano con mi vela?»
│   └── qr.js             ← genera el código QR dentro de la página (sin internet)
├── img/
│   ├── logo/             ← logotipo y emblema de Auram
│   ├── portada-velas.svg ← velas de pino, nochebuena y pingüino (flamas animadas)
│   ├── diagnostico.svg
│   ├── propuesta.svg
│   ├── estrategia-1.svg  ← difusión digital
│   ├── estrategia-2.svg  ← página web del taller
│   ├── estrategia-3.svg  ← asesorías (costos, precios y promoción)
│   ├── velas-decoracion.svg ← velas de copo de nieve, casita y angelito
│   ├── esencias.svg      ← los 6 aromas: lavanda, vainilla, naranja, menta, limón y romero
│   └── textura-papel.svg ← textura suave del papel
├── .nojekyll             ← indica a GitHub Pages que publique los archivos tal cual
└── README.md             ← este archivo
```

---

## 2. Cómo verlo en tu computadora

1. Abre la carpeta `folleto-auram`.
2. Haz doble clic en **`index.html`**. Se abre en tu navegador.

> Las letras (tipografías) se descargan de Google Fonts, así que con internet se ven mejor.
> El código QR funciona **sin internet**: se dibuja dentro de la página.

---

## 3. Cómo publicarlo gratis en GitHub Pages (paso a paso)

### A) Crear el repositorio
1. Entra a <https://github.com> e inicia sesión (o crea una cuenta gratis).
2. Arriba a la derecha, toca el botón **+** y elige **New repository**.
3. En **Repository name** escribe un nombre corto, por ejemplo `folleto`.
4. Deja marcado **Public**.
5. Toca **Create repository**.

### B) Subir los archivos
1. En la página del repositorio nuevo, toca el enlace **uploading an existing file**
   (o **Add file → Upload files**).
2. Abre la carpeta `folleto-auram` en tu computadora, **selecciona todo su contenido**
   (`index.html`, `README.md`, `.nojekyll` y las carpetas `css`, `js` e `img`)
   y **arrástralo** a la página de GitHub.
   - Importante: sube lo que está **dentro** de `folleto-auram`, no la carpeta completa.
     El archivo `index.html` debe quedar en la raíz del repositorio.
   - Si no ves el archivo `.nojekyll` (está oculto), no pasa nada: el folleto funciona sin él.
3. Abajo, toca **Commit changes**.

### C) Activar GitHub Pages
1. En el repositorio, ve a **Settings** (Configuración).
2. En el menú de la izquierda, toca **Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. En **Branch** elige **main** y la carpeta **/ (root)**. Toca **Save**.
5. Espera 1 o 2 minutos y recarga la página. Arriba aparecerá la dirección de tu folleto, por ejemplo:
   `https://TU-USUARIO.github.io/folleto/`

### D) Hacer cambios después
1. En GitHub, abre el archivo que quieras cambiar (por ejemplo `index.html`).
2. Toca el ícono del lápiz (**Edit**), haz tu cambio y toca **Commit changes**.
3. Espera un minuto y recarga tu folleto (si no ves el cambio, recarga con **Ctrl + F5**).

---

## 4. Diseño: colores, modelos de velas y movimiento

- **Colores:** el vino (guinda) del logotipo de Auram, con crema y dorado suave, igual que en el
  Instagram oficial ([@auram_.oficial](https://www.instagram.com/auram_.oficial/)) y en la tarjeta
  «Nuestros aromas y diseños».
- **Velas dibujadas:** solo los 8 diseños reales de Auram: Nochebuena, Estrella, Copo de nieve,
  Pingüino, Muñeco de nieve, Pino, Casitas y Angelito.
- **Aromas dibujados:** solo los 6 reales: Lavanda, Vainilla, Naranja, Menta, Limón y Romero.
- **Movimiento automático (sin tocar nada):**
  - copos de nieve, destellos dorados, chispas de vela y hojitas de lavanda, naranja y menta
    que flotan sobre la «mesa»;
  - el folleto cerrado flota suavemente y el título de la portada tiene un brillo dorado;
  - las flamas de todas las velas parpadean y cada ilustración tiene su detalle animado
    (el reloj avanza, el megáfono suena, la gráfica crece, el aroma sube del frasco…);
  - los elementos que se pueden tocar (botón «Abrir folleto», etiqueta ISO 26000, tarjetas
    y valores) se mueven un poco para invitar a tocarlos.
- Todo el movimiento se apaga solo si el dispositivo tiene activada la opción **«reducir movimiento»**.

---

## 5. Vela (asistente) y calculadora

### Vela, la asistente de Auram
- Botón dorado **«Pregúntale a Vela»** en la barra (en celular es un botón redondo flotante).
- Responde dudas sobre el taller (costo, fecha, modalidad, materiales, inscripción, constancia),
  los datos, la ISO 26000, las estrategias, Auram (misión, visión, valores, aromas, diseños, pedidos)
  y el equipo.
- **No usa inteligencia artificial**: reconoce palabras clave y responde **solo con datos del folleto**.
  Si le preguntan algo que no está en el folleto, lo dice en lugar de inventar.
- Algunas respuestas traen botones para ir directo al panel, abrir el Instagram o la calculadora.
- **Para agregar o cambiar respuestas:** abre `js/asistente.js` y edita la lista `TEMAS`.
  Cada tema tiene `claves` (palabras sin acentos que lo activan) y `texto` (la respuesta).

### Calculadora «¿Cuánto gano con mi vela?» (Estrategia III)
- Se abre con el botón de la calculadora en la barra, desde el panel **Estrategias**
  («Calcula el precio de tu vela») o pidiéndoselo a Vela.
- Escribes lo que gastaste en cera, mechas, esencias, moldes y otros, cuántas velas salieron
  y el porcentaje de ganancia. Muestra el costo por vela, el precio sugerido (redondeado a
  múltiplo de $5) y la ganancia por vela y total.
- El botón **«Usar un ejemplo»** llena valores ficticios para demostrarla en clase
  (se avisa que no son precios reales de Auram).

---

## 6. Cómo presentarlo en clase

| Acción | Cómo hacerlo |
|---|---|
| Abrir el folleto | Botón **Abrir folleto** en la portada |
| Panel siguiente / anterior | Botones **Siguiente** y **Anterior**, o flechas **→ ←** del teclado |
| Ir directo a un panel | Toca uno de los **puntos** de abajo |
| Primera / última página | Teclas **Inicio** y **Fin** |
| Ver la otra cara | **Ver exterior** / **Ver interior** |
| Preguntarle algo a Vela | Botón dorado **Pregúntale a Vela** |
| Calcular el precio de una vela | Botón de la calculadora o panel **Estrategias** |
| Cerrar el folleto | **Cerrar folleto** (vuelve a doblarse) |
| Pantalla completa (proyector) | Botón con el ícono de las esquinas |
| En celular | Desliza el dedo a la izquierda o a la derecha |

- En **computadora y proyector** se ve el tríptico completo; el panel activo se marca con una línea dorada.
- En **celular y tableta** se muestra un panel a la vez, con animación de vuelta de página.
- Si la persona tiene activada la opción **«reducir movimiento»** en su dispositivo, el folleto cambia
  de panel con un fundido suave, sin giros en 3D.
- Cada panel tiene su propia dirección. Por ejemplo, `.../#fundamentacion` abre directo ese panel.

Consejo para el proyector: usa una resolución de **1920 × 1080** o **1280 × 720** y activa **pantalla completa**.

---

## 7. Cómo cambiar las ilustraciones por fotos de sus velas

Todas las ilustraciones están en la carpeta **`img`** y se usan desde `index.html`.

### Opción fácil (sin tocar el código)
1. Prepara tu foto en formato **.jpg** o **.webp** y que pese **menos de 300 KB**
   (puedes reducirla gratis en <https://squoosh.app>).
2. Ponle **exactamente el mismo nombre** que la ilustración que quieres reemplazar,
   pero conservando su extensión. Ejemplo: `estrategia-1.jpg`.
3. Súbela a la carpeta `img`.
4. Abre `index.html`, busca el nombre de la ilustración (por ejemplo `estrategia-1.svg`)
   con **Ctrl + F** y cambia **solo la extensión**: `img/estrategia-1.svg` → `img/estrategia-1.jpg`.
5. Cambia también el texto `alt="..."` de esa imagen para que describa la foto nueva
   (por ejemplo: `alt="Vela aromática de Auram en forma de estrella"`). Ese texto lo leen
   los lectores de pantalla y aparece si la foto no carga.

### Dónde aparece cada ilustración

| Archivo | Lugar | Tamaño recomendado de la foto |
|---|---|---|
| `portada-velas.svg` | Portada | 1040 × 720 px (horizontal) |
| `diagnostico.svg` | Panel 2 · Diagnóstico | 960 × 600 px (horizontal) |
| `propuesta.svg` | Panel 4 · Propuesta | 960 × 600 px (horizontal) |
| `estrategia-1.svg` | Tarjeta I | 800 × 640 px |
| `estrategia-2.svg` | Tarjeta II | 800 × 640 px |
| `estrategia-3.svg` | Tarjeta III | 800 × 640 px |
| `velas-decoracion.svg` | Quiénes somos (1/2) | 640 × 440 px |
| `esencias.svg` (aromas) | Quiénes somos (2/2) | 640 × 440 px |

Notas:
- Si cambias una ilustración por una foto, esa imagen ya no tendrá movimiento propio
  (las animaciones viven dentro de cada archivo SVG). Todo lo demás funciona igual.
- Usen fotos **propias** de sus velas, sin personas reconocibles, para no tener problemas de derechos.
- Si la foto se ve cortada o muy pequeña, prueben con una foto más horizontal.

### Cambiar el logotipo
El logotipo está en `img/logo/`. Si tienen una versión nueva, reemplacen `auram-logo.png`
(portada) y `auram-emblema.png` (círculo de la barra de botones) con archivos **del mismo nombre**,
con fondo transparente.

---

## 8. Cambiar textos, colores o el enlace del QR

- **Textos:** todos están en `index.html`. Busca la frase con **Ctrl + F** y cámbiala.
  Cuida no borrar los signos `<` `>` de las etiquetas.
- **Cifras con contador:** cada número animado tiene su valor en `data-valor="..."`
  (por ejemplo `data-valor="58.8"`). Si cambias una cifra, cámbiala ahí **y** en el texto de al lado.
- **Colores:** al inicio de `css/estilos.css`, en la sección `:root`
  (por ejemplo `--vino-700` es el vino del logotipo).
- **Instagram:** el enlace está en `index.html`, en el bloque con `class="redes"`.
- **Enlace del QR y del botón «Abrir la página del taller»:**
  1. En `js/folleto.js`, cambia la línea `var TALLER_URL = 'https://ulisesgp.github.io/taller/';`
  2. En `index.html`, cambia el `href` del enlace con `id="enlace-taller"` y el texto
     que aparece debajo (`ulisesgp.github.io/taller`).
  El QR se vuelve a generar solo con la nueva dirección.

---

## 9. Accesibilidad y buenas prácticas incluidas

- Todos los botones tienen texto o una etiqueta para lectores de pantalla.
- Foco visible al navegar con **Tab**, y flechas del teclado para cambiar de panel.
- Contraste de texto de al menos 4.5:1 en todos los paneles.
- Todas las ilustraciones tienen texto alternativo.
- Respeta la opción «reducir movimiento» del sistema.
- Los paneles ocultos no reciben el foco del teclado.

---

## 10. Créditos

- Ilustraciones, íconos y diseño: creados para este proyecto (SVG originales).
- Código QR: `js/qr.js`, basado en el algoritmo de *QR Code generator library* de
  Project Nayuki (licencia MIT, aviso incluido en el archivo).
- Tipografías: Fraunces, Nunito y Caveat (Google Fonts, licencia SIL Open Font License).
