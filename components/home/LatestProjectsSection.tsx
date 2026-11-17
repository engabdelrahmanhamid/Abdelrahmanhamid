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
import { FiArrowUpRight } from "react-icons/fi";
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

export default function LatestProjectsSection() {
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

  const mobileLeftX = useTransform(smoothProgress, [0, 1], ["-10%", "8%"]);
  const mobileRightX = useTransform(smoothProgress, [0, 1], ["8%", "-10%"]);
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
          className="pointer-events-none absolute left-0 top-24 hidden whitespace-nowrap text-[15vw] font-black uppercase leading-none tracking-[-0.08em] text-black/[0.025] lg:block"
        >
          Selected Work Selected Work Selected Work
        </motion.p>

        <div className="relative z-10 mx-auto max-w-[1550px] px-4 sm:px-8">
          <motion.div
            style={parallax ? { y: titleY, opacity: titleOpacity, scale: titleScale } : undefined}
            className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.32em] text-accent-strong">
                Selected Work
              </p>

              <h2
                id="work-heading"
                className="max-w-4xl text-[46px] font-black uppercase leading-[0.88] tracking-[-0.065em] text-black sm:text-7xl lg:text-[120px]"
              >
                Latest Projects
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-neutral-600 sm:text-base">
              A visual collection of websites, stores, and digital experiences
              built with clean layouts, strong direction, and smooth interaction.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div
            role="group"
            aria-label="Filter projects by type"
            className="mb-12 flex flex-wrap gap-2 sm:mb-20"
          >
            {workFilters.map((item) => {
              const count =
                item.value === "all" ? works.length : works.filter((w) => w.group === item.value).length;
              const active = filter === item.value;

              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.value)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition sm:text-sm ${
                    active
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-white text-black/70 hover:border-black/40 hover:text-black"
                  }`}
                >
                  {item.label}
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
                  <ProjectCard key={work.title} work={work} index={index} desktop />
                ))}
              </motion.div>
            ))}
          </div>

          {/* Tablet */}
          <div key={`tablet-${filter}`} className="hidden columns-2 gap-6 sm:block lg:hidden">
            {visibleWorks.map((work, index) => (
              <motion.div
                key={work.title}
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
                <ProjectCard work={work} index={index} />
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
                  key={work.title}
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
                  <MobileProjectCard work={work} index={index} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/** Renders an external link when the project has a live URL, otherwise a plain block. */
function CardShell({ work, className, children }: { work: Work; className: string; children: ReactNode }) {
  if (work.url) {
    return (
      <a
        href={work.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${work.title} — ${work.category} (opens live site in a new tab)`}
        className={className}
      >
        {children}
      </a>
    );
  }

  return <div className={className}>{children}</div>;
}

function ProjectCard({ work, index, desktop = false }: { work: Work; index: number; desktop?: boolean }) {
  return (
    <CardShell
      work={work}
      className="group mb-7 block overflow-hidden rounded-[30px] bg-white shadow-[0_18px_55px_rgba(0,0,0,0.08)]"
    >
      <motion.div
        whileHover={{ y: -12, scale: 0.985 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden ${desktopHeight[work.size]}`}
      >
        <Image
          src={work.image}
          alt={`${work.title} ${work.category.toLowerCase()} homepage`}
          fill
          className="object-cover object-top transition duration-700 group-hover:scale-110 group-focus-visible:scale-110"
          sizes={desktop ? "33vw" : "50vw"}
        />

        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/25 group-focus-visible:bg-black/25" />

        <div className="absolute left-5 top-5 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-black backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="absolute bottom-5 left-5 right-5 flex translate-y-6 items-end justify-between gap-3 rounded-3xl bg-white/90 p-5 opacity-0 backdrop-blur-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-accent-strong">
              {work.category}
            </p>

            <h3 className="text-2xl font-black uppercase leading-[0.95] tracking-[-0.045em] text-black">
              {work.title}
            </h3>
          </div>

          {work.url && (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
              <FiArrowUpRight size={18} aria-hidden="true" />
            </span>
          )}
        </div>
      </motion.div>
    </CardShell>
  );
}

function MobileProjectCard({ work, index }: { work: Work; index: number }) {
  return (
    <CardShell
      work={work}
      className="group block overflow-hidden rounded-2xl bg-white shadow-[0_14px_35px_rgba(0,0,0,0.1)]"
    >
      <motion.div whileTap={{ scale: 0.97 }} className={`relative overflow-hidden ${mobileHeight[work.size]}`}>
        <Image
          src={work.image}
          alt={`${work.title} ${work.category.toLowerCase()} homepage`}
          fill
          className="object-cover object-top transition duration-700 group-active:scale-105"
          sizes="50vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 via-45% to-transparent" />

        <div className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold text-black backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </div>

        {work.url && (
          <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-black backdrop-blur-md">
            <FiArrowUpRight size={13} aria-hidden="true" />
          </span>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">{work.category}</p>

          <h3 className="text-[16px] font-black uppercase leading-[0.9] tracking-[-0.04em] text-white">
            {work.title}
          </h3>
        </div>
      </motion.div>
    </CardShell>
  );
}
