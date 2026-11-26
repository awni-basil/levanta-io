export type SupportedLanguage = 'en' | 'ar' | 'tr';

export interface MetaTranslation {
  title: string;
  description: string;
}

export interface TranslationDictionary {
  meta: MetaTranslation;
  about_meta?: MetaTranslation;
  services_meta?: MetaTranslation;
  projects_meta?: MetaTranslation;
  blog_meta?: MetaTranslation;
  terms_meta?: MetaTranslation;
  privacy_meta?: MetaTranslation;
  nav: {
    home?: string;
    services: string;
    work: string;
    blog?: string;
    estimator: string;
    faq: string;
    about: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    secondary: string;
  };
  metrics: {
    ownership: { val?: string; label: string; sub: string };
    speed: { val?: string; label: string; sub: string };
    automation: { val?: string; label: string; sub: string };
    ai: { val?: string; label: string; sub: string };
  };
  about: {
    eyebrow: string;
    title: string;
    desc: string;
  };
  quote: {
    text: string;
  };
  services: {
    eyebrow: string;
    title: string;
    web: { badge: string; title: string; desc: string; cta: string; tag1: string; tag2: string; tag3: string; tag4: string };
    mobile: { badge: string; title: string; desc: string; cta: string; tag1: string; tag2: string; tag3: string; tag4: string };
    automation: { badge: string; title: string; desc: string; cta: string; tag1: string; tag2: string; tag3: string; tag4: string };
    ai: { badge: string; title: string; desc: string; cta: string; tag1: string; tag2: string; tag3: string; tag4: string };
  };
  estimator: {
    eyebrow: string;
    title: string;
    desc: string;
    step1: string;
    step2: string;
    types: Record<string, { name: string; desc: string }>;
    summary: {
      label: string;
      timeline: string;
      ownership: string;
      hosting: string;
      security: string;
      ownership_val: string;
      hosting_val: string;
      security_val: string;
      cta: string;
    };
    tiers: Record<string, { quick: string; full: string }>;
    timelines: Record<string, { quick: string; full: string }>;
    features: Record<string, Record<string, string>>;
  };
  protocol: {
    eyebrow: string;
    title: string;
    intro: string;
    phase1: { title: string; desc: string; badge: string };
    phase2: { title: string; desc: string; badge: string };
    phase3: { title: string; desc: string; badge: string };
    phase4: { title: string; desc: string; badge: string };
  };
  faq: {
    eyebrow: string;
    title: string;
    [key: string]: string;
  };
  marquee: Record<string, string>;
  markets: {
    eyebrow: string;
    title: string;
    istanbul: { name: string; region: string; desc: string };
    amman: { name: string; region: string; desc: string };
    gulf: { name: string; region: string; desc: string };
  };
  testimonials: {
    eyebrow: string;
    [key: string]: any;
  };
  work?: {
    eyebrow?: string;
    title?: string;
    [key: string]: any;
  };
  pillars?: {
    eyebrow?: string;
    title?: string;
    [key: string]: any;
  };
  contact: {
    chips?: Record<string, string>;
    eyebrow: string;
    title: string;
    desc: string;
    form: {
      serviceLabel?: string;
      name: string;
      email: string;
      message: string;
      namePlaceholder?: string;
      emailPlaceholder?: string;
      messagePlaceholder?: string;
      submit: string;
      success?: string;
      error?: string;
      rateLimit?: string;
      [key: string]: any;
    };
    phone?: string;
    phone_label?: string;
    whatsapp_label?: string;
    whatsapp_cta?: string;
    [key: string]: any;
  };
  whatsapp?: {
    defaultMsg: string;
    cta: string;
    estimatorMsg?: string;
    [key: string]: any;
  };
  sticky: {
    text: string;
    cta: string;
    whatsapp?: string;
  };
  footer: {
    tagline: string;
    terms: string;
    privacy: string;
    markets?: string;
    [key: string]: any;
  };
  cookies: {
    notice: string;
    accept: string;
    decline: string;
  };
  about_page?: Record<string, any>;
  terms_page?: Record<string, any>;
  privacy_page?: Record<string, any>;
  terms?: Record<string, any>;
  privacy?: Record<string, any>;
  [key: string]: any;
}
