# Project Overview

> Personal portfolio website for **Abdelrahman Hamid** — web designer & developer offering business websites, Salla stores, UI/UX, landing pages, SEO/analytics setup and maintenance.
>
> Snapshot date: 2026-11-17 · Branch: `main` · Last commit: `5ca67e9`

---

## 1. What the site is

A **single-page marketing/portfolio site** (one route: `/`). It is composed of stacked "sections" that introduce the services, show selected client work, list client logos, explain the approach, answer FAQs and drive visitors to get in touch (email, WhatsApp, Instagram).

Target audience (inferred from content): small/medium businesses, primarily in **Saudi Arabia** (Salla store service, `+966` WhatsApp number, Arabic display font "Thmanyah"). The site itself is currently **English-only**.

---

## 2. Technology stack

| Layer | Technology | Version (installed) | Notes |
|---|---|---|---|
| Framework | Next.js (App Router, Turbopack) | 16.2.4 | ⚠️ Has a critical security advisory — see audit |
| UI library | React / React DOM | 19.2.4 | |
| Language | TypeScript (`strict: true`) | 5.9.3 | `tsc --noEmit` passes with 0 errors |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` | 4.2.4 | CSS-first config in `app/globals.css` (`@theme inline`) — no `tailwind.config` file |
| Animation | framer-motion | 12.38.0 | Used only in `LatestProjectsSection` |
| Icons | react-icons | 5.6.0 | Used only in the footer |
| Fonts | `next/font/local` — Thmanyah Serif Display (5 OTF weights) | — | Exposed as `--font-thmanyah-serif-display` → `--font-sans` |
| Images | `next/image` (sharp) | — | All raster images go through `next/image` |
| Linting | ESLint 9 flat config + `eslint-config-next` (core-web-vitals + typescript) | 9.39.4 | 0 errors, 5 warnings |
| Testing | — | — | None configured |
| CI/CD | — | — | None in repo; README suggests Vercel |

`next.config.ts` is empty (defaults only). No environment variables, API routes, server actions, database, CMS or analytics.

---

## 3. Repository structure

```
.
├── app/
│   ├── layout.tsx          # Root layout: font, <html>/<body>, metadata, NavBar
│   ├── page.tsx            # Home page: composes all sections
│   ├── globals.css         # Tailwind import, theme tokens, keyframes & utility classes
│   └── favicon.ico         # Appears to be the default create-next-app favicon
├── components/
│   ├── NavBar.tsx          # Sticky top nav with mobile toggle (client)
│   └── home/
│       ├── HeroSection.tsx
│       ├── ScrollServicesSection.tsx   # (client) IntersectionObserver-driven service reel
│       ├── IntroSection.tsx            # id="about"
│       ├── MarqueeSection.tsx          # "Brands I worked with" logo grid (not a marquee)
│       ├── LatestProjectsSection.tsx   # (client) framer-motion parallax project gallery, id="work"
│       ├── ApproachSection.tsx         # id="services"
│       ├── FaqSection.tsx
│       ├── ContactSection.tsx          # id="contact" + <footer>
│       ├── TestimonialSection.tsx      # NOT rendered (commented out)
│       ├── TrustedBySection.tsx        # NOT rendered (commented out)
│       ├── VisualBannerSection.tsx     # NOT rendered (commented out)
│       ├── data.ts                     # accentColor, scrollServices, faqs, latestProjects (unused)
│       └── worksData.ts                # Portfolio items
├── public/
│   ├── bg.png              # Generic hero/contact background (reused)
│   ├── fonts/              # 5 × Thmanyah OTF (~1.2 MB total)
│   ├── logos/              # Client logos (+ an unused 8.5 MB folder of WhatsApp scans)
│   ├── works/              # Project screenshots (~13 MB total)
│   └── *.svg, logo.png     # create-next-app leftovers + an unused logo
├── AGENTS.md / CLAUDE.md   # Agent instructions (read Next 16 docs before coding)
├── eslint.config.mjs, postcss.config.mjs, tsconfig.json, next.config.ts
└── README.md               # Still the create-next-app boilerplate
```

Path alias: `@/*` → project root.

---

## 4. Rendering & architecture

- **Fully static.** `next build` prerenders `/` and `/_not-found` as static content (`○`). No dynamic data.
- **Server Components by default.** Only three components are client components (`"use client"`):
  - `NavBar` — mobile menu state.
  - `ScrollServicesSection` — `IntersectionObserver` to highlight the active service.
  - `LatestProjectsSection` — framer-motion `useScroll` / `useTransform` parallax.
- **Content lives in code.** Services, FAQs and portfolio items are TypeScript arrays (`data.ts`, `worksData.ts`); everything else is hard-coded JSX copy.
- **Navigation is anchor-based** (`#work`, `#services`, `#about`, `#contact`) on the single page.
- **Styling** is Tailwind utility classes plus a handful of custom classes/keyframes in `globals.css` (`fade-up`, `float-soft`, `marquee-*`). Brand accent orange is passed via inline `style` props from a constant.

### Page composition (render order in `app/page.tsx`)

| # | Section | Anchor id | Type | Purpose |
|---|---|---|---|---|
| 1 | `HeroSection` | `home` | Server | Name, tagline, "Start a project" / "View work" CTAs |
| 2 | `ScrollServicesSection` | `services-scroll` | Client | 6 services, one per viewport, with progress dots |
| – | ~~`TrustedBySection`~~ | – | – | Commented out (placeholder brand names) |
| 3 | `IntroSection` | `about` | Server | Short positioning statement |
| 4 | `MarqueeSection` | – | Server | 6 real client logos |
| 5 | `LatestProjectsSection` | `work` | Client | 6 portfolio screenshots with parallax |
| 6 | `ApproachSection` | `services` | Server | 3 "approach" cards |
| – | ~~`VisualBannerSection`~~ | – | – | Commented out |
| – | ~~`TestimonialSection`~~ | – | – | Commented out (placeholder testimonial) |
| 7 | `FaqSection` | – | Server | 4 questions via native `<details>` |
| 8 | `ContactSection` | `contact` | Server | CTA banner + footer with social links |

---

## 5. Scripts

| Command | What it does | Current result |
|---|---|---|
| `npm run dev` | Dev server (Turbopack) | — |
| `npm run build` | Production build | ✅ Compiles; 2 static routes |
| `npm run start` | Serve production build | — |
| `npm run lint` | ESLint | ✅ 0 errors, ⚠️ 5 warnings (unused imports) |

---

## 6. Important conventions for contributors

- **Next.js 16 differs from older versions.** Per `AGENTS.md`, consult `node_modules/next/dist/docs/` before writing code. Relevant 16.x changes for this project:
  - `next/image` defaults changed (`qualities` = `[75]`, `minimumCacheTTL` = 4 h, local images with query strings need `images.localPatterns`).
  - Next no longer overrides CSS `scroll-behavior: smooth` during navigation unless `<html data-scroll-behavior="smooth">` is set.
  - `middleware` is renamed to `proxy` (not used here).
  - Metadata files (`opengraph-image`, `icon`, `robots.ts`, `sitemap.ts`) are the preferred way to add SEO assets.
- Keep components as Server Components unless they need state, effects or browser APIs.
- Keep content in data files (`components/home/*.ts`) rather than inline JSX where possible.
