import type { TranslationDictionary } from '../types/i18n';

export const en: TranslationDictionary = {
  meta: {
    title: "Levanta — Custom Software, Mobile Apps & AI Systems",
    description: "We build custom web platforms, mobile apps, business automation, and AI agents for companies in Istanbul, Amman, and the Gulf."
  },
  nav: {
    services: "Services",
    work: "Work",
    estimator: "Estimator",
    faq: "FAQ",
    about: "About Us",
    contact: "Contact",
    cta: "Start a Project"
  },
  hero: {
    eyebrow: "Istanbul · Amman · The Gulf",
    title: "Custom Software & AI Solutions.",
    subtitle: "We build web platforms, mobile apps, business automation, and AI assistants that handle your operations around the clock — so your team can focus on growth.",
    cta: "Start a Conversation",
    secondary: "Estimate Your Project"
  },
  metrics: {
    ownership: {
      label: "Your Code, Forever",
      sub: "No platform fees. No lock-in. Every line of code belongs to you."
    },
    speed: {
      label: "Fast Loading",
      sub: "Pages that load in under a second on every device."
    },
    automation: {
      label: "Hours Saved Weekly",
      sub: "Automate the repetitive tasks that drain your team's time."
    },
    ai: {
      label: "Always On",
      sub: "AI assistants that handle customer inquiries day and night."
    }
  },
  about: {
    eyebrow: "About Levanta",
    title: "Built for the Middle East.\nTrusted by growing businesses.",
    desc: "Levanta is a software and AI development agency operating across Istanbul, Amman, and the Gulf. We build everything from scratch — no templates, no shortcuts, no platform lock-in. Just clean, fast, fully-owned software."
  },
  quote: {
    text: "Every business deserves software built for exactly how they work — not adapted from a template someone else chose."
  },
  services: {
    eyebrow: "What We Build",
    title: "Our Services",
    web: {
      badge: "Web Platforms",
      title: "Custom Web Development",
      desc: "Your own website or web app — built exactly the way you need it, loads fast, and belongs to you completely. No monthly fees to any platform, no limits on what it can do.",
      cta: "Inquire About Web",
      tag1: "Loads Under 1 Second",
      tag2: "No Monthly Fees",
      tag3: "100% Yours",
      tag4: "Grows With You"
    },
    mobile: {
      badge: "iOS & Android",
      title: "Mobile Apps",
      desc: "An app your customers can download on their phones — iPhone or Android. We handle everything from design to launch, so you can focus on your business.",
      cta: "Inquire About Mobile",
      tag1: "iPhone & Android",
      tag2: "Works Offline",
      tag3: "Push Notifications",
      tag4: "App Store Ready"
    },
    automation: {
      badge: "Business Automation",
      title: "Business Automation",
      desc: "We make your tools talk to each other — your WhatsApp, email, customer list, and invoices — so routine tasks happen on their own. Your team stops doing the same thing over and over.",
      cta: "Inquire About Automation",
      tag1: "20+ Hours Saved Weekly",
      tag2: "WhatsApp & Email",
      tag3: "No Extra Staff Needed",
      tag4: "Runs Automatically"
    },
    ai: {
      badge: "AI Assistants",
      title: "AI Assistants",
      desc: "A smart assistant that talks to your customers on WhatsApp and your website — answering questions, taking inquiries, and booking appointments — day and night, even when you're not there.",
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
    title: "Questions We Get Asked",
    q1q: "What's wrong with using Shopify or WordPress?",
    q1a: "They work for generic sites, but they charge recurring monthly fees, load slowly, and limit what you can build. Custom software loads faster, does exactly what you need, and costs nothing per month to run. You keep 100% of the code.",
    q2q: "What is n8n and why does it matter?",
    q2a: "n8n is an automation tool that connects your apps — your CRM, WhatsApp, invoicing software, spreadsheets — so tasks happen automatically without anyone clicking buttons. We set it up on a private server you own, so you pay nothing per task, ever.",
    q3q: "Can your AI work on WhatsApp?",
    q3a: "Yes. We connect AI agents directly to WhatsApp Business, Telegram, and your website. The AI is trained on your products, pricing, and FAQs — so it answers customer questions and captures leads around the clock.",
    q4q: "Who owns the code?",
    q4a: "You do, from day one. Every file, every design, every automation workflow belongs to you. We transfer everything to your accounts upon project completion.",
    q5q: "How long does a project take?",
    q5a: "Most projects — websites, mobile apps, and AI integrations — are live within 2 to 4 weeks using our weekly sprint system."
  },
  marquee: {
    m1: "Custom Websites",
    m2: "Mobile Apps",
    m3: "Business Automation",
    m4: "Istanbul",
    m5: "Amman",
    m6: "The Gulf",
    m7: "AI Assistants",
    m8: "WhatsApp Integration",
    m9: "You Own Everything"
  },
  markets: {
    eyebrow: "Where We Work",
    title: "Three cities. One team.",
    istanbul: {
      name: "Istanbul",
      region: "Turkey · KVKK Compliant",
      desc: "Levanta's founding base. Strategy, engineering, and client relationships anchored in Karaköy."
    },
    amman: {
      name: "Amman",
      region: "Jordan · MENA Operations",
      desc: "Arabic-language delivery and regional coordination for clients across the Levant and Gulf."
    },
    gulf: {
      name: "The Gulf",
      region: "UAE · Saudi Arabia",
      desc: "Enterprise projects across DIFC and KAFD. Gulf-compliant infrastructure from day one."
    }
  },
  testimonials: {
    eyebrow: "What Clients Say",
    t1: {
      quote: "Levanta rebuilt our entire e-commerce backbone. The new platform loads in under a second and handles three times the traffic we were seeing before — without any platform fees eating into our margins.",
      role: "Head of Technology",
      company: "Istanbul Retail Group"
    },
    t2: {
      quote: "The WhatsApp AI agent qualifies leads overnight so our sales team starts every morning with a warm pipeline. We closed 40% more deals in the first quarter after launch.",
      role: "Chief Executive",
      company: "Amman PropTech Firm"
    },
    t3: {
      quote: "Their n8n integration eliminated three hours of daily manual data entry for our operations team. The system runs silently in the background and we haven't had to touch it since handover.",
      role: "Operations Director",
      company: "Gulf Logistics Company"
    }
  },
  work: {
    eyebrow: "Recent Work",
    title: "Projects We've Delivered",
    verified: "Verified Delivery",
    c1: {
      market:  "Istanbul",
      service: "E-Commerce Engine",
      score:   "5.0",
      title:   "Multi-Vendor Retail Platform",
      desc:    "Rebuilt an entire high-volume online store for a Turkish retail group from the ground up. Features sub-second headless checkout, instant inventory sync across 4 warehouses, and zero recurring monthly fees.",
      quote:   "\"Levanta delivered our platform on schedule. Load time dropped from 4.2s to 0.7s and peak holiday sales ran at 3× traffic without a single hiccup.\"",
      author:  "Murat K. · Head of Technology, Istanbul Retail Group",
      tech1:   "Loads in 0.7s",
      tech2:   "Zero SaaS Fees",
      tech3:   "3× Peak Capacity",
      tech4:   "Next.js + PostgreSQL"
    },
    c2: {
      market:  "The Gulf",
      service: "Enterprise Automation",
      score:   "5.0",
      title:   "Commercial Property & Lease Automation",
      desc:    "Engineered an end-to-end leasing and collections workflow for a Riyadh property firm, integrating CRM, bank reconciliation, and automated tenant renewals with zero manual data entry.",
      quote:   "\"Saved our operations team 32+ hours every week. Lease renewals and billing execute automatically without missed deadlines or spreadsheet errors.\"",
      author:  "Faisal Al-Otaibi · Chief Operations Officer, Riyadh Assets",
      tech1:   "32+ Hours Saved Weekly",
      tech2:   "SADAD Billing Ready",
      tech3:   "Zero Manual Entry",
      tech4:   "n8n + Node.js"
    },
    c3: {
      market:  "Amman",
      service: "AI Patient Concierge",
      score:   "5.0",
      title:   "Bilingual WhatsApp Patient Assistant",
      desc:    "Deployed a KVKK/HIPAA compliant WhatsApp AI assistant for a premier clinic group in Amman. Automatically triages patient inquiries, schedules doctor appointments, and sends reminders in Arabic and English 24/7.",
      quote:   "\"Resolves 92% of inquiries instantly at any hour. No hold times, zero missed bookings, and our front desk administrative load dropped by half.\"",
      author:  "Dr. Zein H. · Medical Director, Amman Specialty Care",
      tech1:   "92% Automated Resolution",
      tech2:   "Arabic & English Dialects",
      tech3:   "24/7 Zero Wait Time",
      tech4:   "WhatsApp API + RAG"
    },
    c4: {
      market:  "Istanbul",
      service: "Logistics Infrastructure",
      score:   "4.9",
      title:   "Cross-Border Fleet & Customs Dispatcher",
      desc:    "Built a mission-critical web dispatcher for a Turkish-Gulf shipping operator, tracking 1,200+ freight containers in real time and auto-generating multilingual customs manifests and client ETA alerts.",
      quote:   "\"Manifest processing that took 3 hours per convoy now executes in 4 minutes. A game-changing acceleration in our cross-border dispatch velocity.\"",
      author:  "Selim Yılmaz · VP of Logistics, Bosphorus Trans",
      tech1:   "65% Faster Customs",
      tech2:   "1,200+ Live Containers",
      tech3:   "99.99% Fleet Uptime",
      tech4:   "FastAPI + WebSockets"
    },
    c5: {
      market:  "The Gulf",
      service: "FinTech & Wealth Portal",
      score:   "5.0",
      title:   "Executive Wealth & Document Vault",
      desc:    "Architected an institutional client portal for a DIFC-regulated boutique wealth firm in Dubai. Features AES-256 encrypted document vaults, automated quarterly PDF performance generation, and biometric MFA.",
      quote:   "\"Cleared DIFC compliance audits on first review. It provides our high-net-worth investors with an elite, private banking grade digital experience.\"",
      author:  "Karim Mansoor · Managing Partner, Apex MENA Capital",
      tech1:   "Bank-Grade AES-256",
      tech2:   "DIFC & ADGM Compliant",
      tech3:   "Instant PDF Reports",
      tech4:   "Node.js + PostgreSQL"
    },
    c6: {
      market:  "Amman · Istanbul",
      service: "B2B Wholesale Engine",
      score:   "4.9",
      title:   "B2B Wholesale Ordering & Multi-Warehouse Sync",
      desc:    "Built a custom wholesale ordering portal for an artisan food distributor supplying 350+ restaurants across Jordan and Turkey. Features real-time inventory locking, credit lines, and driver dispatch optimization.",
      quote:   "\"We replaced four disjointed SaaS tools with one platform built specifically for us. Order errors dropped to zero and weekly volume is up 45%.\"",
      author:  "Omar Al-Khatib · Head of Distribution, Zaytouna Foods",
      tech1:   "45% Higher Fulfillment",
      tech2:   "Sub-500ms Search",
      tech3:   "350+ Restaurants Served",
      tech4:   "React + Go + PostgreSQL"
    },
    c7: {
      market:  "The Gulf · Amman",
      service: "Cloud ERP & Compliance",
      score:   "5.0",
      title:   "Multi-Entity VAT & Electronic Invoicing Engine",
      desc:    "Delivered a centralized multi-currency billing and compliance engine for a regional trade holding with entities in KSA, UAE, and Jordan. Fully ZATCA Phase 2 and FTA compliant with automated tax filing export.",
      quote:   "\"ZATCA clearance was approved on day one without a single audit issue. It unified all four of our regional subsidiaries into one fast ledger.\"",
      author:  "Tariq Al-Ghamdi · Financial Controller, Horizon Gulf Holdings",
      tech1:   "100% ZATCA Phase 2",
      tech2:   "Multi-Currency VAT",
      tech3:   "Zero Ledger Discrepancies",
      tech4:   "PostgreSQL + Node.js"
    },
    c8: {
      market:  "Istanbul",
      service: "Enterprise AI & RAG",
      score:   "5.0",
      title:   "Multilingual Legal Contract Intelligence Agent",
      desc:    "Built a self-hosted AI research assistant for an international corporate law firm in Istanbul. Analyzes cross-border commercial agreements, highlights risk clauses, and cites exact legal precedents in Turkish, Arabic, and English.",
      quote:   "\"Reduces 40-page contract audits from 4 hours to 10 minutes. Absolute data privacy because it runs entirely on our private dedicated server.\"",
      author:  "Av. Can Demir · Senior Partner, Demir & Partners Law",
      tech1:   "Private Self-Hosted LLM",
      tech2:   "Turkish, Arabic & English",
      tech3:   "95% Time Saved on Audits",
      tech4:   "Python + Qdrant + PyTorch"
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
  }
};
