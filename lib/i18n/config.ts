export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Home path for each locale. English stays at the root so existing links keep working. */
export const localePath: Record<Locale, string> = {
  en: "/",
  ar: "/ar",
};

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_SA",
};

/** Replaces `{key}` placeholders in a dictionary string. */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
