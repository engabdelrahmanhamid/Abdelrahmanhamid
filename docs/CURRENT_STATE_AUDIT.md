# Current State Audit

> Audit of the codebase as of commit `5ca67e9` (2026-11-17). Every finding references the actual file and line.
> Verification performed: full source read, `npm ci`, `npx eslint .`, `npx tsc --noEmit`, `npx next build`, `npm audit`, asset size/dimension inspection.
> Not yet performed: in-browser testing (Lighthouse, screen reader, real devices). Findings marked **(verify in browser)** are based on how CSS/JS behave by spec and should be confirmed visually at the start of Sprint 1.

---

## 1. Executive summary

The site has a **strong visual direction** (bold display typography, confident layout, tasteful motion) and a **clean, modern, fully static Next.js 16 foundation** that builds without errors. The problems are concentrated in a few areas:

1. **Conversion is broken.** The "Contact Me" button and footer email icon are not `mailto:` links and lead to a 404; "Book a Discovery Call" and every project card link to `#`.
2. **Security patch needed.** `next@16.2.4` is in range of a **critical** advisory; `16.4.6` fixes it without a major upgrade.
3. **SEO is minimal.** Only a title and description. No Open Graph, canonical URL, sitemap, robots, structured data, and the favicon is the default Next.js one.
4. **Content is unfinished.** All FAQs share one generic answer (and one mentions Webflow, which is not a service offered); there's no real "About"; portfolio items have no detail pages.
5. **Some interactions likely don't behave as designed.** Sticky elements sit inside `overflow-hidden` containers, which by spec stops them from sticking (verify in browser).
6. **Housekeeping.** Duplicate CSS, inconsistent accent colours, unused files/assets (~8.5 MB of unused scans), boilerplate README.

### Scorecard (qualitative)

| Area | Rating | One-line verdict |
|---|---|---|
| Visual design | 🟢 Good | Distinctive and modern; needs token consistency |
| UX / conversion | 🔴 Poor | Primary CTAs broken or dead |
| Responsiveness | 🟡 Fair | Thoughtful per-breakpoint layouts; some clipping/length issues |
| Accessibility | 🟡 Fair | Good basics; no reduced-motion support, contrast & heading issues |
| SEO | 🔴 Poor | Bare metadata only |
| Performance | 🟡 Fair | Static + `next/image`; heavy source images & fonts, 6-viewport-tall section |
| Code quality | 🟡 Fair | Typed and componentised; duplication and dead code |
| Security | 🔴 Needs action | Critical framework advisory; no security headers |

---

## 2. What is good and must be preserved ✅

| Strength | Where |
|---|---|
| Modern stack (Next 16 App Router, React 19, Tailwind v4, TS strict) that builds cleanly and prerenders statically | `package.json`, build output |
| Server Components by default; client JS limited to 3 components that genuinely need it | `NavBar`, `ScrollServicesSection`, `LatestProjectsSection` |
| Self-hosted font via `next/font/local` with `display: "swap"` (no layout-shifting external font request) | [app/layout.tsx:6-16](../app/layout.tsx#L6-L16) |
| All images through `next/image` with `sizes` hints on the gallery and logos; hero uses `priority` | [HeroSection.tsx:6](../components/home/HeroSection.tsx#L6), [LatestProjectsSection.tsx:209-215](../components/home/LatestProjectsSection.tsx#L209-L215) |
| Content separated into data files (services, FAQs, works) | [data.ts](../components/home/data.ts), [worksData.ts](../components/home/worksData.ts) |
| Distinct, intentional layouts per breakpoint for the gallery (desktop 3-col parallax, tablet masonry, mobile staggered 2-col) | [LatestProjectsSection.tsx:107-172](../components/home/LatestProjectsSection.tsx#L107-L172) |
| Strong typographic identity (uppercase black-weight display, tight tracking, orange accent) | Throughout |
| Native, accessible `<details>/<summary>` FAQ (keyboard-operable with no JS) | [FaqSection.tsx:9-20](../components/home/FaqSection.tsx#L9-L20) |
| Icon-only links have `aria-label`; external links use `rel="noreferrer noopener"` | [ContactSection.tsx:41-49](../components/home/ContactSection.tsx#L41-L49) |
| Mobile menu button has `aria-expanded` and `aria-label` | [NavBar.tsx:39-47](../components/NavBar.tsx#L39-L47) |
| Real client logos and real project screenshots (good social proof) | `public/logos/*_standardized.png`, `public/works/` |

---

## 3. Findings

Severity: **Critical** (broken core function / security) · **High** (significant user, SEO or a11y impact) · **Medium** · **Low** (polish/hygiene).

### 3.1 Functional bugs

| ID | Sev | Finding | Evidence | Impact | Recommended fix |
|---|---|---|---|---|---|
| BUG-01 | Critical | "Contact Me" button is not a `mailto:` link | [ContactSection.tsx:22](../components/home/ContactSection.tsx#L22) `href="eng.abdelrahman.hamid@gmail.com"` | Treated as a relative URL → navigates to `/eng.abdelrahman.hamid@gmail.com` → 404. The site's main conversion button is broken. | `href="mailto:…"` (ideally with a `?subject=`) |
| BUG-02 | Critical | Footer email icon has the same bug | [ContactSection.tsx:41](../components/home/ContactSection.tsx#L41) | Same 404 | Same fix; share one constant for contact details |
| BUG-03 | High | "Book a Discovery Call" goes nowhere | [ContactSection.tsx:18](../components/home/ContactSection.tsx#L18) `href="#"` | Dead primary CTA; jumps to top of page | Link to a booking URL (Calendly/Cal.com) or a pre-filled WhatsApp message; hide if neither exists |
| BUG-04 | High | Every portfolio card links to `#` | [worksData.ts](../components/home/worksData.ts) (`link: "#"` ×6), rendered at [LatestProjectsSection.tsx:194-197](../components/home/LatestProjectsSection.tsx#L194-L197) | Clicking a project scrolls to top; looks broken | Link to the live site (new tab) now; case-study pages later. Render a non-link card when no URL exists |
| BUG-05 | Medium | Nav "Services" points to the wrong section | [NavBar.tsx:22](../components/NavBar.tsx#L22) → `#services` = `ApproachSection` ([ApproachSection.tsx:5](../components/home/ApproachSection.tsx#L5)); the actual services list is `#services-scroll` ([ScrollServicesSection.tsx:38](../components/home/ScrollServicesSection.tsx#L38)) | User lands on "My Approach", not the services | Point "Services" at the services list; give Approach its own id |
| BUG-06 | Medium | Sticky elements are inside scroll containers **(verify in browser)** | `ScrollServicesSection` `<section>` has `overflow-hidden` ([:39](../components/home/ScrollServicesSection.tsx#L39)) and contains `sticky` label ([:42](../components/home/ScrollServicesSection.tsx#L42)) and dots ([:112](../components/home/ScrollServicesSection.tsx#L112)). Also `overflow-x: hidden` on `html`, `body` ([globals.css:17-25](../app/globals.css#L17-L25), [layout.tsx:30](../app/layout.tsx#L30)) and `main` ([page.tsx:15](../app/page.tsx#L15)) | Any non-`visible` overflow creates a scroll container, so `position: sticky` sticks to that box instead of the viewport. The "Services" label and progress dots probably scroll away; the sticky NavBar may also be affected | Replace `overflow-hidden` / `overflow-x-hidden` with `overflow-x-clip` (clips without creating a scroll container); remove redundant duplicates |
| BUG-07 | Medium | Services sticky label collides with the sticky NavBar | Both use `top-0`; NavBar is `z-50`, label `z-30` ([NavBar.tsx:12](../components/NavBar.tsx#L12), [ScrollServicesSection.tsx:42](../components/home/ScrollServicesSection.tsx#L42)) | Once BUG-06 is fixed, the "Services" label sits hidden under the navbar | Offset label by navbar height (e.g. `top-16 sm:top-[68px]`), or define a `--nav-h` variable |
| BUG-08 | Medium | Anchor targets land under the sticky navbar | No `scroll-margin-top` / `scroll-padding-top` anywhere | Section headings are partly covered after clicking nav links | `html { scroll-padding-top: var(--nav-h) }` |
| BUG-09 | Medium | All FAQ items show the same answer | [FaqSection.tsx:16-19](../components/home/FaqSection.tsx#L16-L19) hard-coded paragraph; `faqs` is `string[]` ([data.ts:44-49](../components/home/data.ts#L44-L49)) | "Do you offer e-commerce?" → answered with a timeline statement. Looks unfinished | Change `faqs` to `{ q, a }[]` with real answers |
| BUG-10 | Medium | FAQ asks "Why should I use Webflow?" | [data.ts:47](../components/home/data.ts#L47) | Webflow isn't offered anywhere on the site (services are custom sites & Salla). Confusing / copied template text | Replace with a relevant question (e.g. pricing, Salla, maintenance, revisions) |

### 3.2 UX, UI & design consistency

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| UX-01 | High | No real "About" — a personal site with no person | `IntroSection` (id `about`) is one heading + one paragraph ([IntroSection.tsx](../components/home/IntroSection.tsx)); no photo, bio, experience, tools, location | Add an About block: photo, short bio, years/projects, tools, location/time zone |
| UX-02 | High | WhatsApp — likely the most effective channel for the target market — is only a 16 px footer icon | [ContactSection.tsx:47](../components/home/ContactSection.tsx#L47) | Make "Chat on WhatsApp" a primary CTA (pre-filled message) in Hero and Contact; consider a floating button on mobile |
| UX-03 | Medium | Services are told three times in different ways | `ScrollServicesSection` (6 services), `ApproachSection` titled "Services that combine…" (3 cards), `IntroSection` copy | Clarify roles: Services = what I do; Approach = how I work (process steps) |
| UX-04 | Medium | Services reel is ~6 viewports tall (each item `min-h-screen` on ≥sm, `78svh` on mobile) and sits directly after the hero | [ScrollServicesSection.tsx:63](../components/home/ScrollServicesSection.tsx#L63) | Users must scroll 6 screens before seeing work or proof. Consider reducing height per item (e.g. 60–70vh) and/or moving `LatestProjects` + logos above it |
| UX-05 | Medium | Accent colour defined 4 different ways | `#ff6b00` ([data.ts:1](../components/home/data.ts#L1)), `#ff6a00` ([LatestProjectsSection.tsx:14](../components/home/LatestProjectsSection.tsx#L14)), `#ff9a52` ([HeroSection.tsx:10](../components/home/HeroSection.tsx#L10)), Tailwind `orange-600` ([MarqueeSection.tsx:17](../components/home/MarqueeSection.tsx#L17)), plus literal `#ff6b00` in [ApproachSection.tsx:46](../components/home/ApproachSection.tsx#L46) | Define `--color-accent` (and a light variant) in `@theme` and use `text-accent` / `bg-accent` utilities |
| UX-06 | Medium | Inconsistent CTA styles | Hero buttons are `rounded` + uppercase ([HeroSection.tsx:20-31](../components/home/HeroSection.tsx#L20-L31)); Nav/Contact are `rounded-full` sentence-case | Create one `Button` component with primary/secondary variants |
| UX-07 | Low | `bg.png` (a photo of the owner from behind) is reused for both hero and contact backgrounds | [HeroSection.tsx:6](../components/home/HeroSection.tsx#L6), [ContactSection.tsx:9](../components/home/ContactSection.tsx#L9) | Consider a second image or a project collage for the contact banner so the two sections feel distinct. *(Corrected 2026-11-17: originally described as a generic stock image.)* |
| UX-08 | Low | Hero shows first name only ("ABDELRAHMAN") | [HeroSection.tsx:13-15](../components/home/HeroSection.tsx#L13-L15) | Full name and/or role in the H1 (also helps SEO) |
| UX-09 | Low | Mobile menu: no close on `Escape`, no outside-click close, label stays "Menu" when open, no `aria-controls` | [NavBar.tsx:39-72](../components/NavBar.tsx#L39-L72) | Add Escape handling, toggle label/icon, `aria-controls` |
| UX-10 | Low | No active-section indicator in the nav | [NavBar.tsx](../components/NavBar.tsx) | Optional: highlight the current section |
| UX-11 | Low | Scroll cue "⌄" is decorative text, not interactive | [HeroSection.tsx:35](../components/home/HeroSection.tsx#L35) | Make it a link to the next section or mark `aria-hidden` |

### 3.3 Responsiveness

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| RWD-01 | Medium | Mobile gallery cards are translated ±10% horizontally inside an `overflow-hidden` section, so outer cards are clipped at screen edges during scroll | [LatestProjectsSection.tsx:54-55](../components/home/LatestProjectsSection.tsx#L54-L55), [:148-171](../components/home/LatestProjectsSection.tsx#L148-L171) | Reduce to ±3–4% or remove horizontal parallax on mobile |
| RWD-02 | Low | Desktop gallery uses fixed `min-h-[1250px]` with column offsets up to ±180 px | [LatestProjectsSection.tsx:108](../components/home/LatestProjectsSection.tsx#L108), [:50-52](../components/home/LatestProjectsSection.tsx#L50-L52) | Will need recalculating whenever project count changes; derive from content |
| RWD-03 | Low | 8 px category text on mobile cards | [LatestProjectsSection.tsx:278](../components/home/LatestProjectsSection.tsx#L278) `text-[8px]` | Minimum ~11 px |

### 3.4 Accessibility

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| A11Y-01 | High | No `prefers-reduced-motion` support anywhere | Parallax (`LatestProjectsSection`), infinite `float-soft` ([globals.css:83-85](../app/globals.css#L83-L85)), `fade-up`, scale transitions | Wrap app in framer-motion `<MotionConfig reducedMotion="user">` and add a CSS `@media (prefers-reduced-motion: reduce)` block |
| A11Y-02 | Medium | Heading hierarchy is irregular | Approach, FAQ and Contact titles are `<h3>` directly under `<h1>` content with no section `<h2>` ([ApproachSection.tsx:10](../components/home/ApproachSection.tsx#L10), [FaqSection.tsx:6](../components/home/FaqSection.tsx#L6), [ContactSection.tsx:12](../components/home/ContactSection.tsx#L12)); meanwhile each of the 6 services is an `<h2>` | One `<h2>` per section; services as `<h3>` |
| A11Y-03 | Medium | Low-contrast small text | Orange `#ff6a00` 10 px on `white/85` (~3:1) ([LatestProjectsSection.tsx:224-229](../components/home/LatestProjectsSection.tsx#L224-L229)); copyright `text-black/50` 12 px (~4:1) ([ContactSection.tsx:51](../components/home/ContactSection.tsx#L51)); inactive services at 35% opacity | Darker accent for text on light backgrounds (e.g. `#c2410c`), `text-black/60+` |
| A11Y-04 | Medium | Project title/category only visible on hover on desktop | [LatestProjectsSection.tsx:223](../components/home/LatestProjectsSection.tsx#L223) `opacity-0 group-hover:opacity-100` | Keyboard users can't see it: add `group-focus-visible:` variants and visible focus rings |
| A11Y-05 | Low | Decorative images have descriptive alt text | `alt="Hero background"`, `"Workspace background"` ([HeroSection.tsx:6](../components/home/HeroSection.tsx#L6), [ContactSection.tsx:9](../components/home/ContactSection.tsx#L9)) | `alt=""` for decorative images; descriptive alt for project screenshots ("Derosa website homepage") |
| A11Y-06 | Low | No skip-to-content link; no explicit focus styles on custom buttons/links | [layout.tsx](../app/layout.tsx) | Add skip link and a global `:focus-visible` style |
| A11Y-07 | Low | `scroll-behavior: smooth` applied to every element (`*`), ignoring reduced motion | [globals.css:33-36](../app/globals.css#L33-L36) | Apply to `html` only, inside `@media (prefers-reduced-motion: no-preference)` |

### 3.5 SEO

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| SEO-01 | High | Metadata is title + description only | [layout.tsx:18-21](../app/layout.tsx#L18-L21) | Add `metadataBase`, `openGraph`, `twitter`, `alternates.canonical`, `authors`, `keywords`, `robots` |
| SEO-02 | High | No Open Graph image — links shared on WhatsApp/LinkedIn/X show no preview | No `opengraph-image.*` in `app/` | Add static `app/opengraph-image.png` (1200×630) or generated `opengraph-image.tsx` |
| SEO-03 | High | Favicon is the default create-next-app icon (identical 25,931-byte file); `public/logo.png` is unused | [app/favicon.ico](../app/favicon.ico) | Replace with personal brand icon; add `app/icon.png` and `app/apple-icon.png` |
| SEO-04 | Medium | No `sitemap.xml` / `robots.txt` | — | `app/sitemap.ts`, `app/robots.ts` |
| SEO-05 | Medium | No structured data | — | JSON-LD `Person` + `ProfessionalService` (name, jobTitle, sameAs socials, areaServed) |
| SEO-06 | Medium | H1 is only "ABDELRAHMAN"; keyword-relevant text ("web designer in Saudi Arabia", "Salla") is weak in headings | [HeroSection.tsx:13](../components/home/HeroSection.tsx#L13) | Full name + role in H1; meaningful section H2s |
| SEO-07 | Medium | Single page → no indexable pages for individual projects or services | — | Case-study pages per project (Phase 4) |
| SEO-08 | Low | Arabic-speaking market but no Arabic content / `hreflang` | `lang="en"` only ([layout.tsx:29](../app/layout.tsx#L29)) | Optional bilingual site (Phase 5) |

### 3.6 Performance

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| PERF-01 | Medium | Very large source screenshots (13 MB total; up to 3022×1588, one 16-bit PNG at 5.6 MB) | `public/works/*` | `next/image` resizes at runtime, but first-request optimisation is slow and repo is bloated. Re-export at ≤2000 px width as WebP/JPEG (≈200–400 KB each) |
| PERF-02 | Medium | 5 OTF font files (~1.2 MB). Light (300) is loaded but never used; `font-semibold` (600) is used 12× but no 600 file exists (browser picks 700 or synthesises) | [layout.tsx:7-13](../app/layout.tsx#L7-L13); usage: 20× black, 10× bold, 12× semibold, 2× medium, 0× light | Drop Light, convert to WOFF2 (~40% smaller), map `semibold` usages to 500 or 700 |
| PERF-03 | Low | Framer-motion `useScroll` + 9 transforms run continuously while the gallery is on screen | [LatestProjectsSection.tsx:33-56](../components/home/LatestProjectsSection.tsx#L33-L56) | Acceptable; disable under reduced motion (A11Y-01) |
| PERF-04 | Low | `bg.png` (784 KB PNG photo) for hero | `public/bg.png` | Convert to JPEG/WebP (photo content compresses far better) |
| PERF-05 | Info | Unused heavy assets in repo (not shipped to users, but slows clones/deploys) | `public/logos/WhatsApp Scan… /` (8.5 MB), `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`, `logo.png`, `digital-link-mark-horizontal_standardized.png` | Delete unused files (confirm the WhatsApp scans aren't needed/private) |

### 3.7 Code quality & maintainability

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| CODE-01 | Medium | Duplicate CSS: `@keyframes marquee`, `.marquee-track` (18 s vs 28 s), `.marquee-viewport`, hover rule each defined twice — and no component uses `marquee-*` | [globals.css:50-58](../app/globals.css#L50-L58) & [:98-106](../app/globals.css#L98-L106); [:87-96](../app/globals.css#L87-L96) & [:108-117](../app/globals.css#L108-L117); [:126-132](../app/globals.css#L126-L132) | Remove unused/duplicate rules |
| CODE-02 | Medium | Redundant global styles: `bg-white`, `min-h-screen`, `overflow-x-hidden` on `html`, `body` **and** `main`; `--background/--foreground` tokens defined but body uses literals | [globals.css:3-31](../app/globals.css#L3-L31), [layout.tsx:30](../app/layout.tsx#L30), [page.tsx:15](../app/page.tsx#L15) | Set once, use tokens |
| CODE-03 | Low | Lint warnings: unused imports | [page.tsx:9-11](../app/page.tsx#L9-L11), [ContactSection.tsx:2-3](../components/home/ContactSection.tsx#L2-L3) | Remove; keep `npm run lint` warning-free |
| CODE-04 | Low | Naming mismatches | `LatestProjectsSection.tsx` exports `WorksSection` ([:30](../components/home/LatestProjectsSection.tsx#L30)); `MarqueeSection` is a static grid; logo `eng_standardized.png` labelled "Salsala" ([MarqueeSection.tsx:4](../components/home/MarqueeSection.tsx#L4)) | Rename for clarity |
| CODE-05 | Low | Dead data and code | `latestProjects` in [data.ts:3-7](../components/home/data.ts#L3-L7) unused; commented-out works ([worksData.ts:43-58](../components/home/worksData.ts#L43-L58)); 3 unused section components | Delete (git history keeps them) |
| CODE-06 | Low | Work item type duplicated inline twice; `size` is a free `string` | [LatestProjectsSection.tsx:183-189](../components/home/LatestProjectsSection.tsx#L183-L189), [:244-250](../components/home/LatestProjectsSection.tsx#L244-L250) | Export a `Work` type with `size: "large" \| "wide" \| "medium" \| "tall"` from `worksData.ts` |
| CODE-07 | Low | Contact details (email, WhatsApp, Instagram) hard-coded in JSX | [ContactSection.tsx](../components/home/ContactSection.tsx) | Central `siteConfig.ts` (also feeds metadata & JSON-LD) |
| CODE-08 | Low | README is create-next-app boilerplate, mentions Geist (not used), title duplicated | [README.md](../README.md) | Project-specific README |
| CODE-09 | Low | No tests or CI | — | Add a GitHub Action running lint + typecheck + build (no new deps) |

### 3.8 Security & dependencies

| ID | Sev | Finding | Evidence | Recommendation |
|---|---|---|---|---|
| SEC-01 | Critical | `next@16.2.4` is within the range of a **critical** advisory set (DoS with Server Components, proxy redirect cache poisoning, XSS with CSP nonces). Transitive `postcss` and `sharp` advisories are fixed by the same upgrade | `npm audit`: 1 critical, 4 high, 1 moderate; fix available `next@16.4.6` (non-major) | Upgrade `next` + `eslint-config-next` to `16.4.x`; run `npm audit fix` for remaining transitive dev deps |
| SEC-02 | Medium | No security headers | [next.config.ts](../next.config.ts) is empty | Add `headers()` with `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy` |
| SEC-03 | Info | Personal email and phone are published | Intentional for contact; email in plain HTML attracts spam | Acceptable; optionally obfuscate or use a contact form later |
| SEC-04 | Info | Unused folder `public/logos/WhatsApp Scan…` (8.5 MB) is **publicly served** at `/logos/...` | `public/` is fully public | Confirm contents aren't private; delete |
| SEC-05 | Info | Fabricated placeholder testimonial ("Sarah M. – Founder, Atelier Nova") and fake brand names exist in disabled components | [TestimonialSection.tsx:12-15](../components/home/TestimonialSection.tsx#L12-L15), [TrustedBySection.tsx:5](../components/home/TrustedBySection.tsx#L5) | Not shipped today — must never be re-enabled with placeholder content (trust/legal risk). Replace with real testimonials or delete |
| DEP-01 | Low | Minor updates available within ranges: Tailwind 4.3.5, framer-motion 12.43, react-icons 5.7 | `npm outdated` | Bump within current majors; no major upgrades needed |

### 3.9 Content quality

| ID | Sev | Finding | Evidence |
|---|---|---|---|
| CNT-01 | Medium | Portfolio item titled "Visual Identity" uses the Orchestra website screenshot | [worksData.ts:38-40](../components/home/worksData.ts#L38-L40) |
| CNT-02 | Low | Inconsistent casing/labels: "Digital link", "salla website", "App Design" for a website screenshot | [worksData.ts](../components/home/worksData.ts) |
| CNT-03 | Low | No project descriptions, roles, results, or tech used | [worksData.ts](../components/home/worksData.ts) |
| CNT-04 | Low | Hard-coded copyright year | [ContactSection.tsx:51](../components/home/ContactSection.tsx#L51) — use `new Date().getFullYear()` |
| CNT-05 | Low | "Let's meet!" heading with no way to actually meet (BUG-03) | [ContactSection.tsx:12](../components/home/ContactSection.tsx#L12) |

---

## 4. Verification log

```text
npx eslint .        → 0 errors, 5 warnings (no-unused-vars)
npx tsc --noEmit    → 0 errors
npx next build      → ✓ Compiled; / and /_not-found prerendered static
npm audit --omit=dev→ 6 vulnerabilities (1 critical: next, 4 high, 1 moderate)
npm outdated        → next 16.4.6 available (same major)
```
