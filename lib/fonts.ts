import { Alexandria } from "next/font/google";

// One variable font (weights 100–900) for headings and text, in both languages.
// Self-hosted at build time by next/font, so there are no requests to Google.
// The generated CSS covers every subset (Latin and Arabic) via unicode-range, so each page downloads
// only the glyphs it shows. Only the Latin file is preloaded; Arabic glyphs swap in as soon as they arrive.
export const alexandria = Alexandria({
  subsets: ["latin"],
  variable: "--font-alexandria",
  display: "swap",
});
