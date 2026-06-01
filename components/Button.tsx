import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "onAccent";

const base =
  "group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide uppercase transition-transform duration-200 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // White text on cobalt. WCAG AA passes in both themes via tokens.
  primary: "bg-accent text-accent-ink hover:opacity-90",
  // Outlined, inherits ink. Strong contrast on bg/surface.
  secondary: "border border-ink/40 text-ink hover:border-ink hover:bg-ink/5",
  // For use on the cobalt CTA band: inverted.
  onAccent: "bg-accent-ink text-accent hover:opacity-90",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  withArrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {withArrow && (
        <Icon
          name="ArrowRight"
          className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          size={18}
        />
      )}
    </Link>
  );
}
