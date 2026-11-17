"use client";

import Image from "next/image";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { FiArrowUpLeft, FiArrowUpRight } from "react-icons/fi";
import Eyebrow from "@/components/ui/Eyebrow";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { works, workFilters, type Work, type WorkGroup, type WorkSize } from "./worksData";

const mobileHeight: Record<WorkSize, string> = {
  tall: "h-[250px]",
  large: "h-[230px]",
  wide: "h-[180px]",
  medium: "h-[205px]",
};

const desktopHeight: Record<WorkSize, string> = {
  tall: "h-[540px]",
  large: "h-[440px]",
  wide: "h-[330px]",
  medium: "h-[380px]",
};

type WorkCopy = Dictionary["work"];

export default function LatestProjectsSection({ copy, locale }: { copy: WorkCopy; locale: Locale }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<WorkGroup | "all">("all");

  const visibleWorks = filter === "all" ? works : works.filter((work) => work.group === filter);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.45,
  });

  const titleY = useTransform(smoothProgress, [0, 0.35], [80, 0]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.25], [0, 1]);
  const titleScale = useTransform(smoothProgress, [0, 0.45], [0.92, 1]);

  const bgTextX = useTransform(smoothProgress, [0, 1], ["-8%", "8%"]);

  const colOneY = useTransform(smoothProgress, [0, 1], [120, -160]);
  const colTwoY = useTransform(smoothProgress, [0, 1], [-80, 180]);
  const colThreeY = useTransform(smoothProgress, [0, 1], [160, -120]);

  const mobileLeftX = useTransform(smoothProgress, [0, 1], ["-4%", "3%"]);
  const mobileRightX = useTransform(smoothProgress, [0, 1], ["3%", "-4%"]);
  const mobileY = useTransform(smoothProgress, [0, 1], [60, -80]);

  // Scroll-linked motion values aren't covered by MotionConfig, so they're switched off explicitly.
  const parallax = !reduceMotion;

  const columns = [0, 1, 2].map((col) =>
    visibleWorks.map((work, index) => ({ work, index })).filter(({ index }) => index % 3 === col),
  );

  const columnMotion = [colOneY, colTwoY, colThreeY];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="work"
        aria-labelledby="work-heading"
        className="relative overflow-hidden bg-[#f8f8f8] py-20 sm:py-28"
      >
        <motion.p
          aria-hidden="true"
          style={parallax ? { x: bgTextX } : undefined}
          className="pointer-events-none absolute start-0 top-24 hidden whitespace-nowrap text-[15vw] font-black uppercase leading-none tracking-[-0.08em] text-black/[0.025] lg:block"
        >
          {copy.backgroundText}
        </motion.p>

        <div className="relative z-10 mx-auto max-w-[1550px] px-4 sm:px-8">
          <motion.div
            style={parallax ? { y: titleY, opacity: titleOpacity, scale: titleScale } : undefined}
            className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <Eyebrow className="mb-3">{copy.eyebrow}</Eyebrow>

              <h2
                id="work-heading"
                className="max-w-4xl text-[46px] font-black uppercase leading-[0.88] tracking-[-0.065em] text-black sm:text-7xl lg:text-[120px]"
              >
                {copy.title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-neutral-600 sm:text-base">
              {copy.intro}
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div
            role="group"
            aria-label={copy.filterAria}
            className="mb-12 flex flex-wrap gap-2 sm:mb-20"
          >
            {workFilters.map((value) => {
              const count = value === "all" ? works.length : works.filter((w) => w.group === value).length;
              const active = filter === value;

              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(value)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition sm:text-sm ${
                    active
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-white text-black/70 hover:border-black/40 hover:text-black"
                  }`}
                >
                  {copy.filters[value]}
                  <span className={`ms-2 ${active ? "text-white/60" : "text-black/40"}`}>{count}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop parallax grid */}
          <div key={`desktop-${filter}`} className="hidden grid-cols-3 gap-7 pb-48 lg:grid">
            {columns.map((column, columnIndex) => (
              <motion.div
                key={columnIndex}
                style={parallax ? { y: columnMotion[columnIndex] } : undefined}
                className={columnIndex === 1 ? "pt-28" : columnIndex === 2 ? "pt-10" : ""}
              >
                {column.map(({ work, index }) => (
                  <ProjectCard key={work.image} work={work} index={index} copy={copy} locale={locale} desktop />
                ))}
              </motion.div>
            ))}
          </div>

          {/* Tablet */}
          <div key={`tablet-${filter}`} className="hidden columns-2 gap-6 sm:block lg:hidden">
            {visibleWorks.map((work, index) => (
              <motion.div
                key={work.image}
                initial={{ opacity: 0, y: 80, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: (index % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mb-6 break-inside-avoid"
              >
                <ProjectCard work={work} index={index} copy={copy} locale={locale} />
              </motion.div>
            ))}
          </div>

          {/* Mobile staggered gallery */}
          <motion.div
            key={`mobile-${filter}`}
            style={parallax ? { y: mobileY } : undefined}
            className="grid grid-cols-2 gap-3 sm:hidden"
          >
            {visibleWorks.map((work, index) => {
              const isRight = index % 2 === 1;

              return (
                <motion.div
                  key={work.image}
                  style={parallax ? { x: isRight ? mobileRightX : mobileLeftX } : undefined}
                  initial={{ opacity: 0, scale: 0.92, y: 60 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.75,
                    delay: (index % 4) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={isRight ? "mt-12" : ""}
                >
                  <MobileProjectCard work={work} index={index} copy={copy} locale={locale} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

type CardProps = { work: Work; index: number; copy: WorkCopy; locale: Locale };

function cardText({ work, copy, locale }: Omit<CardProps, "index">) {
  const title = work.title[locale];
  const category = copy.categories[work.category];
  return {
    title,
    category,
    alt: format(copy.imageAlt, { title, category }),
    linkAria: format(copy.linkAria, { title, category }),
  };
}

/** Renders an external link when the project has a live URL, otherwise a plain block. */
function CardShell({
  url,
  linkAria,
  className,
  children,
}: {
  url?: string;
  linkAria: string;
  className: string;
  children: ReactNode;
}) {
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={linkAria} className={className}>
        {children}
      </a>
    );
  }

  return <div className={className}>{children}</div>;
}

function ProjectCard({ work, index, copy, locale, desktop = false }: CardProps & { desktop?: boolean }) {
  const text = cardText({ work, copy, locale });
  const Arrow = locale === "ar" ? FiArrowUpLeft : FiArrowUpRight;

  return (
    <CardShell
      url={work.url}
      linkAria={text.linkAria}
      className="group mb-7 block overflow-hidden rounded-[30px] bg-white shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
    >
      <motion.div
        whileHover={{ y: -12, scale: 0.985 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden ${desktopHeight[work.size]}`}
      >
        <Image
          src={work.image}
          alt={text.alt}
          fill
          className="object-cover object-top transition duration-700 group-hover:scale-110 group-focus-visible:scale-110"
          sizes={desktop ? "33vw" : "50vw"}
        />

        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/25 group-focus-visible:bg-black/25" />

        <div className="absolute start-5 top-5 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-black backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="absolute inset-x-5 bottom-5 flex translate-y-6 items-end justify-between gap-3 rounded-3xl bg-white/90 p-5 opacity-0 backdrop-blur-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-accent-strong">
              {text.category}
            </p>

            <h3 className="text-2xl font-black uppercase leading-[0.95] tracking-[-0.045em] text-black">
              {text.title}
            </h3>
          </div>

          {work.url && (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
              <Arrow size={18} aria-hidden="true" />
            </span>
          )}
        </div>
      </motion.div>
    </CardShell>
  );
}

function MobileProjectCard({ work, index, copy, locale }: CardProps) {
  const text = cardText({ work, copy, locale });
  const Arrow = locale === "ar" ? FiArrowUpLeft : FiArrowUpRight;

  return (
    <CardShell
      url={work.url}
      linkAria={text.linkAria}
      className="group block overflow-hidden rounded-2xl bg-white shadow-[0_14px_35px_rgba(0,0,0,0.1)]"
    >
      <motion.div whileTap={{ scale: 0.97 }} className={`relative overflow-hidden ${mobileHeight[work.size]}`}>
        <Image
          src={work.image}
          alt={text.alt}
          fill
          className="object-cover object-top transition duration-700 group-active:scale-105"
          sizes="50vw"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 via-45% to-transparent" />

        <div className="absolute start-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold text-black backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </div>

        {work.url && (
          <span className="absolute end-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-black backdrop-blur-md">
            <Arrow size={13} aria-hidden="true" />
          </span>
        )}

        <div className="absolute inset-x-3 bottom-3">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">{text.category}</p>

          <h3 className="text-[16px] font-black uppercase leading-[0.9] tracking-[-0.04em] text-white">
            {text.title}
          </h3>
        </div>
      </motion.div>
    </CardShell>
  );
}
