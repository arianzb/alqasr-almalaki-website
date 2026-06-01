import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Logo({
  locale,
  dict,
  onAccent = false,
}: {
  locale: Locale;
  dict: Dictionary;
  onAccent?: boolean;
}) {
  const sub = locale === "ar" ? "للحفلات" : "Events";
  const markClass = onAccent ? "mark-on-accent" : "mark-invert-dark";

  return (
    <Link
      href={`/${locale}`}
      className="group inline-flex items-center gap-3"
      aria-label={dict.brand.name}
    >
      <Image
        src="/logo/logo-mark.png"
        alt=""
        width={44}
        height={44}
        className={`h-10 w-10 object-contain ${markClass}`}
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-wide">
          {dict.brand.short}
        </span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.34em] opacity-70">
          {sub}
        </span>
      </span>
    </Link>
  );
}
