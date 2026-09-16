import type { TranslationDictionary } from '../types/i18n';

export const en: TranslationDictionary = {
  meta: {
    title: "Levanta — Custom Websites, Mobile Apps & AI Assistants",
    description: "We design and build fast custom websites, mobile apps, business automation, and 24/7 WhatsApp AI assistants for businesses in Istanbul, Amman, Riyadh, and Dubai."
  },
  services_meta: {
    title: "Our Services — Custom Software, Mobile Apps & AI Systems | Levanta",
    description: "Explore Levanta's engineering capabilities: custom web platforms, native iOS/Android mobile apps, autonomous business automation with n8n, and enterprise WhatsApp AI agents. 100% IP ownership."
  },
  nav: {
    services: "Services",
    work: "Projects",
    estimator: "Calculator",
    faq: "FAQ",
    about: "About",
    contact: "Contact",
    cta: "Start a Project"
  },
  hero: {
    eyebrow: "Istanbul · Amman · Riyadh · Dubai",
    title: "Websites, Mobile Apps & AI That Grow Your Business.",
    subtitle: "We build high-speed websites, custom mobile apps, and 24/7 WhatsApp AI assistants that run your business on autopilot. 100% owned by you — with zero monthly platform fees.",
    cta: "Start a Conversation",
    secondary: "Calculate Timeline & Scope"
  },
  metrics: {
    ownership: {
      label: "100% Yours Forever",
      sub: "No monthly platform fees, subscriptions, or lock-in. Every line of code belongs to you."
    },
    speed: {
      label: "Sub-Second Loading",
      sub: "Opens instantly on every phone and laptop to keep your visitors engaged."
    },
    automation: {
      label: "20+ Hours Saved Weekly",
      sub: "Connect your WhatsApp, invoicing, and CRM so repetitive tasks run on autopilot."
    },
    ai: {
      label: "24/7 AI Availability",
      sub: "Smart bilingual assistants that capture leads and answer inquiries day and night."
    }
  },
  about: {
    eyebrow: "About Levanta",
    title: "Built for Growing Businesses Across the Middle East.",
    desc: "Levanta is a technology and AI development agency operating across Istanbul, Amman, Riyadh, and Dubai. We build everything from scratch — no templates, no shortcuts, no recurring platform fees. Just clean, fast, fully-owned software."
  },
  quote: {
    text: "Every growing business deserves software built specifically for how they work — not adapted from a rigid template someone else made."
  },
  services: {
    eyebrow: "What We Build",
    title: "Tailored Software Built for Real Business Growth",
    web: {
      badge: "Web Development",
      title: "Custom Websites & Web Platforms",
      desc: "High-speed websites, client portals, and e-commerce stores tailored to your exact business. No bloated templates, no Shopify fees, and no WordPress maintenance headaches. 100% owned by you.",
      cta: "Inquire About Web",
      tag1: "Loads Under 1 Second",
      tag2: "Zero Monthly Fees",
      tag3: "100% Yours",
      tag4: "Grows With You"
    },
    mobile: {
      badge: "Mobile Development",
      title: "Mobile Apps (iOS & Android)",
      desc: "Fast, reliable mobile apps your customers will actually love using. Designed with offline support, push notifications, and seamless in-app payments.",
      cta: "Inquire About Mobile",
      tag1: "iPhone & Android Ready",
      tag2: "Works Offline",
      tag3: "Push Notifications",
      tag4: "App Store Ready"
    },
    automation: {
      badge: "Workflow Automation",
      title: "Business & Workflow Automation",
      desc: "We link your tools together — WhatsApp, email, CRM, inventory, and accounting — so routine tasks happen automatically without hiring more staff.",
      cta: "Inquire About Automation",
      tag1: "20+ Hours Saved / Week",
      tag2: "WhatsApp & Email Sync",
      tag3: "Zero Manual Entry",
      tag4: "Runs on Autopilot"
    },
    ai: {
      badge: "AI Assistants",
      title: "WhatsApp & Website AI Assistants",
      desc: "Intelligent AI chatbots trained on your real products, pricing, and company policies. They answer inquiries, qualify leads, and book sales on WhatsApp 24/7 in Arabic and English.",
      cta: "Inquire About AI",
      tag1: "Arabic & English",
      tag2: "Works on WhatsApp",
      tag3: "Available 24/7",
      tag4: "Learns Your Business"
    }
  },
  estimator: {
    eyebrow: "Interactive Calculator",
    title: "Estimate Your Project",
    desc: "Choose your project type and required features below to see an estimated timeline and scope in real time.",
    step1: "01. What type of project?",
    step2: "02. What features do you need?",
    types: {
      web:        { name: "Website or Web App",   desc: "Online store, client portal, or custom website" },
      mobile:     { name: "Mobile App",            desc: "iPhone & Android app for your customers" },
      automation: { name: "Business Automation",   desc: "Connect your tools so they work on their own" },
      ai:         { name: "AI Assistant",           desc: "Smart assistant on WhatsApp or your website" }
    },
    summary: {
      label:         "Project Summary",
      timeline:      "Estimated Timeline:",
      ownership:     "Ownership:",
      hosting:       "Hosting:",
      security:      "Security:",
      ownership_val: "100% Yours",
      hosting_val:   "Fully Set Up",
      security_val:  "Built In",
      cta:           "Get a Free Estimate →"
    },
    tiers: {
      web:        { quick: "Custom Website",        full: "Complete Web Platform" },
      mobile:     { quick: "App Launch Ready",      full: "Full-Featured App" },
      automation: { quick: "Focused Automation",    full: "Full Business Automation" },
      ai:         { quick: "AI Assistant Launch",   full: "Full AI System" }
    },
    timelines: {
      web:        { quick: "2 – 4 Weeks", full: "4 – 6 Weeks" },
      mobile:     { quick: "3 – 4 Weeks", full: "4 – 6 Weeks" },
      automation: { quick: "1 – 2 Weeks", full: "2 – 3 Weeks" },
      ai:         { quick: "2 – 3 Weeks", full: "3 – 4 Weeks" }
    },
    features: {
      web: {
        nextjs:     "Customer Login & User Accounts",
        auth:       "Multiple Staff Roles & Permissions",
        db:         "Store & Search Large Amounts of Data",
        payments:   "Accept Payments Online",
        cms:        "Easy Content Management (Edit Without Coding)",
        i18n:       "Arabic, English & Turkish",
        cdn:        "Loads Fast in All Countries",
        custom_api: "Connect to Other Services & Apps"
      },
      mobile: {
        cross:      "Works on iPhone & Android",
        offline:    "Works Without Internet",
        push:       "Send Notifications to Customers",
        biometrics: "Face ID & Fingerprint Login",
        inapp:      "Accept Payments Inside the App",
        store:      "Published on App Store & Google Play",
        maps:       "Live Location & Delivery Tracking"
      },
      automation: {
        n8n_host:  "Automation Runs on Your Own Server",
        crm_sync:  "Sync with Your Customer Database",
        webhooks:  "Trigger Actions When Something Happens",
        invoicing: "Automatic Invoicing & Billing",
        retries:   "Alerts When Something Goes Wrong",
        sheets:    "Auto-Update Your Spreadsheets",
        erp:       "Connect Inventory & Warehouse"
      },
      ai: {
        rag:           "Trained on Your Own Products & Info",
        whatsapp:      "Replies on WhatsApp",
        web_widget:    "Chat Widget on Your Website",
        lead_triage:   "Captures Customer Details 24/7",
        calendar:      "Books Appointments Automatically",
        human_handoff: "Passes to a Real Person When Needed",
        crm_log:       "Saves Every Conversation Automatically"
      }
    }
  },
  protocol: {
    eyebrow: "How We Work",
    title: "Our Process",
    intro: "A clear, milestone-driven process that eliminates delays, surprises, and scope creep.",
    phase1: {
      title: "Planning & Scope",
      desc: "Days 1–3: We map out exactly what we'll build — database design, screen layouts, technology choices, and a clear milestone plan.",
      badge: "Phase 1 · Planning"
    },
    phase2: {
      title: "Weekly Builds",
      desc: "We build in weekly sprints and share a live preview every week. You can see and test your product as it takes shape.",
      badge: "Phase 2 · Active Build"
    },
    phase3: {
      title: "Testing & Launch",
      desc: "Full performance and security testing before going live. Your product is optimized for speed on every device.",
      badge: "Phase 3 · Production Ready"
    },
    phase4: {
      title: "Full Handover",
      desc: "We hand over the complete codebase, set up your hosting, and document everything. You own it all.",
      badge: "Phase 4 · Complete Ownership"
    }
  },
  faq: {
    eyebrow: "FAQ",
    title: "Clear Answers to Common Questions",
    q1q: "Why choose custom software over WordPress or Shopify?",
    q1a: "WordPress and Shopify charge recurring monthly fees, require endless paid plugins, and slow down your site. Custom software is built for your exact business workflow, opens in under one second, has zero monthly subscription fees, and belongs 100% to you forever.",
    q2q: "How does business automation actually save my company time?",
    q2a: "We connect the tools your team already uses — like WhatsApp, email, spreadsheets, CRM, and accounting software. When a new inquiry arrives or an order is placed, invoices, notifications, and client updates happen automatically without anyone having to copy-paste data manually.",
    q3q: "Can your AI assistant work directly on our existing WhatsApp number?",
    q3a: "Yes. We connect the AI assistant directly to your official WhatsApp Business number. It learns your exact products, services, and prices, and talks to customers naturally in Arabic, English, or Turkish 24 hours a day.",
    q4q: "Who owns the code and intellectual property?",
    q4a: "You do, 100%. From day one, all code, designs, databases, and credentials belong to you. We transfer everything to your accounts upon project completion with zero vendor lock-in.",
    q5q: "How long does a typical project take to build and launch?",
    q5a: "Most websites, mobile apps, and automation workflows are live within 2 to 4 weeks. We work in rapid weekly milestones, giving you a working preview every week so you can test as we build."
  },
  marquee: {
    m1: "Custom Websites",
    m2: "Mobile Apps",
    m3: "Business Automation",
    m4: "Istanbul",
    m5: "Amman",
    m6: "Riyadh & Dubai",
    m7: "AI Assistants",
    m8: "WhatsApp Integration",
    m9: "100% Code Ownership"
  },
  markets: {
    eyebrow: "Where We Work",
    title: "Three hubs. One focused engineering team.",
    istanbul: {
      name: "Istanbul",
      region: "Turkey · Europe Hub",
      desc: "Engineering, core software architecture, and client partnerships."
    },
    amman: {
      name: "Amman",
      region: "Jordan · Levant Operations",
      desc: "Arabic language AI delivery and regional operations across the Middle East."
    },
    gulf: {
      name: "The Gulf",
      region: "Saudi Arabia · UAE",
      desc: "Enterprise solutions, ZATCA e-invoicing compliance, and private portals across Riyadh and Dubai."
    }
  },
  testimonials: {
    eyebrow: "Client Results",
    t1: {
      quote: "Levanta rebuilt our online store from scratch. Load times dropped from 4.2 seconds to 0.7 seconds, and we handled 3× holiday traffic without paying a single dollar in platform transaction fees.",
      role: "Head of Technology",
      company: "Istanbul Retail Group"
    },
    t2: {
      quote: "The WhatsApp AI assistant answers customer inquiries overnight and books qualified meetings directly on our calendar. Our sales closed 40% faster in the first quarter after launch.",
      role: "Managing Director",
      company: "Amman Clinic Group"
    },
    t3: {
      quote: "Their automation connected our CRM, WhatsApp, and invoicing. It eliminated 30+ hours of manual data entry every week and our team has never looked back.",
      role: "Chief Operating Officer",
      company: "Riyadh Assets"
    }
  },
  work: {
    pill: "Case Studies & Projects",
    eyebrow: "Recent Work",
    title: "Recent Projects & Proven Results",
    subtitle: "Real software we've built, deployed, and scaled for companies in Istanbul, Amman, Riyadh, and Dubai.",
    featured_badge: "Featured Story",
    read_story: "Read Case Study",
    read_more: "View Details",
    verified: "Verified Delivery",
    c1: {
      market:  "Istanbul",
      service: "E-Commerce",
      date:    "August 2026",
      read_time: "4 min read",
      title:   "Rebuilding an Istanbul Retail Store for 3× Peak Traffic and 0.7s Load Times",
      desc:    "A high-volume Turkish fashion brand was losing sales due to slow loading speeds and paying expensive platform fees. We rebuilt their storefront from scratch with instant search, sub-second checkout, and automated multi-warehouse sync.",
      quote:   "\"Levanta delivered our platform on schedule. Load time dropped from 4.2s to 0.7s and peak holiday sales ran at 3× traffic without a single hiccup.\"",
      author:  "Murat K. · Head of Technology, Istanbul Retail Group",
      tech1:   "Loads in 0.7s",
      tech2:   "Zero Platform Fees",
      tech3:   "3× Peak Capacity",
      tech4:   "Next.js + Postgres"
    },
    c2: {
      badge:   "Automation",
      market:  "Riyadh, KSA",
      service: "Real Estate Automation",
      date:    "July 2026",
      read_time: "3 min read",
      client:  "Riyadh Assets",
      title:   "Automating Commercial Property Leases to Save a Riyadh Firm 32+ Hours Weekly",
      desc:    "Connected their CRM, SADAD banking, and automated contract renewals so leases, invoices, and tenant follow-ups execute automatically without spreadsheets or manual entry.",
      quote:   "\"Saved our operations team 32+ hours every week. Lease renewals and billing execute automatically without missed deadlines or spreadsheet errors.\"",
      author:  "Faisal Al-Otaibi · COO, Riyadh Assets",
      tech1:   "32+ Hours Saved Weekly",
      tech2:   "SADAD Billing Ready",
      tech3:   "Zero Manual Entry",
      tech4:   "Node.js + PostgreSQL"
    },
    c3: {
      badge:   "AI Assistant",
      market:  "Amman, Jordan",
      service: "Healthcare AI",
      date:    "June 2026",
      read_time: "2 min read",
      client:  "Amman Specialty Care",
      title:   "Bilingual WhatsApp AI Concierge That Resolves 92% of Patient Inquiries 24/7",
      desc:    "Deployed an intelligent WhatsApp assistant for a premier medical clinic in Amman. Handles appointment bookings, doctor schedules, and patient FAQs in Arabic and English around the clock.",
      quote:   "\"Resolves 92% of inquiries instantly at any hour. No hold times, zero missed bookings, and our front desk administrative load dropped by half.\"",
      author:  "Dr. Zein H. · Medical Director, Amman Specialty Care",
      tech1:   "92% Automated Bookings",
      tech2:   "Arabic & English",
      tech3:   "24/7 Zero Wait Time",
      tech4:   "WhatsApp API"
    },
    c4: {
      badge:   "Web Platform",
      market:  "Istanbul",
      service: "Logistics Dispatcher",
      date:    "May 2026",
      read_time: "4 min read",
      client:  "Bosphorus Trans",
      title:   "Cross-Border Fleet Dispatcher Tracking 1,200+ Freight Containers in Real Time",
      desc:    "Engineered a live tracking portal and automated customs manifest generator for a regional shipping operator, reducing 3-hour customs paperwork down to 4 minutes.",
      quote:   "\"Manifest processing that took 3 hours per convoy now executes in 4 minutes. A game-changing acceleration in our cross-border dispatch velocity.\"",
      author:  "Selim Yılmaz · VP of Logistics, Bosphorus Trans",
      tech1:   "65% Faster Customs",
      tech2:   "1,200+ Live Containers",
      tech3:   "99.99% Fleet Uptime",
      tech4:   "FastAPI + WebSockets"
    },
    c5: {
      badge:   "Web Platform",
      market:  "Dubai (DIFC)",
      service: "Wealth Management Portal",
      date:    "March 2026",
      read_time: "3 min read",
      client:  "Apex MENA Capital",
      title:   "Institutional Client Portal & Encrypted Document Vault for a Dubai Wealth Firm",
      desc:    "Architected a secure private banking portal with AES-256 encrypted document vaults, automated quarterly PDF performance reports, and biometric login compliant with DIFC standards.",
      quote:   "\"Cleared DIFC compliance audits on first review. It provides our high-net-worth investors with an elite, private banking grade digital experience.\"",
      author:  "Karim Mansoor · Managing Partner, Apex MENA Capital",
      tech1:   "Bank-Grade Encryption",
      tech2:   "DIFC Compliant",
      tech3:   "Instant PDF Reports",
      tech4:   "Node.js + PostgreSQL"
    },
    c6: {
      badge:   "Mobile App",
      market:  "Amman & Istanbul",
      service: "B2B Wholesale Ordering",
      date:    "April 2026",
      read_time: "3 min read",
      client:  "Zaytouna Foods",
      title:   "B2B Wholesale Ordering App Serving 350+ Restaurants with Zero Order Errors",
      desc:    "Replaced four disjointed SaaS tools with one dedicated ordering app. Restaurant orders flow directly to kitchen dispatch with real-time inventory locking and route optimization.",
      quote:   "\"We replaced four disjointed SaaS tools with one platform built specifically for us. Order errors dropped to zero and weekly volume is up 45%.\"",
      author:  "Omar Al-Khatib · Head of Distribution, Zaytouna Foods",
      tech1:   "45% Higher Fulfillment",
      tech2:   "Sub-500ms Search",
      tech3:   "350+ Restaurants Served",
      tech4:   "Mobile App + PostgreSQL"
    },
    c7: {
      badge:   "Automation",
      market:  "Riyadh & Amman",
      service: "Electronic Invoicing",
      date:    "February 2026",
      read_time: "3 min read",
      client:  "Horizon Gulf",
      title:   "Automated Multi-Entity VAT & Electronic Billing Engine Across KSA & Jordan",
      desc:    "Built an automated billing hub for a regional holding company, eliminating manual tax reporting discrepancies and syncing multi-currency sales ledgers automatically.",
      quote:   "\"ZATCA clearance was approved on day one without a single audit issue. It unified all four of our regional subsidiaries into one fast ledger.\"",
      author:  "Tariq Al-Ghamdi · Financial Controller, Horizon Gulf Holdings",
      tech1:   "100% ZATCA Compliant",
      tech2:   "Multi-Currency Invoicing",
      tech3:   "Zero Ledger Discrepancies",
      tech4:   "PostgreSQL + Node.js"
    }
  },
  contact: {
    chips: {
      web: "Website or Web App",
      mobile: "Mobile App",
      automation: "Business Automation",
      ai: "AI Assistant",
      full: "Full Package"
    },
    eyebrow: "Start a Project",
    title: "Tell us what you're building.",
    desc: "Send us a message and an engineer will reply within one business day with a clear plan and a realistic estimate.",
    form: {
      serviceLabel: "Choose a Project Type",
      name: "Full Name",
      email: "Email Address",
      message: "Project Details",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Tell us about your project, timeline, and goals...",
      submit: "Send Message",
      success: "Message received. We'll be in touch within one business day.",
      error: "Something went wrong. Please try again or email us directly.",
      rateLimit: "Please wait a moment before sending another message."
    },
    phone: "+90 533 257 0383",
    phone_label: "Direct Call",
    whatsapp_label: "WhatsApp Direct",
    whatsapp_cta: "Chat on WhatsApp"
  },
  whatsapp: {
    defaultMsg: "Hello Levanta, I'm interested in discussing a project (custom software, web, mobile, or AI). Could we connect?",
    cta: "Chat on WhatsApp",
    estimatorMsg: "Hello Levanta, I generated a project estimate on your website:"
  },
  sticky: {
    text: "Available for New Projects",
    cta: "Get a Quote",
    whatsapp: "WhatsApp"
  },
  footer: {
    tagline: "Custom Software & AI for the Modern Middle East.",
    markets: "Markets",
    terms: "Terms",
    privacy: "Privacy"
  },
  cookies: {
    notice: "We use essential cookies to keep this website running. By continuing, you agree.",
    accept: "Accept",
    decline: "Decline"
  },
  about_page: {
    hero: {
      eyebrow: "About Levanta",
      title: "We build software\nthat belongs to you.",
      body: "Levanta is a software and AI development agency operating across Istanbul, Amman, and the Gulf. We build everything from scratch for businesses that want to own what they pay for — no templates, no shortcuts, no lock-in."
    },
    values: {
      eyebrow: "Our Principles",
      title: "Three things we\nnever compromise on.",
      v1t: "You own it completely.",
      v1b: "Everything we build belongs to you from day one. Every line of code, every design file, every automation workflow. When the project is done, we hand it all over to your accounts. No monthly fees, no dependency on us to keep things running.",
      v2t: "Build it right the first time.",
      v2b: "We don't cut corners to ship faster. Every project starts with proper planning, goes through clean development, and is tested before it goes live. A system built right lasts years. A system built fast breaks at the worst possible moment.",
      v3t: "Plain language, always.",
      v3b: "We explain what we're building in plain language. No jargon, no confusion. You should understand exactly what you're getting, why we made each decision, and what it means for your business — at every step."
    },
    blog: {
      eyebrow: "Insights",
      title: "From our team.",
      subtitle: "What we've learned building software for growing businesses across the Middle East.",
      a1tag: "Custom Software",
      a1date: "September 2026",
      a1title: "Why Your Website Is Working Against You",
      a1intro: "Most businesses start with Shopify, WordPress, or Wix because it seems fast and affordable. For a while, it works. Then you grow, and the walls appear.",
      a1p1: "You need a feature the platform doesn't support. You want to speed things up, but the theme is slowing you down. You're paying €200–400 a month in platform fees that keep climbing. You're locked in.",
      a1p2: "Custom software is built exactly for your business — nothing more, nothing less. It loads faster because there's no bloated theme code. It does exactly what you need because we designed it that way. And it belongs to you completely — no monthly rent, no surprise price increases, no lock-in.",
      a1p3: "The upfront cost is higher. But businesses that make the switch consistently find they save money within 18 months, and have a platform that can genuinely grow with them. For a Turkish retail group we work with, switching from a legacy platform to a custom-built store cut their monthly running costs by 60% and tripled their peak capacity — on the same team and budget.",
      a1p4: "The right question isn't \"how much does custom software cost?\" It's \"how much is the current platform costing you every month, and what is it stopping you from doing?\"",
      a2tag: "Automation",
      a2date: "August 2026",
      a2title: "How Businesses Get Back 20+ Hours Every Week",
      a2intro: "Think about the tasks your team repeats every single day. Copying data from one system to another. Sending the same follow-up messages. Updating the same spreadsheets. These feel small. Together, they eat 20–40 hours a week.",
      a2p1: "Business automation solves this by connecting your tools so they work together automatically. Your customer database, WhatsApp, email, invoicing, and inventory can all be linked so that an action in one system triggers the right action in the others — without anyone having to touch a button.",
      a2p2: "For a Saudi property company we work with, connecting their customer tracking and billing tools eliminated over 30 hours of manual work per week. Their sales team stopped doing admin and started selling. Within six months, they were handling 40% more clients with the same headcount.",
      a2p3: "The logic is simple: \"When a new enquiry comes in on WhatsApp, save the contact details, send a welcome message, and alert the sales team.\" We set up that logic, connect your specific apps, test everything until it runs perfectly, and then it keeps running — day and night, without anyone managing it.",
      a2p4b: "The result isn't just saved time.",
      a2p4r: "It's fewer mistakes, faster follow-ups, and a team that's focused on work that actually moves the business forward.",
      a3tag: "AI",
      a3date: "July 2026",
      a3title: "What an AI Assistant Can Actually Do for Your Business",
      a3intro: "You've probably seen a generic chatbot on a website — the kind that can only answer five questions before telling you to call customer service. What we build is completely different.",
      a3p1: "A generic chatbot follows a script. It matches keywords to pre-written answers, and the moment someone asks something outside that script, it breaks down. An AI assistant, by contrast, understands language the way a person does. You can ask the same question ten different ways and it handles all of them.",
      a3p2: "What makes our AI assistants especially effective is that they're trained on your business specifically. We feed in your product catalog, your pricing, your policies, your most common customer questions. The result is an assistant that answers as if it knows your business inside out — because it does.",
      a3p3: "For a logistics company in Amman, we built an assistant that handles 92% of customer questions in Arabic and English, around the clock. Their support team now focuses only on the complex cases that genuinely need a human — roughly 8% of incoming messages. Everyone else gets an accurate, helpful answer in seconds, at 3 a.m. on a Friday if needed.",
      a3p4: "These assistants work on WhatsApp, on your website, or both. They can answer questions, take enquiries, book appointments, and pass conversations to a human when the situation calls for it. For any business that deals with customers regularly, it's one of the highest-return investments you can make."
    },
    cta: {
      eyebrow: "Work With Us"
    }
  },
  about_meta: {
    title: "About Levanta — Custom Software & AI for the Middle East",
    description: "Learn about Levanta — a software and AI development agency operating across Istanbul, Amman, and the Gulf."
  },
  terms_meta: {
    title: "Terms of Service — Levanta",
    description: "Terms of Service governing the use of Levanta's digital services, platforms, and website."
  },
  privacy_meta: {
    title: "Privacy Policy — Levanta",
    description: "Levanta's Privacy Policy — how we collect, use, and protect your personal data in accordance with GDPR, KVKK, and the Saudi PDPL."
  },
  terms: {
    back: "← Back to Site",
    title: "Terms of Service",
    meta: "Last updated: 14 September 2026 · Effective date: 14 September 2026",
    intro1: "Please read these Terms of Service (\"Terms\") carefully before using the website located at <a href=\"https://levanta-io.com\">levanta-io.com</a> or engaging Levanta's professional services. These Terms constitute a legally binding agreement between you and Levanta Digital Infrastructure Ltd. (\"Levanta\", \"we\", \"us\", or \"our\").",
    intro2: "By accessing this website or entering into a service engagement with Levanta, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must not use this website or our services.",
    s1_title: "1. About Levanta",
    s1_p1: "Levanta is a digital infrastructure firm providing services including web and platform development, CRM integration, business automation, and cross-border digital commerce consulting. We operate primarily across Turkey, Jordan, the United Arab Emirates, and Saudi Arabia.",
    s1_p2: "For any queries regarding these Terms, please contact us at: <a href=\"mailto:legal@levanta-io.com\">legal@levanta-io.com</a>.",
    s2_title: "2. Scope of Services",
    s2_p1: "All professional engagements between Levanta and a client are governed by a separate written agreement (a \"Statement of Work\" or \"Service Agreement\") executed between the parties. These Terms apply to the use of this website and, where no separate agreement exists, to any preliminary discussions or correspondence.",
    s2_p2: "Levanta reserves the right to decline any project or engagement at its sole discretion, without obligation to provide a reason.",
    s3_title: "3. Intellectual Property",
    s3_p1: "All content on this website — including but not limited to text, images, logos, design, code, and visual assets — is the exclusive property of Levanta or its licensors, and is protected under applicable copyright, trademark, and intellectual property laws.",
    s3_p2: "You may not reproduce, distribute, modify, or create derivative works from any content on this website without prior written consent from Levanta.",
    s3_p3: "With respect to client deliverables, ownership of intellectual property is governed by the terms of the applicable Service Agreement. In the absence of an explicit assignment clause, Levanta retains full ownership of all developed assets, code, systems, and methodologies.",
    s4_title: "4. Client Obligations",
    s4_intro: "Clients engaging Levanta's services agree to:",
    s4_li1: "Provide accurate, complete, and timely information necessary for Levanta to perform its obligations;",
    s4_li2: "Review and approve deliverables within timeframes agreed in writing;",
    s4_li3: "Not use deliverables for any unlawful purpose or in violation of any applicable law or regulation;",
    s4_li4: "Ensure that any content, assets, or third-party materials provided to Levanta for use in a project do not infringe any third-party rights.",
    s5_title: "5. Payment Terms",
    s5_intro: "All fees are set out in the applicable Service Agreement or written proposal. Unless otherwise agreed:",
    s5_li1: "Invoices are due within <strong>14 calendar days</strong> of the invoice date;",
    s5_li2: "Late payments accrue interest at a rate of <strong>1.5% per month</strong> (or the maximum permitted by applicable law, whichever is lower) from the due date until full payment is received;",
    s5_li3: "Levanta reserves the right to suspend active work on any project where an invoice remains unpaid for more than 21 days, without liability for any resulting delays;",
    s5_li4: "All fees are exclusive of applicable taxes. Where VAT, KDV, or equivalent taxes apply, these will be added to invoices at the prevailing rate.",
    s6_title: "6. Limitation of Liability",
    s6_p1: "To the fullest extent permitted by applicable law, Levanta's total aggregate liability to any client or third party arising out of or in connection with these Terms or any Service Agreement shall not exceed the total fees paid by the client to Levanta in the <strong>six (6) months</strong> immediately preceding the event giving rise to the claim.",
    s6_p2: "In no event shall Levanta be liable for any indirect, incidental, consequential, special, or punitive damages, including but not limited to loss of revenue, loss of profits, loss of data, or business interruption, even if Levanta has been advised of the possibility of such damages.",
    s7_title: "7. Confidentiality",
    s7_p1: "Levanta treats all client information shared in the course of an engagement as confidential. We will not disclose client materials, business information, or project details to third parties without the client's prior written consent, except as required by applicable law or legal process.",
    s7_p2: "This obligation of confidentiality survives the termination of any engagement for a period of three (3) years.",
    s8_title: "8. Warranties and Disclaimers",
    s8_p1: "This website and its contents are provided on an \"as is\" and \"as available\" basis. Levanta makes no representations or warranties of any kind, express or implied, regarding the accuracy, reliability, or completeness of any content on this website.",
    s8_p2: "Levanta does not warrant that this website will be uninterrupted, error-free, or free from viruses or other harmful components.",
    s9_title: "9. Third-Party Links",
    s9_p1: "This website may contain links to third-party websites. These links are provided for informational purposes only. Levanta has no control over the content or practices of any third-party websites and accepts no responsibility for them. Accessing third-party websites via links on this website is at your own risk.",
    s10_title: "10. Termination of Engagements",
    s10_p1: "Either party may terminate a Service Agreement by providing written notice in accordance with the notice period specified therein. In the absence of an agreed notice period, a minimum of <strong>30 calendar days' written notice</strong> is required.",
    s10_p2: "Upon termination, the client is responsible for all fees for work completed up to the termination date. Levanta will deliver all completed work product upon receipt of outstanding payment.",
    s11_title: "11. Data Protection",
    s11_p1: "Levanta processes personal data in accordance with its <a href=\"privacy.html\">Privacy Policy</a> and applicable data protection laws, including the EU General Data Protection Regulation (GDPR), the Turkish Personal Data Protection Law (KVKK), and the Saudi Personal Data Protection Law (PDPL) where applicable. Where Levanta processes personal data on behalf of a client, the parties shall enter into a separate Data Processing Agreement as required by Article 28 of the GDPR.",
    s12_title: "12. Governing Law and Dispute Resolution",
    s12_p1: "These Terms and any dispute arising out of or in connection with them shall be governed by and construed in accordance with the laws of the <strong>Republic of Turkey</strong>, without regard to its conflict of law provisions.",
    s12_p2: "The parties agree to first attempt to resolve any dispute through good-faith negotiation. If the dispute is not resolved within 30 days of written notice, it shall be submitted to the exclusive jurisdiction of the courts of Istanbul, Turkey.",
    s13_title: "13. Amendments",
    s13_p1: "Levanta reserves the right to update these Terms at any time. Material changes will be communicated by updating the \"Last updated\" date at the top of this page. Continued use of this website or Levanta's services after any such changes constitutes your acceptance of the revised Terms.",
    s14_title: "14. Entire Agreement",
    s14_p1: "These Terms, together with any applicable Service Agreement and Privacy Policy, constitute the entire agreement between you and Levanta with respect to your use of this website and our services, and supersede all prior communications, representations, or agreements relating to the same subject matter.",
    s15_title: "15. Contact",
    s15_intro: "For questions or concerns regarding these Terms of Service, please contact:",
    s15_email: "<strong>Email:</strong> <a href=\"mailto:legal@levanta-io.com\">legal@levanta-io.com</a>",
    s15_web: "<strong>Website:</strong> <a href=\"index.html#contact\">levanta-io.com</a>",
    s15_markets: "<strong>Operating Markets:</strong> Istanbul, Amman, The Gulf"
  },
  privacy: {
    back: "← Back to Site",
    title: "Privacy Policy",
    meta: "Last updated: 14 September 2026 · Effective date: 14 September 2026",
    intro1: "This Privacy Policy explains how Levanta Digital Infrastructure Ltd. (\"Levanta\", \"we\", \"us\", or \"our\") collects, uses, stores, and protects personal data when you visit our website at <a href=\"https://levanta-io.com\">levanta-io.com</a> or engage with our services.",
    intro2: "We are committed to safeguarding your privacy and handling your personal data in a transparent, lawful, and responsible manner. This Policy is written in compliance with the <strong>EU General Data Protection Regulation (GDPR)</strong>, the <strong>Turkish Law on the Protection of Personal Data (KVKK)</strong>, and the <strong>Saudi Personal Data Protection Law (PDPL)</strong> as applicable.",
    s1_title: "1. Who We Are (Data Controller)",
    s1_p1: "Levanta Digital Infrastructure Ltd. is the data controller responsible for the personal data processed in connection with this website and our professional services.",
    s1_email: "<strong>Email:</strong> <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a>",
    s1_markets: "<strong>Operating Markets:</strong> Istanbul (Turkey) · Amman (Jordan) · The Gulf (UAE, Saudi Arabia)",
    s2_title: "2. What Personal Data We Collect",
    s2_intro: "We collect the following categories of personal data:",
    s2_li1: "<strong>Contact information:</strong> name, email address, and any information you voluntarily provide when submitting our contact form or corresponding with us via email.",
    s2_li2: "<strong>Technical data:</strong> IP address, browser type and version, operating system, referring URLs, pages visited, and session duration — collected automatically via server logs or analytics tools.",
    s2_li3: "<strong>Cookie data:</strong> session identifiers and preference settings. See Section 7 for details.",
    s2_li4: "<strong>Business information:</strong> company name, project requirements, and other details you share during the course of a commercial engagement.",
    s2_p2: "We do not collect sensitive personal data (such as health information, racial or ethnic origin, or financial account details) unless explicitly required and consented to in the context of a specific engagement.",
    s3_title: "3. How We Use Your Personal Data",
    s3_intro: "We process your personal data for the following purposes and on the following legal bases:",
    s3_li1: "<strong>Responding to enquiries and proposals</strong> — <em>Legal basis: Legitimate interest (GDPR Art. 6(1)(f)); Consent (PDPL).</em> We process contact form submissions and email enquiries to assess project fit and respond to your request.",
    s3_li2: "<strong>Performing a contract or taking pre-contractual steps</strong> — <em>Legal basis: Contract (GDPR Art. 6(1)(b)).</em> Where you engage our services, we process your data to deliver the agreed work.",
    s3_li3: "<strong>Operating and improving this website</strong> — <em>Legal basis: Legitimate interest.</em> We use technical data to monitor site performance, security, and usability.",
    s3_li4: "<strong>Legal compliance</strong> — <em>Legal basis: Legal obligation (GDPR Art. 6(1)(c)).</em> We may retain certain records to comply with tax, accounting, or regulatory requirements.",
    s3_p2: "We do not use your personal data for automated decision-making or profiling.",
    s4_title: "4. How Long We Retain Your Data",
    s4_li1: "<strong>Contact enquiries:</strong> Retained for up to <strong>24 months</strong> from the date of last communication, unless a commercial engagement has commenced.",
    s4_li2: "<strong>Client engagement data:</strong> Retained for <strong>5 years</strong> from the date the engagement concludes, in accordance with standard business record-keeping requirements.",
    s4_li3: "<strong>Technical / server log data:</strong> Retained for a maximum of <strong>90 days</strong>, then deleted or anonymised.",
    s4_li4: "<strong>Cookie data:</strong> Varies by cookie type; see Section 7.",
    s4_p2: "When data is no longer required, it is securely deleted or anonymised.",
    s5_title: "5. Who We Share Your Data With",
    s5_intro: "Levanta does not sell, rent, or trade your personal data. We may share your data with:",
    s5_li1: "<strong>Service providers:</strong> Third-party vendors engaged to support our operations (e.g., email hosting, analytics platforms, project management tools). All third-party processors are bound by appropriate data processing agreements and are required to handle your data securely and only as instructed.",
    s5_li2: "<strong>Legal authorities:</strong> Where required by applicable law, court order, or government authority. We will notify you where legally permitted to do so.",
    s5_p2: "Where we engage sub-processors that may process data outside the EU/EEA, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses (SCCs) approved by the European Commission.",
    s6_title: "6. International Data Transfers",
    s6_p1: "Levanta operates across Turkey, Jordan, and the Gulf region. Your data may be stored or processed in Turkey or other countries in which our service providers operate. Where personal data is transferred from the EEA to a third country, we rely on adequacy decisions, Standard Contractual Clauses, or other appropriate transfer mechanisms as required under GDPR Chapter V.",
    s7_title: "7. Cookies",
    s7_p1: "This website uses <strong>essential cookies only</strong>. These are strictly necessary for the website to function and cannot be switched off. They are set in response to actions you take, such as setting your language preference or consenting to this Privacy Policy.",
    s7_p2: "We do not use advertising, tracking, or analytics cookies that profile your browsing behaviour or share data with advertising networks.",
    s7_p3: "You can configure your browser to refuse cookies. Please note that disabling essential cookies may affect the functionality of this website.",
    s8_title: "8. Your Rights",
    s8_intro: "Depending on your jurisdiction, you have the following rights regarding your personal data:",
    s8_li1: "<strong>Right of access:</strong> You may request a copy of the personal data we hold about you.",
    s8_li2: "<strong>Right to rectification:</strong> You may ask us to correct inaccurate or incomplete data.",
    s8_li3: "<strong>Right to erasure (\"right to be forgotten\"):</strong> You may ask us to delete your data where it is no longer necessary for the purpose for which it was collected, subject to legal retention obligations.",
    s8_li4: "<strong>Right to restriction of processing:</strong> You may ask us to restrict processing of your data in certain circumstances.",
    s8_li5: "<strong>Right to data portability:</strong> Where processing is based on consent or contract, you may request a structured copy of your data in a machine-readable format.",
    s8_li6: "<strong>Right to object:</strong> You may object to processing based on legitimate interests. We will cease processing unless we can demonstrate compelling legitimate grounds that override your interests.",
    s8_li7: "<strong>Right to withdraw consent:</strong> Where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of prior processing.",
    s8_p2: "To exercise any of these rights, please contact: <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a>. We will respond within <strong>30 days</strong> of receiving a verifiable request.",
    s8_p3: "If you are an EEA resident and believe we have processed your data unlawfully, you have the right to lodge a complaint with your local Data Protection Authority.",
    s9_title: "9. Security",
    s9_p1: "Levanta implements appropriate technical and organisational measures to protect personal data against unauthorised access, loss, alteration, or disclosure. These include encrypted data transmission (HTTPS/TLS), access controls, and regular security reviews.",
    s9_p2: "While we take the security of your data seriously, no method of transmission over the internet is completely secure. We cannot guarantee absolute security of data transmitted to this website.",
    s10_title: "10. Children's Privacy",
    s10_p1: "This website and our services are directed exclusively at business professionals and are not intended for individuals under the age of 18. We do not knowingly collect personal data from minors. If you believe a minor has provided us with personal data, please contact us immediately.",
    s11_title: "11. Third-Party Links",
    s11_p1: "This website may contain links to external websites not operated by Levanta. We are not responsible for the privacy practices or content of those sites and recommend reviewing their respective privacy policies before sharing any personal data.",
    s12_title: "12. Changes to This Policy",
    s12_p1: "We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or service offerings. Material changes will be indicated by updating the \"Last updated\" date at the top of this page. We encourage you to review this page periodically.",
    s13_title: "13. Contact and Complaints",
    s13_intro: "For any questions, requests, or concerns regarding this Privacy Policy or our data practices, please contact our privacy team:",
    s13_email: "<strong>Email:</strong> <a href=\"mailto:privacy@levanta-io.com\">privacy@levanta-io.com</a>",
    s13_time: "<strong>Response time:</strong> Within 30 calendar days of receipt",
    s13_markets: "<strong>Operating Markets:</strong> Istanbul · Amman · The Gulf"
  },
  services_page: {
    hero: {
      eyebrow: "Engineering Capabilities & Core Services",
      title: "Systems built for scale, speed, and complete code ownership.",
      subtitle: "From high-throughput web platforms and native mobile apps to autonomous business automation and WhatsApp AI agents. Every solution is custom-engineered with zero monthly platform rent.",
      cta_discuss: "Start a Conversation",
      cta_calc: "Calculate Timeline & Scope"
    },
    nav_pills: {
      web: "Web Platforms",
      mobile: "Mobile Apps",
      automation: "Business Automation",
      ai: "AI & WhatsApp Agents",
      process: "Engineering Process",
      models: "Engagement Models",
      faq: "FAQ"
    },
    s1_web: {
      num: "01",
      badge: "Digital Architecture & Web",
      title: "Custom Web Platforms & Client Portals",
      lead: "High-performance web applications, customer portals, and e-commerce platforms engineered from the ground up for maximum speed, security, and enterprise resilience.",
      problem_title: "The Problem with Generic Platforms",
      problem_desc: "Off-the-shelf builders like Shopify and WordPress burden growing businesses with recurring transaction fees, fragile plugin dependencies, sluggish load speeds, and rigid limitations that prevent custom features.",
      solution_title: "Our Architectural Standard",
      solution_desc: "We engineer dedicated web systems with modern headless frameworks, sub-second edge routing, and dedicated databases. Every feature is built specifically for your workflow with zero monthly platform rent.",
      deliverables_title: "What We Deliver",
      d1: "Custom B2B & B2C Web Applications",
      d2: "Secure Client & Partner Self-Service Portals",
      d3: "Headless High-Performance E-Commerce Stores",
      d4: "Operational Dashboards & Internal ERP Tools",
      d5: "100% Source Code Git Repository Handover",
      tech_title: "Core Technologies",
      metrics_title: "Performance Benchmarks",
      m1_val: "< 0.8s",
      m1_lbl: "Global Page Load Time",
      m2_val: "0%",
      m2_lbl: "Platform Transaction Fees",
      m3_val: "100%",
      m3_lbl: "Complete Code Ownership"
    },
    s2_mobile: {
      num: "02",
      badge: "Native & Cross-Platform",
      title: "High-Performance Mobile Applications",
      lead: "Smooth, intuitive iOS and Android applications built for high daily engagement, mission-critical stability, and seamless offline functionality.",
      problem_title: "The Pitfalls of Sluggish Webwrappers",
      problem_desc: "Cheap hybrid webwrappers crash frequently, feel unresponsive on mobile screens, struggle with offline data, and often get rejected by App Store review guidelines.",
      solution_title: "Unified Native Engineering",
      solution_desc: "We build with React Native and Flutter, compiling directly to native machine code on iOS and Android. You get 60fps native responsiveness and access to all device hardware with a single, efficient codebase.",
      deliverables_title: "What We Deliver",
      d1: "Unified iOS and Android Mobile Apps",
      d2: "Offline-First Sync & Local Cache Engine",
      d3: "Biometric Login & Apple/Google Pay Integration",
      d4: "Push Notification Delivery Infrastructure",
      d5: "End-to-End App Store & Google Play Publishing",
      tech_title: "Core Technologies",
      metrics_title: "Performance Benchmarks",
      m1_val: "60 FPS",
      m1_lbl: "Smooth Native Frame Rate",
      m2_val: "100%",
      m2_lbl: "Store Compliance Passed",
      m3_val: "1 Codebase",
      m3_lbl: "Covers Both iOS & Android"
    },
    s3_automation: {
      num: "03",
      badge: "Business Automation & n8n",
      title: "Autonomous Workflow & Systems Integration",
      lead: "Connect your CRM, WhatsApp, invoicing, banking, and inventory into automated pipelines that eliminate manual data entry and save 20+ hours per week.",
      problem_title: "The Drain of Disconnected Systems",
      problem_desc: "When staff spend hours manually copying data between WhatsApp, emails, spreadsheets, and accounting tools, costly errors occur, orders stall, and customer response times drag.",
      solution_title: "Private Self-Hosted Integration Hub",
      solution_desc: "We deploy private, self-hosted n8n automation instances on your own servers. You enjoy unlimited automated task runs with zero per-task Zapier/Make fees, end-to-end encryption, and full regional data sovereignty.",
      deliverables_title: "What We Deliver",
      d1: "CRM & Lead Pipeline Automation Pipelines",
      d2: "Instant WhatsApp & Email Event-Driven Triggers",
      d3: "Automated Invoicing & Electronic VAT Ledgers (ZATCA/KSA & Jordan)",
      d4: "Warehouse, Multi-Store & Inventory Synchronization",
      d5: "Dedicated Server Setup, Backups & Health Monitoring",
      tech_title: "Core Technologies",
      metrics_title: "Efficiency Benchmarks",
      m1_val: "20–40 Hrs",
      m1_lbl: "Hours Saved Weekly Per Team",
      m2_val: "$0",
      m2_lbl: "Per-Task Execution Fees",
      m3_val: "< 2s",
      m3_lbl: "Real-Time Trigger Latency"
    },
    s4_ai: {
      num: "04",
      badge: "Intelligent Agents & LLMs",
      title: "Enterprise AI Assistants & WhatsApp Agents",
      lead: "Context-aware AI assistants trained on your internal documentation, products, and policies — resolving inquiries, booking appointments, and qualifying leads 24/7 in Arabic and English.",
      problem_title: "The Failure of Rigid Decision Trees",
      problem_desc: "Traditional chatbots with rigid buttons frustrate customers with 'Sorry, I didn't get that', while human support teams cannot provide instant 24/7 overnight responses without unsustainable payroll costs.",
      solution_title: "Domain-Trained Agent Architecture",
      solution_desc: "We connect modern Large Language Models to your live product databases and knowledge bases. Our agents converse naturally in Levantine, Gulf, and Modern Standard Arabic dialects as well as English, triggering real operational actions in your CRM.",
      deliverables_title: "What We Deliver",
      d1: "Official WhatsApp Business Cloud API Verification & Setup",
      d2: "Domain-Trained Multi-Dialect Arabic & English AI Models",
      d3: "Automated Appointment Scheduling & Lead Qualification",
      d4: "Instant Human Agent Handover for High-Value Leads",
      d5: "Strict Enterprise Data Privacy & Zero Model Leakage",
      tech_title: "Core Technologies",
      metrics_title: "Performance Benchmarks",
      m1_val: "24/7/365",
      m1_lbl: "Uninterrupted Availability",
      m2_val: "88–94%",
      m2_lbl: "First-Contact Resolution Rate",
      m3_val: "< 3s",
      m3_lbl: "Average Response Time"
    },
    process: {
      eyebrow: "Our Delivery Standard",
      title: "The 4-Step Engineering Lifecycle",
      subtitle: "A structured, transparent sprint process that transforms requirements into production software in weeks, not quarters.",
      step1_num: "01",
      step1_title: "Architectural Blueprint & Scope",
      step1_desc: "We analyze your workflows, user personas, API contracts, and database architecture to produce a fixed-scope technical blueprint before writing a single line of code.",
      step2_num: "02",
      step2_title: "Weekly Sprints & Staging Demos",
      step2_desc: "We build in focused 7-day milestones. Every week, you receive a working staging preview to test features and give direct feedback to our senior engineers.",
      step3_num: "03",
      step3_title: "Security Hardening & Edge Testing",
      step3_desc: "Before launch, we conduct automated end-to-end tests, penetration audits, database indexing, and edge CDN routing optimization for sub-second global speed.",
      step4_num: "04",
      step4_title: "100% IP Transfer & Handover",
      step4_desc: "We transfer complete ownership: Git repository, cloud infrastructure credentials, architectural documentation, and provide 30 days of post-launch warranty support."
    },
    models: {
      eyebrow: "Engagement Structure",
      title: "Transparent Engagement Models",
      subtitle: "Choose the collaboration model that fits your operational roadmap.",
      m1_title: "Fixed-Scope Project",
      m1_desc: "Best for greenfield web applications, mobile apps, or automation integrations with clearly defined deliverables.",
      m1_f1: "Guaranteed fixed investment and strict timeline",
      m1_f2: "Delivered in rapid 2 to 4 weekly sprints",
      m1_f3: "100% source code & IP handover upon launch",
      m1_f4: "30-day post-launch warranty and bug-fix SLA",
      m1_cta: "Inquire About Fixed Project",
      m2_title: "Dedicated Engineering Retainer",
      m2_desc: "Best for established businesses that require continuous feature development, systems maintenance, and ongoing optimization.",
      m2_f1: "Dedicated senior engineering team allocated to your product",
      m2_f2: "Bi-weekly sprint releases and prioritized feature backlog",
      m2_f3: "Continuous performance, database, and security monitoring",
      m2_f4: "Direct Slack, WhatsApp, and weekly architectural reviews",
      m2_cta: "Inquire About Engineering Retainer"
    },
    faq: {
      eyebrow: "Services FAQ",
      title: "Frequently Asked Questions",
      q1: "How does custom software reduce long-term operational costs?",
      a1: "Commercial SaaS platforms charge monthly user seat fees, transaction fees, and require paid add-on plugins. As your transaction volume grows, your subscription costs skyrocket. Custom software has zero monthly licensing fees, runs on modern cloud servers costing a fraction of SaaS, and becomes an appreciating intellectual asset on your balance sheet.",
      q2: "How do you guarantee that our company owns 100% of the code?",
      a2: "All intellectual property rights are explicitly transferred to your company under contract. Code is developed in your private Git repository, cloud accounts are established in your corporate name, and database credentials are held solely by you. There are zero licensing barriers or proprietary vendor locks.",
      q3: "Can we implement business automation before rebuilding our website or mobile app?",
      a3: "Absolutely. Many clients begin by automating high-friction bottlenecks — such as connecting WhatsApp inquiries to their CRM or automating accounting invoices — to achieve immediate operational ROI, and later commission custom platforms as their requirements expand.",
      q4: "What is the typical timeline for an end-to-end delivery?",
      a4: "Standalone automation workflows and WhatsApp AI agents are typically live within 1 to 2 weeks. Comprehensive custom web applications and cross-platform mobile apps generally take 3 to 5 weeks from architecture blueprint to production launch."
    },
    cta_banner: {
      title: "Ready to build a software asset your business truly owns?",
      desc: "Speak directly with a senior engineer today. Receive an architectural blueprint, realistic timeline, and transparent investment scope within 24 hours.",
      btn_contact: "Start a Conversation",
      btn_whatsapp: "Chat on WhatsApp Direct"
    }
  }
};
