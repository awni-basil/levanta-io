/**
 * Levanta — Luxury Custom Cursor Engine (TypeScript)
 * Provides smooth lerp tracking, element hover expansion, and click feedback.
 */

declare global {
  interface Window {
    __levantaCursorInitialized?: boolean;
  }
}

export function initCustomCursor(): void {
  // Only initialize on desktop / fine pointer devices with hover support
  if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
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

  const onMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible && dot && ring) {
      isVisible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }

    if (dot) {
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });

  // Smooth lerp loop for the outer ring using GPU transforms
  function renderRing() {
    if (isVisible && ring) {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  // Hover states on interactive items
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, .service-row, .market-card, .work-card, .project-card, .featured-case-card, .filter-btn, .testimonial-card, .marquee-item, .btn, .btn-arrow, .lang-btn';

  document.addEventListener('mouseover', (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest && target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  }, { passive: true });

  document.addEventListener('mouseout', (e: MouseEvent) => {
    const related = e.relatedTarget as HTMLElement | null;
    if (!related || (related.closest && !related.closest(interactiveSelector))) {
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
    if (dot && ring) {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      isVisible = false;
    }
  });

  document.addEventListener('mouseenter', () => {
    if (dot && ring) {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      isVisible = true;
    }
  });
}
