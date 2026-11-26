/**
 * Levanta — Main Application (TypeScript)
 * Full premium interaction suite
 */

import { I18nRouter } from './i18n-router';
import { SecurityManager } from './security';
import { TelemetryObserver } from './telemetry';
import { PrivacyManager } from './analytics';
import type { TranslationDictionary } from '../types/i18n';

const FORM_ENDPOINT: string | null = '/api/contact';
const CONTACT_EMAIL = 'info@levanta-io.com';

export function initApp(): void {
  // Page Intro Loader
  const intro = document.getElementById('page-intro');
  if (intro) {
    const dismissIntro = () => {
      document.body.classList.add('intro-done');
      intro.classList.add('dismissed');
      setTimeout(() => {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 450);
    };
    setTimeout(dismissIntro, 650);
    intro.addEventListener('click', dismissIntro, { passive: true });
    intro.addEventListener('touchstart', dismissIntro, { passive: true });
  }

  // Scroll Reveal Fallback (Firefox / browsers without animation-timeline)
  if (!('CSS' in window) || !CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const threshold = Array.from({ length: 41 }, (_, i) => i / 40);

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
          const el = entry.target as HTMLElement;
          el.style.transition = 'opacity 0.65s ease-out, translate 0.65s ease-out';
          el.style.opacity = '1';
          el.style.translate = '0 0';
          revealObserver.unobserve(el);
        }
      }
    }, { threshold });

    document.querySelectorAll<HTMLElement>('.reveal, .reveal-fade').forEach((el) => {
      el.style.opacity = '0';
      el.style.translate = el.classList.contains('reveal') ? '0 36px' : '0 0';
      revealObserver.observe(el);
    });
  }

  // i18n
  let currentI18nDict: TranslationDictionary | null = null;
  // WhatsApp Multilingual Configuration (+90 533 257 0383)
  const WHATSAPP_PHONE = '905332570383';
  const WHATSAPP_MESSAGES: Record<string, string> = {
    en: "Hello Levanta, I'm interested in discussing a project (custom software, web, mobile, or AI). Could we connect?",
    ar: "مرحباً ليفانتا، أود الاستفسار ومناقشة مشروع جديد (برمجيات مخصصة، ويب، تطبيقات جوال، أو ذكاء اصطناعي). هل يمكننا التواصل؟",
    tr: "Merhaba Levanta, bir proje hakkında görüşmek istiyorum (özel yazılım, web, mobil veya yapay zeka). İletişime geçebilir miyiz?"
  };

  const updateWhatsAppLinks = (lang: string = 'tr') => {
    const text = WHATSAPP_MESSAGES[lang] || WHATSAPP_MESSAGES['tr'];
    const encoded = encodeURIComponent(text);
    const targetUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;

    document.querySelectorAll<HTMLAnchorElement>('[data-whatsapp-link]').forEach(a => {
      a.href = targetUrl;
    });
  };

  try {
    const router = new I18nRouter();
    router.init();
    currentI18nDict = router.getCurrentDict();
    updateWhatsAppLinks(router.currentLang);
  } catch (e) {
    console.error('i18n init failed:', e);
  }

  window.addEventListener('localechange', (e: Event) => {
    const customEv = e as CustomEvent<{ lang?: string; dict: TranslationDictionary }>;
    currentI18nDict = customEv.detail?.dict || null;
    const activeLang = customEv.detail?.lang || document.documentElement.lang || 'tr';
    updateWhatsAppLinks(activeLang);
    if (document.getElementById('estimator-features')) {
      updateEstimatorUI();
    }
  });

  // Telemetry & Privacy
  try {
    const telemetry = new TelemetryObserver();
    telemetry.init();
    const privacy = new PrivacyManager();
    privacy.init();
  } catch {
    // Analytics fallback
  }

  const security = new SecurityManager({ maxTokens: 3, refillRateSeconds: 60 });

  // Mobile Nav Drawer
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');

  if (mobileToggle && mobileDrawer) {
    const open = () => {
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
    if (mobileDrawerClose) {
      mobileDrawerClose.addEventListener('click', close);
    }
    // Close drawer when clicking nav links or CTA, but NOT language selector pills
    mobileDrawer.querySelectorAll('a, button:not([data-lang-btn]):not(#mobile-drawer-close)').forEach(el => {
      el.addEventListener('click', close);
    });
    window.addEventListener('keydown', e => e.key === 'Escape' && close());
  }

  // Active Nav Link Spy
  const navLinks = document.querySelectorAll<HTMLElement>('.nav-link');
  const sections = document.querySelectorAll<HTMLElement>('main section[id]');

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

  // Magnetic Buttons
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.js-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
        btn.style.transform = '';
        setTimeout(() => { btn.style.transition = ''; }, 450);
      });
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // Progressive Multi-Question Contact Flow Controller
  // ══════════════════════════════════════════════════════════════════
  const contactForm = document.getElementById('contact-form') as HTMLFormElement | null;
  const stepPanels = document.querySelectorAll<HTMLElement>('[data-step-panel]');
  const stepBreadcrumbs = document.querySelectorAll<HTMLElement>('[data-step-crumb]');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const stepPill = document.getElementById('step-pill');
  const serviceInput = document.getElementById('selected-service-input') as HTMLInputElement | null;
  const timelineInput = document.getElementById('selected-timeline-input') as HTMLInputElement | null;
  const summaryServiceVal = document.getElementById('summary-service-val');
  const summaryTimelineVal = document.getElementById('summary-timeline-val');
  const contactFeedback = document.getElementById('contact-form-feedback');
  const contactSubmit = document.getElementById('contact-submit') as HTMLButtonElement | null;
  const messageInput = document.getElementById('contact-message') as HTMLTextAreaElement | null;

  let currentStep = 1;
  const totalSteps = 4;

  const updateStepUI = (step: number) => {
    currentStep = Math.max(1, Math.min(step, 5));

    stepPanels.forEach(panel => {
      const panelStep = parseInt(panel.getAttribute('data-step-panel') || '1', 10);
      panel.classList.toggle('active', panelStep === currentStep);
    });

    stepBreadcrumbs.forEach(crumb => {
      const crumbStep = parseInt(crumb.getAttribute('data-step-crumb') || '1', 10);
      crumb.classList.toggle('active', currentStep === 5 ? true : crumbStep <= currentStep);
    });

    if (progressBarFill) {
      if (currentStep === 5) {
        progressBarFill.style.width = '100%';
        progressBarFill.style.background = 'linear-gradient(90deg, #10b981, #059669)';
      } else {
        const pct = (currentStep / totalSteps) * 100;
        progressBarFill.style.width = `${pct}%`;
        progressBarFill.style.background = '';
      }
    }

    if (stepPill) {
      const lang = document.documentElement.lang || 'tr';
      if (currentStep === 5) {
        stepPill.textContent = lang === 'ar' ? 'تم الإرسال' : lang === 'en' ? 'Complete' : 'Tamamlandı';
      } else {
        if (lang === 'ar') {
          stepPill.textContent = 'الخطوة';
        } else if (lang === 'en') {
          stepPill.textContent = 'Step';
        } else {
          stepPill.textContent = 'Adım';
        }
      }
    }

    if (currentStep === 4) {
      if (summaryServiceVal && serviceInput) {
        const activeServiceChip = document.querySelector<HTMLElement>('[data-service-chip].active .option-name');
        const label = activeServiceChip?.textContent?.trim() || serviceInput.value || 'Web Sitesi veya Uygulama';
        serviceInput.value = label;
        summaryServiceVal.textContent = label;
      }
      if (summaryTimelineVal && timelineInput) {
        const activeTimelineChip = document.querySelector<HTMLElement>('[data-timeline-chip].active .option-name');
        const label = activeTimelineChip?.textContent?.trim() || timelineInput.value || 'Standart Aşamalı Teslimat (1 – 2 Ay)';
        timelineInput.value = label;
        summaryTimelineVal.textContent = label;
      }
    }
  };

  // Next and Back navigation buttons
  document.querySelectorAll<HTMLElement>('[data-next-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      updateStepUI(currentStep + 1);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-prev-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      updateStepUI(currentStep - 1);
    });
  });

  // Breadcrumb step jumping
  stepBreadcrumbs.forEach(crumb => {
    crumb.addEventListener('click', () => {
      const crumbStep = parseInt(crumb.getAttribute('data-step-crumb') || '1', 10);
      if (crumbStep <= currentStep) {
        updateStepUI(crumbStep);
      }
    });
  });

  // Service Selection Chips (Step 1)
  const serviceChips = document.querySelectorAll<HTMLElement>('[data-service-chip]');
  const selectService = (key: string, autoScroll = false) => {
    let foundLabel = '';
    serviceChips.forEach(chip => {
      const isMatch = chip.getAttribute('data-service-chip') === key;
      chip.classList.toggle('active', isMatch);
      chip.setAttribute('aria-checked', isMatch ? 'true' : 'false');
      if (isMatch) {
        foundLabel = chip.querySelector('.option-name')?.textContent?.trim() || chip.textContent?.trim() || key;
      }
    });

    if (serviceInput && foundLabel) {
      serviceInput.value = foundLabel;
    }
    if (summaryServiceVal && foundLabel) {
      summaryServiceVal.textContent = foundLabel;
    }

    if (autoScroll) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  serviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-service-chip');
      if (key) selectService(key);
    });
  });

  // Timeline Selection Chips (Step 2)
  const timelineChips = document.querySelectorAll<HTMLElement>('[data-timeline-chip]');
  const selectTimeline = (key: string) => {
    let foundLabel = '';
    timelineChips.forEach(chip => {
      const isMatch = chip.getAttribute('data-timeline-chip') === key;
      chip.classList.toggle('active', isMatch);
      chip.setAttribute('aria-checked', isMatch ? 'true' : 'false');
      if (isMatch) {
        foundLabel = chip.querySelector('.option-name')?.textContent?.trim() || chip.textContent?.trim() || key;
      }
    });

    if (timelineInput && foundLabel) {
      timelineInput.value = foundLabel;
    }
    if (summaryTimelineVal && foundLabel) {
      summaryTimelineVal.textContent = foundLabel;
    }
  };

  timelineChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-timeline-chip');
      if (key) selectTimeline(key);
    });
  });

  // Quick Scope Tag Chips (Step 3)
  document.querySelectorAll<HTMLElement>('[data-append-tag]').forEach(chip => {
    chip.addEventListener('click', () => {
      const tag = chip.getAttribute('data-append-tag');
      if (messageInput && tag) {
        const currentVal = messageInput.value.trim();
        if (currentVal) {
          messageInput.value = `${currentVal}\n• ${tag}`;
        } else {
          messageInput.value = `• ${tag}`;
        }
        chip.style.borderColor = 'var(--gold)';
        chip.style.background = 'rgba(184, 134, 11, 0.1)';
      }
    });
  });

  // Form submission
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (security.isHoneypotTriggered(contactForm)) return;

      const lang = document.documentElement.lang || 'tr';
      if (!security.tryConsume().allowed) {
        showFeedback(
          contactFeedback,
          lang === 'ar'
            ? 'يرجى الانتظار قليلاً قبل إرسال رسالة أخرى.'
            : lang === 'en'
            ? 'Please wait before sending another message.'
            : 'Lütfen başka bir mesaj göndermeden önce biraz bekleyin.',
          'error'
        );
        return;
      }

      const firstNameEl = document.getElementById('contact-first-name') as HTMLInputElement | null;
      const lastNameEl = document.getElementById('contact-last-name') as HTMLInputElement | null;
      const emailEl = document.getElementById('contact-email') as HTMLInputElement | null;
      const phoneEl = document.getElementById('contact-phone') as HTMLInputElement | null;
      const hpEl = document.getElementById('contact-hp-check') as HTMLInputElement | null;

      const firstName = firstNameEl?.value.trim() || '';
      const lastName = lastNameEl?.value.trim() || '';
      const email = emailEl?.value.trim() || '';
      const phone = phoneEl?.value.trim() || '';
      const honeypot = hpEl?.value.trim() || '';

      if (!firstName) {
        showFeedback(
          contactFeedback,
          lang === 'ar' ? 'يرجى إدخال الاسم الأول.' : lang === 'en' ? 'Please enter your first name.' : 'Lütfen adınızı girin.',
          'error'
        );
        firstNameEl?.focus();
        return;
      }

      if (!lastName) {
        showFeedback(
          contactFeedback,
          lang === 'ar' ? 'يرجى إدخال اسم العائلة.' : lang === 'en' ? 'Please enter your last name.' : 'Lütfen soyadınızı girin.',
          'error'
        );
        lastNameEl?.focus();
        return;
      }

      if (!email || !security.validateEmail(email)) {
        showFeedback(
          contactFeedback,
          lang === 'ar'
            ? 'يرجى إدخال بريد إلكتروني صالح للعمل.'
            : lang === 'en'
            ? 'Please enter a valid business email address.'
            : 'Lütfen geçerli bir iş e-posta adresi girin.',
          'error'
        );
        emailEl?.focus();
        return;
      }

      if (!phone || phone.length < 6) {
        showFeedback(
          contactFeedback,
          lang === 'ar'
            ? 'يرجى إدخال رقم هاتف أو واتساب صالح للتواصل معك.'
            : lang === 'en'
            ? 'Please provide a valid phone or WhatsApp number so our engineers can contact you.'
            : 'Mühendislerimizin size ulaşabilmesi için lütfen geçerli bir telefon veya WhatsApp numarası girin.',
          'error'
        );
        phoneEl?.focus();
        return;
      }

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.textContent =
          lang === 'ar'
            ? 'جارٍ إرسال الطلب...'
            : lang === 'en'
            ? 'Submitting Blueprint Request...'
            : 'Teknik Plan Talebi Gönderiliyor...';
      }

      try {
        const payload = {
          first_name: firstName,
          last_name: lastName,
          name: `${firstName} ${lastName}`.trim(),
          email,
          phone,
          service: serviceInput?.value || 'Website or Web App',
          timeline: timelineInput?.value || 'Standard Delivery',
          message: messageInput?.value || '',
          source: 'Website',
          _hp: honeypot
        };

        if (FORM_ENDPOINT) {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('send_failed');

          // Populate success panel summary
          const clientNameEl = document.getElementById('success-client-name');
          const serviceValEl = document.getElementById('success-service-val');
          const timelineValEl = document.getElementById('success-timeline-val');
          const contactValEl = document.getElementById('success-contact-val');

          if (clientNameEl) clientNameEl.textContent = payload.name;
          if (serviceValEl) serviceValEl.textContent = payload.service;
          if (timelineValEl) timelineValEl.textContent = payload.timeline;
          if (contactValEl) contactValEl.textContent = `${payload.email} · ${payload.phone}`;

          contactForm.reset();
          updateStepUI(5);
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        } else {
          const subject = encodeURIComponent(`${payload.service} Inquiry (${payload.timeline}) — ${payload.name}`);
          const body = encodeURIComponent(`Hi Levanta Team,\n\nI would like to request a technical blueprint and scope estimate for the following project:\n\n• Project Focus: ${payload.service}\n• Target Timeline: ${payload.timeline}\n• Name: ${payload.name}\n• Work Email: ${payload.email}\n• Phone/WhatsApp: ${payload.phone || 'N/A'}\n\nProject Scope & Requirements:\n${payload.message || 'Standard requirements'}\n\nBest regards,\n${payload.name}`);
          window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, '_blank');
          showFeedback(contactFeedback, 'Opening your mail client. We will respond with your blueprint within one business day.', 'success');
        }
      } catch {
        showFeedback(
          contactFeedback,
          lang === 'ar'
            ? 'حدث خطأ ما. يمكنك أيضاً التواصل معنا مباشرة عبر واتساب.'
            : lang === 'en'
            ? 'Something went wrong. You can also chat with us directly via WhatsApp.'
            : 'Bir hata oluştu. Bizimle doğrudan WhatsApp üzerinden de iletişime geçebilirsiniz.',
          'error'
        );
      } finally {
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.textContent =
            lang === 'ar'
              ? 'طلب المخطط الهندسي للمشروع'
              : lang === 'en'
              ? 'Request Technical Blueprint'
              : 'Teknik Mimari Planı İste';
        }
      }
    });

    // Reset button inside Step 5 Success panel
    const successResetBtn = document.getElementById('success-reset-btn');
    if (successResetBtn) {
      successResetBtn.addEventListener('click', () => {
        contactForm.reset();
        updateStepUI(1);
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Direct WhatsApp button in Success Panel
    const successWaDirectBtn = document.getElementById('success-wa-direct-btn');
    if (successWaDirectBtn) {
      successWaDirectBtn.addEventListener('click', () => {
        const lang = document.documentElement.lang || 'tr';
        const msg =
          lang === 'ar'
            ? 'مرحباً ليفانتا، لقد أرسلت للتو طلب مخطط مشروع عبر موقعكم وأود التحدث مباشرة مع مهندس أول.'
            : lang === 'en'
            ? 'Hello Levanta, I just submitted a project blueprint request on your website and would like to chat directly with a senior engineer.'
            : 'Merhaba Levanta, web sitenizden proje teknik planı talebi gönderdim ve kıdemli bir mühendisle doğrudan görüşmek istiyorum.';
        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
      });
    }

    // Send via WhatsApp direct button (Prefilled with all 4 steps answers)
    const contactWhatsAppBtn = document.getElementById('contact-whatsapp-btn');
    if (contactWhatsAppBtn) {
      contactWhatsAppBtn.addEventListener('click', () => {
        const firstName = (document.getElementById('contact-first-name') as HTMLInputElement)?.value.trim() || '';
        const lastName = (document.getElementById('contact-last-name') as HTMLInputElement)?.value.trim() || '';
        const name = `${firstName} ${lastName}`.trim();
        const service = serviceInput?.value || 'Web Sitesi veya Uygulama';
        const timeline = timelineInput?.value || 'Standart Aşamalı Teslimat';
        const phoneVal = (document.getElementById('contact-phone') as HTMLInputElement)?.value.trim() || '';
        const message = messageInput?.value.trim() || '';
        const lang = document.documentElement.lang || 'tr';

        let msg = '';
        if (lang === 'ar') {
          msg = `مرحباً ليفانتا، أود طلب مخطط هندسي لمشروعي:\n\n• نوع المشروع: ${service}\n• الجدول الزمني المستهدف: ${timeline}\n• الاسم: ${name || 'غير محدد'}\n• الهاتف: ${phoneVal || 'غير محدد'}\n\nتفاصيل المشروع:\n${message || 'أود مناقشة متطلبات المشروع وبدء العمل.'}`;
        } else if (lang === 'en') {
          msg = `Hello Levanta, I would like to request a technical blueprint for my project:\n\n• Project Focus: ${service}\n• Target Timeline: ${timeline}\n• Name: ${name || 'Not provided'}\n• Phone: ${phoneVal || 'Not provided'}\n\nProject Scope:\n${message || 'I would like to discuss my project requirements.'}`;
        } else {
          msg = `Merhaba Levanta, projem için teknik mimari plan ve teklif almak istiyorum:\n\n• Proje Türü: ${service}\n• Hedef Takvim: ${timeline}\n• İsim: ${name || 'Belirtilmedi'}\n• Telefon: ${phoneVal || 'Belirtilmedi'}\n\nProje Detayları:\n${message || 'Proje gereksinimlerini görüşmek istiyorum.'}`;
        }

        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
      });
    }
  }

  // Mobile Sticky Conversion Bar
  const stickyBar = document.getElementById('mobile-sticky-bar');
  const heroSection = document.querySelector('.hero-section');
  const contactSection = document.getElementById('contact');

  if (stickyBar && heroSection) {
    const handleScroll = () => {
      const heroBottom = heroSection.getBoundingClientRect().bottom;
      const contactTop = contactSection ? contactSection.getBoundingClientRect().top : 99999;
      const windowHeight = window.innerHeight;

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

  // Interactive Estimator Controller
  interface EstimatorFeature {
    id: string;
    label: string;
  }

  const estimatorFeaturesContainer = document.getElementById('estimator-features');
  const estimatorTypeBtns = document.querySelectorAll<HTMLElement>('#estimator-types .estimator-type-btn');
  const summaryTierName = document.getElementById('summary-tier-name');
  const summaryTimeline = document.getElementById('summary-timeline');
  const summaryTarget = document.getElementById('summary-target');
  const estimatorSubmitBtn = document.getElementById('estimator-submit-btn');

  const DOMAIN_FEATURES: Record<string, EstimatorFeature[]> = {
    web: [
      { id: 'nextjs', label: 'Customer Login & User Accounts' },
      { id: 'auth', label: 'Multiple Staff Roles & Permissions' },
      { id: 'db', label: 'Store & Search Large Amounts of Data' },
      { id: 'payments', label: 'Accept Payments Online' },
      { id: 'cms', label: 'Easy Content Management (Edit Without Coding)' },
      { id: 'i18n', label: 'Arabic, English & Turkish' },
      { id: 'cdn', label: 'Loads Fast in All Countries' },
      { id: 'custom_api', label: 'Connect to Other Services & Apps' }
    ],
    mobile: [
      { id: 'cross', label: 'Works on iPhone & Android' },
      { id: 'offline', label: 'Works Without Internet' },
      { id: 'push', label: 'Send Notifications to Customers' },
      { id: 'biometrics', label: 'Face ID & Fingerprint Login' },
      { id: 'inapp', label: 'Accept Payments Inside the App' },
      { id: 'store', label: 'Published on App Store & Google Play' },
      { id: 'maps', label: 'Live Location & Delivery Tracking' }
    ],
    automation: [
      { id: 'n8n_host', label: 'Automation Runs on Your Own Server' },
      { id: 'crm_sync', label: 'Sync with Your Customer Database' },
      { id: 'webhooks', label: 'Trigger Actions When Something Happens' },
      { id: 'invoicing', label: 'Automatic Invoicing & Billing' },
      { id: 'retries', label: 'Alerts When Something Goes Wrong' },
      { id: 'sheets', label: 'Auto-Update Your Spreadsheets' },
      { id: 'erp', label: 'Connect Inventory & Warehouse' }
    ],
    ai: [
      { id: 'rag', label: 'Trained on Your Own Products & Info' },
      { id: 'whatsapp', label: 'Replies on WhatsApp' },
      { id: 'web_widget', label: 'Chat Widget on Your Website' },
      { id: 'lead_triage', label: 'Captures Customer Details 24/7' },
      { id: 'calendar', label: 'Books Appointments Automatically' },
      { id: 'human_handoff', label: 'Passes to a Real Person When Needed' },
      { id: 'crm_log', label: 'Saves Every Conversation Automatically' }
    ]
  };

  let currentDomain = 'web';
  const activeFeatures = new Set<string>(['nextjs', 'auth', 'db', 'cdn']);

  const getDict = (path: string, fallback: string): string => {
    if (!currentI18nDict) return fallback;
    const val = path.split('.').reduce((o: any, k: string) => (o && o[k] !== undefined ? o[k] : null), currentI18nDict);
    return val ? String(val) : fallback;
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

    if (currentDomain === 'mobile' || currentDomain === 'automation' || currentDomain === 'ai') {
      if (count > 4) { tierKey = 'full'; timelineKey = 'full'; }
    } else {
      if (count > 5) { tierKey = 'full'; timelineKey = 'full'; }
    }

    const tierName = getDict(`estimator.tiers.${currentDomain}.${tierKey}`,
      tierKey === 'full' ? 'Full Package' : 'Quick Launch');
    const timeline = getDict(`estimator.timelines.${currentDomain}.${timelineKey}`,
      '2 – 4 Weeks');
    const target = getDict('estimator.summary.hosting_val', 'Fully Set Up');

    if (summaryTierName) summaryTierName.textContent = tierName;
    if (summaryTimeline) summaryTimeline.textContent = timeline;
    if (summaryTarget) summaryTarget.textContent = target;
  };

  estimatorTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      estimatorTypeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const dType = btn.getAttribute('data-type');
      if (dType) {
        currentDomain = dType;
        activeFeatures.clear();
        const defaults = (DOMAIN_FEATURES[currentDomain] || []).slice(0, 3).map(f => f.id);
        defaults.forEach(id => activeFeatures.add(id));
        updateEstimatorUI();
      }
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

      updateStepUI(3);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Estimator Send via WhatsApp button
  const estimatorWhatsAppBtn = document.getElementById('estimator-whatsapp-btn');
  if (estimatorWhatsAppBtn) {
    estimatorWhatsAppBtn.addEventListener('click', () => {
      const allFeatures = DOMAIN_FEATURES[currentDomain] || [];
      const selectedLabels = allFeatures
        .filter(f => activeFeatures.has(f.id))
        .map(f => `• ${f.label}`)
        .join('\n');

      const tier = summaryTierName?.textContent || 'Custom Scope';
      const time = summaryTimeline?.textContent || 'Agile Sprint';
      const lang = document.documentElement.lang || 'tr';

      let prepopulatedMsg = '';
      if (lang === 'ar') {
        prepopulatedMsg = `مرحباً ليفانتا، لقد قمت بتقدير نطاق مشروعي عبر موقعكم:\n\nمجال المشروع: ${currentDomain.toUpperCase()} (${tier})\nالجدول الزمني التقديري: ${time}\n\nالميزات المختارة:\n${selectedLabels}\n\nأود مناقشة الخطوات التالية وبدء العمل معكم.`;
      } else if (lang === 'tr') {
        prepopulatedMsg = `Merhaba Levanta, web siteniz üzerinden proje tahmini oluşturdum:\n\nProje Alanı: ${currentDomain.toUpperCase()} (${tier})\nTahmini Süre: ${time}\n\nSeçilen Özellikler:\n${selectedLabels}\n\nSonraki adımları ve çalışmaya başlamayı görüşmek istiyorum.`;
      } else {
        prepopulatedMsg = `Hello Levanta, I generated an estimate for my project on your website:\n\nProject Domain: ${currentDomain.toUpperCase()} (${tier})\nEstimated Timeline: ${time}\n\nSelected Capabilities:\n${selectedLabels}\n\nI would like to discuss next steps and start working together.`;
      }

      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(prepopulatedMsg)}`, '_blank');
    });
  }

  if (estimatorFeaturesContainer) {
    updateEstimatorUI();
  }

  // Work Slider Controller
  const workGrid = document.getElementById('work-grid');
  const workPrev = document.getElementById('work-prev');
  const workNext = document.getElementById('work-next');

  if (workGrid && workPrev && workNext) {
    const scrollWork = (dir: 'prev' | 'next') => {
      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      const firstCard = workGrid.querySelector<HTMLElement>('.work-card');
      const cardWidth = firstCard ? (firstCard.getBoundingClientRect().width + 24) : 380;
      const step = dir === 'next' ? cardWidth : -cardWidth;
      const scrollOffset = isRtl ? -step : step;
      workGrid.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    };

    workPrev.addEventListener('click', () => scrollWork('prev'));
    workNext.addEventListener('click', () => scrollWork('next'));
  }

  // FAQ Accordion
  document.querySelectorAll<HTMLElement>('.faq-item .faq-question').forEach(btn => {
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

  // Scroll to contact on any [data-open-contact] click (with cross-page redirect fallback)
  document.querySelectorAll<HTMLElement>('[data-open-contact]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetService = btn.getAttribute('data-service') || btn.getAttribute('data-select-service') || '';
      const targetTimeline = btn.getAttribute('data-timeline') || '';
      const contactEl = document.getElementById('contact');

      if (contactEl) {
        if (targetService) selectService(targetService);
        if (targetTimeline) selectTimeline(targetTimeline);
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        const params = new URLSearchParams();
        if (targetService) params.set('service', targetService);
        if (targetTimeline) params.set('timeline', targetTimeline);
        const q = params.toString();
        window.location.href = q ? `/?${q}#contact` : '/#contact';
      }
    });
  });

  // Check URL query and hash on load for deep linking to contact
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const preService = urlParams.get('service');
    const preTimeline = urlParams.get('timeline');
    const preModel = urlParams.get('model');

    if (preService) {
      selectService(preService);
    }
    if (preTimeline) {
      selectTimeline(preTimeline);
    }
    if (preModel === 'retainer') {
      selectService('full');
      selectTimeline('retainer');
    } else if (preModel === 'fixed') {
      selectService('web');
      selectTimeline('urgent');
    }

    if (window.location.hash === '#contact') {
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    }
  } catch {
    // Fallback if URLSearchParams unavailable
  }

  // Cookie Consent Banner
  const banner = document.getElementById('cookie-consent-banner');
  const accept = document.getElementById('consent-accept-btn');
  const decline = document.getElementById('consent-decline-btn');

  if (banner && !localStorage.getItem('lv_consent')) {
    setTimeout(() => { banner.style.display = ''; }, 2400);
  }
  if (accept) {
    accept.addEventListener('click', () => {
      localStorage.setItem('lv_consent', 'accepted');
      if (banner) banner.style.display = 'none';
    });
  }
  if (decline) {
    decline.addEventListener('click', () => {
      localStorage.setItem('lv_consent', 'declined');
      if (banner) banner.style.display = 'none';
    });
  }
}

function showFeedback(el: HTMLElement | null, msg: string, type: 'success' | 'error'): void {
  if (!el) return;
  el.innerHTML = `<div class="notification notification--${type}" role="alert"><span>${msg}</span></div>`;
}

// Auto-run if in browser
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}
