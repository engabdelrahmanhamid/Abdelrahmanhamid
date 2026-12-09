import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
  /** id for the heading, used by the section's `aria-labelledby`. */
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2";
  align?: "start" | "center";
  /** `light` = on white/mist backgrounds, `dark` = on ink. */
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow + heading + optional intro, the standard top of every section. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  align = "start",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={`text-balance font-black ${Heading === "h1" ? "text-display" : "text-heading"} ${
          eyebrow ? "mt-4" : ""
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${tone === "light" ? "text-black/65" : "text-white/70"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

/** Orange emphasis for a word or phrase inside a heading. */
export function Highlight({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  // On light backgrounds the brand orange fails contrast, so the AA-safe shade is used.
  return <span className={tone === "light" ? "text-accent-strong" : "text-accent"}>{children}</span>;
}
