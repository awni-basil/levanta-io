/**
 * Levanta — Custom Cursor Disabled
 * Native OS cursor restored across all devices and browsers.
 */

export function initCustomCursor(): void {
  if (typeof window === 'undefined') return;
  document.documentElement.classList.remove('has-custom-cursor');
  document.body.classList.remove('cursor-hover', 'cursor-press');

  const dot = document.getElementById('cursor-dot');
  if (dot && dot.parentNode) dot.parentNode.removeChild(dot);

  const ring = document.getElementById('cursor-ring');
  if (ring && ring.parentNode) ring.parentNode.removeChild(ring);
}
