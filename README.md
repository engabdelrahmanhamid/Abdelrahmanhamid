# Abdelrahman Hamid — Portfolio

Personal website of Abdelrahman Hamid, web designer & developer (business websites, Salla & Zid stores, UI/UX, landing pages, SEO).

**Stack:** Next.js 16 (App Router, fully static) · React 19 · TypeScript · Tailwind CSS v4 · framer-motion · react-icons

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |

CI (`.github/workflows/ci.yml`) runs lint, type-check and build on every push to `main` and on pull requests.

## Languages

The site is bilingual: **English at `/`** and **Arabic (right-to-left) at `/ar`**. Each language has its own root layout (`app/(en)/layout.tsx`, `app/(ar)/layout.tsx`), sharing `components/RootDocument.tsx`, so every page gets the correct `<html lang dir>`. Pages are fully static.

All visible text lives in two dictionaries:

- `lib/i18n/en.ts`: English
- `lib/i18n/ar.ts`: Arabic (TypeScript enforces the same keys as English)

Use logical Tailwind classes (`start-*`, `end-*`, `ms-*`, `pe-*`, `inset-x-*`) instead of `left`/`right` so layouts mirror automatically in Arabic. `globals.css` resets letter-spacing and loosens heading line-height for RTL, because tight tracking breaks Arabic letter joins.

## Where to edit things

| What | File |
|---|---|
| Any text, in either language | `lib/i18n/en.ts`, `lib/i18n/ar.ts` |
| Email, WhatsApp number, socials, site URL, About photo | `lib/siteConfig.ts` |
| Portfolio projects (titles in both languages, category, image, live URL) | `components/home/worksData.ts` |
| Client logos | `components/home/ClientLogosSection.tsx` |
| Page section order | `components/home/HomePage.tsx` |
| Footer (links, contact details, language switch) | `components/SiteFooter.tsx` |
| SEO metadata and hreflang | `lib/i18n/metadata.ts` |
| Structured data (JSON-LD) | `components/RootDocument.tsx` |
| Share image (1200×630) | `lib/og.tsx` |
| 404 page | `app/global-not-found.tsx` |
| Colours, fonts, global styles | `app/globals.css`, `lib/fonts.ts` (Alexandria) |
| Loading intro | `components/IntroScreen.tsx` + "Loading intro" in `app/globals.css` |

### Adding a project
1. Add a screenshot to `public/works/` (JPEG, ~1440–1600 px wide, ≤ 250 KB).
2. Add an entry to `works` in `components/home/worksData.ts` with an English and Arabic `title`, a `category` (`company`, `salla`, `zid`, `saas` or `design`) and a `group` for the filter tabs. Leave out `url` if there's no live site; the card won't be clickable.

## Project structure

```
app/(en)/            English root layout + page (/)
app/(ar)/            Arabic root layout + page (/ar)
app/                 Shared metadata files (icons, robots, sitemap), global 404
components/home/     Home page sections; HomePage.tsx composes them
components/ui/       Shared UI (ButtonLink, Eyebrow)
lib/i18n/            Dictionaries (en, ar), locale config, metadata builder
lib/siteConfig.ts    Personal details and contact links
assets/fonts/        OTF fonts used only to render the share image (not served)
public/              Images served to visitors
docs/                Audit, roadmap and sprint notes
```

## Design system

Tokens are defined in `app/globals.css` and used as Tailwind utilities.

**Fonts**

| Utility | Font | Use |
|---|---|---|
| `font-sans` (default) | Alexandria, variable 100–900 (`lib/fonts.ts`) | Body text and UI, both languages |
| `font-display` | Alexandria (same font, separate token) | Headings (`h1`–`h3` get it automatically), brand name, big numbers |

**Colours**

| Token | Use |
|---|---|
| `ink` (`#0a0a0a`) | Text, dark sections |
| `mist` (`#f5f5f4`) | Alternate section background |
| `line` (black 10%) | Borders and dividers |
| `accent` (`#ff6b00`) | Brand orange: decoration, CTA buttons and bands (always with black text) |
| `accent-strong` (`#b84200`) | Orange text on light backgrounds (WCAG AA: ≥4.9:1 on white, mist and orange chips) |
| `accent-soft` (`#ff9a52`) | Small orange text on dark backgrounds |

**Type scale:** `text-display` (hero heading) and `text-heading` (section headings) are fluid sizes with their own line height and tracking.

**Layout:** `--nav-h` is the fixed navbar height, used for sticky offsets, anchor scrolling and the hero's top padding.

**Shared components** (`components/ui/`):
- `Section`: container, gutters and vertical rhythm. Tones: `paper`, `mist`, `ink`, `accent`.
- `SectionHeading` + `Highlight`: eyebrow, heading and intro, with an orange emphasis word.
- `Card`, `Tag`, `ButtonLink` (variants `solid`, `outline`, `accent`) and `Eyebrow`.
- `mobileCarousel`: class names that turn a list into a swipeable row on phones (CSS scroll-snap, no JS). Used by Featured projects and Services.

## Deployment

Deployed on Vercel. The canonical URL comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. To use a custom domain explicitly, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) in the Vercel project settings.

## Notes for contributors

This project uses **Next.js 16**, which differs from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
