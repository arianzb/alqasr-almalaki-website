import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { SITE, mailtoHref } from "@/lib/site";
import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const c = dict.contact;

  return (
    <Section>
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="mt-6 text-5xl md:text-6xl">{c.heading}</h1>
          <p className="mt-7 text-lg leading-relaxed text-muted">{c.body}</p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Details + map */}
        <Reveal>
          <h2 className="text-sm uppercase tracking-[0.24em] text-muted">
            {c.detailsHeading}
          </h2>
          <ul className="mt-7 space-y-7">
            <li className="flex gap-4">
              <Icon name="Phone" size={24} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm text-muted">{c.phoneLabel}</p>
                <a href={SITE.phoneHref} className="text-lg transition-colors hover:text-accent" dir="ltr">
                  {SITE.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Icon name="Envelope" size={24} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm text-muted">{c.emailLabel}</p>
                <a href={mailtoHref} className="break-all text-lg transition-colors hover:text-accent">
                  {SITE.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Icon name="MapPin" size={24} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm text-muted">{c.addressLabel}</p>
                <p className="text-lg">{c.address}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Icon name="Clock" size={24} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm text-muted">{c.hoursLabel}</p>
                <p className="text-lg">{c.hours}</p>
              </div>
            </li>
          </ul>

          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 border border-ink/40 px-6 py-3 text-sm uppercase tracking-wide transition-colors hover:border-ink hover:bg-ink/5"
          >
            <Icon name="Whatsapp" size={20} className="text-accent" />
            {c.whatsappButton}
          </a>

          <div className="mt-10 overflow-hidden border border-line">
            <div className="aspect-[3/2] w-full">
              <iframe
                src={SITE.mapEmbed}
                title={c.address}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale"
                style={{ border: 0 }}
              />
            </div>
            <a
              href={SITE.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-t border-line px-4 py-3 text-sm text-accent transition-colors hover:bg-accent-soft"
            >
              <Icon name="MapPin" size={18} />
              {c.viewMap}
            </a>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          <h2 className="text-sm uppercase tracking-[0.24em] text-muted">
            {c.form.heading}
          </h2>
          <div className="mt-7">
            <ContactForm dict={dict} locale={l} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
