/* ================================================================
   AL TIRO TUXPAN OFICIAL — main.js
   Lógica de la página principal (index.html)
   ================================================================

   ÍNDICE:
   1. Navbar: toggle móvil y efecto scroll
   2. Reveal on scroll (Intersection Observer)
   3. Formulario de reporte ciudadano
   ================================================================ */


/* ================================================================
   1. NAVBAR
   ================================================================ */

/** Abre/cierra el menú en móvil */
function toggleNav() {
  const links  = document.getElementById('navLinks');
  const toggle = document.getElementById('navToggle');
  links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', links.classList.contains('open'));
}

// Cierra el menú al hacer clic en cualquier enlace interno
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// Agrega sombra a la navbar al hacer scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.style.boxShadow = window.scrollY > 50
    ? '0 4px 24px rgba(0,0,0,0.5)'
    : 'none';
});


/* ================================================================
   2. REVEAL ON SCROLL
   Anima elementos con clase .reveal cuando entran en el viewport
   ================================================================ */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (!entry.isIntersecting) return;

      // Escalonamiento suave: cada elemento del mismo "batch" espera un poco más
      const delay = (idx % 5) * 0.1;
      entry.target.style.transitionDelay = delay + 's';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Solo se anima una vez
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
})();


/* ================================================================
   3. FORMULARIO DE REPORTE CIUDADANO
   ================================================================

   TODO para hacer el formulario funcional:
   ─────────────────────────────────────────
   OPCIÓN A — Formspree (más fácil, gratis):
     1. Ve a https://formspree.io y crea una cuenta.
     2. Crea un nuevo formulario y copia tu endpoint, ej:
        https://formspree.io/f/xabc1234
     3. Cambia FORM_ENDPOINT abajo por tu endpoint real.
     4. En index.html, agrega el atributo action al <form> si lo prefieres
        enviar de forma nativa, o deja este JS que lo hace via fetch.

   OPCIÓN B — Netlify Forms:
     1. Agrega `data-netlify="true"` al <form> en el HTML.
     2. Netlify lo detecta automáticamente al desplegar.
     3. No necesitas este JS para enviar (aunque puedes dejarlo).

   OPCIÓN C — EmailJS (sin backend):
     1. Ve a https://www.emailjs.com
     2. Conecta tu cuenta de Gmail.
     3. Usa su SDK para enviar desde el cliente.
   ================================================================ */

/** ── CAMBIA ESTA URL por tu endpoint real de Formspree ── */
const FORM_ENDPOINT = 'https://formspree.io/f/TU_ID_AQUI';

/** Valida y envía el formulario */
async function simulateSubmit() {
  // Obtener valores
  const nombre  = document.getElementById('f-nombre')?.value.trim() || '';
  const colonia = document.getElementById('f-colonia')?.value.trim() || '';
  const tipo    = document.getElementById('f-tipo')?.value || '';
  const desc    = document.getElementById('f-desc')?.value.trim() || '';
  const video   = document.getElementById('f-video')?.value.trim() || '';

  // Validación mínima
  if (!colonia || !desc) {
    showFormMessage('⚠️ Por favor completa al menos la colonia y la descripción.', 'error');
    return;
  }

  /* ── MODO SIMULACIÓN (sin backend) ──
     Cuando tengas un endpoint real, descomenta el bloque fetch de abajo
     y elimina este bloque de simulación ── */
  showFormMessage(
    `✅ ¡Gracias${nombre ? ', ' + nombre : ''}! Recibimos tu reporte de "${colonia}". Lo revisaremos pronto.`,
    'success'
  );
  clearForm();
  return;

  /* ── ENVÍO REAL CON FORMSPREE (descomenta cuando tengas endpoint) ──
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, colonia, tipo, descripcion: desc, enlace_video: video }),
    });

    if (res.ok) {
      showFormMessage(
        `✅ ¡Gracias${nombre ? ', ' + nombre : ''}! Recibimos tu reporte. Lo revisaremos pronto.`,
        'success'
      );
      clearForm();
    } else {
      throw new Error('Error de servidor');
    }
  } catch (err) {
    console.error('Error enviando formulario:', err);
    showFormMessage('❌ Hubo un error al enviar. Intenta de nuevo o usa el botón de Gmail.', 'error');
  }
  */
}

/** Muestra un mensaje de estado debajo del formulario */
function showFormMessage(text, type) {
  let msg = document.getElementById('form-message');

  if (!msg) {
    msg = document.createElement('p');
    msg.id = 'form-message';
    msg.style.cssText = `
      margin-top: 0.75rem;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.88rem;
      font-family: var(--font-body);
      transition: opacity 0.3s ease;
    `;
    document.getElementById('f-desc')?.closest('.form-card')?.appendChild(msg);
  }

  msg.textContent = text;
  msg.style.background = type === 'success'
    ? 'rgba(21,101,192,0.15)'
    : 'rgba(255,109,0,0.15)';
  msg.style.color  = type === 'success' ? '#42A5F5' : '#FF6D00';
  msg.style.border = type === 'success'
    ? '1px solid rgba(21,101,192,0.3)'
    : '1px solid rgba(255,109,0,0.3)';
  msg.style.display = 'block';

  // Ocultar después de 6 segundos
  setTimeout(() => { msg.style.opacity = '0'; }, 5500);
  setTimeout(() => { msg.style.display = 'none'; msg.style.opacity = '1'; }, 6000);
}

/** Limpia todos los campos del formulario */
function clearForm() {
  ['f-nombre', 'f-colonia', 'f-tipo', 'f-desc', 'f-video'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}
