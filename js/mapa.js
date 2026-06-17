/* ================================================================
   AL TIRO TUXPAN OFICIAL — mapa.js
   Lógica del mapa interactivo (mapa.html)
   Usa Leaflet.js + OpenStreetMap (CartoDB Dark)
   ================================================================

   ÍNDICE:
   1.  Configuración del mapa
   2.  Colores y etiquetas por tipo de problema
   3.  Base de datos de marcadores (EDITABLE)
   4.  Función: crear icono circular
   5.  Función: crear popup HTML
   6.  Renderizado y filtros
   7.  Panel móvil
   8.  Inicialización
   ================================================================ */


/* ================================================================
   1. CONFIGURACIÓN DEL MAPA
   ── Cambia las coordenadas y el zoom si lo necesitas ──
   ================================================================ */

/** Centro del mapa: Tuxpan, Veracruz */
const MAP_CENTER = [20.9570, -97.4040];

/** Nivel de zoom inicial (14 = nivel de barrio) */
const MAP_ZOOM = 14;

/** Inicializa Leaflet */
const map = L.map('map', {
  center:      MAP_CENTER,
  zoom:        MAP_ZOOM,
  zoomControl: true,
});

/** Capa base oscura: CartoDB Dark Matter */
L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  {
    attribution: '© <a href="https://carto.com/">CARTO</a> · © <a href="https://openstreetmap.org">OpenStreetMap</a>',
    maxZoom: 19,
    subdomains: 'abcd',
  }
).addTo(map);


/* ================================================================
   2. COLORES Y ETIQUETAS POR TIPO DE PROBLEMA
   ── Edita aquí para cambiar colores de cada categoría ──
   ================================================================ */
const TIPO_CONFIG = {
  drenaje: {
    color: '#FF6D00',   /* naranja */
    label: 'Drenaje / Inundación',
  },
  inseguridad: {
    color: '#42A5F5',   /* azul claro */
    label: 'Inseguridad / Alumbrado',
  },
  bache: {
    color: '#FFD600',   /* amarillo */
    label: 'Baches / Infraestructura',
  },
  otro: {
    color: '#aaaaaa',   /* gris */
    label: 'Otro reporte',
  },
};


/* ================================================================
   3. BASE DE DATOS DE MARCADORES
   ================================================================

   CÓMO AGREGAR UN MARCADOR NUEVO:
   ─────────────────────────────────
   1. Copia uno de los objetos de ejemplo.
   2. Asigna un `id` único (número).
   3. Elige `tipo`: 'drenaje' | 'inseguridad' | 'bache' | 'otro'
   4. Cambia `lat` y `lng` por las coordenadas reales.
      → Puedes obtenerlas en https://maps.google.com
        haciendo clic derecho → "¿Qué hay aquí?"
   5. Edita `titulo`, `descripcion`, `colonia`, `fecha`.
   6. Pon `urgente: true` para que el marcador sea más grande.

   ================================================================ */
const MARCADORES = [

  /* ── DRENAJE / INUNDACIÓN ─────────────────────────────────── */
  {
    id:          1,
    tipo:        'drenaje',
    lat:         20.9565,
    lng:        -97.4010,
    titulo:      'Drenaje desbordado en Av. Juárez',
    descripcion: 'Más de tres semanas con drenaje colapsado frente a 20 familias. Fauna nociva y malos olores. Sin respuesta del municipio.',
    colonia:     'Col. Centro',
    fecha:       'Jun 2025',
    urgente:     true,
  },
  {
    id:          2,
    tipo:        'drenaje',
    lat:         20.9610,
    lng:        -97.4080,
    titulo:      'Inundación recurrente en calle Hidalgo',
    descripcion: 'Cada temporada de lluvias el agua cubre la calle hasta 40 cm. Las viviendas están en riesgo.',
    colonia:     'Col. Hidalgo',
    fecha:       'May 2025',
    urgente:     false,
  },
  {
    id:          3,
    tipo:        'drenaje',
    lat:         20.9540,
    lng:        -97.3970,
    titulo:      'Alcantarilla sin tapadera',
    descripcion: 'Alcantarilla abierta desde hace 2 meses. Riesgo de caída para niños y adultos mayores.',
    colonia:     'Col. Las Palmas',
    fecha:       'Abr 2025',
    urgente:     true,
  },

  /* ── INSEGURIDAD / ALUMBRADO ─────────────────────────────── */
  {
    id:          4,
    tipo:        'inseguridad',
    lat:         20.9590,
    lng:        -97.4050,
    titulo:      'Sin alumbrado público — Col. Zapata',
    descripcion: 'Más de 4 meses sin luz pública. Los robos han aumentado después de las 8 pm. Vecinos exigen solución urgente.',
    colonia:     'Col. Zapata',
    fecha:       'May 2025',
    urgente:     true,
  },
  {
    id:          5,
    tipo:        'inseguridad',
    lat:         20.9620,
    lng:        -97.4020,
    titulo:      'Zona de asaltos — Parque Norte',
    descripcion: 'Vecinos reportan asaltos frecuentes en el parque Norte, especialmente de noche. Piden vigilancia permanente.',
    colonia:     'Col. Norte',
    fecha:       'Jun 2025',
    urgente:     true,
  },
  {
    id:          6,
    tipo:        'inseguridad',
    lat:         20.9530,
    lng:        -97.4090,
    titulo:      'Tres luminarias fundidas sin reemplazar',
    descripcion: 'Una cuadra completa sin luz desde hace meses. Vecinos temen accidentes viales nocturnos.',
    colonia:     'Col. Benito Juárez',
    fecha:       'Mar 2025',
    urgente:     false,
  },

  /* ── BACHES / INFRAESTRUCTURA ────────────────────────────── */
  {
    id:          7,
    tipo:        'bache',
    lat:         20.9555,
    lng:        -97.4060,
    titulo:      'Baches profundos en Calle Morelos',
    descripcion: 'Baches de hasta 30 cm de profundidad. Ha causado accidentes a motociclistas y daños en vehículos.',
    colonia:     'Col. Centro',
    fecha:       'Abr 2025',
    urgente:     false,
  },
  {
    id:          8,
    tipo:        'bache',
    lat:         20.9580,
    lng:        -97.3990,
    titulo:      'Calle destruida tras temporada de lluvias',
    descripcion: 'El pavimento quedó completamente destrozado. La calle es prácticamente intransitable para autos.',
    colonia:     'Col. Las Palmas',
    fecha:       'May 2025',
    urgente:     false,
  },

  /* ── OTROS REPORTES ─────────────────────────────────────── */
  {
    id:          9,
    tipo:        'otro',
    lat:         20.9600,
    lng:        -97.4000,
    titulo:      'Basura acumulada — más de 2 semanas',
    descripcion: 'El camión recolector no pasa desde hace más de dos semanas. La basura atrae fauna y genera malos olores.',
    colonia:     'Col. Independencia',
    fecha:       'Jun 2025',
    urgente:     false,
  },
  {
    id:          10,
    tipo:        'otro',
    lat:         20.9545,
    lng:        -97.4035,
    titulo:      'Árbol caído bloquea paso vehicular',
    descripcion: 'Un árbol caído tras la última tormenta bloquea parcialmente el paso en la calle principal.',
    colonia:     'Col. Centro',
    fecha:       'Jun 2025',
    urgente:     false,
  },

  /* ────────────────────────────────────────────────────────────
     AGREGA TUS MARCADORES REALES AQUÍ, siguiendo el mismo
     formato. Ejemplo:

  {
    id:          11,
    tipo:        'drenaje',
    lat:         20.9600,   // latitud real (copia de Google Maps)
    lng:        -97.4020,   // longitud real
    titulo:      'Nombre del problema',
    descripcion: 'Descripción detallada del reporte...',
    colonia:     'Col. Tu Colonia',
    fecha:       'Jun 2025',
    urgente:     false,
  },
  ──────────────────────────────────────────────────────────── */

];


/* ================================================================
   4. FUNCIÓN: CREAR ICONO CIRCULAR PERSONALIZADO
   ================================================================ */
/**
 * @param {string} color  — Color hex del marcador
 * @param {number} size   — Radio en px (el diámetro será size*2)
 * @returns L.DivIcon
 */
function makeIcon(color, size = 12) {
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: ${size * 2}px;
        height: ${size * 2}px;
        background: ${color};
        border: 3px solid rgba(255,255,255,0.85);
        border-radius: 50%;
        box-shadow: 0 0 14px ${color}, 0 2px 8px rgba(0,0,0,0.5);
        cursor: pointer;
        transition: transform 0.2s ease;
      "></div>`,
    iconSize:    [size * 2, size * 2],
    iconAnchor:  [size,     size],
    popupAnchor: [0,        -(size + 4)],
  });
}


/* ================================================================
   5. FUNCIÓN: CREAR POPUP HTML
   ================================================================ */
/**
 * @param {Object} opts
 * @returns {string} HTML del popup
 */
function makePopup({ titulo, descripcion, colonia, fecha, urgente, categoria, color }) {
  return `
    <div style="min-width:220px; max-width:280px; font-family:'Courier Prime','Courier New',monospace;">
      <span style="
        display:inline-block;
        background:${color}22;
        color:${color};
        border:1px solid ${color}55;
        font-family:Impact,sans-serif;
        font-size:0.65rem;
        letter-spacing:0.1em;
        text-transform:uppercase;
        padding:3px 8px;
        border-radius:4px;
        margin-bottom:0.5rem;
      ">${categoria}${urgente ? ' 🚨 URGENTE' : ''}</span>

      <div style="
        font-family:Impact,sans-serif;
        font-size:1rem;
        color:#F5F8FF;
        margin-bottom:0.4rem;
        line-height:1.2;
      ">${titulo}</div>

      <div style="
        font-size:0.82rem;
        color:#8a8aaa;
        margin-bottom:0.6rem;
        line-height:1.5;
      ">${descripcion}</div>

      <div style="font-size:0.75rem; color:#8a8aaa; opacity:0.75;">
        📍 ${colonia}&emsp;🗓 ${fecha}
      </div>
    </div>`;
}


/* ================================================================
   6. RENDERIZADO Y FILTROS
   ================================================================ */

/** Mapa de id → L.Marker para poder mostrar/ocultar con filtros */
let leafletLayers = {};

/** Renderiza todos los marcadores y actualiza estadísticas del sidebar */
function renderMarkers() {
  // Limpia capas anteriores
  Object.values(leafletLayers).forEach(m => map.removeLayer(m));
  leafletLayers = {};

  const counts   = { drenaje: 0, inseguridad: 0, bache: 0, otro: 0 };
  const colonias = new Set();
  let urgentes   = 0;

  MARCADORES.forEach(data => {
    // Acumula estadísticas
    counts[data.tipo] = (counts[data.tipo] || 0) + 1;
    colonias.add(data.colonia);
    if (data.urgente) urgentes++;

    const cfg    = TIPO_CONFIG[data.tipo] || TIPO_CONFIG.otro;
    const radius = data.urgente ? 13 : 10;

    // Crea el marcador
    const marker = L.marker([data.lat, data.lng], {
      icon: makeIcon(cfg.color, radius),
    });

    // Agrega popup
    marker.bindPopup(
      makePopup({
        titulo:      data.titulo,
        descripcion: data.descripcion,
        colonia:     data.colonia,
        fecha:       data.fecha,
        urgente:     data.urgente,
        categoria:   cfg.label,
        color:       cfg.color,
      }),
      { maxWidth: 300 }
    );

    leafletLayers[data.id] = marker;
  });

  // Actualiza contadores en el sidebar
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('cnt-drenaje',      counts.drenaje);
  setEl('cnt-inseguridad',  counts.inseguridad);
  setEl('cnt-bache',        counts.bache);
  setEl('cnt-otro',         counts.otro);
  setEl('total-marcadores', MARCADORES.length);
  setEl('total-colonias',   colonias.size);
  setEl('total-urgentes',   urgentes);

  // Aplica estado actual de los checkboxes
  applyFilters();
}

/** Muestra u oculta marcadores según los checkboxes activos */
function applyFilters() {
  const filtros = {
    drenaje:     document.getElementById('f-drenaje')?.checked ?? true,
    inseguridad: document.getElementById('f-inseguridad')?.checked ?? true,
    bache:       document.getElementById('f-bache')?.checked ?? true,
    otro:        document.getElementById('f-otro')?.checked ?? true,
  };

  MARCADORES.forEach(data => {
    const layer = leafletLayers[data.id];
    if (!layer) return;

    if (filtros[data.tipo]) {
      layer.addTo(map);
    } else {
      map.removeLayer(layer);
    }
  });
}

// Exponer applyFilters globalmente para los onchange de los checkboxes
window.applyFilters = applyFilters;


/* ================================================================
   7. PANEL MÓVIL
   ================================================================ */

/** Abre/cierra el sidebar en pantallas pequeñas */
function togglePanel() {
  document.getElementById('sidebar')?.classList.toggle('open');
}

// Exponer globalmente para el onclick del botón
window.togglePanel = togglePanel;


/* ================================================================
   8. INICIALIZACIÓN
   ================================================================ */
renderMarkers();

// Reajusta el tamaño del mapa si la ventana cambia de tamaño
window.addEventListener('resize', () => map.invalidateSize());
