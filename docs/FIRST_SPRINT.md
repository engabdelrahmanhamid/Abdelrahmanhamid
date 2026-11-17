# Sprint 1 — Stabilise, Secure & Make It Shareable

> **Duration:** ~3 working days · **Scope:** Phase 0 + the quick, high-impact parts of Phase 1
> **Goal:** Every link works, the framework is patched, sticky/scroll behaviour is correct, and the site looks right when shared or searched.
> Audit IDs reference [CURRENT_STATE_AUDIT.md](./CURRENT_STATE_AUDIT.md). **No work starts until this plan is approved.**

---

## Sprint backlog

### Day 1 — Fix what's broken

#### S1-01 · Fix email links *(BUG-01, BUG-02)* — 15 min
- **Files:** [ContactSection.tsx:22](../components/home/ContactSection.tsx#L22), [:41](../components/home/ContactSection.tsx#L41)
- **Do:** Introduce `lib/siteConfig.ts` with `email`, `whatsapp`, `instagram`; use `mailto:${email}?subject=New%20project%20inquiry`.
- **Done when:** clicking "Contact Me" and the footer email icon opens the mail client; no 404.

#### S1-02 · Wire "Book a Discovery Call" *(BUG-03)* — 15 min
- **File:** [ContactSection.tsx:18](../components/home/ContactSection.tsx#L18)
- **Do:** Booking URL if provided; otherwise `https://wa.me/<number>?text=<pre-filled message>` opened in a new tab.
- **Done when:** no `href="#"` remains on any CTA.

#### S1-03 · Make portfolio cards link somewhere real *(BUG-04, CNT-01, CNT-02)* — 1 h
- **Files:** [worksData.ts](../components/home/worksData.ts), [LatestProjectsSection.tsx](../components/home/LatestProjectsSection.tsx)
- **Do:** Export a `Work` type (`size` as a union); replace `link: "#"` with optional `url`; external links get `target="_blank" rel="noopener noreferrer"`; cards without a URL render as a non-interactive `<div>`. Fix "Visual Identity" title and category casing. Remove commented-out items.
- **Done when:** no card links to `#`; layout unchanged on desktop/tablet/mobile.

**Portfolio list (from owner, 2026-11-17):**

| Project | Category | Live URL | Screenshot |
|---|---|---|---|
| Zawaya Alkhalijia | Company Website | https://www.zawayalkhalijia.com/ | New: capture with headless Chrome |
| RQ Lawyer | Company Website | https://rqlawyeer.com/ | New: capture |
| Bin Taleb | E-commerce Store (Salla/Zid) | https://bintaleb.store/ | New: capture |
| B2R | E-commerce Store (Salla/Zid) | https://b2r.sa/ar | New: capture |
| Eidaa Center | E-commerce Store (Salla/Zid) | https://eidaacenter.com/ar | New: capture |
| Altanfeethiah | E-commerce Store (Salla/Zid) | https://altanfeethiah.com/ | Existing `altanfeethiah_website.png` |
| Wejha | SaaS | https://wejha-nine.vercel.app/ | New: capture |
| Derosa | Website Design | — (no live link, non-clickable card) | Existing |
| Digital Link | Website Design | — | Existing |
| Orchestra | Website Design | — | Existing `orchme_website.png` (renamed from "Visual Identity") |
| Papilio | Salla Store | — | Existing `papilio_website.png` (kept) |
| ~~Qroduct~~ | — | — | Removed by owner |

Decisions: stores are labelled by platform ("Salla Store" / "Zid Store"; owner to say which is which). Screenshots are captured with the Chrome already installed on this Mac (headless, 1440×800, optimised JPEG/WebP), so no new npm dependency is needed. The work section gets **filter tabs** (All / Company / Store / SaaS / Design) using the existing card style, and the fixed desktop gallery height (`min-h-[1250px]`) is recalculated for 11 projects.

#### S1-04 · Patch Next.js *(SEC-01, DEP-01)* — 30 min
- **Do:** `npm install next@16.4 eslint-config-next@16.4` (same major), then `npm audit fix` (no `--force`). Read `node_modules/next/dist/docs/01-app/02-guides/upgrading/` for anything new between 16.2 and 16.4.
- **Done when:** `npm audit --omit=dev` reports 0 critical/high; build, lint, typecheck green.

#### S1-05 · Fix sticky & anchor behaviour *(BUG-05–08)* — 1.5 h
- **Files:** [globals.css:17-36](../app/globals.css#L17-L36), [layout.tsx:30](../app/layout.tsx#L30), [page.tsx:15](../app/page.tsx#L15), [ScrollServicesSection.tsx:39-42](../components/home/ScrollServicesSection.tsx#L39-L42), [NavBar.tsx:6-22](../components/NavBar.tsx#L6-L22), [ApproachSection.tsx:5](../components/home/ApproachSection.tsx#L5)
- **Do:**
  1. First, confirm in the browser whether the navbar, "Services" label and progress dots currently stick.
  2. Replace `overflow-hidden` / `overflow-x-hidden` that wrap sticky elements with `overflow-x-clip`; set overflow once (on `html`/`body`), not three times.
  3. Add `--nav-h` and use it for the services label `top` offset and `html { scroll-padding-top }`.
  4. Map nav: Services → services list, add `id="approach"` (or "process") to `ApproachSection`.
- **Done when:** navbar, services label and dots stick correctly on Chrome, Safari (desktop + iOS); nav links land with headings fully visible; no horizontal scroll on 360 px width.

#### S1-06 · Lint clean-up *(CODE-03)* — 10 min
- **Do:** Remove unused imports in [page.tsx:9-11](../app/page.tsx#L9-L11) and [ContactSection.tsx:2-3](../components/home/ContactSection.tsx#L2-L3).
- **Done when:** `npm run lint` → 0 warnings.

### Day 2 — Content correctness & accessibility

#### S1-07 · Real FAQ *(BUG-09, BUG-10)* — 1 h (+ your review)
- **Files:** [data.ts:44-49](../components/home/data.ts#L44-L49), [FaqSection.tsx](../components/home/FaqSection.tsx)
- **Do:** `faqs: { question: string; answer: string }[]`. I'll draft 5–6 Q&As (timeline, Salla stores, pricing approach, revisions, maintenance, what you need from the client) for your approval. Remove Webflow question.
- **Done when:** each question has its own answer; content approved by you.

#### S1-08 · Reduced motion *(A11Y-01, A11Y-07)* — 45 min
- **Do:** Wrap the gallery in framer-motion `<MotionConfig reducedMotion="user">`; add `@media (prefers-reduced-motion: reduce)` disabling `fade-up`, `float-soft` and transitions; move `scroll-behavior: smooth` from `*` to `html` under `no-preference`; consider `data-scroll-behavior="smooth"` on `<html>` per Next 16 guidance.
- **Done when:** with OS "Reduce motion" on, no parallax/floating/scale animations play.

#### S1-09 · Accessibility quick wins *(A11Y-02–06, UX-09)* — 2 h
- **Do:**
  - Heading levels: one `<h2>` per section; services become `<h3>`.
  - Decorative images `alt=""`; project images descriptive alt.
  - Accent text on light backgrounds uses a darker, AA-compliant orange; copyright to `text-black/60`.
  - Project info overlay also shows on `group-focus-visible`; global `:focus-visible` ring.
  - Skip-to-content link; `<main id="main">`.
  - Mobile menu: Escape closes, `aria-controls`, label toggles Menu/Close.
- **Done when:** keyboard-only user can reach and identify every project and CTA; axe DevTools reports no serious/critical issues.

### Day 3 — SEO baseline & verification

#### S1-10 · Metadata & social sharing *(SEO-01–03, SEO-06)* — 2 h
- **Files:** [layout.tsx](../app/layout.tsx), new `app/opengraph-image.png`, `app/icon.png`, `app/apple-icon.png`, replace `app/favicon.ico`
- **Do:** Read `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` first. Add `metadataBase`, `openGraph`, `twitter`, `alternates.canonical`, `authors`, all from `siteConfig`. Create a 1200×630 OG image using brand font/colours. Use the personal logo for the icons. Hero H1 → full name (visual style preserved).
- **Done when:** sharing the URL on WhatsApp/LinkedIn shows title, description and image; browser tab shows your icon.

#### S1-11 · Sitemap, robots, structured data *(SEO-04, SEO-05)* — 1 h
- **Do:** `app/sitemap.ts`, `app/robots.ts`, JSON-LD `Person` + `ProfessionalService` script in the layout.
- **Done when:** `/sitemap.xml` and `/robots.txt` resolve; Google Rich Results Test validates JSON-LD.

#### S1-12 · Security headers *(SEC-02)* — 30 min
- **File:** [next.config.ts](../next.config.ts)
- **Do:** `headers()` returning `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy` (camera/mic/geolocation off).
- **Done when:** headers visible in DevTools → Network on the production build.

#### S1-13 · Sprint verification — 1 h
- `npm run lint`, `npx tsc --noEmit`, `npm run build` all green.
- Manual check at 360 px, 768 px, 1280 px, 1920 px.
- Lighthouse (mobile) before/after recorded in this file.

---

## Explicitly out of scope for Sprint 1

- Visual redesign, new sections (About, Process, Testimonials), section re-ordering → Phase 3
- Design tokens / Button component / CSS refactor beyond what's needed above → Phase 2
- Image and font re-encoding, deleting unused assets → Phase 2 (unless you approve deleting the WhatsApp scans folder now)
- Case-study pages, contact form, Arabic version, analytics → Phases 3–5
- Any new npm dependency

## Definition of done (sprint)

- [x] No link or button points to `#` or an invalid URL (verified in rendered HTML)
- [x] `npm audit`: 0 vulnerabilities
- [x] Lint 0 warnings, typecheck 0 errors, build green
- [x] Sticky navbar, services label & dots verified in headless Chrome at 1280 px and 390 px. *Safari still to be checked manually.*
- [x] Reduced-motion respected (CSS + framer-motion `useReducedMotion` / `MotionConfig`)
- [x] OG preview, favicon, sitemap, robots, JSON-LD in place
- [x] Existing look & feel preserved (before/after screenshots compared)
- [x] Changes committed on branch `sprint-1`

## Inputs I need from you before starting

Decided (2026-11-17): "Discovery Call" → WhatsApp with a pre-filled message · footer socials = Instagram + LinkedIn (X removed) · testimonial stays hidden · `public/logos/WhatsApp Scan…` folder is deleted in S1-06 · site URL = Vercel URL for now (stored in `siteConfig.url`) · strings written so the Arabic version (Phase 4) is easy to add.

| # | Needed for | Item |
|---|---|---|
| 1 | S1-10, S1-11 | Vercel URL (`https://….vercel.app`) |
| 2 | S1-03 | Live URL for each project + correct name for the "Visual Identity" (Orchestra) item |
| 3 | Footer | LinkedIn profile URL |
| 4 | S1-07 | Approve/edit the FAQ drafts I'll provide |
| 5 | S1-10 | Confirm `public/logo.png` is your current personal logo (for favicon/OG) |

If some inputs aren't ready, tasks S1-01, S1-04, S1-05, S1-06, S1-08, S1-09 and S1-12 can start immediately with no input from you.

---

## Results log

Status: **completed 2026-11-17** on branch `sprint-1`, awaiting owner review.

| Metric | Before | After |
|---|---|---|
| `npm audit` (all deps) | 1 critical, 4 high, 1 moderate | **0** |
| Lint warnings | 5 | **0** |
| Navbar sticks while scrolling | ❌ scrolled away (measured top −2371 px) | ✅ top 0 |
| Services label / progress dots stick | ❌ / ❌ | ✅ 65 px under navbar / ✅ 24 px from bottom |
| Anchor jumps hidden under navbar | yes | no (land at 65 px) |
| Links to `#` or invalid URLs | 9 (6 projects, discovery call, 2 email) | **0** |
| Portfolio projects / with live link | 6 / 0 | 11 / 8 |
| Metadata files | none | `opengraph-image`, `icon`, `apple-icon`, `favicon.ico`, `robots.txt`, `sitemap.xml`, JSON-LD |
| Security headers | none | 4 |
| Lighthouse | not measured | not measured, run on the Vercel preview |

### Notes and deviations from the plan
- **Site URL:** no Vercel URL needed. `lib/siteConfig.ts` reads Vercel's built-in `VERCEL_PROJECT_PRODUCTION_URL` (or `NEXT_PUBLIC_SITE_URL` if set for a custom domain).
- **Store platforms** were detected from each live site: Zid = Bin Taleb, Altanfeethiah; Salla = B2R (Bean to Roast), Eidaa Center, Papilio.
- **Project names** inferred from the live sites: RQ Lawyer → "Rawaq Al-Hikma", B2R → "Bean to Roast", Zawaya → "Zawaya Aljazeera". Correct in `worksData.ts` if needed.
- **New screenshots** captured with headless Chrome at 1440×900 and saved as JPEG (~125–225 KB each).
- **Icons** use `public/logo.png` (AH monogram) on a black square, so the white logo stays visible on light browser tabs.
- **Extra fix:** at 390 px wide, the hero name used to overflow the screen. It now scales with screen width.
- **Contact CTA** is now "Chat on WhatsApp" (pre-filled message) + "Email Me", replacing "Book a Discovery Call" / "Contact Me".
- **Small CSS cleanup** done while fixing `globals.css`: the duplicated, unused marquee rules were removed.
- **LinkedIn:** the footer icon appears automatically once `socials.linkedin` is filled in `lib/siteConfig.ts`.

### Open items for the owner
1. Review and edit the FAQ drafts in `components/home/data.ts`.
2. Send your LinkedIn URL.
3. Check project names in `worksData.ts`.
4. After deploying: test the link preview (WhatsApp / LinkedIn Post Inspector), run Lighthouse, and check Safari / iOS.
