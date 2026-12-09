import type { ReactNode } from "react";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import IntroScreen from "@/components/IntroScreen";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";
import { alexandria } from "@/lib/fonts";
import { getDictionary, localeDir, localePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/siteConfig";

/** <html> shell shared by the English and Arabic root layouts. */
export default function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);
  const pageUrl = `${siteConfig.url}${localePath[locale] === "/" ? "" : localePath[locale]}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Jeddah", addressCountry: "SA" },
        sameAs: Object.values(siteConfig.socials).filter(Boolean),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: dict.meta.title,
        description: dict.meta.description,
        url: pageUrl,
        inLanguage: locale,
        image: `${siteConfig.url}/icon.png`,
        telephone: `+${siteConfig.whatsappNumber}`,
        address: { "@type": "PostalAddress", addressLocality: "Jeddah", addressCountry: "SA" },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        founder: { "@id": `${siteConfig.url}/#person` },
      },
    ],
  };

  return (
    <html
      lang={locale}
      dir={localeDir[locale]}
      data-scroll-behavior="smooth"
      // The intro script adds `data-intro-seen` before hydration.
      suppressHydrationWarning
      className={`${alexandria.variable} h-full antialiased`}
    >
      <body className="min-h-screen w-full bg-white text-black">
        <IntroScreen brand={dict.nav.brand} locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          {dict.nav.skipToContent}
        </a>
        <NavBar copy={dict.nav} locale={locale} />
        {children}
        <SiteFooter dict={dict} locale={locale} />
        <FloatingWhatsApp dict={dict} />
      </body>
    </html>
  );
}
