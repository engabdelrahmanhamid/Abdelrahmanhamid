import localFont from "next/font/local";

// Display font for headings, the brand name and big numbers (Latin + Arabic glyphs).
// Only the 700 and 900 weights are used now that body text uses IBM Plex Sans Arabic.
export const thmanyahSerifDisplay = localFont({
  src: [
    { path: "../../public/fonts/thmanyahserifdisplay-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/thmanyahserifdisplay-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-thmanyah-serif-display",
  display: "swap",
});
