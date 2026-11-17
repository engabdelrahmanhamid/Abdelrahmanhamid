# Improvement Roadmap

> A phased plan that fixes what's broken first, then strengthens foundations, then grows the site.
> Audit IDs reference [CURRENT_STATE_AUDIT.md](./CURRENT_STATE_AUDIT.md). Nothing here is implemented until approved.

---

## Guiding principles

1. **Fix before you add.** Broken CTAs cost leads today; new features don't help if visitors can't contact you.
2. **Preserve the visual identity.** The typography, accent colour, motion style and section rhythm are the site's strength. Changes refine; they don't redesign.
3. **No rewrites, minimal dependencies.** Everything in Phases 0–3 uses what's already installed (Next.js, Tailwind, framer-motion, react-icons). New dependencies are flagged explicitly and only proposed where they clearly pay off.
4. **Follow Next.js 16 conventions** (file-based metadata, `next/image` 16 defaults, Server Components by default) — read `node_modules/next/dist/docs/` before each change.
5. **Every phase ends shippable.** Each phase can be deployed on its own.

---

## Prioritisation matrix

| Priority | Item | Impact | Effort | Audit refs |
|---|---|---|---|---|
| **P0** | Fix email links, dead CTAs, project `#` links | 🔴 Very high | S | BUG-01–04 |
| **P0** | Upgrade Next.js to patched 16.4.x | 🔴 Very high | S | SEC-01 |
| **P1** | Fix sticky/overflow behaviour & nav anchors | High | S | BUG-05–08 |
| **P1** | Real FAQ answers | High | S | BUG-09–10 |
| **P1** | SEO baseline (metadata, OG, favicon, sitemap, robots, JSON-LD) | High | S–M | SEO-01–05 |
| **P1** | Reduced-motion + a11y basics | High | S | A11Y-01–07 |
| **P2** | Design tokens (accent, button component), CSS cleanup | Medium | S–M | UX-05–06, CODE-01–02 |
| **P2** | Asset optimisation (screenshots, fonts, unused files) | Medium | S | PERF-01–05 |
| **P2** | About section, WhatsApp-first CTAs, process section | High | M | UX-01–03 |
| **P2** | Services reel length / section order | Medium | S | UX-04 |
| **P3** | Case-study pages `/work/[slug]` | High | L | SEO-07, CNT-03 |
| **P3** | Real testimonials, analytics | Medium | S | SEC-05 |
| **P4** | Contact form, Arabic/RTL, blog, pricing | Medium–High | L | SEO-08 |

---

## Phase 0 — Stabilise & secure *(≈1 day)*

**Goal:** Nothing on the site is broken, and the framework is patched.

- Replace contact `href`s with `mailto:`; wire "Book a Discovery Call" to a real booking URL or pre-filled WhatsApp link (BUG-01–03).
- Give portfolio items a real `url`; open live sites in a new tab; render non-link cards when no URL (BUG-04).
- Upgrade `next` and `eslint-config-next` to `16.4.x`; `npm audit fix` for transitive issues; verify build (SEC-01).
- Fix `overflow` → `overflow-x-clip` so sticky elements work; offset services label below navbar; add `scroll-padding-top` (BUG-06–08).
- Fix nav anchor mapping (BUG-05).
- Remove lint warnings (CODE-03).

**Exit criteria:** every link and button on the page goes somewhere valid; `npm audit` shows no critical/high in production deps; lint 0 warnings; build green.

---

## Phase 1 — Foundations: content correctness, a11y, SEO baseline *(≈2–3 days)*

**Goal:** The site is correct, accessible, and presentable when shared or searched.

**Content**
- FAQ data → `{ question, answer }[]`; replace the Webflow question; write real answers (BUG-09–10).
- Fix portfolio labels/titles (CNT-01–02); dynamic copyright year (CNT-04).
- Create `siteConfig.ts` (name, role, URL, email, WhatsApp, socials) used by contact, footer, metadata and JSON-LD (CODE-07).

**SEO** (Next 16 file conventions)
- Full `metadata` in `layout.tsx`: `metadataBase`, `openGraph`, `twitter`, `alternates.canonical`, `authors` (SEO-01).
- `app/opengraph-image.png`, `app/icon.png`, `app/apple-icon.png`; replace default `favicon.ico` (SEO-02–03).
- `app/sitemap.ts`, `app/robots.ts` (SEO-04).
- JSON-LD `Person` + `ProfessionalService` (SEO-05).
- Full name + role in H1 (SEO-06/UX-08).

**Accessibility**
- `MotionConfig reducedMotion="user"` + CSS reduced-motion block; move `scroll-behavior` to `html` under `no-preference` (A11Y-01, A11Y-07).
- Normalise heading levels (A11Y-02); contrast fixes (A11Y-03); focus-visible reveal for project info (A11Y-04); decorative `alt=""` (A11Y-05); skip link + focus styles (A11Y-06).
- Mobile menu: Escape to close, `aria-controls`, open/close label (UX-09).

**Security**
- Security headers in `next.config.ts` (SEC-02).

**Exit criteria:** Lighthouse Accessibility ≥ 95 and SEO ≥ 95; link preview shows image/title on WhatsApp & LinkedIn; keyboard-only walkthrough possible.

---

## Phase 2 — Design system & performance cleanup *(≈2 days)*

**Goal:** Consistent visuals and a lean, maintainable codebase.

- Add `--color-accent`, `--color-accent-strong` (text-safe), `--nav-h` to `@theme`; replace all 5 accent variants (UX-05).
- Shared `Button` (primary / secondary / ghost) and `SectionHeading` (eyebrow + title) components (UX-06).
- Clean `globals.css`: remove duplicate/unused marquee rules, redundant `html/body/main` styles, use tokens (CODE-01–02).
- Rename `MarqueeSection` → `ClientLogosSection`, `WorksSection` export → `LatestProjectsSection`; shared `Work` type (CODE-04, CODE-06).
- Delete dead code: unused sections with placeholder content, `latestProjects`, commented-out works (CODE-05).
- Optimise assets with built-in macOS `sips` or any image editor (no new npm deps): screenshots ≤ 2000 px WebP/JPEG, `bg.png` → JPEG/WebP, fonts → WOFF2 and drop Light weight; delete unused public files incl. WhatsApp scans (PERF-01–05).
- Soften mobile horizontal parallax (RWD-01), raise min font size (RWD-03).
- Project-specific README (CODE-08); GitHub Action for lint + typecheck + build (CODE-09).

**Exit criteria:** single source for colours/buttons; `public/` < 5 MB; Lighthouse Performance ≥ 90 mobile.

---

### Phase 2 results (completed 2026-11-17, branch `phase-2`)

| Metric (headless Chrome, no cache) | Before | After |
|---|---|---|
| Initial page load, mobile | 750 KB | **556 KB** (−26%) |
| Fonts downloaded | 513 KB (5 OTF, incl. unused Light) | **319 KB** (4 WOFF2) |
| `public/` folder size | ~24 MB | **2.4 MB** |
| Accent colour definitions | 5 different values | 3 tokens (`accent`, `accent-strong`, `accent-soft`) |
| Button styles | 4 ad-hoc variants | 1 `ButtonLink` component (solid / outline, sm / md) |
| CI | none | GitHub Actions: lint + typecheck + build |

Done: design tokens · `ButtonLink` and `Eyebrow` components · `MarqueeSection` → `ClientLogosSection` · deleted `TrustedBySection`, `VisualBannerSection` and unused public files · screenshots and hero photo → JPEG (≤1600 px) · fonts → WOFF2 (Arabic glyphs kept for Phase 4), OTFs for the share image moved to non-public `assets/fonts/` · softened mobile parallax · project README · CI workflow.

Found and fixed along the way: two client logos had swapped labels ("Salsala" pointed at the Digital Link logo, and "Digital Link" at the **Salasa** logo). Files are now named after their content, and the Salasa logo was cropped so it isn't tiny.

Not done / notes: Lighthouse couldn't run here (downloading it was blocked by permissions), so run it on the Vercel preview. Rawaq's gold logo is faint on white; a darker or filled version would read better.

## Phase 3 — Content & conversion *(≈3–4 days, depends on your content)*

**Goal:** The site sells *you*, not just services.

- **About section:** photo, short bio, experience, tools/stack, location, languages (UX-01).
- **WhatsApp-first CTAs:** "Chat on WhatsApp" with pre-filled message in Hero and Contact; floating button on mobile (UX-02).
- **Clarify sections:** Services = *what*; Approach → *Process* (4–5 steps) (UX-03).
- **Rebalance page flow:** shorten service reel items (≈60–70vh) and/or move work + logos earlier. Proposed order: Hero → Logos → Work → Services → Process → About → Testimonials → FAQ → Contact (UX-04).
- **Testimonials:** re-enable `TestimonialSection` only with real, approved quotes (SEC-05).
- **Analytics:** add a privacy-friendly provider (decision needed — may add a dependency).
- Personal/brand hero imagery instead of the generic `bg.png` (UX-07).

**Exit criteria:** a first-time visitor can answer "who is he, what does he do, what has he built, how do I contact him" within one scroll on mobile.

---

### Phase 3 results (completed 2026-11-17, branch `phase-3`)

- **About section** (`AboutSection.tsx`, replaces `IntroSection`): bio from owner input (Jeddah, 4 years in software, BSc Computer Science, 30+ projects, clients across Saudi Arabia), 4 stat cards, and WhatsApp + "See my work" CTAs. The photo slot shows the AH logo until `siteConfig.about.photo` is set; that placeholder is hidden on mobile.
- **Process section** (`ProcessSection.tsx`, replaces `ApproachSection`): Discover → Design → Build → Launch → Support, with a sticky heading on desktop. Added "Process" to the nav.
- **WhatsApp-first:** hero "Start a Project" opens WhatsApp. A floating WhatsApp button appears on every screen size.
- **New page order:** Hero → Logos → Work → Services → Process → About → FAQ → Contact (proof before pitch).
- **Shorter services reel:** each panel is 75vh on desktop (was 100vh) and 62svh on mobile (was 78svh).
- `ButtonLink` gained `surface="light"` for buttons on light backgrounds.
- Removed decorative floating shapes that overlapped text, and their unused CSS.

Still open: owner portrait (add to `/public` and set `siteConfig.about.photo`) and real testimonials.

### Phase 4 results: Arabic version (completed 2026-11-17, branch `phase-4`)

- **Routing:** English stays at `/` (no redirect, existing links and SEO kept) and Arabic is at `/ar`, via two route-group root layouts sharing `RootDocument`. Both pages are fully static with no proxy.
- **Content:** every string moved into `lib/i18n/en.ts` / `ar.ts`; the `Dictionary` type forces Arabic to match English key for key. Project titles are bilingual in `worksData.ts`. The Arabic copy is a draft for owner review.
- **RTL:** `<html lang="ar" dir="rtl">`. Positioning switched to logical classes (`start`/`end`). The project-card arrow mirrors. Letter-spacing is reset and heading line-height loosened for Arabic. Stat values use `<bdi>`.
- **Language switch** in the navbar (both desktop and mobile).
- **WhatsApp and email** messages are pre-filled in the visitor's language.
- **SEO:** per-language title/description, canonical, `hreflang` (en, ar, x-default), `og:locale` + alternate, and a sitemap with language alternates. JSON-LD per language.
- **Share image:** each language has its own Open Graph route. It stays English for both, because the image renderer can't join Arabic letters correctly.
- **404:** bilingual branded page via `app/global-not-found.tsx` (experimental flag `globalNotFound`, the documented approach for apps with several root layouts).

Note: the old Case-studies phase below is now optional (Phase 5).

## Phase 4 — Case studies *(≈4–5 days + content)*

**Goal:** Deep, indexable proof of work.

- Extend `worksData.ts` with `slug`, `summary`, `client`, `services`, `year`, `role`, `challenge`, `solution`, `results`, `gallery[]`, `liveUrl`, `tech[]`.
- `app/work/[slug]/page.tsx` with `generateStaticParams` + `generateMetadata` (statically generated, check Next 16 docs for async `params`).
- Per-project `opengraph-image`; add to sitemap.
- Cards on the home page link to case studies; "Visit live site" inside each.
- Optional `/work` index with category filter.

**Exit criteria:** every project has a page with unique title/description; all pages statically generated.

---

## Phase 5 — Growth (optional, pick per business need)

| Initiative | Notes | New deps? |
|---|---|---|
| Contact form via Server Action | Needs an email provider (e.g. Resend) + spam protection | Yes — decision required |
| Arabic version + RTL | Next 16 i18n routing (`app/[lang]/`), dictionaries, `dir="rtl"`, `hreflang`. Thmanyah font already Arabic-capable | No (manual dictionaries) |
| Blog / insights (MDX) | Long-tail SEO for "Salla store", "website design Riyadh", etc. | Likely `@next/mdx` |
| Packages / pricing page | Pre-qualify leads | No |
| Branded 404 | Small polish | No |

---

## Owner decisions (2026-11-17)

| Topic | Decision | Effect on the plan |
|---|---|---|
| Main goal | **Get client leads** | Conversion work (CTAs, WhatsApp, About, proof) is prioritised over extras |
| Language | **English + Arabic** | Arabic/RTL moves from optional Phase 5 to committed **Phase 4**. Build Phases 1–3 so copy is easy to translate (strings in data files, logical CSS properties like `ps-`/`me-` instead of `pl-`/`mr-`) |
| Contact channels | **WhatsApp + Email** | No contact form, no booking tool. "Book a Discovery Call" becomes a WhatsApp CTA with a pre-filled message |
| Design | **Moderate refresh** | Keep the identity; add About and Process sections and re-order the page (Phase 3) |
| Portfolio | **Live links first** | Cards link to live sites in Sprint 1. Case studies stay optional for later |
| Socials | **Instagram + LinkedIn** | Remove X; add LinkedIn |
| Hosting | **Vercel** | Use Vercel Web Analytics for analytics (small first-party dependency, approval needed in Phase 3) |
| Domain | **Vercel URL for now** | Kept in one `siteConfig.url` setting so it's easy to switch to a custom domain later |
| Testimonials | **Keep hidden** until real quotes exist | Never ship placeholder quotes |
| FAQ | **Claude drafts, owner approves** | — |
| `WhatsApp Scan…` folder | **Delete** | Done in Sprint 1 |

### Revised phase order
0. Stabilise & secure → 1. Foundations (content, a11y, SEO) → 2. Design system & performance → 3. Content & conversion (About with photo, Process, WhatsApp-first, re-order) → **4. Arabic version (`/ar`, RTL, hreflang)** → 5. Optional: case studies, blog, pricing, testimonials when available.

### Still needed from you
| # | Item | Needed for |
|---|---|---|
| 1 | Vercel URL (e.g. `https://xxx.vercel.app`) | Sprint 1 — metadata, sitemap |
| 2 | Live URLs for the 6 projects + correct name for the "Visual Identity" (Orchestra) item | Sprint 1 |
| 3 | LinkedIn profile URL | Sprint 1 |
| 4 | Is `public/logo.png` your current logo? | Sprint 1 — favicon, OG image |
| 5 | Personal photo file + short bio points | Phase 3 |
