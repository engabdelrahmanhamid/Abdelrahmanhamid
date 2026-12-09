# Design Plan: Website Redesign

**Status:** approved. D1–D6 done (see results at the end). Ready to merge into `main` once the owner approves.
**Scope:** the visual design and page structure of `/` and `/ar`. The stack, the content model (`lib/i18n`, `worksData.ts`, `siteConfig.ts`), SEO and the WhatsApp-first contact flow all stay as they are.
**Goal:** more client leads. The page should show quickly who you build for, prove it with real work, and keep WhatsApp one tap away.

---

## 1. Where the design is today

This review used the production build, screenshotted at 1440 px (desktop) and 390 px (mobile) in English and Arabic.

### Section heights

Each section's share of the page is shown in brackets.

| Section | Desktop height | Mobile height | Notes |
|---|---|---|---|
| Hero | 648 px (6%) | 608 px | |
| Client logos | 466 px (4%) | 733 px | |
| Work | 2 675 px (24%) | 2 041 px | |
| **Services** | **4 176 px (38%)** | **3 250 px (32%)** | Six short items, each one a full screen |
| Process | 1 082 px | 1 391 px | |
| About | 797 px | 995 px | |
| FAQ | 668 px | 632 px | |
| Contact + footer | 574 px | 702 px | |
| **Total** | **11 074 px (≈12 screens)** | **10 276 px (≈12 screens)** | |

### What works (keep it)
- **Identity:** black, white and one orange accent, with the Thmanyah Serif Display headlines. It feels confident and editorial, and it suits both English and Arabic.
- **The work gallery** and its filter tabs are the strongest part of the page.
- **Contact:** WhatsApp is always visible and the CTAs are clear.
- **Process, FAQ and About:** the content is right; only the presentation needs work.
- **Arabic / RTL:** the mirroring is solid.

### Problems, most important first

1. **The hero doesn't sell.**
   - A dark photo of the back of a head, plus a name and a generic line ("Creative Web Design & Development"). It's centred and 72vh tall.
   - It never says *who* you build for (Saudi businesses) or *what* (company websites, Salla & Zid stores).
   - There's no proof above the fold: no projects, no numbers.
   - The same photo is used again as the Contact background, so the page opens and closes on one image.
2. **Services take 38% of the page for 6 one-line items.**
   - Each service is a full-screen panel. Visitors have to scroll through about 4½ screens to read six titles.
   - The ghost "watermark" duplicates of each title overlap the description text (for example, the faint "DESIGN" sits behind the UI/UX copy).
   - On mobile, the progress dots sit on top of the titles ("SALLA STORE SETUP", "SEO & ANALYTICS").
   - Inactive items fade to 35%, so they look disabled.
3. **One font does every job.**
   - A *display* serif is used for body copy, FAQ answers, nav links, buttons and 11 px labels.
   - At small sizes it is thin and tiring to read, especially the 14–16 px paragraphs.
   - Long headings in ALL CAPS with tight negative tracking ("A CLEAR PROCESS FROM FIRST CHAT TO LAUNCH.") are slow to read.
4. **On desktop, the work cards don't say what they are.**
   - Titles and platform labels show only on mobile. On desktop you see a screenshot and a number badge.
   - The 3-column parallax leaves large empty gaps: `pb-48`, a column that ends early, and a mostly empty area beside the "Latest Projects" heading.
   - The giant faint "SELECTED WORK" watermark adds noise.
   - Cards without a live site (Orchestra, Digital Link) look like dark empty boxes.
5. **The brand orange is barely used.**
   - It appears only on 11 px eyebrows, a progress dot and a focus ring.
   - No section has an orange "moment", so the page reads as grey: white / #f8f8f8 / black, then repeat.
6. **The logo wall is heavy for what it says.**
   - 6 big bordered cards use 466–733 px.
   - The logos have very different visual weights; the Rawaq logo is almost invisible.
7. **The ending is weak.**
   - "Let's meet!" is a soft headline for the main conversion point.
   - The footer has only three icons and a copyright line: no navigation, services, location or language switch.
8. **Smaller points:**
   - The About section has no portrait yet.
   - The hero uses a "⌄" text glyph as a scroll hint.
   - The FAQ title sits in a narrow column, far from the content.
   - On mobile, the floating WhatsApp button covers the end of some lines.

---

## 2. Design direction: "Editorial studio"

This is a **refresh, not a rebrand**. It keeps the black/white/orange identity and the Thmanyah headlines, but makes the page shorter, clearer and more obviously commercial.

Principles:
1. **Say it in the first screen.** Who it's for, what you build, proof, and the WhatsApp CTA.
2. **Show the work early and label it everywhere.** Every card shows its name, its type and whether it is live.
3. **One idea per screen, not one *line* per screen.** Cut the page from about 12 screens to about 7.
4. **Use orange on purpose.** One strong accent moment per section: a word in a headline, the active filter, the final CTA band.
5. **Two fonts, two jobs.** Display serif for headlines; a clean sans for reading and UI.
6. **Calm motion.** Fade-in and hover feedback. No scroll-jacking feel and no parallax gaps.

---

## 3. Visual system

### 3.1 Typography

| Role | Font | Style |
|---|---|---|
| Display (h1, h2, big numbers) | Thmanyah Serif Display (already in the project) | 700–900, sentence case for headings longer than ~3 words; uppercase only for short labels |
| Text and UI (body, nav, buttons, cards, FAQ) | **Thmanyah Sans** (same free family, covers Arabic and Latin), with **IBM Plex Sans Arabic** as a fallback via `next/font/google` | 400 / 500 / 700 |

- **No npm dependency is needed for either font.**
  - Thmanyah Sans is self-hosted as WOFF2, the same way as the current font.
  - IBM Plex Sans Arabic comes through `next/font`, which is built into Next and self-hosts the files at build time.
- **Type scale tokens** (fluid, defined in `globals.css`):

| Token | Size |
|---|---|
| display | `clamp(2.75rem, 6vw, 5.5rem)` |
| h2 | `clamp(2rem, 4vw, 3.5rem)` |
| h3 | 1.5rem |
| body-lg | 1.125rem / 1.7 |
| body | 1rem / 1.7 |
| small | 0.875rem |
| label | 0.75rem uppercase, tracked (Latin only) |

- **Tracking:** headings use mild negative tracking (−0.02em instead of −0.05em). Arabic keeps `letter-spacing: normal` (existing rule).

### 3.2 Colour

| Token | Value | Use |
|---|---|---|
| `ink` | `#0a0a0a` | Text, dark sections |
| `paper` | `#ffffff` | Main background |
| `mist` | `#f5f5f4` | Alternate section background (warmer than today's #f8f8f8) |
| `line` | `black / 10%` | Borders and dividers |
| `accent` | `#ff6b00` | Highlight word in headings, active states, CTA band background |
| `accent-strong` | `#c84800` | Small orange text on light backgrounds (AA) |
| `accent-soft` | `#ff9a52` | Small orange text on dark backgrounds |

All the existing accent tokens stay. Only `ink`, `mist` and `line` are added.

### 3.3 Layout and components
- **Container:** `max-w-7xl`, 20 px gutters on mobile and 32 px on desktop.
- **Section spacing:** one rhythm, `py-20 sm:py-28`.
- **Shapes:** cards are 24 px radius with a 1 px `line` border and no heavy shadows; buttons are full pills.
- **New shared components** (no new libraries):
  - `Section`: container and spacing.
  - `SectionHeading`: eyebrow + h2 + optional intro, aligned start or centre.
  - `Card`
  - `Tag`: platform and category chips.
- **Icons:** react-icons (Feather set), which is already installed.

### 3.4 Motion
- **Keep:** a fade-up on entering the viewport (once), a hover lift on cards and buttons, and smooth anchor scrolling.
- **Remove:** column parallax, the mobile x-drift, the fading of inactive services and the full-screen service panels.
- **Accessibility:** `prefers-reduced-motion` handling stays as it is.

---

## 4. New page structure

The order stays the same, because it is still the right story: who → proof → what → how → about → objections → contact.

### 4.1 Navbar
- Transparent over the hero, then solid black with a light blur once you scroll.
- Links and the language switch stay the same.
- The CTA becomes the orange accent pill ("Let's Talk" / "تواصل معي") so the main action stands out.

### 4.2 Hero (redesigned, about 1 screen)
- **Desktop:** split layout. **Mobile:** stacked, text first.
- **Text side:**
  - Label: "Web designer & developer · Jeddah".
  - Headline that names the audience and the offer. Draft: "Websites and **Salla & Zid** stores that win customers in Saudi Arabia." The orange highlight goes on the platform words.
  - A one-line subhead.
  - Two CTAs: WhatsApp (primary) and View work.
  - Trust row: **30+ projects · 4+ years · BSc Computer Science**.
- **Visual side:** a layered collage of 3 real project screenshots, for example Zawaya (company), Bin Taleb (store) and Wejha (SaaS), in browser frames. The work becomes the hero image.
  - The back-of-head photo is removed from the hero.
  - Once a portrait exists, it can sit in the collage.
- **Performance:** only the first collage image loads with `priority`, so LCP stays fast.

### 4.3 Client logos (compact strip, about 200 px)
- One row with a small "Trusted by" label. No cards.
- Logos are normalised to the same height, shown in grayscale at 60% opacity, and turn full colour on hover.
- The Rawaq logo needs a darker or monochrome version to be visible.
- On mobile: a 3×2 grid.

### 4.4 Work (featured + gallery)
1. **Featured (3 large cards):** a wide screenshot plus a text block with:
   - the name
   - a platform chip (Company / Salla / Zid / SaaS)
   - one line on what was done (owner approves; Claude drafts)
   - a "Visit live site ↗" link
2. **All projects:** the existing filter tabs, then a **uniform grid** (3 / 2 / 1 columns) with a consistent 4:3 image crop.
   - The title and platform chip are **always visible below the image**, on every screen size.
   - Cards without a live site show a "Design concept" chip instead of an arrow, so they no longer read as broken.
- **Removed:** the parallax columns, `pb-48`, the giant "SELECTED WORK" watermark and the empty area beside the heading.
- **Expected desktop height:** 2 675 → about 1 900 px.

### 4.5 Services (bento grid, about 1 screen instead of 4½)
- The section heading has an orange highlight word.
- **Grid:** 6 cards (3 × 2 on desktop, 2 × 3 on tablet, a 1-column list on mobile). Each card has:
  - an icon
  - a title
  - a one-line description
  - 3 short "what's included" bullets
- **Store Setup card:** larger, on a dark (ink) background, because it is the most productised offer.
  - It's retitled "Salla & Zid Store Setup", which also answers the open question about the wording.
- **Card footer:** a small "Ask about this →" link that opens WhatsApp with a message pre-filled for that service.
- **Expected desktop height:** 4 176 → about 1 000 px. This is the biggest single improvement.

### 4.6 Process (horizontal timeline)
- **Desktop:** 5 steps in a row joined by a thin line, with orange step numbers.
- **Mobile:** a vertical timeline with the line on the start side, so it mirrors in Arabic.
- **Copy:** unchanged.

### 4.7 About
- **With a portrait:** the photo plus the existing bio and stat cards. **Without one:** a two-column text layout with the stats as a band, instead of the large logo placeholder.
- **Stats:** shown as one row of 4 with thin dividers, not 4 bordered boxes.

### 4.8 Testimonials (slot, still hidden)
- The design is ready (quote cards with name, company and project link), but it stays off until real quotes exist.

### 4.9 FAQ (two columns)
- **Start column:** the heading, one line of intro, and a "Still have a question? Ask on WhatsApp" button.
- **End column:** the existing accordion, with larger sans text and an orange `+` / `−` toggle.
- **Mobile:** stacked.

### 4.10 Final CTA band + footer
- **CTA band:** full-width **orange** section (the page's one big colour moment).
  - Headline in black display type. Draft: "Have a project in mind? Let's talk on WhatsApp."
  - WhatsApp and email buttons.
  - A short reassurance line. Draft: "Usually replies within a few hours." The owner must confirm this is true.
  - This replaces "Let's meet!" and the reused photo.
- **Footer (dark), 3 columns:**
  - Brand line + location.
  - Quick links (sections).
  - Contact (email, WhatsApp, Instagram, LinkedIn when set).
  - Bottom row: language switch + copyright.

### Expected result
About **7 screens** instead of 12 on desktop, all content kept, and every project and service clearly labelled.

---

## 5. Arabic and responsive rules
- Every new component uses logical properties (`start`/`end`, `ms`/`me`, `ps`/`pe`), as now.
- In Arabic:
  - The hero collage and the timeline line mirror.
  - Arrows use the existing `FiArrowUpLeft` swap.
- Arabic headings use sentence weight 700 (900 is heavy in Arabic), with the existing 1.35 line-height.
- **Breakpoints checked in QA:** 360, 390, 768, 1024, 1440 px.

---

## 6. Delivery plan

Each phase gets its own branch off `main`, with before/after screenshots in both languages. Nothing is merged without your approval.

| Phase | Work | Files mainly touched |
|---|---|---|
| **D1: Foundations** | Text font; type, colour and spacing tokens; `Section`, `SectionHeading`, `Card`, `Tag`; navbar transparent → solid; orange CTA | `lib/fonts.ts`, `app/globals.css`, `components/ui/*`, `NavBar.tsx` |
| **D2: Hero + logos** | Split hero with project collage and trust row; compact logo strip | `HeroSection.tsx`, `ClientLogosSection.tsx`, `en.ts` / `ar.ts` |
| **D3: Work** | Featured 3 + uniform labelled grid; remove parallax and watermark | `LatestProjectsSection.tsx`, `worksData.ts` (adds `featured` and `summary` fields) |
| **D4: Services + Process** | Bento services with per-service WhatsApp link; horizontal timeline | `ScrollServicesSection.tsx` → `ServicesSection.tsx`, `ProcessSection.tsx` |
| **D5: About, FAQ, CTA, footer** | About layout, two-column FAQ, orange CTA band, full footer | `AboutSection.tsx`, `FaqSection.tsx`, `ContactSection.tsx` |
| **D6: QA** | Both languages at 5 widths, keyboard and screen-reader pass, contrast, reduced motion, page weight / LCP / CLS against today's numbers, README update | none (checks only) |

**Not changing:** URLs, SEO metadata, JSON-LD, the i18n setup, the contact channels, hosting, and dependencies (zero new npm packages).

**Performance budget:**
- Initial load stays at or under today's ~556 KB on mobile. The second font is offset by removing parallax JS work and loading fewer images above the fold.
- LCP < 2.5 s and CLS < 0.05.

---

## 7. What I need from you

**Before D1:**
1. ~~**Approve the direction**~~ (approved): "Editorial studio" refresh with an orange CTA band and a project-collage hero.
2. ~~**Text font**~~: decided, IBM Plex Sans Arabic.
3. ~~**Rename the service**~~: done in D2, "Salla & Zid Store Setup" / "إنشاء متاجر سلة وزد".

**During the work:**

4. **Featured 3 projects:** I suggest Zawaya Aljazeera, Bin Taleb and Wejha.
5. **One-line summaries for the featured projects:** I'll draft them, you correct the facts.
6. **Typical reply time** for the CTA band.
7. **Portrait photo** (optional but strongly recommended) and your **LinkedIn URL**.

**Also still pending:**

8. ~~Merge `phase-4` into `main`~~: done.

---

## Results

### D1: Foundations (branch `design-d1`)

- **Text font:** IBM Plex Sans Arabic (400/500/700) through `next/font/google`. It is self-hosted at build time, so the browser makes no requests to Google, and nothing was added to `package.json`.
  - One instance covers both languages: its CSS includes the Arabic subset via `unicode-range`.
  - Only the small Latin files are preloaded.
  - Two separate instances wouldn't help: Next merges the font CSS of both root layouts, so each page would still preload both subsets.
- **Display font:** Thmanyah Serif Display is now used only for `h1`–`h3`, the brand name and the stat numbers. The 400/500 weights were deleted because nothing uses them any more.
- **Font files:** moved from `lib/fonts.ts` to `lib/fonts/display.ts` and `lib/fonts/text.ts`.
- **Tokens:**
  - Colours: `ink`, `mist`, `line`.
  - Fonts: `font-display`; `font-sans` now points to Plex.
  - Type sizes: `text-display`, `text-heading`.
- **Components:** `Section`, `SectionHeading` + `Highlight`, `Card`, `Tag`, and the `accent` variant of `ButtonLink`. `Eyebrow` stays in the text font even when it is rendered as an `h2`.
  - The new components aren't used on the page yet. D2–D5 move the sections onto them.
- **Navbar:**
  - Now `fixed`, transparent over the hero and `ink/90` with blur after 16 px of scrolling. It's always solid while the mobile menu is open.
  - The "Let's Talk" CTA is the orange accent pill.
  - The hero has `pt-[var(--nav-h)]` so its content isn't hidden under the bar.
- **Font bytes preloaded per page:** 324 KB → **204 KB**, even with the second font added.
- **Checked:**
  - lint, `tsc` and the production build all pass
  - screenshots at 1440 px and 390 px in EN and AR
  - the navbar is transparent at the top and solid when scrolled, and is still 65 px tall
  - `p` renders in Plex and `h1` in Thmanyah

### D2: Hero and client logos (branch `design-d2`)

- **Hero** (`HeroSection.tsx`):
  - Dark `ink` background with a soft orange glow; the back-of-head photo is gone from the hero.
  - Text side:
    - label "Abdelrahman Hamid · Web Designer & Developer in Jeddah"
    - h1 "Websites and **Salla & Zid** stores that win customers in Saudi Arabia." with the platforms in orange
    - a new tagline
    - orange WhatsApp CTA + "View Work"
    - trust row: 30+ projects · 4+ years · BSc
  - Visual side: a collage of 3 real project screenshots (Zawaya, Bin Taleb, Wejha) in browser frames.
    - The images come from `worksData.ts` and use the same alt text as the gallery.
    - Positions use logical properties, so the collage mirrors in Arabic.
    - Only the first image is `priority`.
  - Layout: on desktop it fills the screen (capped at 980 px tall); on mobile and tablet it stacks, text first.
- **Copy (EN + AR):**
  - New hero keys: `title.before`, `title.highlight`, `title.after`, `trust`, `trustAria`. The old `hero.name` and `clients.eyebrow` keys were removed.
  - The Arabic is a draft for owner review.
- **Service rename:** "Salla Store Setup" → "Salla & Zid Store Setup" / "إنشاء متاجر سلة وزد", and the descriptions now mention Zid.
- **Client logos** (`ClientLogosSection.tsx`):
  - Compact strip under a small heading, "Trusted by businesses across Saudi Arabia" (in Arabic: "شركات وعلامات تجارية وثقت بي في أنحاء المملكة"). No cards.
  - The logo PNGs were trimmed to their content (they had large transparent margins).
  - Each logo's height is calculated so all logos have about the same visual area, capped at 56 px.
  - Logos show as 70% black silhouettes, which keeps the pale Rawaq logo visible, and turn full colour on hover.
  - Layout: 6 in a row on desktop, 3 × 2 on mobile.
- **Type scale:** `text-display` was tuned for a half-width hero column to `clamp(2.5rem, 4.5vw, 4.25rem)` with line-height 1.05.
- **Measured** (mobile, no cache, local production build):
  - English: 555 KB transferred (556 KB before D1/D2).
  - Arabic: 601 KB, because it also loads the Arabic subset of the text font.
  - CLS 0 on both.
- **Checked:**
  - lint, `tsc` and the build all pass
  - screenshots at 1440, 820 and 390 px in EN and AR

### D3: Work section (branch `design-d3`)

- **Featured projects (3 large cards):** Bean to Roast (Salla), Rawaq Al-Hikma (company) and Altanfeethiah (Zid).
  - I chose them so they don't repeat the three projects in the hero collage, and so they cover the three main offers.
  - Each card has a browser-framed screenshot, a platform chip, the title, a one-line summary and a "Visit live site" button.
  - The image side alternates on desktop; on mobile the cards stack.
  - Summaries are drafts that describe only what each live site shows, and need the owner's review.
- **"More projects" grid (the other 8):**
  - The filter tabs stay, with counts; tabs with no projects are hidden.
  - Columns: 4 on desktop (exactly 2 rows), 2 on tablet and mobile.
  - Each card shows the full 16:10 screenshot (no cropping), the title, the platform, and either an arrow (live site, whole card is a link) or a "Preview only" chip (no live link).
  - Filtering animates with framer-motion layout and respects reduced motion.
- **Removed:**
  - column parallax and the mobile x-drift
  - the scroll-driven heading animation
  - the `pb-48` gap
  - the giant "SELECTED WORK" watermark (`backgroundText` keys deleted)
  - the per-card size variants (`size` field removed from `worksData.ts`)
- **Data:** `Work` now has an optional `featured: true` with a required bilingual `summary`, and `featuredWorks` / `otherWorks` are exported.
- **Copy:**
  - Concrete intro: "Company websites, Salla and Zid stores and SaaS products…".
  - New keys: `moreTitle`, `visitSite`, `previewOnly` (EN + AR).
- **Components:** the section uses `Section` (mist) and `SectionHeading`, and `Tag` gained a `size` prop.
- **Height:**
  - Desktop: 2 675 px → 2 690 px (same height, with much more information).
  - Mobile: 2 040 px → 3 150 px, because of the featured summaries.
- **Checked:**
  - lint, `tsc` and the build all pass
  - screenshots at 1440 px and 390 px in EN and AR
  - every filter tab gives the right count and `aria-pressed` state

### D4: Services and Process (branch `design-d4`)

- **Services** (`ServicesSection.tsx` replaces `ScrollServicesSection.tsx`):
  - A static server component, so the IntersectionObserver JS is gone.
  - Heading "Everything you need to **launch and grow** online." with a concrete intro.
  - Grid: 3 columns on desktop, 2 on tablet, 1 on phones.
  - Each card has an icon, the title, the description, 3 "what's included" bullets, and an "Ask about this" WhatsApp link that pre-fills "I'm interested in your {service} service."
  - **Salla & Zid Store Setup** is the large dark card, spanning 2 columns.
  - A "Not sure which service you need?" card with a WhatsApp button fills the last row.
  - On phones the cards are compact: the icon sits beside the title, and the "What's included" label is screen-reader-only.
- **Copy:**
  - Each service now has an `id` (which picks its icon and the highlighted card) and an `included` list.
  - New keys: `title` (with highlight), `intro`, `includedLabel`, `askCta`, `askAria`, `askMessage`, `help`.
  - The bullets are drafts for owner review (EN + AR).
- **Process:**
  - Uses `Section` (mist) and `SectionHeading`.
  - Desktop: a 5-step horizontal timeline with numbered orange circles on a connecting line.
  - Mobile: a vertical timeline, with the line on the start side so it mirrors in Arabic.
  - Replaces the sticky heading and stacked cards.
- **Components:** `Card` gained a `mist` tone, and its mobile padding is now `p-5`.
- **Heights:**

| | Before | After |
|---|---|---|
| Services, desktop | 4 176 px | **1 900 px** |
| Services, mobile | 3 250 px | **2 595 px** |
| Process, desktop | 1 082 px | **766 px** |
| Process, mobile | 1 391 px | **1 110 px** |
| Whole page, desktop | 11 074 px | **8 471 px** |
| Whole page, mobile | 10 276 px | **10 390 px** (the Work section grew in D3) |

- **Checked:**
  - lint, `tsc` and the build all pass
  - screenshots at 1440, 820 and 390 px in EN and AR
  - all 7 per-service WhatsApp links decode to the right message in both languages

### D5: About, FAQ, final CTA and footer (branch `design-d5`)

- **About:**
  - Two columns: eyebrow, greeting and a location line on the start side; bio, mission and CTAs on the end side.
  - The 4 stats sit in a full-width row with a hairline divider, instead of 4 bordered boxes.
  - The big AH-logo placeholder is gone.
  - Setting `siteConfig.about.photo` shows the portrait under the heading; no other change is needed.
- **FAQ:**
  - Two columns on desktop: a sticky heading ("Questions clients often ask") with an intro and an "Ask on WhatsApp" button, beside the accordion.
  - The questions are white cards on mist, with orange +/× toggles and larger answer text.
- **Contact band (`#contact`):**
  - Full-width orange section (`Section tone="accent"`) with a black display headline, "Have a project in mind? Let's talk.", plus a short line, WhatsApp (solid black) and email (outline) buttons, and a faint decorative ring.
  - Replaces "Let's meet!" and the reused hero photo.
  - The "usually replies within …" line was **left out**, because the owner hasn't confirmed a reply time.
- **Footer** (`components/SiteFooter.tsx`):
  - Rendered by `RootDocument` after `<main>`, so it is a real `contentinfo` landmark.
  - Dark, 3 columns: brand + tagline; "Explore" links to every section including FAQ; contact details as visible text (formatted phone number in `<bdi dir="ltr">`, email, Instagram handle, and LinkedIn once set).
  - Bottom row: copyright and the language switch, kept clear of the floating WhatsApp button.
- **Copy:**
  - New `faq.eyebrow`, `faq.intro`, `faq.cta`, and a new `footer` group.
  - `contact.footerBrand`, `contact.copyright` and `contact.aria` moved into `footer`.
  - Arabic drafts for review.
- **`public/bg.jpg`** is now used only by the hidden `TestimonialSection`.
- **Final heights:**

| | Before the redesign | After D5 |
|---|---|---|
| Whole page, desktop | 11 074 px | **8 897 px** |
| Whole page, mobile | 10 276 px | **11 558 px** |

  - The page now has a full footer, two-column FAQ cards and the featured-project summaries.
  - Most of the mobile length is the Work section and the service cards; a mobile-only trim of those is a candidate for D6.
- **Measured** (mobile, no cache):
  - English: 555 KB.
  - Arabic: 628 KB, because the Arabic text-font files load on demand.
  - CLS 0 on both.
- **Checked:**
  - lint, `tsc` and the build all pass
  - screenshots at 1440 px and 390 px in EN and AR
  - every nav/footer anchor (`home`, `work`, `services`, `process`, `about`, `faq`, `contact`) exists exactly once
  - the footer sits outside `<main>`
  - unknown URLs still return a styled 404

### D6: QA and polish (branch `design-d6`)

**Fixes from QA**
- **Shorter phone layout:**
  - Below 640 px, Featured projects and Services became swipeable rows (`components/ui/mobileCarousel.ts`: CSS scroll-snap, no JS, works in RTL). The next card peeks in as a swipe hint.
  - The "Not sure which service?" card sits under the services row on phones.
  - The featured list fades in as one block, so off-screen slides are never left invisible.
- **Tablet:** featured projects use the side-by-side image/text layout from 768 px (was 1024 px).
- **Contrast:**
  - `accent-strong` changed from `#c84800` to **`#b84200`**. The old value was 4.3–4.4:1 on mist and on orange chips; the new one is ≥ 4.9:1 everywhere.
  - Filter counts changed from `black/40` to `black/55`.
  - The "What's included" label changed from `black/50` to `black/60`.
- **Sideways scrolling bug** (introduced by the carousels and caught here): the visually hidden `sr-only` labels are `position: absolute`. With no positioned ancestor inside the scroll row, they escaped its clipping and made the whole page 1 609 px wide on phones. Fixed by making the carousel list `relative`.

**Automated checks** (headless Chrome, production build, EN + AR)

| Check | Widths | Result |
|---|---|---|
| Horizontal overflow / sideways scroll | 360, 390, 768, 1024, 1440 | none |
| Text contrast (WCAG AA, every text node against its real background) | all 5 | 0 failures |
| Markup: one `h1`, no heading skips, unique ids, valid `aria-labelledby`, alt on every image, named links/buttons, `rel=noopener` on new tabs, `lang`/`dir` | all 5 | pass |
| Landmarks: 1 `main`, header `nav` + footer `nav`, footer outside `main` | all 5 | pass |
| Keyboard: Tab through the page, every stop has a focus outline and scrolls into view | 1440 EN, 390 AR | 56 / 50 stops, all pass |
| `prefers-reduced-motion: reduce` | 390 | no running animations, nothing left invisible (only the logos' intentional 70% opacity) |

**Final page heights**

| Width | Before the redesign | After D6 (EN / AR) |
|---|---|---|
| 1440 (desktop) | 11 074 | **8 897 / 8 721** |
| 1024 | n/a | 8 620 / 8 104 |
| 768 (tablet) | n/a | 10 683 / 10 474 |
| 390 (phone) | 10 276 | **9 086 / 8 496** |
| 360 | n/a | 9 410 / 8 651 |

**Page weight** (mobile, no cache)
- English: **562 KB** (556 KB before the redesign).
- Arabic: 634 KB, because the Arabic text-font files load on demand.
- CLS 0 on both.

**Still to check after deploying** (can't be done locally)
- Lighthouse on the Vercel URL
- a real iPhone (Safari) and Android phone, especially the swipe rows and the RTL layout
- WhatsApp and LinkedIn link previews

**Owner inputs still open**
- portrait photo and LinkedIn URL
- typical reply time (for the CTA band)
- review of the Arabic copy, project summaries and service bullets
- real testimonials
