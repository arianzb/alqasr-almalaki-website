import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

// Small uppercase label above a heading. Use sparingly (max 1 per 3 sections).
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="block text-xs uppercase tracking-[0.28em] text-accent">
      {children}
    </span>
  );
}
