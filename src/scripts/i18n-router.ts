/**
 * Internationalization & Bi-directional Router (TypeScript)
 * English, Arabic (RTL), Turkish
 */

import { en } from '../i18n/en';
import { ar } from '../i18n/ar';
import { tr } from '../i18n/tr';
import type { SupportedLanguage, TranslationDictionary } from '../types/i18n';

const DICTIONARIES: Record<SupportedLanguage, TranslationDictionary> = { tr, en, ar };
const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['tr', 'en', 'ar'];
const DEFAULT_LANGUAGE: SupportedLanguage = 'tr';
const LOCALE_STORAGE_KEY = 'lv_locale_v2';

export class I18nRouter {
  public static instance: I18nRouter | null = null;
  public currentLang: SupportedLanguage;
  public dict: TranslationDictionary;

  public static getInstance(): I18nRouter {
    if (!I18nRouter.instance) {
      I18nRouter.instance = new I18nRouter();
    }
    return I18nRouter.instance;
  }

  constructor() {
    this.currentLang = this.detectLocale();
    this.dict = DICTIONARIES[this.currentLang] || DICTIONARIES[DEFAULT_LANGUAGE];
    I18nRouter.instance = this;
  }

  detectLocale(): SupportedLanguage {
    if (typeof window === 'undefined') return DEFAULT_LANGUAGE;

    // 1. URL search parameter (?lang=...)
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase() as SupportedLanguage | undefined;
    if (urlLang && SUPPORTED_LANGUAGES.includes(urlLang)) {
      return urlLang;
    }

    // 2. LocalStorage preference (versioned key so legacy 'en' defaults from before Turkish launch are cleared)
    try {
      localStorage.removeItem('lv_locale');
      const storedLang = localStorage.getItem(LOCALE_STORAGE_KEY)?.toLowerCase() as SupportedLanguage | undefined;
      if (storedLang && SUPPORTED_LANGUAGES.includes(storedLang)) {
        return storedLang;
      }
    } catch {
      // Ignore storage access restrictions
    }

    return DEFAULT_LANGUAGE;
  }

  init(): void {
    this.applyLocale(this.currentLang);
    this.bindEvents();
  }

  bindEvents(): void {
    const langButtons = document.querySelectorAll<HTMLElement>('[data-lang-btn]');
    langButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetLang = (e.currentTarget as HTMLElement).getAttribute('data-lang-btn') as SupportedLanguage | null;
        if (targetLang && SUPPORTED_LANGUAGES.includes(targetLang)) {
          this.setLocale(targetLang);
        }
      });
    });
  }

  setLocale(lang: SupportedLanguage): void {
    if (!SUPPORTED_LANGUAGES.includes(lang) || lang === this.currentLang) return;
    this.currentLang = lang;
    this.dict = DICTIONARIES[lang];
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }

    // Update URL query state without page reload
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());

    this.applyLocale(lang);
  }

  applyLocale(lang: SupportedLanguage): void {
    const isRtl = lang === 'ar';
    const htmlEl = document.documentElement;

    htmlEl.lang = lang;
    htmlEl.dir = isRtl ? 'rtl' : 'ltr';

    // Update active class on language switcher buttons
    document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang-btn');
      const isActive = btnLang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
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
    } else if (pathname.includes('services') && this.dict.services_meta) {
      pageMeta = this.dict.services_meta;
    } else if (pathname.includes('projects') && this.dict.projects_meta) {
      pageMeta = this.dict.projects_meta;
    } else if (pathname.includes('blog') && this.dict.blog_meta) {
      pageMeta = this.dict.blog_meta;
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
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.textContent = String(value);
      }
    });

    // Populate all elements with data-i18n-html attributes (rich markup)
    document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.innerHTML = String(value);
      }
    });

    // Populate placeholder attributes
    document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      const value = this.resolveKey(key);
      if (value !== undefined) {
        el.setAttribute('placeholder', String(value));
      }
    });

    // Hero title special treatment if present
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      if (lang === 'tr') {
        heroTitle.innerHTML = '<span class="headline-row"><span class="headline-word">Özel</span> <span class="headline-word">Yazılım</span></span><span class="headline-row"><span class="headline-word">ve</span> <span class="headline-word">Yapay</span> <span class="headline-word">Zeka.</span></span>';
        heroTitle.setAttribute('aria-label', 'Özel Yazılım ve Yapay Zeka.');
      } else if (lang === 'en') {
        heroTitle.innerHTML = '<span class="headline-row"><span class="headline-word">Custom</span> <span class="headline-word">Software</span></span><span class="headline-row"><span class="headline-word">&amp;</span> <span class="headline-word">AI</span> <span class="headline-word">Solutions.</span></span>';
        heroTitle.setAttribute('aria-label', 'Custom Software & AI Solutions.');
      } else if (this.dict.hero?.title) {
        heroTitle.textContent = this.dict.hero.title;
        heroTitle.setAttribute('aria-label', this.dict.hero.title);
      }
    }

    // Dispatch custom event for subcomponents
    window.dispatchEvent(new CustomEvent('localechange', {
      detail: { lang, dir: isRtl ? 'rtl' : 'ltr', dict: this.dict }
    }));
  }

  resolveKey(path: string): any {
    if (!path) return undefined;
    return path.split('.').reduce((obj: any, key: string) => {
      return (obj && obj[key] !== undefined) ? obj[key] : undefined;
    }, this.dict);
  }

  getCurrentDict(): TranslationDictionary {
    return this.dict;
  }
}
