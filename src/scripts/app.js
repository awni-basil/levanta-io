/**
 * Main Application Orchestrator
 * Levanta Enterprise Architecture
 */

import { I18nRouter } from './i18n-router.js';
import { SecurityManager } from './security.js';
import { TelemetryObserver } from './telemetry.js';
import { PrivacyManager } from './analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Telemetry & Error Boundary
  const telemetry = new TelemetryObserver();
  telemetry.init();

  // 2. Initialize Privacy & Consent
  const privacy = new PrivacyManager();
  privacy.init();

  // 3. Initialize I18n Router & Locale Switching
  const router = new I18nRouter();
  router.init();

  // 4. Initialize Security & Rate Limiting
  const security = new SecurityManager({ maxTokens: 3, refillRateSeconds: 60 });

  // 5. Proposal Modal Controller
  const modal = document.getElementById('proposal-modal');
  const openModalBtns = document.querySelectorAll('[data-open-proposal]');
  const closeModalBtns = document.querySelectorAll('[data-close-proposal]');
  const proposalForm = document.getElementById('proposal-form');
  const formFeedback = document.getElementById('proposal-form-feedback');

  const openModal = () => {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    const firstInput = modal.querySelector('input:not([type="hidden"])');
    if (firstInput) firstInput.focus();
    privacy.logEvent('modal_opened', { target: 'proposal' });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (formFeedback) {
      formFeedback.innerHTML = '';
    }
  };

  openModalBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));

  closeModalBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal();
  }));

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  // 6. Proposal Form Submission Handler (Hygiene & Throttling)
  if (proposalForm) {
    proposalForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check Bot Honeypot
      if (security.isHoneypotTriggered(proposalForm)) {
        console.warn('[Security Guard]: Automated submission intercepted by honeypot.');
        // Fake success to keep bot trapped without taking real action
        closeModal();
        return;
      }

      // Check Token-Bucket Rate Limiter
      const rateLimitCheck = security.tryConsume();
      if (!rateLimitCheck.allowed) {
        const dict = router.dict;
        const msg = dict.proposalModal?.rateLimitMsg || 'Rate limit reached. Please wait before retrying.';
        formFeedback.innerHTML = `
          <div class="state-banner state-banner-attention" role="status" aria-live="assertive">
            <span>■</span>
            <span>${msg} (${rateLimitCheck.retryAfterSeconds}s)</span>
          </div>
        `;
        return;
      }

      // Validate & Sanitize Inputs
      const companyInput = proposalForm.querySelector('#field-company');
      const emailInput = proposalForm.querySelector('#field-email');
      const scopeInput = proposalForm.querySelector('#field-scope');
      const notesInput = proposalForm.querySelector('#field-notes');

      const company = security.sanitizeString(companyInput ? companyInput.value : '');
      const email = security.sanitizeString(emailInput ? emailInput.value : '');
      const scope = security.sanitizeString(scopeInput ? scopeInput.value : '');
      const notes = security.sanitizeString(notesInput ? notesInput.value : '');

      if (!security.validateEmail(email)) {
        formFeedback.innerHTML = `
          <div class="state-banner state-banner-critical" role="status" aria-live="assertive">
            <span>✕</span>
            <span>Please provide a valid corporate email address.</span>
          </div>
        `;
        return;
      }

      // Successful client-side processing
      const dict = router.dict;
      const successMsg = dict.proposalModal?.successMsg || 'Specification received.';
      formFeedback.innerHTML = `
        <div class="state-banner state-banner-verified" role="status" aria-live="polite">
          <span>✓</span>
          <span>${successMsg}</span>
        </div>
      `;

      privacy.logEvent('proposal_submitted', { company, scope });
      proposalForm.reset();

      setTimeout(() => {
        closeModal();
      }, 2500);
    });
  }

  // 7. Listen for Core Web Vitals telemetry events
  window.addEventListener('cwv-metric', (e) => {
    console.info(`[Core Web Vitals]: ${e.detail.metric} = ${e.detail.value} (Target: ${e.detail.target})`);
  });
});
