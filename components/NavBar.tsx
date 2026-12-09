"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

const sections = ["work", "services", "process", "about", "contact"] as const;

export default function NavBar({ copy, locale }: { copy: Dictionary["nav"]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = localePath[locale];
  const otherLocale: Locale = locale === "en" ? "ar" : "en";

  const links = [
    { label: copy.links.home, href: home },
    ...sections.map((id) => ({ label: copy.links[id], href: `#${id}` })),
  ];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Transparent over the hero, solid once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  // Switching language changes the root layout, so a plain link (full page load) is used.
  const languageSwitch = (
    <a
      href={localePath[otherLocale]}
      hrefLang={otherLocale}
      lang={otherLocale}
      aria-label={copy.switchLanguageAria}
      className="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold text-white transition hover:border-white"
    >
      {copy.switchLanguage}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b text-white transition-colors duration-300 ${
        solid ? "border-white/10 bg-ink/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label={copy.ariaLabel} className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href={home} className="font-display text-xl font-black tracking-tight sm:text-2xl">
          {copy.brand}
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {languageSwitch}
          <ButtonLink href="#contact" size="sm" variant="accent">
            {copy.cta}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {languageSwitch}
          <button
            type="button"
            className="rounded border border-white/30 px-3 py-1 text-xs font-semibold text-white"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.closeMenu : copy.openMenu}
          >
            {open ? copy.close : copy.menu}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/85"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="#contact" size="sm" variant="accent" className="mt-2 w-fit" onClick={() => setOpen(false)}>
              {copy.cta}
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
