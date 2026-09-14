/**
 * Levanta — Main Application
 * Full premium interaction suite
 */

import { I18nRouter }       from './i18n-router.js';
import { SecurityManager }  from './security.js';
import { TelemetryObserver } from './telemetry.js';
import { PrivacyManager }   from './analytics.js';
import { initCustomCursor } from './cursor.js';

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
   ══════════════════════════════════════════════════════════════════ */
initCustomCursor();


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

  /* ─── SERVICE SELECTOR & 1-TAP INQUIRE ─────────────────────── */
  const serviceChips       = document.querySelectorAll('[data-service-chip]');
  const serviceInput       = document.getElementById('selected-service-input');
  const serviceInquireBtns = document.querySelectorAll('[data-select-service]');
  const messageInput       = document.getElementById('contact-message');

  const selectService = (key, autoFocus = false) => {
    serviceChips.forEach(chip => {
      const isMatch = chip.getAttribute('data-service-chip') === key;
      chip.classList.toggle('active', isMatch);
      if (isMatch && serviceInput) {
        serviceInput.value = chip.textContent.trim();
      }
    });

    if (autoFocus) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (messageInput) {
          messageInput.focus();
        }
      }, 400);
    }
  };

  serviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      selectService(chip.getAttribute('data-service-chip'));
    });
  });

  serviceInquireBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sKey = btn.getAttribute('data-select-service');
      selectService(sKey, true);
    });
  });

  /* ─── MOBILE STICKY CONVERSION BAR ─────────────────────────── */
  const stickyBar      = document.getElementById('mobile-sticky-bar');
  const heroSection    = document.querySelector('.hero-section');
  const contactSection = document.getElementById('contact');

  if (stickyBar && heroSection) {
    const handleScroll = () => {
      const heroBottom   = heroSection.getBoundingClientRect().bottom;
      const contactTop   = contactSection ? contactSection.getBoundingClientRect().top : 99999;
      const windowHeight = window.innerHeight;

      // Show after scrolling past hero; hide once contact form is in view
      if (heroBottom < 60 && contactTop > windowHeight * 0.75) {
        stickyBar.classList.add('visible');
        stickyBar.removeAttribute('aria-hidden');
      } else {
        stickyBar.classList.remove('visible');
        stickyBar.setAttribute('aria-hidden', 'true');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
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
