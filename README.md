# Del molde a tu vela · Auram

Página web del taller gratuito **«Del molde a tu vela»** de **Auram, S.A. de C.V.** (microempresa del CECyT 13 «Ricardo Flores Magón», IPN), parte de nuestro programa de Responsabilidad Social Empresarial (ISO 26000: creación de empleo y capacitación).

Al terminar el taller, cada participante escanea un código QR y en esta página:

1. Escribe su nombre.
2. Toma o sube una foto de su vela y elige la forma del molde.
3. Descarga su **diploma** (PNG).
4. Descarga o comparte una **imagen para historias** (1080 × 1920).
5. Crea un **recuerdo** para sí (1080 × 1350) o una **imagen de regalo con dedicatoria** (1080 × 1350) y la comparte por WhatsApp.

Todo funciona dentro del celular de cada persona: **no hay servidor, ni base de datos, ni inteligencia artificial**, y las fotos **nunca se suben a internet**. Es 100 % gratis.

---

## Contenido de la carpeta

```
auram-taller/
├── index.html            ← la página
├── favicon.ico           ← ícono de la pestaña del navegador
├── .nojekyll             ← archivo vacío que GitHub Pages necesita (no lo borres)
├── css/
│   └── styles.css        ← diseño y colores de la página
├── js/
│   ├── config.js         ← ⭐ LO QUE MÁS VAS A EDITAR: logo, formas, colores, textos
│   ├── banco-base.js     ← dedicatorias de respaldo y dedicatoria general
│   ├── banco-formas-1.js ← dedicatorias de Nochebuena, Estrella y Copo de nieve
│   ├── banco-formas-2.js ← dedicatorias de Pingüino, Muñeco de nieve y Pino
│   ├── banco-formas-3.js ← dedicatorias de Casita y Angelito
│   ├── banco-formas-4.js ← dedicatorias de Hoja, Bellota y Flor
│   ├── dedicatorias.js   ← detecta la ocasión por palabras clave
│   ├── fotos.js          ← endereza y reduce las fotos del celular
│   ├── lienzos.js        ← dibuja el diploma
│   ├── lienzos-fotos.js  ← dibuja las imágenes con la foto
│   └── app.js            ← el recorrido paso a paso
└── assets/
    ├── logo/             ← logo de Auram (completo, emblema e íconos)
    └── moldes/           ← dibujos de las formas de los moldes
```

---

## Publicar la página gratis en GitHub Pages (paso a paso)

No necesitas instalar nada: todo se hace desde el navegador.

### 1. Crea una cuenta de GitHub
1. Entra a <https://github.com/signup>.
2. Escribe un correo, una contraseña y un nombre de usuario (por ejemplo `auram-cecyt13`).
   ⚠️ **El nombre de usuario aparecerá en la dirección de la página**, elígelo con cuidado.
3. Confirma tu correo.

### 2. Crea un repositorio (la "carpeta" en internet)
1. Ya con tu sesión abierta, entra a <https://github.com/new>.
2. En **Repository name** escribe: `taller` (o el nombre que quieras, sin espacios ni acentos).
3. Marca **Public** (GitHub Pages gratis solo funciona con repositorios públicos).
4. Da clic en **Create repository**.

### 3. Sube los archivos
1. En la página del repositorio nuevo, da clic en el enlace **uploading an existing file**.
2. Abre la carpeta `auram-taller` en tu computadora, **selecciona todo lo que hay dentro** (`index.html`, `css`, `js`, `assets`, `README.md`, `.nojekyll`) y **arrástralo** a la página de GitHub.
   - Sube el **contenido** de la carpeta, no la carpeta `auram-taller` completa: `index.html` debe quedar en la "raíz" del repositorio.
   - El archivo `.nojekyll` está oculto en Windows. Si no lo ves, no pasa nada: la página funciona igual.
3. Espera a que terminen de cargar y da clic en el botón verde **Commit changes**.

### 4. Activa GitHub Pages
1. En tu repositorio, entra a **Settings** (Configuración) → en el menú de la izquierda, **Pages**.
2. En **Source** elige **Deploy from a branch**.
3. En **Branch** elige **main** y la carpeta **/ (root)**. Da clic en **Save**.
4. Espera de 1 a 3 minutos y recarga. Arriba aparecerá: **"Your site is live at…"** con tu dirección, que se verá así:

   ```
   https://TU-USUARIO.github.io/taller/
   ```

5. Ábrela en tu celular para probarla. ¡Listo! Ya está disponible las 24 horas.

### 5. Genera el código QR
Pásale esa dirección a quien te ayudó con la página para generar el QR en PNG, o hazlo tú en cualquier generador gratuito. **Prueba el QR con dos celulares distintos antes de imprimirlo.**

### Cómo hacer cambios después
1. Entra al repositorio en GitHub y abre el archivo que quieras cambiar (por ejemplo `js/config.js`).
2. Da clic en el ícono del lápiz ✏️ (**Edit this file**), haz el cambio y da clic en **Commit changes**.
3. Para reemplazar una imagen (por ejemplo, el logo), entra a la carpeta, da clic en **Add file → Upload files** y sube el archivo nuevo **con el mismo nombre**.
4. En 1 o 2 minutos la página se actualiza sola. Si no ves el cambio en tu celular, recarga la página.

> La dirección **no cambia** cuando editas, así que el QR impreso sigue funcionando.

---

## Personalizar

### El logo
El logo se recortó del póster de Auram y quedó con fondo transparente en `assets/logo/`:
- `auram-logo.png`: logo completo (emblema + AURAM + «Velas aromáticas artesanales»). Aparece en la bienvenida y en el diploma.
- `auram-emblema.png`: solo el círculo con la A. Aparece en las imágenes para redes, el recuerdo y el regalo.
- `auram-emblema-96.png`, `favicon-32.png`, `apple-touch-icon.png` y `favicon.ico` (en la carpeta principal): íconos pequeños.

Si algún día tienen el logo original en mejor calidad, súbanlo **con los mismos nombres** y todo se actualiza solo.

### Cambiar las formas de los moldes
En `js/config.js`, en la lista `formas`, cada forma tiene:
```js
{ id: "estrella", nombre: "Estrella", enFrase: "estrella", imagen: "assets/moldes/estrella.svg" },
```
- `id`: nombre interno **sin espacios ni acentos** (se usa en las dedicatorias).
- `nombre`: cómo aparece en el botón.
- `enFrase`: cómo se lee dentro de una frase: «una vela en forma de **___**».
- `imagen`: dibujo o foto del molde (cuadrada se ve mejor).

Si agregas una forma nueva y no le escribes dedicatorias propias, la página usa automáticamente las de respaldo (`_`) de cada ocasión.

### Cambiar los colores
- Página: al inicio de `css/styles.css`, en `:root`.
- Imágenes descargables: en `js/config.js`, en `colores`.

### Agregar o cambiar dedicatorias
Abre el archivo `js/banco-formas-…js` de la forma que quieras. Cada forma tiene sus 9 ocasiones (`madres`, `padre`, `cumpleanos`, `navidad`, `pareja`, `amistad`, `aniversario`, `graduacion`, `agradecimiento`), con 2 frases cada una. Escribe la frase entre comillas `"…"` y sepárala de la siguiente con una coma. Si la frase lleva comillas, usa las latinas « ».

Para un molde nuevo, copia un bloque `agregarForma("…", { … });` completo, cambia el `id` por el de la forma nueva (el mismo que pusiste en `config.js`) y escribe sus frases.

### Agregar palabras clave para detectar ocasiones
En `js/dedicatorias.js`, en la lista `OCASIONES`. Escríbelas **sin acentos y en minúsculas**, separadas por `|`.

---

## Probar en tu computadora (opcional)
Las imágenes no se generan si abres `index.html` con doble clic (el navegador lo bloquea por seguridad). Para probar en tu computadora, con Python instalado:

```bash
cd auram-taller
python -m http.server 8000
```

y abre <http://localhost:8000>. O simplemente pruébalo directo en GitHub Pages.

---

## Compatibilidad
- Chrome en Android y Safari en iPhone (iOS 15.4 o más reciente).
- **Compartir**: en celulares que lo permiten, se abre el menú de compartir del teléfono con la imagen. Si no se puede, la imagen se descarga y se abre WhatsApp con el texto de la dedicatoria para adjuntarla.
- Las tipografías vienen de Google Fonts (gratis). Si no hay internet al momento, la página usa las letras del celular.

## Privacidad
Las fotos y nombres se procesan solo dentro del navegador de cada persona y se borran al cerrar la página. No se guardan ni se envían a ningún lado.
