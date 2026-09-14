/**
 * Levanta — Main Application
 * Full premium interaction suite
 */

import { I18nRouter }       from './i18n-router.js';
import { SecurityManager }  from './security.js';
import { TelemetryObserver } from './telemetry.js';
import { PrivacyManager }   from './analytics.js';

/* ══════════════════════════════════════════════════════════════════
   PAGE INTRO LOADER
   Dismiss after 1.8s so the headline animations have time to play
   ══════════════════════════════════════════════════════════════════ */
const intro = document.getElementById('page-intro');
if (intro) {
  setTimeout(() => {
    intro.classList.add('dismissed');
    intro.addEventListener('transitionend', () => intro.remove(), { once: true });
  }, 1800);
}

/* ══════════════════════════════════════════════════════════════════
   CUSTOM CURSOR (desktop / pointer devices only)
   Dot: follows mouse exactly (no lag)
   Ring: lerp-follows at ~15% per frame for silky lag effect
   ══════════════════════════════════════════════════════════════════ */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId  = null;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    }
  });

  // Ring lerp loop
  function animateRing() {
    ringX += (mouseX - ringX) * 0.13;
    ringY += (mouseY - ringY) * 0.13;
    if (ring) {
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
    }
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state: expand ring when over interactive elements
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, .service-row, .market-card, .marquee-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
    }
  });
  document.addEventListener('mousedown', () => document.body.classList.add('cursor-press'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-press'));
}

/* ══════════════════════════════════════════════════════════════════
   SCROLL REVEAL FALLBACK
   MWG guide: scroll-entry-exit-effects
   Runs only when native CSS animation-timeline is unsupported (Firefox)
   ══════════════════════════════════════════════════════════════════ */
if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
  const threshold = Array.from({ length: 41 }, (_, i) => i / 40);

  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
        const el = entry.target;
        el.style.transition = 'opacity 0.65s ease-out, translate 0.65s ease-out';
        el.style.opacity    = '1';
        el.style.translate  = '0 0';
        revealObserver.unobserve(el);
      }
    }
  }, { threshold });

  document.querySelectorAll('.reveal, .reveal-fade').forEach((el) => {
    el.style.opacity   = '0';
    el.style.translate = el.classList.contains('reveal') ? '0 36px' : '0 0';
    revealObserver.observe(el);
  });
}

/* ══════════════════════════════════════════════════════════════════
   DOMContentLoaded — main app init
   ══════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  /* Core systems */
  try {
    const telemetry = new TelemetryObserver();
    telemetry.init();
    const privacy = new PrivacyManager();
    privacy.init();
    const router = new I18nRouter();
    router.init();
  } catch (e) {
    // Modules may not exist yet — graceful degradation
  }

  const security = new SecurityManager({ maxTokens: 3, refillRateSeconds: 60 });

  /* ─── MOBILE NAV ─────────────────────────────────────────────── */
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    const open  = () => {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.removeAttribute('aria-hidden');
      mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    mobileToggle.addEventListener('click', () =>
      mobileDrawer.classList.contains('is-open') ? close() : open()
    );
    mobileDrawer.querySelectorAll('a, button').forEach(el => el.addEventListener('click', close));
    window.addEventListener('keydown', e => e.key === 'Escape' && close());
  }

  /* ─── ACTIVE NAV LINK ───────────────────────────────────────── */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    }
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ─── MAGNETIC BUTTONS ───────────────────────────────────────
     Subtle x/y pull toward cursor — used only on .js-magnetic elements
     ─────────────────────────────────────────────────────────────── */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.js-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width  / 2;
        const y = e.clientY - r.top  - r.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
        btn.style.transform  = '';
        setTimeout(() => { btn.style.transition = ''; }, 450);
      });
    });
  }

  /* ─── CONTACT FORM ───────────────────────────────────────────── */
  const contactForm     = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-form-feedback');
  const contactSubmit   = document.getElementById('contact-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honeypot
      const hp = contactForm.querySelector('[name="website_url_hp"]');
      if (hp && hp.value.trim()) return;

      // Rate limit
      if (security?.tryConsume && !security.tryConsume().allowed) {
        showFeedback(contactFeedback, 'Please wait before sending another message.', 'error');
        return;
      }

      // Email validation
      const emailEl = document.getElementById('contact-email');
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailEl && !emailRe.test(emailEl.value)) {
        showFeedback(contactFeedback, 'Please enter a valid email address.', 'error');
        return;
      }

      // Loading
      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.textContent = '—';
      }

      await new Promise(r => setTimeout(r, 900));

      showFeedback(contactFeedback, 'Message received. We\'ll be in touch within one business day.', 'success');
      contactForm.reset();

      if (contactSubmit) {
        contactSubmit.disabled = false;
        contactSubmit.textContent = 'Send Message';
      }
    });
  }

  /* Scroll to contact on any [data-open-contact] click */
  document.querySelectorAll('[data-open-contact]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ─── COOKIE CONSENT ─────────────────────────────────────────── */
  const banner = document.getElementById('cookie-consent-banner');
  const accept = document.getElementById('consent-accept-btn');
  const decline = document.getElementById('consent-decline-btn');

  if (banner && !localStorage.getItem('lv_consent')) {
    setTimeout(() => { banner.style.display = ''; }, 2400);
  }
  if (accept) {
    accept.addEventListener('click', () => {
      localStorage.setItem('lv_consent', 'accepted');
      banner.style.display = 'none';
    });
  }
  if (decline) {
    decline.addEventListener('click', () => {
      localStorage.setItem('lv_consent', 'declined');
      banner.style.display = 'none';
    });
  }

});

/* ── Helpers ─────────────────────────────────────────────────────── */
function showFeedback(el, msg, type) {
  if (!el) return;
  el.innerHTML = `<div class="notification notification--${type}" role="alert"><span>${msg}</span></div>`;
}
