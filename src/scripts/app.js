/**
 * Levanta — Main Application
 */

import { I18nRouter }      from './i18n-router.js';
import { SecurityManager } from './security.js';
import { TelemetryObserver } from './telemetry.js';
import { PrivacyManager }  from './analytics.js';

/* ── Scroll-reveal fallback (MWG: scroll-entry-exit-effects)
   Native CSS scroll-driven animations handle Chrome/Edge 115+ and Safari 26+.
   This IntersectionObserver fallback covers Firefox and older browsers.
   We only run it when the native feature is unsupported. ── */
if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
  const REVEAL_THRESHOLD = Array.from({ length: 41 }, (_, i) => i / 40);

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
        const el = entry.target;
        el.style.transition = 'opacity 0.65s ease-out, translate 0.65s ease-out';
        el.style.opacity    = '1';
        el.style.translate  = '0 0';
        io.unobserve(el); // one-shot
      }
    }
  }, { threshold: REVEAL_THRESHOLD });

  // Initialise all reveal elements as hidden
  document.querySelectorAll('.reveal, .reveal-fade').forEach((el) => {
    el.style.opacity   = '0';
    el.style.translate = el.classList.contains('reveal') ? '0 32px' : '0 0';
    io.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {

  // Core systems
  const telemetry = new TelemetryObserver();
  telemetry.init();

  const privacy = new PrivacyManager();
  privacy.init();

  const router = new I18nRouter();
  router.init();

  const security = new SecurityManager({ maxTokens: 3, refillRateSeconds: 60 });

  // ── MOBILE NAV ──────────────────────────────────────────────────────────
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    const openDrawer = () => {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.removeAttribute('aria-hidden');
      mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
    });

    mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  // ── ACTIVE NAV LINK ──────────────────────────────────────────────────────
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));

  // ── CONTACT FORM ─────────────────────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-form-feedback');
  const contactSubmit = document.getElementById('contact-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honeypot check
      const hp = contactForm.querySelector('[name="website_url_hp"]');
      if (hp && hp.value.trim()) return; // silent reject

      // Rate limit check
      const rl = security.tryConsume();
      if (!rl.allowed) {
        const msg = router.dict?.contact?.form?.rateLimit || 'Please wait before sending another message.';
        showFeedback(contactFeedback, msg, 'error');
        return;
      }

      // Validate
      const emailEl = contactForm.querySelector('#contact-email');
      if (emailEl && !security.validateEmail(emailEl.value)) {
        showFeedback(contactFeedback, 'Please enter a valid email address.', 'error');
        return;
      }

      // Loading state
      contactSubmit.disabled = true;
      const originalText = contactSubmit.textContent;
      contactSubmit.textContent = '—';

      // Simulate send (replace with real endpoint later)
      await new Promise(r => setTimeout(r, 800));

      const successMsg = router.dict?.contact?.form?.success || 'Message received.';
      showFeedback(contactFeedback, successMsg, 'success');
      contactForm.reset();
      privacy.logEvent('contact_submitted');

      contactSubmit.disabled = false;
      contactSubmit.textContent = originalText;
    });
  }

  // Scroll any [data-open-contact] to #contact
  document.querySelectorAll('[data-open-contact]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── CWV LOGGING ──────────────────────────────────────────────────────────
  window.addEventListener('cwv-metric', e => {
    console.info(`[CWV] ${e.detail.metric}: ${e.detail.value}`);
  });
});

function showFeedback(el, msg, type) {
  if (!el) return;
  el.innerHTML = `
    <div class="notification notification--${type}" role="alert">
      <span>${msg}</span>
    </div>
  `;
}
