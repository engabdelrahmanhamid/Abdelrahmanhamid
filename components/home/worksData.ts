import type { Dictionary, Locale } from "@/lib/i18n";

export type WorkGroup = "company" | "store" | "saas" | "design";
export type WorkSize = "large" | "wide" | "medium" | "tall";
export type WorkCategory = keyof Dictionary["work"]["categories"];

export type Work = {
  title: Record<Locale, string>;
  /** Label key, translated via `dict.work.categories`. */
  category: WorkCategory;
  /** Used by the filter tabs. */
  group: WorkGroup;
  image: string;
  /** Live site. Cards without a URL render as non-clickable. */
  url?: string;
  size: WorkSize;
};

/** Filter tab order; labels come from `dict.work.filters`. */
export const workFilters: (WorkGroup | "all")[] = ["all", "company", "store", "saas", "design"];

// Order is interleaved so the "All" view mixes project types and card sizes.
export const works: Work[] = [
  {
    title: { en: "Zawaya Aljazeera", ar: "زوايا الجزيرة" },
    category: "company",
    group: "company",
    image: "/works/zawayalkhalijia_website.jpg",
    url: "https://www.zawayalkhalijia.com/",
    size: "large",
  },
  {
    title: { en: "Bin Taleb", ar: "بن طالب" },
    category: "zid",
    group: "store",
    image: "/works/bintaleb_website.jpg",
    url: "https://bintaleb.store/",
    size: "wide",
  },
  {
    title: { en: "Wejha", ar: "وجهة" },
    category: "saas",
    group: "saas",
    image: "/works/wejha_website.jpg",
    url: "https://wejha-nine.vercel.app/",
    size: "medium",
  },
  {
    title: { en: "Bean to Roast", ar: "بين تو روست" },
    category: "salla",
    group: "store",
    image: "/works/b2r_website.jpg",
    url: "https://b2r.sa/ar",
    size: "tall",
  },
  {
    title: { en: "Rawaq Al-Hikma", ar: "رواق الحكمة" },
    category: "company",
    group: "company",
    image: "/works/rqlawyer_website.jpg",
    url: "https://rqlawyeer.com/",
    size: "medium",
  },
  {
    title: { en: "Derosa", ar: "ديروزا" },
    category: "design",
    group: "design",
    image: "/works/derosa_website.jpg",
    size: "wide",
  },
  {
    title: { en: "Eidaa Center", ar: "مركز إضاءة" },
    category: "salla",
    group: "store",
    image: "/works/eidaacenter_website.jpg",
    url: "https://eidaacenter.com/ar",
    size: "large",
  },
  {
    title: { en: "Altanfeethiah", ar: "التنفيذية" },
    category: "zid",
    group: "store",
    image: "/works/altanfeethiah_website.jpg",
    url: "https://altanfeethiah.com/",
    size: "medium",
  },
  {
    title: { en: "Papilio", ar: "بابيليو" },
    category: "salla",
    group: "store",
    image: "/works/papilio_website.jpg",
    url: "https://papiliotrading.com/ar",
    size: "tall",
  },
  {
    title: { en: "Digital Link", ar: "ديجيتال لينك" },
    category: "design",
    group: "design",
    image: "/works/digital_website.jpg",
    size: "wide",
  },
  {
    title: { en: "Orchestra", ar: "أوركسترا" },
    category: "design",
    group: "design",
    image: "/works/orchme_website.jpg",
    size: "medium",
  },
];
