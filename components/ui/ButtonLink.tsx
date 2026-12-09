import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "accent";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5";

type Surface = "dark" | "light";

/** Styles keyed by the background the button sits on. */
const variants: Record<Surface, Record<Variant, string>> = {
  dark: {
    solid: "bg-white text-black hover:bg-white/90",
    outline: "border border-white text-white hover:bg-white hover:text-black",
    accent: "bg-accent text-black hover:bg-accent-soft",
  },
  light: {
    solid: "bg-black text-white hover:bg-black/85",
    outline: "border border-black text-black hover:bg-black hover:text-white",
    accent: "bg-accent text-black hover:bg-accent-soft",
  },
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-6 py-3 text-sm",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "children"> & {
  variant?: Variant;
  size?: Size;
  /** Background the button sits on. Defaults to dark (navbar, hero, contact banner). */
  surface?: Surface;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

export default function ButtonLink({
  variant = "solid",
  size = "md",
  surface = "dark",
  external = false,
  icon,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={`${base} ${variants[surface][variant]} ${sizes[size]} ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}
