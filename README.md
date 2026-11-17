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

## Where to edit things

| What | File |
|---|---|
| Name, email, WhatsApp, socials, site URL | `lib/siteConfig.ts` |
| Portfolio projects (title, category, image, live URL) | `components/home/worksData.ts` |
| Services and FAQ | `components/home/data.ts` |
| Client logos | `components/home/ClientLogosSection.tsx` |
| SEO metadata, JSON-LD | `app/layout.tsx` |
| Share image (1200×630) | `app/opengraph-image.tsx` |
| Colours, fonts, global styles | `app/globals.css` |

### Adding a project
1. Add a screenshot to `public/works/` (JPEG, ~1440–1600 px wide, ≤ 250 KB).
2. Add an entry to `works` in `components/home/worksData.ts` with a `group` (`company`, `store`, `saas` or `design`) for the filter tabs. Leave out `url` if there's no live site; the card won't be clickable.

## Project structure

```
app/                 Routes, layout, metadata files (icon, opengraph-image, robots, sitemap)
components/home/     Home page sections and their data
components/ui/       Shared UI (ButtonLink, Eyebrow)
lib/siteConfig.ts    Personal details and contact links
assets/fonts/        OTF fonts used only to render the share image (not served)
public/              Images and WOFF2 fonts served to visitors
docs/                Audit, roadmap and sprint notes
```

## Design tokens

Defined in `app/globals.css` and used as Tailwind utilities:

| Token | Use |
|---|---|
| `accent` (`#ff6b00`) | Brand orange: large text and decoration |
| `accent-strong` (`#c84800`) | Small orange text on light backgrounds (WCAG AA) |
| `accent-soft` (`#ff9a52`) | Small orange text on dark backgrounds |
| `--nav-h` | Sticky navbar height, used for sticky offsets and anchor scrolling |

## Deployment

Deployed on Vercel. The canonical URL comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. To use a custom domain explicitly, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) in the Vercel project settings.

## Notes for contributors

This project uses **Next.js 16**, which differs from older versions. Read the relevant guide in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
