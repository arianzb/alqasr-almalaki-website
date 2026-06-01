import Link from "next/link";

// Rendered inside the localized <html> from [locale]/layout.
export default function LocaleNotFound() {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-[1400px] flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-display text-7xl text-accent">404</p>
      <h1 className="mt-4 text-3xl">This page could not be found.</h1>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-ink/40 px-6 py-3 text-sm uppercase tracking-wide transition-colors hover:border-ink hover:bg-ink/5"
      >
        Back to home
      </Link>
    </div>
  );
}
