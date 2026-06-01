import Link from "next/link";
import { fontVariables } from "./fonts";
import "./globals.css";

// Global fallback for unmatched routes outside any locale. Must carry its own
// <html>/<body> because the root layout lives under app/[locale].
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-[100dvh] flex-col items-center justify-center bg-bg px-5 text-center text-ink">
        <p className="font-display text-7xl text-accent">404</p>
        <h1 className="mt-4 text-3xl">This page could not be found.</h1>
        <Link
          href="/en"
          className="mt-8 inline-flex items-center gap-2 border border-ink/40 px-6 py-3 text-sm uppercase tracking-wide transition-colors hover:border-ink hover:bg-ink/5"
        >
          Back to home
        </Link>
      </body>
    </html>
  );
}
