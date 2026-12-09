import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  /** `light` = on light backgrounds (AA-contrast orange), `dark` = on dark backgrounds. */
  tone?: "light" | "dark";
  as?: "p" | "h2";
  id?: string;
  className?: string;
};

/** Small uppercase label shown above section titles. */
export default function Eyebrow({ children, tone = "light", as: Tag = "p", id, className = "" }: EyebrowProps) {
  return (
    <Tag
      id={id}
      className={`font-sans text-[11px] font-bold uppercase tracking-[0.3em] sm:text-xs ${
        tone === "light" ? "text-accent-strong" : "text-accent-soft"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
