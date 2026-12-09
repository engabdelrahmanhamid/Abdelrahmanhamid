import type { ReactNode } from "react";

export type SectionTone = "paper" | "mist" | "ink" | "accent";

const tones: Record<SectionTone, string> = {
  paper: "bg-white text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white",
  // Brand orange band. Keep text black on it (white fails contrast).
  accent: "bg-accent text-ink",
};

type SectionProps = {
  id?: string;
  /** id of the section's heading, for `aria-labelledby`. */
  labelledBy?: string;
  tone?: SectionTone;
  className?: string;
  /** Extra classes for the inner `max-w-7xl` container. */
  containerClassName?: string;
  children: ReactNode;
};

/** Page section with the shared container width, gutters and vertical rhythm. */
export default function Section({
  id,
  labelledBy,
  tone = "paper",
  className = "",
  containerClassName = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`px-5 py-20 sm:px-8 sm:py-28 ${tones[tone]} ${className}`}
    >
      <div className={`mx-auto max-w-7xl ${containerClassName}`}>{children}</div>
    </section>
  );
}
