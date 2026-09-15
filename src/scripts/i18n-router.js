/**
 * Internationalization & Bi-directional Router (Pillar 2)
 * English, Arabic (RTL), Turkish
 */

import { en } from './i18n/en.js?v=2.7';
import { ar } from './i18n/ar.js?v=2.7';
import { tr } from './i18n/tr.js?v=2.7';

const DICTIONARIES = { en, ar, tr };
const SUPPORTED_LANGUAGES = ['en', 'ar', 'tr'];
const DEFAULT_LANGUAGE = 'en';

export class I18nRouter {
  constructor() {
    this.currentLang = this.detectLocale();
    this.dict = DICTIONARIES[this.currentLang] || DICTIONARIES[DEFAULT_LANGUAGE];
  }

  detectLocale() {
    // 1. URL search parameter (?lang=...)
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang && SUPPORTED_LANGUAGES.includes(urlLang.toLowerCase())) {
      return urlLang.toLowerCase();
    }

    // 2. LocalStorage preference
    const storedLang = localStorage.getItem('lv_locale');
    if (storedLang && SUPPORTED_LANGUAGES.includes(storedLang)) {
      return storedLang;
    }

    // 3. Browser Accept-Language
    const browserLang = (navigator.language || navigator.userLanguage || '').substring(0, 2).toLowerCase();
    if (SUPPORTED_LANGUAGES.includes(browserLang)) {
      return browserLang;
    }

    return DEFAULT_LANGUAGE;
  }

  init() {
    this.applyLocale(this.currentLang);
    this.bindEvents();
  }

  bindEvents() {
    const langButtons = document.querySelectorAll('[data-lang-btn]');
    langButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetLang = e.currentTarget.getAttribute('data-lang-btn');
        if (targetLang && SUPPORTED_LANGUAGES.includes(targetLang)) {
          this.setLocale(targetLang);
        }
      });
    });
  }

  setLocale(lang) {
    if (!SUPPORTED_LANGUAGES.includes(lang) || lang === this.currentLang) return;
    this.currentLang = lang;
    this.dict = DICTIONARIES[lang];
    localStorage.setItem('lv_locale', lang);

    // Update URL query state without page reload
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());

    this.applyLocale(lang);
  }

  applyLocale(lang) {
    const isRtl = lang === 'ar';
    const htmlEl = document.documentElement;

    htmlEl.lang = lang;
    htmlEl.dir = isRtl ? 'rtl' : 'ltr';

    // Update active class on language switcher buttons
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang-btn');
      btn.classList.toggle('active', btnLang === lang);
      btn.setAttribute('aria-pressed', btnLang === lang ? 'true' : 'false');
    });

    // Determine page-specific meta
    let pageMeta = this.dict.meta;
    const pathname = window.location.pathname.toLowerCase();
    if (pathname.includes('terms') && this.dict.terms_meta) {
      pageMeta = this.dict.terms_meta;
    } else if (pathname.includes('privacy') && this.dict.privacy_meta) {
      pageMeta = this.dict.privacy_meta;
    } else if (pathname.includes('about') && this.dict.about_meta) {
      pageMeta = this.dict.about_meta;
    }

    if (pageMeta) {
      document.title = pageMeta.title;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta && pageMeta.description) descMeta.setAttribute('content', pageMeta.description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && pageMeta.title) ogTitle.setAttribute('content', pageMeta.title);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && pageMeta.description) ogDesc.setAttribute('content', pageMeta.description);
    }

    // Populate all elements with data-i18n attributes (plain text)
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    // Populate all elements with data-i18n-html attributes (rich markup)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    // Populate placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.setAttribute('placeholder', value);
      }
    });

    // Dispatch custom event for subcomponents
    window.dispatchEvent(new CustomEvent('localechange', {
      detail: { lang, dir: isRtl ? 'rtl' : 'ltr', dict: this.dict }
    }));
  }

  resolveKey(path) {
    if (!path) return undefined;
    return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined) ? obj[key] : undefined, this.dict);
  }

  getCurrentDict() {
    return this.dict;
  }
}
