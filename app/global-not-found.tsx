import "./globals.css";
import type { Metadata } from "next";
import { thmanyahSerifDisplay } from "@/lib/fonts/display";
import { plex } from "@/lib/fonts/text";
import { localePath } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "404 — Page not found | الصفحة غير موجودة",
  robots: { index: false },
};

// Rendered for any unmatched URL. Bilingual because it sits outside both language layouts.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${thmanyahSerifDisplay.variable} ${plex.variable} h-full antialiased`}>
      <body>
        {/* Colours sit on this wrapper: the global `body` rule in globals.css overrides utility classes on <body>. */}
        <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent-soft sm:text-xs">404</p>
          <h1 className="mt-4 text-4xl font-black uppercase sm:text-6xl">Page not found</h1>
          <p lang="ar" dir="rtl" className="mt-3 text-2xl font-bold text-white/80 sm:text-3xl">
            الصفحة غير موجودة
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={localePath.en}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Back to home
            </a>
            <a
              href={localePath.ar}
              lang="ar"
              className="rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
            >
              العودة للرئيسية
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
