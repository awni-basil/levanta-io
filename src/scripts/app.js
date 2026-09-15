/**
 * Levanta — Main Application
 * Full premium interaction suite
 */

/* ── CONFIG ─────────────────────────────────────────────────────────
   Set FORM_ENDPOINT to your Formspree URL to enable live form delivery.
   Get a free endpoint at https://formspree.io → Create Form → copy URL.
   Leave null to use the mailto fallback below.
   ───────────────────────────────────────────────────────────────── */
const FORM_ENDPOINT  = null; // e.g. 'https://formspree.io/f/YOUR_FORM_ID'
const CONTACT_EMAIL  = 'hello@levanta-io.com';

import { I18nRouter }       from './i18n-router.js?v=2.7';
import { SecurityManager }  from './security.js';
import { TelemetryObserver } from './telemetry.js';
import { PrivacyManager }   from './analytics.js';
import { initCustomCursor } from './cursor.js';

/* ══════════════════════════════════════════════════════════════════
   PAGE INTRO LOADER (Safeguard Dismiss)
   ══════════════════════════════════════════════════════════════════ */
const intro = document.getElementById('page-intro');
if (intro) {
  const dismissIntro = () => {
    document.body.classList.add('intro-done');
    intro.classList.add('dismissed');
    setTimeout(() => {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
    }, 700);
  };
  setTimeout(dismissIntro, 1400);
  intro.addEventListener('click', dismissIntro, { passive: true });
  intro.addEventListener('touchstart', dismissIntro, { passive: true });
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

  /* i18n — must always run, isolated from other module errors */
  let currentI18nDict = null;
  try {
    const router = new I18nRouter();
    router.init();
    currentI18nDict = router.getCurrentDict();
  } catch (e) {
    console.error('i18n init failed:', e);
  }

  window.addEventListener('localechange', (e) => {
    currentI18nDict = e.detail?.dict || null;
    if (document.getElementById('estimator-features')) {
      updateEstimatorUI();
    }
  });

  /* Core systems */
  try {
    const telemetry = new TelemetryObserver();
    telemetry.init();
    const privacy = new PrivacyManager();
    privacy.init();
  } catch (e) {
    // Analytics modules may not be available — graceful degradation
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

      try {
        if (FORM_ENDPOINT) {
          const payload = {
            name:    document.getElementById('contact-name')?.value  || '',
            email:   emailEl?.value                                  || '',
            service: document.getElementById('selected-service-input')?.value || '',
            message: document.getElementById('contact-message')?.value || ''
          };
          const res = await fetch(FORM_ENDPOINT, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body:    JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('send_failed');
          showFeedback(contactFeedback, 'Message received. We\'ll be in touch within one business day.', 'success');
          contactForm.reset();
        } else {
          // Fallback: open mail client with pre-filled message
          const name    = document.getElementById('contact-name')?.value    || '';
          const service = document.getElementById('selected-service-input')?.value || 'Project';
          const message = document.getElementById('contact-message')?.value  || '';
          const subject = encodeURIComponent(`${service} Inquiry — ${name}`);
          const body    = encodeURIComponent(`Hi Levanta,\n\n${message}\n\nBest,\n${name}\n${emailEl?.value || ''}`);
          window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, '_blank');
          showFeedback(contactFeedback, 'Opening your mail client. We\'ll respond within one business day.', 'success');
        }
      } catch {
        showFeedback(contactFeedback, `Something went wrong. Email us directly at ${CONTACT_EMAIL}`, 'error');
      }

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
    handleScroll();
  }

  /* ─── INTERACTIVE ESTIMATOR CONTROLLER ──────────────────────── */
  const estimatorFeaturesContainer = document.getElementById('estimator-features');
  const estimatorTypeBtns          = document.querySelectorAll('#estimator-types .estimator-type-btn');
  const summaryTierName            = document.getElementById('summary-tier-name');
  const summaryTimeline            = document.getElementById('summary-timeline');
  const summaryTarget              = document.getElementById('summary-target');
  const estimatorSubmitBtn         = document.getElementById('estimator-submit-btn');

  const DOMAIN_FEATURES = {
    web: [
      { id: 'nextjs',     label: 'Customer Login & User Accounts' },
      { id: 'auth',       label: 'Multiple Staff Roles & Permissions' },
      { id: 'db',         label: 'Store & Search Large Amounts of Data' },
      { id: 'payments',   label: 'Accept Payments Online' },
      { id: 'cms',        label: 'Easy Content Management (Edit Without Coding)' },
      { id: 'i18n',       label: 'Arabic, English & Turkish' },
      { id: 'cdn',        label: 'Loads Fast in All Countries' },
      { id: 'custom_api', label: 'Connect to Other Services & Apps' }
    ],
    mobile: [
      { id: 'cross',      label: 'Works on iPhone & Android' },
      { id: 'offline',    label: 'Works Without Internet' },
      { id: 'push',       label: 'Send Notifications to Customers' },
      { id: 'biometrics', label: 'Face ID & Fingerprint Login' },
      { id: 'inapp',      label: 'Accept Payments Inside the App' },
      { id: 'store',      label: 'Published on App Store & Google Play' },
      { id: 'maps',       label: 'Live Location & Delivery Tracking' }
    ],
    automation: [
      { id: 'n8n_host',   label: 'Automation Runs on Your Own Server' },
      { id: 'crm_sync',   label: 'Sync with Your Customer Database' },
      { id: 'webhooks',   label: 'Trigger Actions When Something Happens' },
      { id: 'invoicing',  label: 'Automatic Invoicing & Billing' },
      { id: 'retries',    label: 'Alerts When Something Goes Wrong' },
      { id: 'sheets',     label: 'Auto-Update Your Spreadsheets' },
      { id: 'erp',        label: 'Connect Inventory & Warehouse' }
    ],
    ai: [
      { id: 'rag',           label: 'Trained on Your Own Products & Info' },
      { id: 'whatsapp',      label: 'Replies on WhatsApp' },
      { id: 'web_widget',    label: 'Chat Widget on Your Website' },
      { id: 'lead_triage',   label: 'Captures Customer Details 24/7' },
      { id: 'calendar',      label: 'Books Appointments Automatically' },
      { id: 'human_handoff', label: 'Passes to a Real Person When Needed' },
      { id: 'crm_log',       label: 'Saves Every Conversation Automatically' }
    ]
  };

  let currentDomain  = 'web';
  const activeFeatures = new Set(['nextjs', 'auth', 'db', 'cdn']);

  const getDict = (path, fallback) => {
    if (!currentI18nDict) return fallback;
    return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), currentI18nDict) ?? fallback;
  };

  const updateEstimatorUI = () => {
    if (!estimatorFeaturesContainer) return;

    estimatorFeaturesContainer.innerHTML = '';
    const features = DOMAIN_FEATURES[currentDomain] || [];

    features.forEach(f => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `feature-toggle ${activeFeatures.has(f.id) ? 'active' : ''}`;
      btn.textContent = getDict(`estimator.features.${currentDomain}.${f.id}`, f.label);
      btn.addEventListener('click', () => {
        if (activeFeatures.has(f.id)) {
          activeFeatures.delete(f.id);
        } else {
          activeFeatures.add(f.id);
        }
        updateEstimatorUI();
      });
      estimatorFeaturesContainer.appendChild(btn);
    });

    const count = activeFeatures.size;
    let tierKey = 'quick';
    let timelineKey = 'quick';

    if (currentDomain === 'mobile') {
      if (count > 4) { tierKey = 'full'; timelineKey = 'full'; }
    } else if (currentDomain === 'automation') {
      if (count > 4) { tierKey = 'full'; timelineKey = 'full'; }
    } else if (currentDomain === 'ai') {
      if (count > 4) { tierKey = 'full'; timelineKey = 'full'; }
    } else {
      if (count > 5) { tierKey = 'full'; timelineKey = 'full'; }
    }

    const tierName = getDict(`estimator.tiers.${currentDomain}.${tierKey}`,
      tierKey === 'full' ? 'Full Package' : 'Quick Launch');
    const timeline = getDict(`estimator.timelines.${currentDomain}.${timelineKey}`,
      '2 – 4 Weeks');
    const target   = getDict('estimator.summary.hosting_val', 'Fully Set Up');

    if (summaryTierName) summaryTierName.textContent = tierName;
    if (summaryTimeline) summaryTimeline.textContent = timeline;
    if (summaryTarget)   summaryTarget.textContent   = target;
  };

  estimatorTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      estimatorTypeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDomain = btn.getAttribute('data-type');
      activeFeatures.clear();
      const defaults = (DOMAIN_FEATURES[currentDomain] || []).slice(0, 3).map(f => f.id);
      defaults.forEach(id => activeFeatures.add(id));
      updateEstimatorUI();
    });
  });

  if (estimatorSubmitBtn) {
    estimatorSubmitBtn.addEventListener('click', () => {
      selectService(currentDomain);

      const allFeatures = DOMAIN_FEATURES[currentDomain] || [];
      const selectedLabels = allFeatures
        .filter(f => activeFeatures.has(f.id))
        .map(f => `• ${f.label}`)
        .join('\n');

      const tier = summaryTierName?.textContent || 'Custom Scope';
      const time = summaryTimeline?.textContent || 'Agile Sprint';

      const prepopulatedMsg = `Project Focus: ${currentDomain.toUpperCase()} (${tier})\nEstimated Timeline: ${time}\n\nSelected Capabilities:\n${selectedLabels}\n\nLet's schedule a brief discovery call to discuss architectural scope and formal estimate.`;

      if (messageInput) {
        messageInput.value = prepopulatedMsg;
      }

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('contact-name')?.focus();
      }, 500);
    });
  }

  if (estimatorFeaturesContainer) {
    updateEstimatorUI();
  }

  /* ─── WORK PORTFOLIO SLIDER CONTROLLER ────────────────────────── */
  const workGrid = document.getElementById('work-grid');
  const workPrev = document.getElementById('work-prev');
  const workNext = document.getElementById('work-next');

  if (workGrid && workPrev && workNext) {
    const scrollWork = (dir) => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      const firstCard = workGrid.querySelector('.work-card');
      const cardWidth = firstCard ? (firstCard.getBoundingClientRect().width + 24) : 380;
      const step = dir === 'next' ? cardWidth : -cardWidth;
      const scrollOffset = isRtl ? -step : step;
      workGrid.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    };

    workPrev.addEventListener('click', () => scrollWork('prev'));
    workNext.addEventListener('click', () => scrollWork('next'));
  }

  /* ─── FAQ ACCORDION CONTROLLER ──────────────────────────────── */
  document.querySelectorAll('.faq-item .faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) {
        const isOpen = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('is-open'));
        if (!isOpen) {
          item.classList.add('is-open');
        }
      }
    });
  });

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
