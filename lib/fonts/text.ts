import { IBM_Plex_Sans_Arabic } from "next/font/google";

// Text font (body + UI) for both languages. Self-hosted at build time by next/font, no requests to Google.
// The generated CSS covers every subset (Latin and Arabic) via unicode-range, so each page downloads
// only the glyphs it shows. Only the small Latin files are preloaded: the Arabic page's first-screen
// text is the display font, and its Arabic body text swaps in as soon as the files arrive.
// Plex has no 900 weight, so `font-black` on text resolves to 700.
export const plex = IBM_Plex_Sans_Arabic({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
});
