# Levanta.io — Enterprise Platform

> "The Architecture of Modern Commerce."  
> Digital Infrastructure · Systems Engineering · Cross-Border Commerce  
> Standards Release 3.0 — Istanbul / Amman / Gulf

---

## Architecture & Project Structure

Organized according to enterprise-grade web standards across 6 core non-functional pillars:

```
levanta-io/
├── assets/
│   ├── images/
│   │   └── brand/
│   │       ├── levanta-logo-withbackground.png
│   │       ├── levanta-logo-withnobackground.png
│   │       └── favicon.svg (Champagne monogram on Obsidian)
│   └── icons/
├── src/
│   ├── styles/
│   │   ├── tokens.css (Corporate Identity Standards Release 3.0 design tokens)
│   │   ├── reset.css (WCAG 2.2 AA accessibility baseline & logical properties)
│   │   ├── typography.css (1.25 modular scale: Cormorant Garamond, Inter, IBM Plex Mono, IBM Plex Sans Arabic, Amiri)
│   │   ├── layout.css (12-column grid, 4px base scale, bi-directional RTL/LTR support)
│   │   ├── components.css (Buttons 36px, hairline elevation, zero-shadow restraint, state banners, record cards)
│   │   └── main.css (Unified style entry point)
│   └── scripts/
│       ├── i18n/
│       │   ├── en.js (English corporate dictionary)
│       │   ├── ar.js (Arabic regional RTL dictionary)
│       │   └── tr.js (Turkish corporate dictionary)
│       ├── i18n-router.js (Multi-language switcher & dynamic RTL/LTR layout controller)
│       ├── security.js (Token-bucket rate limiter, honeypot bot trap, input sanitizer)
│       ├── telemetry.js (Core Web Vitals PerformanceObserver & client error boundary)
│       ├── analytics.js (GDPR/privacy consent manager & event logger)
│       └── app.js (Main orchestrator & proposal modal controller)
├── public/
│   ├── robots.txt (Production crawler guidelines)
│   └── sitemap.xml (Multilingual sitemap with alternate hreflangs)
├── index.html (Semantic HTML5, single H1, Open Graph, Twitter Card, Schema.org JSON-LD)
├── package.json
└── README.md
```

---

## The 6 Enterprise Pillars

1. **SEO & Discoverability**: Semantic HTML5 hierarchy, JSON-LD Schema.org (`Organization`, `WebSite`, `BreadcrumbList`, `ProfessionalService`), Open Graph, Twitter Cards, canonical tags, `robots.txt`, and multilingual `sitemap.xml`.
2. **Geo-Targeting & i18n**: First-class bi-directional layout (English `en`, Arabic `ar` RTL, and Turkish `tr`) with 100% CSS logical properties, adjusted Arabic leading/sizes, and Western numeral consistency.
3. **Performance & CWV**: Zero-shadow restraint per Release 3.0 standards, explicit asset dimensions for CLS = 0.00, sub-1.8s LCP target.
4. **Security & Abuse Prevention**: Token-bucket sliding window rate limiter, transparent honeypot spam traps, input sanitization.
5. **Accessibility (WCAG 2.2 AA)**: Strict contrast ratios (Bone on Obsidian 16.4:1, Champagne on Obsidian 10.9:1), 2px solid champagne focus-visible outlines, 44x44px touch targets.
6. **Resilience & Observability**: Client-side error boundary, real-time CWV telemetry observer, privacy-first GDPR consent manager.

---

## Local Development

```bash
# Install dependencies
npm install

# Run local development server with live reload
npm run dev
# Server runs at http://localhost:3000
```
