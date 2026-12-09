// English copy. `ar.ts` must provide the same keys (enforced by the `Dictionary` type).

export const en = {
  meta: {
    title: "Abdelrahman Hamid | Web Designer & Developer",
    description:
      "Web designer and developer in Jeddah, Saudi Arabia, building business websites, Salla & Zid stores, UI/UX, landing pages, SEO and analytics setup.",
    ogAlt: "Abdelrahman Hamid — Web Designer & Developer",
  },
  contactLinks: {
    whatsappMessage: "Hi Abdelrahman, I'd like to discuss a new website project.",
    emailSubject: "New project inquiry",
  },
  nav: {
    brand: "Abdelrahman.",
    ariaLabel: "Main",
    links: {
      home: "Home",
      work: "Work",
      services: "Services",
      process: "Process",
      about: "About",
      contact: "Contact",
    },
    cta: "Let's Talk",
    menu: "Menu",
    close: "Close",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    switchLanguage: "العربية",
    switchLanguageAria: "عرض الموقع باللغة العربية",
    skipToContent: "Skip to content",
  },
  hero: {
    eyebrow: "Abdelrahman Hamid · Web Designer & Developer in Jeddah",
    // The highlight is shown in orange.
    title: {
      before: "Websites and ",
      highlight: "Salla & Zid",
      after: " stores that win customers in Saudi Arabia.",
    },
    tagline:
      "I design and build fast, bilingual websites and online stores for Saudi businesses, from the first chat on WhatsApp to launch day.",
    primaryCta: "Start a Project",
    secondaryCta: "View Work",
    trustAria: "Highlights",
    trust: [
      { value: "30+", label: "Projects delivered" },
      { value: "4+", label: "Years of experience" },
      { value: "1:1", label: "You work directly with me" },
    ],
  },
  clients: {
    eyebrow: "Clients",
    title: "Trusted by businesses across Saudi Arabia",
    logoAlt: "{name} logo",
  },
  work: {
    eyebrow: "Selected Work",
    title: "Latest Projects",
    intro:
      "Company websites, Salla and Zid stores and SaaS products built for businesses across Saudi Arabia.",
    filterAria: "Filter projects by type",
    filters: {
      all: "All",
      company: "Company",
      store: "Stores",
      saas: "SaaS",
      design: "Design",
    },
    categories: {
      company: "Company Website",
      salla: "Salla Store",
      zid: "Zid Store",
      saas: "SaaS Platform",
      design: "Website Design",
    },
    moreTitle: "More projects",
    visitSite: "Visit live site",
    previewOnly: "Preview only",
    linkAria: "{title}, {category} (opens live site in a new tab)",
    imageAlt: "{title} {category} homepage",
  },
  services: {
    eyebrow: "Services",
    // The highlight is shown in orange.
    title: { before: "Everything you need to ", highlight: "launch and grow", after: " online." },
    intro: "From a single landing page to a complete Salla or Zid store. Every project starts with a clear scope and a fixed quote.",
    includedLabel: "What's included",
    askCta: "Ask about this",
    askAria: "Ask about {service} on WhatsApp (opens in a new tab)",
    askMessage: "Hi Abdelrahman, I'm interested in your {service} service.",
    help: { title: "Not sure which service you need?", text: "Tell me about your business and I'll suggest the right setup, with a clear quote.", cta: "Chat on WhatsApp" },
    // `id` picks the icon and the highlighted card; keep the ids identical in en.ts and ar.ts.
    items: [
      {
        id: "corporate",
        title: "Corporate Website Design",
        description: "Professional websites that present your company clearly and build trust with your audience.",
        included: ["Custom design that reflects your brand", "Arabic and English pages", "Fast, mobile-friendly and SEO-ready"],
      },
      {
        id: "stores",
        title: "Salla & Zid Store Setup",
        description: "Complete setup and customization for Salla and Zid stores, including layout, pages, payment, shipping, and launch preparation.",
        included: ["Theme customization and brand styling", "Store pages, categories and products", "Payment, shipping and launch checks"],
      },
      {
        id: "uiux",
        title: "UI/UX Design",
        description: "Clear, easy-to-use interfaces that smooth the customer journey in your app or platform.",
        included: ["User journeys and wireframes", "Polished interface designs", "Clickable prototypes for review"],
      },
      {
        id: "landing",
        title: "Landing Page Design",
        description: "Focused landing pages that turn ad clicks into enquiries, for campaigns, offers and product launches.",
        included: ["Campaign-focused page structure", "Clear calls to action and WhatsApp", "Tracking for ads and conversions"],
      },
      {
        id: "seo",
        title: "SEO & Analytics Setup",
        description: "SEO structure, Google Analytics and tracking set up properly, so customers can find you and you can see what works.",
        included: ["On-page SEO structure and metadata", "Google Analytics and Search Console", "Event and conversion tracking"],
      },
      {
        id: "maintenance",
        title: "Website Maintenance",
        description: "Ongoing updates, improvements, and technical support to keep your website running smoothly.",
        included: ["Content and product updates", "Bug fixes and technical support", "Monthly plan or on demand"],
      },
    ],
  },
  process: {
    eyebrow: "How I Work",
    title: "A clear process from first chat to launch.",
    intro: "Five simple steps, so you always know what's happening, what's next, and when your website goes live.",
    steps: [
      {
        title: "Discover",
        description:
          "A short chat on WhatsApp or a call to understand your business, goals and timeline. You get a clear scope and a fixed quote.",
      },
      {
        title: "Design",
        description:
          "Page structure and visual design that reflect your brand. You review the design and we refine it together before any code is written.",
      },
      {
        title: "Build",
        description:
          "Responsive, fast, SEO-ready development, or full Salla / Zid store setup, with regular progress updates.",
      },
      {
        title: "Launch",
        description:
          "Testing on every device, going live, and setting up analytics so you can see how your website performs.",
      },
      {
        title: "Support",
        description: "Ongoing maintenance, updates and improvements after launch, whenever you need them.",
      },
    ],
  },
  about: {
    eyebrow: "About Me",
    greeting: "Hi, I'm Abdelrahman.",
    bio: "I'm a web designer and developer based in Jeddah, with 4+ years of experience in software and a degree in Computer Science. I've delivered 30+ projects for businesses across Saudi Arabia: company websites, Salla and Zid stores, and SaaS products.",
    mission:
      "Your website should tell your story and help you grow. I combine clean design, solid engineering and SEO-friendly structure, so your site looks premium, loads fast, and turns visitors into customers.",
    stats: [
      { value: "4+", label: "Years in the software industry" },
      { value: "30+", label: "Projects delivered" },
      { value: "1:1", label: "You deal with me directly, from first chat to launch" },
      { value: "KSA", label: "Based in Jeddah, working across Saudi Arabia" },
    ],
    location: "Jeddah · Saudi Arabia",
    photoAlt: "Portrait of Abdelrahman Hamid",
    primaryCta: "Chat on WhatsApp",
    secondaryCta: "See my work",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions clients often ask",
    intro: "Can't find your answer here? Ask me directly on WhatsApp.",
    cta: "Ask on WhatsApp",
    items: [
      {
        question: "How much does a website cost?",
        answer:
          "Every project is different, so pricing is based on what you actually need. After a short chat on WhatsApp or email, I send a clear quote with the exact deliverables — no hidden costs.",
      },
      {
        question: "How long does it take to launch my website?",
        answer:
          "It depends on the scope. A landing page usually takes 1–2 weeks, a company website 2–4 weeks, and a Salla or Zid store 1–3 weeks depending on the number of products and customizations. You get a clear timeline before we start.",
      },
      {
        question: "Do you build Salla and Zid stores?",
        answer:
          "Yes. I handle the full setup: theme customization, store pages, categories, payment and shipping settings, and launch preparation — so your store looks professional and is ready to sell from day one.",
      },
      {
        question: "Can you build bilingual Arabic and English websites?",
        answer:
          "Yes. Many of my projects are Arabic-first with full right-to-left layouts, and I can add an English version so you reach both local and international customers.",
      },
      {
        question: "Will my website work well on mobile and on Google?",
        answer:
          "Yes. Every site is fully responsive, optimized for speed, and built with an SEO-friendly structure. I can also set up Google Analytics and tracking so you can measure your results.",
      },
      {
        question: "What do you need from me to get started?",
        answer:
          "Your logo and brand assets, the content you have (text, photos, products), and a few websites you like for reference. If you don't have everything ready, I can guide you through it.",
      },
      {
        question: "Do you work with clients outside Jeddah?",
        answer:
          "Yes. I work with businesses all over Saudi Arabia. Everything runs smoothly online over WhatsApp, calls and email, from the first chat to launch.",
      },
      {
        question: "Do you offer support after launch?",
        answer:
          "Yes. I offer ongoing maintenance — updates, fixes, and improvements — either as a monthly plan or on demand, so your website keeps running smoothly.",
      },
    ],
  },
  contact: {
    title: "Have a project in mind? Let's talk.",
    text: "Tell me what you need on WhatsApp or by email, and I'll reply with clear next steps and a quote.",
    whatsappCta: "Chat on WhatsApp",
    emailCta: "Email Me",
  },
  footer: {
    brand: "Abdelrahman.",
    tagline:
      "Web designer and developer in Jeddah, building websites and Salla & Zid stores for businesses across Saudi Arabia.",
    linksTitle: "Explore",
    faqLink: "FAQ",
    contactTitle: "Contact",
    copyright: "Copyright © {year} Abdelrahman Hamid. All rights reserved.",
    labels: {
      email: "Email",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      linkedin: "LinkedIn",
    },
  },
  floatingWhatsApp: "Chat on WhatsApp",
};

/** Shape every locale must match: same keys, any string values. */
type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
