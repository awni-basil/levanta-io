/**
 * Levanta — Luxury Custom Cursor Engine
 * Provides smooth lerp tracking, element hover expansion, and click feedback.
 * Safely mounts custom elements and only activates cursor hiding once ready.
 */

export function initCustomCursor() {
  // Only initialize on desktop / fine pointer devices with hover support
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  // Prevent multiple initializations
  if (window.__levantaCursorInitialized) return;
  window.__levantaCursorInitialized = true;

  // Ensure cursor DOM elements exist
  let dot = document.getElementById('cursor-dot');
  let ring = document.getElementById('cursor-ring');

  if (!dot) {
    dot = document.createElement('div');
    dot.id = 'cursor-dot';
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);
  }

  if (!ring) {
    ring = document.createElement('div');
    ring.id = 'cursor-ring';
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
  }

  // Apply active class to root element to switch off native cursor safely
  document.documentElement.classList.add('has-custom-cursor');

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let isVisible = false;

  const onMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });

  // Smooth lerp loop for the outer ring
  let rafId;
  function renderRing() {
    if (isVisible) {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    rafId = requestAnimationFrame(renderRing);
  }
  rafId = requestAnimationFrame(renderRing);

  // Hover states on interactive items
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, .service-row, .market-card, .work-card, .testimonial-card, .marquee-item, .btn, .btn-arrow, .lang-btn';

  document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  }, { passive: true });

  document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget || (e.relatedTarget.closest && !e.relatedTarget.closest(interactiveSelector))) {
      document.body.classList.remove('cursor-hover');
    }
  }, { passive: true });

  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-press');
  });

  document.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-press');
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    isVisible = false;
  });

  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    isVisible = true;
  });
}
