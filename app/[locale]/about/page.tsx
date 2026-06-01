import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { Icon, type IconName } from "@/components/Icon";

const VALUE_ICONS: IconName[] = ["Wrench", "CheckCircle", "MapPin", "Star"];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const a = dict.about;

  return (
    <>
      {/* Header - heading + overview / portrait image */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{a.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-5xl md:text-6xl">{a.heading}</h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              {a.overview}
            </p>
          </Reveal>
          <Reveal delay={0.1} as="div">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/live-band.jpg"
                alt="Performers on stage during a live show"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="brand-photo object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Tagline feature - full-bleed image with overlay statement */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/confetti.jpg"
          alt=""
          fill
          sizes="100vw"
          className="brand-photo -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ink/70" />
        <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-36">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl text-white md:text-6xl">
              {a.taglineHeading}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/85">{a.taglineBody}</p>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl">{a.visionHeading}</h2>
            <p className="mt-6 text-xl leading-relaxed text-muted">{a.visionBody}</p>
          </Reveal>
        </div>
      </Section>

      {/* Values - icon grid */}
      <Section className="bg-surface">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">{a.valuesHeading}</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {a.values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 2) * 0.08}>
              <div className="flex gap-5 border-t border-line pt-6">
                <Icon name={VALUE_ICONS[i]} size={32} className="shrink-0 text-accent" />
                <div>
                  <h3 className="font-display text-2xl">{v.title}</h3>
                  <p className="mt-2 text-muted">{v.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection dict={dict} locale={l} />
    </>
  );
}
