import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";

/**
 * Runs before first paint. On the first load in a browser tab it remembers that the intro played;
 * on later loads (reloads, switching language) it marks <html> so the CSS skips the intro.
 */
const introScript = `try{var s=sessionStorage;if(s.getItem("intro-seen"))document.documentElement.setAttribute("data-intro-seen","");else s.setItem("intro-seen","1")}catch(e){}`;

/**
 * Full-screen loading intro: the brand name appears on black with an orange progress line, then the
 * screen slides up to reveal the page. Pure CSS (see "Loading intro" in globals.css), server-rendered
 * so it covers the page from the very first paint. Decorative, so hidden from screen readers.
 */
export default function IntroScreen({ brand, locale }: { brand: string; locale: Locale }) {
  // "Abdelrahman." → name + orange dot.
  const name = brand.replace(/\.$/, "");

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <div
        aria-hidden="true"
        className="intro pointer-events-none fixed inset-0 z-[70] flex-col items-center justify-center bg-ink text-white"
      >
        <p className="font-display text-5xl font-black sm:text-7xl">
          {locale === "ar" ? (
            <span className="intro-word">{name}</span>
          ) : (
            [...name].map((letter, i) => (
              <span key={i} className="intro-letter" style={{ "--i": i } as CSSProperties}>
                {letter}
              </span>
            ))
          )}
          <span className="intro-letter text-accent" style={{ "--i": name.length } as CSSProperties}>
            .
          </span>
        </p>
        <div className="mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-white/10 sm:w-56">
          <div className="intro-bar h-full w-full bg-accent" />
        </div>
      </div>
    </>
  );
}
