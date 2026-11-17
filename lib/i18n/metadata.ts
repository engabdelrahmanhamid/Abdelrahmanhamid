import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { localePath, locales, ogLocale, type Locale } from "./config";
import { getDictionary } from "./index";

export const viewport: Viewport = {
  themeColor: "#000000",
};

/** hreflang alternates shared by every locale. */
export const languageAlternates = {
  ...Object.fromEntries(locales.map((l) => [l, localePath[l]])),
  "x-default": localePath.en,
};

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  const otherLocales = locales.filter((l) => l !== locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: meta.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: meta.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [
      "web designer",
      "web developer",
      "Jeddah",
      "Saudi Arabia",
      "Salla store",
      "Zid store",
      "UI/UX design",
      "landing page",
      "SEO",
      "مصمم مواقع",
      "تصميم متاجر سلة",
      "متجر زد",
      "جدة",
    ],
    alternates: {
      canonical: localePath[locale],
      languages: languageAlternates,
    },
    openGraph: {
      type: "website",
      url: localePath[locale],
      siteName: siteConfig.name,
      title: meta.title,
      description: meta.description,
      locale: ogLocale[locale],
      alternateLocale: otherLocales.map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
