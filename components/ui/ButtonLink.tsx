import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5";

// All current buttons sit on dark backgrounds (navbar, hero, contact banner).
const variants: Record<Variant, string> = {
  solid: "bg-white text-black hover:bg-white/90",
  outline: "border border-white text-white hover:bg-white hover:text-black",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-6 py-3 text-sm",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "children"> & {
  variant?: Variant;
  size?: Size;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

export default function ButtonLink({
  variant = "solid",
  size = "md",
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
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}
