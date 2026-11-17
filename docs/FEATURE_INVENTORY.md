# Feature Inventory

> What the site has, what is half-done, and what is missing. Status legend:
> ✅ Working · ⚠️ Partial / buggy · 💤 Built but disabled · ❌ Missing

Audit IDs (e.g. `BUG-01`) refer to [CURRENT_STATE_AUDIT.md](./CURRENT_STATE_AUDIT.md).

---

## 1. Existing features

| Feature | Status | Location | Notes |
|---|---|---|---|
| Sticky top navigation (desktop links + "Let's Talk" CTA) | ✅ / ⚠️ | [NavBar.tsx](../components/NavBar.tsx) | "Services" points to wrong section (BUG-05); stickiness may be affected by `overflow-x` (BUG-06) |
| Mobile menu toggle | ✅ / ⚠️ | [NavBar.tsx:39-72](../components/NavBar.tsx#L39-L72) | Works; lacks Escape/outside-click close and icon state (UX-09) |
| Hero with background image, name, tagline, 2 CTAs | ✅ | [HeroSection.tsx](../components/home/HeroSection.tsx) | CTAs work (anchor links). First name only (UX-08) |
| Load-in fade animations | ✅ | [globals.css:38-81](../app/globals.css#L38-L81) | Run on page load, not on scroll — below-the-fold ones finish before being seen |
| Scroll-driven services reel (6 services, active highlight, progress dots) | ⚠️ | [ScrollServicesSection.tsx](../components/home/ScrollServicesSection.tsx) | Core effect works; sticky label/dots likely don't stick (BUG-06/07); very long (UX-04) |
| Intro / positioning statement | ✅ | [IntroSection.tsx](../components/home/IntroSection.tsx) | Minimal; serves as "About" placeholder |
| Client logo wall (6 real logos, hover zoom) | ✅ | [MarqueeSection.tsx](../components/home/MarqueeSection.tsx) | Named "Marquee" but is a static grid |
| Portfolio gallery with parallax (desktop), masonry (tablet), staggered grid (mobile) | ⚠️ | [LatestProjectsSection.tsx](../components/home/LatestProjectsSection.tsx), [worksData.ts](../components/home/worksData.ts) | Visually strong; all links are `#` (BUG-04); mismatched title (CNT-01) |
| Approach cards (3) with floating decorative shapes | ✅ | [ApproachSection.tsx](../components/home/ApproachSection.tsx) | Carries `id="services"` (BUG-05) |
| FAQ accordion (native `<details>`) | ⚠️ | [FaqSection.tsx](../components/home/FaqSection.tsx) | Same answer for every question (BUG-09); Webflow question (BUG-10) |
| Contact CTA banner | ⚠️ | [ContactSection.tsx:8-29](../components/home/ContactSection.tsx#L8-L29) | Both buttons broken/dead (BUG-01, BUG-03) |
| Footer with social icons | ⚠️ | [ContactSection.tsx:31-53](../components/home/ContactSection.tsx#L31-L53) | Instagram & WhatsApp ✅; Email ❌ (BUG-02); X/LinkedIn commented out |
| Page metadata (title, description) | ⚠️ | [layout.tsx:18-21](../app/layout.tsx#L18-L21) | Bare minimum (SEO-01) |
| Self-hosted brand font | ✅ | [layout.tsx:6-16](../app/layout.tsx#L6-L16) | Could be lighter (PERF-02) |
| Optimised images via `next/image` | ✅ | All sections | Source files oversized (PERF-01) |
| Static prerendering | ✅ | build output | |
| Default 404 page | ✅ | Next.js built-in | Unbranded |

## 2. Built but disabled 💤

| Component | Location | Why it's off / what's needed |
|---|---|---|
| `TrustedBySection` (text brand names) | [TrustedBySection.tsx](../components/home/TrustedBySection.tsx) | Placeholder names ("NOVA Studio", "Orion Lab"…). Superseded by the real logo wall → **recommend delete** |
| `VisualBannerSection` ("Your business are in safe hands") | [VisualBannerSection.tsx](../components/home/VisualBannerSection.tsx) | Generic image, grammatical error ("are" → "is") → **recommend delete** or rewrite |
| `TestimonialSection` | [TestimonialSection.tsx](../components/home/TestimonialSection.tsx) | Fabricated testimonial. **Re-enable only with real client quotes** (Phase 3) |
| X (Twitter) & LinkedIn footer links | [ContactSection.tsx:35-40](../components/home/ContactSection.tsx#L35-L40) | Placeholder `your-username` URLs → need real handles or delete |
| Two extra portfolio items | [worksData.ts:43-58](../components/home/worksData.ts#L43-L58) | Placeholder images → delete |
| `latestProjects` data | [data.ts:3-7](../components/home/data.ts#L3-L7) | Unused → delete |
| Marquee CSS animation | [globals.css:50-132](../app/globals.css#L50-L132) | No component uses it → delete |

## 3. Missing features ❌

Grouped by the value they add. "Effort": S < ½ day · M ½–2 days · L > 2 days.

### Conversion & contact
| Feature | Why it matters | Effort |
|---|---|---|
| Working `mailto:` + prominent WhatsApp CTA with pre-filled message | Primary lead channels; currently broken / hidden | S |
| Booking link (Calendly / Cal.com) for "Discovery Call" | Removes friction for serious leads | S (needs your account URL) |
| Contact form (name, email, project type, budget, message) | Captures leads who won't email/WhatsApp; lets you qualify | M (needs email service decision — possible new dependency) |
| Floating WhatsApp button on mobile | Common, effective pattern in the Saudi market | S |

### Trust & personal brand
| Feature | Why it matters | Effort |
|---|---|---|
| Real About section (photo, bio, experience, tools, location) | It's a *personal* website — visitors want to know who they hire | M |
| Real testimonials | Strongest social proof after logos | S (needs quotes) |
| Process / "How we work" steps (Discover → Design → Build → Launch → Support) | Sets expectations; reduces uncertainty | S |
| Stats strip (years, projects, clients) | Quick credibility | S |

### Portfolio depth
| Feature | Why it matters | Effort |
|---|---|---|
| Live-site links on project cards | Immediate fix for dead `#` links | S |
| Case-study pages `/work/[slug]` (challenge, role, solution, results, gallery, tech) | Converts browsers into leads; adds indexable pages | L |
| Project filtering by category | Useful once there are 10+ projects | S |

### SEO & discoverability
| Feature | Why it matters | Effort |
|---|---|---|
| Full metadata (OG, Twitter, canonical, `metadataBase`) | Link previews on WhatsApp/LinkedIn | S |
| OG image, custom favicon / app icons | Brand recognition in tabs and shares | S |
| `sitemap.ts`, `robots.ts` | Search engine discovery | S |
| JSON-LD `Person` / `ProfessionalService` | Rich results, knowledge panel signals | S |
| Analytics (e.g. Vercel Analytics / GA4 / Plausible) | You sell analytics setup — your own site should demonstrate it | S (needs provider choice) |
| Branded 404 page | Polishes edge cases | S |

### Accessibility & quality
| Feature | Why it matters | Effort |
|---|---|---|
| Reduced-motion support | WCAG 2.3.3; vestibular comfort | S |
| Skip link, focus-visible styles, correct heading levels | Keyboard & screen-reader users | S |
| CI (lint + typecheck + build) | Prevents regressions | S |
| Security headers | Baseline hardening | S |

### Growth (optional, later)
| Feature | Why it matters | Effort |
|---|---|---|
| Arabic version with RTL (`/ar`) | Primary market is Arabic-speaking; font already supports it | L |
| Blog / insights | SEO long-tail, demonstrates expertise | L |
| Pricing / packages page | Pre-qualifies leads | M |
| Dark mode | Nice-to-have; not essential | M |
