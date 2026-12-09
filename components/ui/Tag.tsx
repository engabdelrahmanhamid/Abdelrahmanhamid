import type { ReactNode } from "react";

type TagProps = {
  /** `neutral` on light backgrounds, `accent` for emphasis on light, `dark` on ink or images. */
  tone?: "neutral" | "accent" | "dark";
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
};

const tones = {
  neutral: "bg-black/5 text-black/70",
  accent: "bg-accent/10 text-accent-strong",
  dark: "bg-white/15 text-white",
};

const sizes = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

/** Small chip for categories and platforms (Company, Salla, Zid, SaaS…). */
export default function Tag({ tone = "neutral", size = "md", className = "", children }: TagProps) {
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${sizes[size]} ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
