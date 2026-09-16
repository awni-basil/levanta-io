# Levanta.io — Enterprise Platform

> "The Architecture of Modern Commerce."  
> Digital Infrastructure · Systems Engineering · Cross-Border Commerce  
> Standards Release 3.0 — Istanbul / Amman / Gulf

---

## Architecture & Project Structure

Organized according to enterprise-grade web standards across 6 core non-functional pillars:

```
levanta-io/
├── public/
│   ├── assets/
│   │   └── images/brand/
│   ├── _headers (Cloudflare security & cache headers)
│   ├── _redirects (301 redirects preserving legacy URLs)
│   ├── robots.txt (Production crawler guidelines)
│   └── sitemap.xml (Multilingual sitemap with alternate hreflangs)
├── src/
│   ├── components/ (Reusable UI components)
│   │   ├── Navbar.astro
│   │   ├── MobileDrawer.astro
│   │   ├── MobileStickyBar.astro
│   │   ├── WhatsAppButton.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── WorkSlider.astro
│   │   ├── Estimator.astro
│   │   ├── ContactForm.astro
│   │   ├── FaqAccordion.astro
│   │   ├── Footer.astro
│   │   ├── SEO.astro
│   │   ├── CookieBanner.astro
│   │   └── CustomCursor.astro
│   ├── layouts/
│   │   └── BaseLayout.astro (Unified HTML5 envelope & metadata)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── privacy.astro
│   │   └── terms.astro
│   ├── i18n/ (Fully typed translation dictionaries)
│   │   ├── en.ts (English)
│   │   ├── ar.ts (Arabic RTL)
│   │   └── tr.ts (Turkish)
│   ├── scripts/ (TypeScript client modules)
│   │   ├── app.ts (Main client orchestrator & WhatsApp controller)
│   │   ├── i18n-router.ts (Language switcher & RTL controller)
│   │   ├── security.ts (Rate limiter & honeypot spam traps)
│   │   ├── telemetry.ts (Core Web Vitals PerformanceObserver)
│   │   ├── analytics.ts (GDPR privacy consent manager)
│   │   └── cursor.ts (Custom cursor tracking)
│   ├── styles/
│   │   └── main.css (Unified style entry point with design tokens)
│   └── types/
│       └── i18n.ts (TypeScript translation dictionary interfaces)
├── astro.config.mjs
├── tsconfig.json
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

## Architecture & Tooling (Release 4.0)

Modernized using **Astro 5** and **TypeScript**:
- **Zero-JS Static HTML Generation**: Pre-rendered at build time into `./dist` for 100/100 Core Web Vitals and optimal search indexing.
- **Component Modularity**: Reusable layouts (`BaseLayout.astro`) and components (`Navbar`, `Footer`, `SEO`, `Estimator`, `WorkSlider`, `ContactForm`).
- **Strict Type Safety**: Fully typed translation dictionaries (`en.ts`, `ar.ts`, `tr.ts`) and TypeScript client modules.
- **Cloudflare Integration**: Configured with `wrangler.jsonc` deploying `./dist`.

---

## Local Development & Operations

```bash
# Install dependencies
npm install

# Start development server with instant HMR (Vite)
npm run dev

# Run full TypeScript & Astro diagnostics
npm run check

# Build production static bundle (dist/)
npm run build

# Preview production build locally
npm run preview

# Deploy to Cloudflare
npm run deploy
```

