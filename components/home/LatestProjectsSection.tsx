"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { FiArrowUpLeft, FiArrowUpRight } from "react-icons/fi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { mobileCarousel } from "@/components/ui/mobileCarousel";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { featuredWorks, otherWorks, workFilters, type FeaturedWork, type Work, type WorkGroup } from "./worksData";

type WorkCopy = Dictionary["work"];

const ease = [0.22, 1, 0.36, 1] as const;

// Only show tabs that have projects in the "More projects" grid.
const filters = workFilters.filter(
  (value) => value === "all" || otherWorks.some((work) => work.group === value),
);

export default function LatestProjectsSection({ copy, locale }: { copy: WorkCopy; locale: Locale }) {
  const [filter, setFilter] = useState<WorkGroup | "all">("all");
  const visibleWorks = filter === "all" ? otherWorks : otherWorks.filter((work) => work.group === filter);
  const Arrow = locale === "ar" ? FiArrowUpLeft : FiArrowUpRight;

  return (
    <MotionConfig reducedMotion="user">
      <Section id="work" labelledBy="work-heading" tone="mist">
        <SectionHeading id="work-heading" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

        {/* Featured projects */}
        {/* Swipeable row on phones, stacked from `sm` up. Fades in as one block so off-screen slides aren't left invisible. */}
        <motion.ol
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease }}
          className={`mt-10 sm:mt-16 sm:block sm:space-y-8 lg:space-y-10 ${mobileCarousel.list}`}
        >
          {featuredWorks.map((work, index) => (
            <FeaturedCard key={work.image} work={work} index={index} copy={copy} locale={locale} Arrow={Arrow} />
          ))}
        </motion.ol>

        {/* More projects */}
        <div className="mt-20 sm:mt-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h3 id="more-work-heading" className="text-3xl font-black sm:text-4xl">
              {copy.moreTitle}
            </h3>

            <div role="group" aria-label={copy.filterAria} className="flex flex-wrap gap-2">
              {filters.map((value) => {
                const count =
                  value === "all" ? otherWorks.length : otherWorks.filter((work) => work.group === value).length;
                const active = filter === value;

                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(value)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-black/70 hover:border-black/40 hover:text-black"
                    }`}
                  >
                    {copy.filters[value]}
                    <span className={`ms-2 ${active ? "text-white/60" : "text-black/55"}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.ul layout className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 lg:grid-cols-4" aria-labelledby="more-work-heading">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleWorks.map((work) => (
                <motion.li
                  key={work.image}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <ProjectCard work={work} copy={copy} locale={locale} Arrow={Arrow} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </Section>
    </MotionConfig>
  );
}

type CardProps = { copy: WorkCopy; locale: Locale; Arrow: typeof FiArrowUpRight };

function cardText(work: Work, copy: WorkCopy, locale: Locale) {
  const title = work.title[locale];
  const category = copy.categories[work.category];
  return {
    title,
    category,
    alt: format(copy.imageAlt, { title, category }),
    linkAria: format(copy.linkAria, { title, category }),
  };
}

/** Screenshot in a browser-style frame. */
function Screenshot({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white ring-1 ring-line sm:rounded-2xl">
      <div aria-hidden="true" className="flex h-4 items-center gap-1 border-b border-line bg-neutral-50 px-2 sm:h-6 sm:gap-1.5 sm:px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-black/15 sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15 sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15 sm:h-2 sm:w-2" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

function FeaturedCard({ work, index, copy, locale, Arrow }: CardProps & { work: FeaturedWork; index: number }) {
  const text = cardText(work, copy, locale);
  // Alternate the image side from tablet width up, for rhythm.
  const imageLast = index % 2 === 1;

  return (
    <li
      className={`group grid content-start items-center gap-6 rounded-3xl border border-line bg-white p-4 sm:p-6 md:grid-cols-12 md:gap-8 lg:gap-10 ${mobileCarousel.item}`}
    >
      <div className={`md:col-span-6 ${imageLast ? "md:order-last" : ""}`}>
        <Screenshot src={work.image} alt={text.alt} sizes="(min-width: 768px) 45vw, 92vw" />
      </div>

      <div className="px-2 pb-2 sm:px-0 sm:pb-0 md:col-span-6 md:pe-4 lg:pe-6">
        <Tag tone="accent">{text.category}</Tag>
        <h3 className="mt-4 text-3xl font-black sm:text-4xl">{text.title}</h3>
        <p className="mt-4 text-base leading-7 text-black/65">{work.summary[locale]}</p>
        {work.url && (
          <a
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={text.linkAria}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-semibold transition hover:bg-ink hover:text-white"
          >
            {copy.visitSite}
            <Arrow aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

function ProjectCard({ work, copy, locale, Arrow }: CardProps & { work: Work }) {
  const text = cardText(work, copy, locale);

  const body = (
    <>
      <Screenshot src={work.image} alt={text.alt} sizes="(min-width: 1024px) 23vw, 46vw" />
      <div className="mt-3 flex items-start justify-between gap-2 px-1 sm:mt-4">
        <div className="min-w-0">
          <h4 className="font-display text-base font-black sm:text-xl">{text.title}</h4>
          <p className="mt-0.5 text-xs text-black/60 sm:text-sm">{text.category}</p>
          {!work.url && <Tag size="sm" className="mt-2">{copy.previewOnly}</Tag>}
        </div>
        {work.url && (
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white transition group-hover:border-ink group-hover:bg-ink group-hover:text-white sm:h-9 sm:w-9"
          >
            <Arrow />
          </span>
        )}
      </div>
    </>
  );

  return (
    <CardShell url={work.url} linkAria={text.linkAria}>
      {body}
    </CardShell>
  );
}

/** Renders an external link when the project has a live URL, otherwise a plain block. */
function CardShell({ url, linkAria, children }: { url?: string; linkAria: string; children: ReactNode }) {
  const className = "group block rounded-3xl";

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={linkAria} className={className}>
        {children}
      </a>
    );
  }

  return <div className={className}>{children}</div>;
}
