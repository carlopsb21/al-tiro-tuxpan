INSTRUCCIONES DE FUENTES — Al Tiro Tuxpan Oficial
==================================================

Coloca aquí los archivos de las fuentes personalizadas del proyecto.

ARCHIVOS NECESARIOS:
────────────────────
  Adum-Regular.woff2     ← Fuente principal para TÍTULOS y BOTONES
  Adum-Regular.woff      ← (opcional, para compatibilidad con IE)
  Ballpoint.woff2        ← Fuente para CUERPO DE TEXTO e información
  Ballpoint.woff         ← (opcional)

CÓMO CONVERTIR TUS FUENTES:
────────────────────────────
Si tienes los archivos .ttf o .otf, conviértelos a .woff2 en:
  → https://cloudconvert.com/ttf-to-woff2
  → https://fontsquirrel.com/tools/webfont-generator

CÓMO ACTIVARLAS:
────────────────
1. Coloca los archivos .woff2 en esta carpeta (/fonts/).
2. Abre css/styles.css.
3. Al inicio del archivo, DESCOMENTA el bloque @font-face:

   /*                ← borra esta línea
   @font-face {
     font-family: 'Adum';
     src: url('../fonts/Adum-Regular.woff2') format('woff2'),
          url('../fonts/Adum-Regular.woff')  format('woff');
     font-weight: normal;
     font-style:  normal;
     font-display: swap;
   }

   @font-face {
     font-family: 'Ballpoint';
     src: url('../fonts/Ballpoint.woff2') format('woff2'),
          url('../fonts/Ballpoint.woff')  format('woff');
     font-weight: normal;
     font-style:  normal;
     font-display: swap;
   }
   */                ← borra esta línea también

4. Guarda el archivo. Las fuentes se aplicarán automáticamente.

NOTA: Si los nombres de tus archivos son diferentes, actualiza
      las rutas en el bloque @font-face correspondientemente.
