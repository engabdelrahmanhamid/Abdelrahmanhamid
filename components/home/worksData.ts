import type { Dictionary, Locale } from "@/lib/i18n";

export type WorkGroup = "company" | "store" | "saas" | "design";
export type WorkCategory = keyof Dictionary["work"]["categories"];

type BaseWork = {
  title: Record<Locale, string>;
  /** Label key, translated via `dict.work.categories`. */
  category: WorkCategory;
  /** Used by the filter tabs. */
  group: WorkGroup;
  /** 1440×900 screenshot (16:10). */
  image: string;
  /** Live site. Cards without a URL render as non-clickable. */
  url?: string;
};

/** Featured projects are shown large at the top of the Work section and need a one-line summary. */
export type Work = BaseWork & ({ featured?: false } | { featured: true; summary: Record<Locale, string> });
export type FeaturedWork = Extract<Work, { featured: true }>;

/** Filter tab order; labels come from `dict.work.filters`. */
export const workFilters: (WorkGroup | "all")[] = ["all", "company", "store", "saas", "design"];

// Featured projects appear in the order listed; the rest fill the "More projects" grid in this order.
export const works: Work[] = [
  {
    title: { en: "Zawaya Aljazeera", ar: "زوايا الجزيرة" },
    category: "company",
    group: "company",
    image: "/works/zawayalkhalijia_website.jpg",
    url: "https://www.zawayalkhalijia.com/",
  },
  {
    title: { en: "Bin Taleb", ar: "بن طالب" },
    category: "zid",
    group: "store",
    image: "/works/bintaleb_website.jpg",
    url: "https://bintaleb.store/",
  },
  {
    title: { en: "Wejha", ar: "وجهة" },
    category: "saas",
    group: "saas",
    image: "/works/wejha_website.jpg",
    url: "https://wejha-nine.vercel.app/",
  },
  {
    title: { en: "Bean to Roast", ar: "بين تو روست" },
    category: "salla",
    group: "store",
    image: "/works/b2r_website.jpg",
    url: "https://b2r.sa/ar",
    featured: true,
    summary: {
      en: "Salla store for a specialty coffee roaster, with coffee collections, brewing tools and seasonal offers such as White Friday.",
      ar: "متجر سلة لمحمصة قهوة مختصة، يعرض المحاصيل وأدوات التحضير والعروض الموسمية مثل الجمعة البيضاء.",
    },
  },
  {
    title: { en: "Rawaq Al-Hikma", ar: "رواق الحكمة" },
    category: "company",
    group: "company",
    image: "/works/rqlawyer_website.jpg",
    url: "https://rqlawyeer.com/",
    featured: true,
    summary: {
      en: "Company website for a Makkah law firm, presenting its legal services for individuals and businesses with direct call and WhatsApp contact.",
      ar: "موقع شركة محاماة في مكة المكرمة يعرض خدماتها القانونية للأفراد والمنشآت، مع تواصل مباشر بالاتصال وواتساب.",
    },
  },
  {
    title: { en: "Derosa", ar: "ديروزا" },
    category: "design",
    group: "design",
    image: "/works/derosa_website.jpg",
  },
  {
    title: { en: "Eidaa Center", ar: "مركز إضاءة" },
    category: "salla",
    group: "store",
    image: "/works/eidaacenter_website.jpg",
    url: "https://eidaacenter.com/ar",
  },
  {
    title: { en: "Altanfeethiah", ar: "التنفيذية" },
    category: "zid",
    group: "store",
    image: "/works/altanfeethiah_website.jpg",
    url: "https://altanfeethiah.com/",
    featured: true,
    summary: {
      en: "Zid store for Red Sea marine trips, from island tours to events and water activities, ready to book online.",
      ar: "متجر زد لرحلات بحرية في البحر الأحمر، من رحلات الجزر إلى المناسبات والأنشطة البحرية، مع حجز إلكتروني.",
    },
  },
  {
    title: { en: "Papilio", ar: "بابيليو" },
    category: "salla",
    group: "store",
    image: "/works/papilio_website.jpg",
    url: "https://papiliotrading.com/ar",
  },
  {
    title: { en: "Digital Link", ar: "ديجيتال لينك" },
    category: "design",
    group: "design",
    image: "/works/digital_website.jpg",
  },
  {
    title: { en: "Orchestra", ar: "أوركسترا" },
    category: "design",
    group: "design",
    image: "/works/orchme_website.jpg",
  },
];

export const featuredWorks = works.filter((work): work is FeaturedWork => work.featured === true);
export const otherWorks = works.filter((work) => !work.featured);
