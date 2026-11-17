export type WorkGroup = "company" | "store" | "saas" | "design";
export type WorkSize = "large" | "wide" | "medium" | "tall";

export type Work = {
  title: string;
  /** Label shown on the card, e.g. "Salla Store". */
  category: string;
  /** Used by the filter tabs. */
  group: WorkGroup;
  image: string;
  /** Live site. Cards without a URL render as non-clickable. */
  url?: string;
  size: WorkSize;
};

export const workFilters: { value: WorkGroup | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "company", label: "Company" },
  { value: "store", label: "Stores" },
  { value: "saas", label: "SaaS" },
  { value: "design", label: "Design" },
];

// Order is interleaved so the "All" view mixes project types and card sizes.
export const works: Work[] = [
  {
    title: "Zawaya Aljazeera",
    category: "Company Website",
    group: "company",
    image: "/works/zawayalkhalijia_website.jpg",
    url: "https://www.zawayalkhalijia.com/",
    size: "large",
  },
  {
    title: "Bin Taleb",
    category: "Zid Store",
    group: "store",
    image: "/works/bintaleb_website.jpg",
    url: "https://bintaleb.store/",
    size: "wide",
  },
  {
    title: "Wejha",
    category: "SaaS Platform",
    group: "saas",
    image: "/works/wejha_website.jpg",
    url: "https://wejha-nine.vercel.app/",
    size: "medium",
  },
  {
    title: "Bean to Roast",
    category: "Salla Store",
    group: "store",
    image: "/works/b2r_website.jpg",
    url: "https://b2r.sa/ar",
    size: "tall",
  },
  {
    title: "Rawaq Al-Hikma",
    category: "Company Website",
    group: "company",
    image: "/works/rqlawyer_website.jpg",
    url: "https://rqlawyeer.com/",
    size: "medium",
  },
  {
    title: "Derosa",
    category: "Website Design",
    group: "design",
    image: "/works/derosa_website.png",
    size: "wide",
  },
  {
    title: "Eidaa Center",
    category: "Salla Store",
    group: "store",
    image: "/works/eidaacenter_website.jpg",
    url: "https://eidaacenter.com/ar",
    size: "large",
  },
  {
    title: "Altanfeethiah",
    category: "Zid Store",
    group: "store",
    image: "/works/altanfeethiah_website.png",
    url: "https://altanfeethiah.com/",
    size: "medium",
  },
  {
    title: "Papilio",
    category: "Salla Store",
    group: "store",
    image: "/works/papilio_website.png",
    url: "https://papiliotrading.com/ar",
    size: "tall",
  },
  {
    title: "Digital Link",
    category: "Website Design",
    group: "design",
    image: "/works/digital_website.png",
    size: "wide",
  },
  {
    title: "Orchestra",
    category: "Website Design",
    group: "design",
    image: "/works/orchme_website.png",
    size: "medium",
  },
];
