/**
 * Single source of truth for personal details, contact channels and the public URL.
 * Used by the contact section, footer, metadata, sitemap, robots and JSON-LD.
 */

function resolveSiteUrl() {
  // 1. Explicit override (e.g. a custom domain): set NEXT_PUBLIC_SITE_URL in Vercel → Settings → Environment Variables.
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // 2. Provided automatically by Vercel at build time (custom domain if one is attached, otherwise *.vercel.app).
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  // 3. Local development.
  return "http://localhost:3000";
}

const whatsappNumber = "966564029887";
const email = "eng.abdelrahman.hamid@gmail.com";

export const siteConfig = {
  name: "Abdelrahman Hamid",
  role: "Web Designer & Developer",
  description:
    "Web designer and developer in Saudi Arabia building business websites, Salla & Zid stores, UI/UX, landing pages, SEO and analytics setup.",
  url: resolveSiteUrl().replace(/\/$/, ""),
  locale: "en_US",
  email,
  mailto: `mailto:${email}?subject=${encodeURIComponent("New project inquiry")}`,
  whatsappNumber,
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Abdelrahman, I'd like to discuss a new website project.",
  )}`,
  about: {
    firstName: "Abdelrahman",
    city: "Jeddah",
    serviceArea: "across Saudi Arabia",
    education: "BSc in Computer Science",
    yearsExperience: 4,
    projectsDelivered: "30+",
    // TODO(owner): add a portrait to /public (e.g. "/about.jpg", ~1000×1250 px) to show it in the About section.
    photo: "" as string,
  },
  socials: {
    instagram: "https://instagram.com/eng.d7mmy",
    // TODO(owner): add your LinkedIn profile URL to show the LinkedIn icon in the footer.
    linkedin: "" as string,
  },
} as const;
