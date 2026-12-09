import type { ReactNode } from "react";

type CardProps = {
  as?: "div" | "li" | "article";
  /** `paper` = white card with a hairline border, `ink` = dark card for emphasis. */
  tone?: "paper" | "ink";
  className?: string;
  children: ReactNode;
};

const tones = {
  paper: "border-line bg-white text-ink",
  ink: "border-white/10 bg-ink text-white",
};

/** Rounded content card with the shared border and padding. */
export default function Card({ as: Tag = "div", tone = "paper", className = "", children }: CardProps) {
  return <Tag className={`rounded-3xl border p-6 sm:p-8 ${tones[tone]} ${className}`}>{children}</Tag>;
}
