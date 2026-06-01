import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SITE, mailtoHref } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const year = new Date().getFullYear();

  const explore = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo locale={locale} dict={dict} />
            <p className="mt-6 max-w-sm text-muted">{dict.footer.blurb}</p>
            <p className="mt-4 font-display text-2xl">{dict.footer.tagline}</p>
          </div>

          <nav className="md:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.24em] text-muted">
              {dict.footer.explore}
            </h2>
            <ul className="mt-5 space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-ink/90 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.24em] text-muted">
              {dict.footer.reach}
            </h2>
            <ul className="mt-5 space-y-4 text-ink/90">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-start gap-3 transition-colors hover:text-accent"
                >
                  <Icon name="Phone" size={20} className="mt-0.5 shrink-0 text-accent" />
                  <span dir="ltr">{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={mailtoHref}
                  className="flex items-start gap-3 break-all transition-colors hover:text-accent"
                >
                  <Icon name="Envelope" size={20} className="mt-0.5 shrink-0 text-accent" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="MapPin" size={20} className="mt-0.5 shrink-0 text-accent" />
                <span>{dict.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.licensed}</p>
          <p>
            © {year} {dict.brand.name}. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
