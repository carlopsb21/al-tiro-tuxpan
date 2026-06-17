INSTRUCCIONES DE IMÁGENES — Al Tiro Tuxpan Oficial
====================================================

Coloca aquí todas las imágenes del proyecto.

ARCHIVOS ESPERADOS:
───────────────────
  banner.jpg       → Imagen de fondo del hero/banner principal
                     Tamaño recomendado: 1920 × 1080 px
                     Formato: JPG (comprimido) o WebP

  logo.png         → Logo del proyecto (con fondo transparente)
                     Tamaño recomendado: 400 × 400 px
                     Formato: PNG con transparencia

  og-image.jpg     → Imagen para vista previa en redes sociales
                     (cuando alguien comparta el link)
                     Tamaño recomendado: 1200 × 630 px
                     Formato: JPG

CÓMO AGREGAR EL BANNER:
────────────────────────
Una vez que tengas banner.jpg en esta carpeta:

1. Abre css/styles.css
2. Busca la sección ".hero-bg"
3. Cambia:
     background: linear-gradient(...);
   Por:
     background-image: url('../img/banner.jpg');
     background-size: cover;
     background-position: center;

CÓMO AGREGAR EL LOGO EN LA NAVBAR:
────────────────────────────────────
En index.html, busca el div .navbar-brand y agrega:
  <img src="img/logo.png" alt="Logo Al Tiro Tuxpan"
       style="height:36px; width:auto;" />

IMÁGENES DE LAS TARJETAS DE VIDEO:
────────────────────────────────────
Puedes usar thumbnails de YouTube directamente como:
  https://img.youtube.com/vi/TU_ID_VIDEO/maxresdefault.jpg

Y usarlos como fondo de .video-thumb en index.html:
  <div class="video-thumb"
       style="background-image:url('https://img.youtube.com/vi/ID/maxresdefault.jpg');
              background-size:cover; background-position:center;">
    ...
  </div>
