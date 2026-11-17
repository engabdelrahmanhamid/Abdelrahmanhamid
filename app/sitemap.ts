import type { MetadataRoute } from "next";
import { localePath, locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/siteConfig";

const absolute = (path: string) => (path === "/" ? siteConfig.url : `${siteConfig.url}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((locale) => [locale, absolute(localePath[locale])])),
    "x-default": absolute(localePath.en),
  };

  return locales.map((locale) => ({
    url: absolute(localePath[locale]),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
