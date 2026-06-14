/* ============================================
   Día del Padre — funciones compartidas
   ============================================ */

/**
 * Inicia un slideshow de fondo con transición de
 * desvanecimiento (fade) entre imágenes.
 * @param {string} selector - selector del contenedor .slideshow
 * @param {number} intervalMs - tiempo entre cambios (ms)
 */
function initSlideshow(selector, intervalMs = 5000) {
  const container = document.querySelector(selector);
  if (!container) return;

  const slides = container.querySelectorAll('img');
  if (slides.length === 0) return;

  let current = 0;
  slides[0].classList.add('active');

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, intervalMs);
}

/**
 * Genera corazones flotantes para la página final.
 * @param {string} selector - selector del contenedor .hearts
 * @param {number} count - cantidad de corazones
 */
function spawnHearts(selector, count = 24) {
  const container = document.querySelector(selector);
  if (!container) return;

  const symbols = ['❤', '🤍', '✦'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (1 + Math.random() * 1.6) + 'rem';
    heart.style.animationDuration = (8 + Math.random() * 10) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';
    heart.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
    container.appendChild(heart);
  }
}