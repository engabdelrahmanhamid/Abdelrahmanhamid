import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import { Highlight } from "@/components/ui/SectionHeading";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/siteConfig";
import { works, type Work } from "./worksData";

// One project of each kind (company, store, SaaS) for the hero collage.
const collageImages = [
  "/works/zawayalkhalijia_website.jpg",
  "/works/bintaleb_website.jpg",
  "/works/wejha_website.jpg",
];
const collage = collageImages.map((image) => works.find((work) => work.image === image)).filter(
  (work): work is Work => Boolean(work),
);

// Position and size of each frame inside the collage box (logical, so it mirrors in Arabic).
const frameLayout = [
  { className: "top-0 end-0 z-10 w-[80%]", sizes: "(min-width: 1024px) 38vw, 80vw" },
  { className: "top-[37%] start-0 z-20 w-[58%]", sizes: "(min-width: 1024px) 28vw, 58vw" },
  { className: "bottom-0 end-[3%] z-30 w-[44%]", sizes: "(min-width: 1024px) 21vw, 44vw" },
];

export default function HeroSection({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const copy = dict.hero;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-ink px-5 pb-16 pt-[calc(var(--nav-h)+3rem)] text-white sm:px-8 sm:pt-[calc(var(--nav-h)+4.5rem)] lg:flex lg:min-h-[min(100svh,980px)] lg:items-center lg:pb-24"
    >
      {/* Soft orange glow behind the collage. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 end-[-12%] h-[38rem] w-[38rem] rounded-full bg-accent/20 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <Eyebrow tone="dark" className="fade-up">
            {copy.eyebrow}
          </Eyebrow>
          <h1 id="hero-heading" className="fade-up fade-delay-1 mt-5 text-balance text-display font-black">
            {copy.title.before}
            <Highlight tone="dark">{copy.title.highlight}</Highlight>
            {copy.title.after}
          </h1>
          <p className="fade-up fade-delay-2 mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            {copy.tagline}
          </p>

          <div className="fade-up fade-delay-2 mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={whatsappLink(dict.contactLinks.whatsappMessage)}
              external
              variant="accent"
              icon={<FaWhatsapp size={18} aria-hidden="true" />}
            >
              {copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="#work" variant="outline">
              {copy.secondaryCta}
            </ButtonLink>
          </div>

          <dl
            aria-label={copy.trustAria}
            className="fade-up fade-delay-2 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:gap-8"
          >
            {copy.trust.map((item) => (
              <div key={item.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs leading-5 text-white/60 sm:text-sm">{item.label}</dt>
                <dd
                  className={`font-display font-black ${item.value.length > 5 ? "text-lg sm:text-2xl" : "text-2xl sm:text-3xl"}`}
                >
                  {/* <bdi> keeps values like "30+" in the right order inside RTL text. */}
                  <bdi>{item.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Collage of real project screenshots. */}
        <div className="fade-up fade-delay-2 relative mx-auto aspect-[5/4] w-full max-w-xl lg:max-w-none">
          {collage.map((work, index) => (
            <BrowserFrame
              key={work.image}
              src={work.image}
              alt={format(dict.work.imageAlt, {
                title: work.title[locale],
                category: dict.work.categories[work.category],
              })}
              className={frameLayout[index].className}
              sizes={frameLayout[index].sizes}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrowserFrame({
  src,
  alt,
  className,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  priority: boolean;
}) {
  return (
    <figure
      className={`absolute overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/10 ${className}`}
    >
      <div aria-hidden="true" className="flex h-5 items-center gap-1.5 bg-neutral-100 px-3 sm:h-6">
        <span className="h-2 w-2 rounded-full bg-black/15" />
        <span className="h-2 w-2 rounded-full bg-black/15" />
        <span className="h-2 w-2 rounded-full bg-black/15" />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}
