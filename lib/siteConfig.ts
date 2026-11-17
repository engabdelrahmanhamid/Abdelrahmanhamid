/**
 * Personal details, contact channels and the public URL (language-independent).
 * Translated text lives in lib/i18n/{en,ar}.ts.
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
  url: resolveSiteUrl().replace(/\/$/, ""),
  email,
  whatsappNumber,
  about: {
    // TODO(owner): add a portrait to /public (e.g. "/about.jpg", ~1000×1250 px) to show it in the About section.
    photo: "" as string,
  },
  socials: {
    instagram: "https://instagram.com/eng.d7mmy",
    // TODO(owner): add your LinkedIn profile URL to show the LinkedIn icon in the footer.
    linkedin: "" as string,
  },
} as const;

/** WhatsApp chat link with a pre-filled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** mailto: link with a pre-filled subject. */
export function mailtoLink(subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
