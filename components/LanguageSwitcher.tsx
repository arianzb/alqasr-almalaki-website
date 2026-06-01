"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

export function LanguageSwitcher({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const other: Locale = locale === "en" ? "ar" : "en";

  const segments = pathname.split("/");
  segments[1] = other;
  const href = segments.join("/") || `/${other}`;

  const label = other === "ar" ? "العربية" : "English";

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className={`text-sm tracking-wide text-muted transition-colors hover:text-ink ${className}`}
    >
      {label}
    </Link>
  );
}
