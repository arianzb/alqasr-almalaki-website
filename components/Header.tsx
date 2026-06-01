"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ButtonLink } from "./Button";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "";
  const reduce = useReducedMotion();

  const links = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo locale={locale} dict={dict} />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-sm tracking-wide transition-colors hover:text-ink ${
                isActive(l.href) ? "text-ink" : "text-muted"
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute -bottom-1.5 start-0 h-px w-full bg-accent" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher locale={locale} />
          <span aria-hidden className="h-4 w-px bg-line" />
          <ButtonLink href={`/${locale}/contact`} className="px-5 py-2.5">
            {dict.nav.cta}
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center p-2 lg:hidden"
          aria-label={dict.nav.menu}
        >
          <List size={26} weight="light" />
        </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-y-0 end-0 flex w-[82%] max-w-sm flex-col bg-bg p-6 shadow-2xl"
              initial={reduce ? false : { x: locale === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo locale={locale} dict={dict} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-2"
                  aria-label={dict.nav.close}
                >
                  <X size={24} weight="light" />
                </button>
              </div>

              <nav className="mt-10 flex flex-col gap-6">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-5 border-t border-line pt-6">
                <LanguageSwitcher locale={locale} className="text-base" />
                <ButtonLink
                  href={`/${locale}/contact`}
                  withArrow
                  className="w-full"
                >
                  {dict.nav.cta}
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
