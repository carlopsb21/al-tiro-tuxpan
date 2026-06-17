# ¡Al Tiro Tuxpan Oficial 🎬

Plataforma multimedia comunitaria de periodismo ciudadano y documentales enfocada en visibilizar las problemáticas y experiencias reales de **Tuxpan, Veracruz**.

## 🌐 Ver el sitio en vivo

> Después de publicar en GitHub Pages, tu URL será:
> `https://TU-USUARIO.github.io/al-tiro-tuxpan/`

---

## 📁 Estructura del proyecto

```
al-tiro-tuxpan/
│
├── index.html          → Página principal
├── mapa.html           → Mapa interactivo de zonas afectadas
├── README.md           → Este archivo
│
├── css/
│   └── styles.css      → Estilos globales (variables, componentes)
│
├── js/
│   ├── main.js         → Lógica de index.html (navbar, reveal, formulario)
│   └── mapa.js         → Lógica del mapa (Leaflet, marcadores, filtros)
│
├── fonts/
│   ├── Adum-Regular.woff2       ← COLOCA AQUÍ tu fuente Adum
│   ├── Adum-Regular.woff        ← (opcional, compatibilidad)
│   ├── Ballpoint.woff2          ← COLOCA AQUÍ tu fuente Ballpoint
│   ├── Ballpoint.woff           ← (opcional)
│   └── README-fonts.txt         → Instrucciones de instalación
│
└── img/
    ├── banner.jpg               ← COLOCA AQUÍ tu imagen de banner principal
    ├── logo.png                 ← COLOCA AQUÍ tu logo
    ├── og-image.jpg             ← Imagen para redes sociales (1200×630px)
    └── README-img.txt           → Instrucciones de imágenes
```

---

## 🚀 Publicar en GitHub Pages

### Paso 1 — Crear el repositorio
1. Ve a [github.com](https://github.com) e inicia sesión.
2. Clic en **"New repository"**.
3. Nómbralo `al-tiro-tuxpan` (o como prefieras).
4. Márcalo como **Public**.
5. **No** inicialices con README (ya tienes uno).
6. Clic en **"Create repository"**.

### Paso 2 — Subir los archivos
**Opción A — Desde el navegador (más fácil):**
1. En tu repositorio vacío, clic en **"uploading an existing file"**.
2. Arrastra toda la carpeta del proyecto.
3. Clic en **"Commit changes"**.

**Opción B — Desde la terminal (Git):**
```bash
cd al-tiro-tuxpan
git init
git add .
git commit -m "Primer commit - Al Tiro Tuxpan Oficial"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/al-tiro-tuxpan.git
git push -u origin main
```

### Paso 3 — Activar GitHub Pages
1. Ve a tu repositorio → **Settings**.
2. En el menú lateral, clic en **Pages**.
3. En **"Source"**, selecciona `Deploy from a branch`.
4. En **"Branch"**, selecciona `main` y carpeta `/ (root)`.
5. Clic en **Save**.
6. Espera 1-2 minutos y tu sitio estará en:
   `https://TU-USUARIO.github.io/al-tiro-tuxpan/`

---

## 🎨 Personalización rápida

### Colores (en `css/styles.css`)
```css
:root {
  --color-blue-strong: #1565C0;   /* Azul fuerte */
  --color-blue-light:  #42A5F5;   /* Azul claro  */
  --color-orange:      #FF6D00;   /* Naranja      */
  --color-black:       #0a0a0f;   /* Fondo negro  */
}
```

### Fuentes
1. Coloca `Adum-Regular.woff2` y `Ballpoint.woff2` en `/fonts/`.
2. En `css/styles.css`, descomenta el bloque `@font-face` al inicio del archivo.

### Banner principal
En `css/styles.css`, busca `.hero-bg` y cambia:
```css
/* Reemplaza esta línea: */
background: linear-gradient(...);
/* Por: */
background-image: url('../img/banner.jpg');
```

### Redes sociales
En `index.html`, busca los comentarios `── Actualiza el href ──` y reemplaza:
- `https://www.youtube.com/@AlTiroTuxpan` → tu canal real
- `https://www.tiktok.com/@altiro.tuxpan` → tu TikTok real
- `https://www.facebook.com/AlTiroTuxpan` → tu Facebook real
- `altiro.tuxpan@gmail.com` → tu correo real

### Agregar videos reales
En `index.html`, busca cada `.video-thumb` y reemplázalo con:
```html
<div style="aspect-ratio:16/9; overflow:hidden;">
  <iframe width="100%" height="100%"
    src="https://www.youtube.com/embed/TU_ID_VIDEO"
    frameborder="0" allowfullscreen></iframe>
</div>
```

### Agregar marcadores al mapa
En `js/mapa.js`, agrega un objeto al array `MARCADORES`:
```javascript
{
  id: 11,                          // número único
  tipo: 'drenaje',                 // drenaje | inseguridad | bache | otro
  lat:  20.9570,                   // latitud real
  lng: -97.4040,                   // longitud real
  titulo: 'Nombre del problema',
  descripcion: 'Descripción del reporte...',
  colonia: 'Col. Tu Colonia',
  fecha:   'Jun 2025',
  urgente: true,                   // true = marcador más grande y urgente
},
```

---

## 📦 Dependencias externas (CDN — no requieren instalación)

| Librería | Uso | Versión |
|----------|-----|---------|
| [Leaflet.js](https://leafletjs.com) | Mapa interactivo | 1.9.4 |
| [CartoDB Dark](https://carto.com/basemaps/) | Tiles del mapa oscuro | — |
| [OpenStreetMap](https://openstreetmap.org) | Datos cartográficos | — |

No se requiere npm, webpack ni ninguna herramienta de build. El sitio es HTML/CSS/JS puro.

---

## 📋 Checklist antes de publicar

- [ ] Colocar fuentes `Adum-Regular.woff2` y `Ballpoint.woff2` en `/fonts/`
- [ ] Actualizar URLs de redes sociales en `index.html`
- [ ] Actualizar correo en el botón de Gmail
- [ ] Agregar imagen de banner en `/img/banner.jpg`
- [ ] Agregar logo en `/img/logo.png`
- [ ] Reemplazar videos placeholder con iframes reales de YouTube
- [ ] Actualizar estadísticas (reportes, documentales, colonias) en `index.html`
- [ ] Actualizar coordenadas de marcadores reales en `js/mapa.js`
- [ ] Probar en móvil y computadora antes de publicar

---

## 📬 Contacto del proyecto

- 📧 Email: `altiro.tuxpan@gmail.com`
- 📍 Ubicación: Tuxpan, Veracruz, México
- 🎬 YouTube: [Al Tiro Tuxpan](https://www.youtube.com/@AlTiroTuxpan)

---

*Hecho con ❤️ desde Tuxpan, Veracruz. Periodismo ciudadano, sin filtros.*
