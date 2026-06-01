import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { SERVICES } from "@/lib/services";
import { Container, Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { Icon, type IconName } from "@/components/Icon";

const CAPABILITY_ICONS: Record<string, IconName> = {
  design: "PaintBrush",
  production: "Wrench",
  management: "CheckCircle",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const isEn = l === "en";

  const previewServices = SERVICES.slice(0, 6);

  return (
    <>
      {/* HERO - asymmetric split */}
      <section className="relative">
        <Container className="grid items-center gap-10 py-16 md:py-20 lg:min-h-[86dvh] lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow>{dict.hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
                {dict.hero.titleLead}{" "}
                <span
                  className={`text-accent ${isEn ? "italic" : ""}`}
                  style={{ lineHeight: 1.1 }}
                >
                  {dict.hero.titleHighlight}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-md text-lg text-muted">{dict.hero.subtitle}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href={`/${l}/contact`} withArrow>
                  {dict.hero.ctaPrimary}
                </ButtonLink>
                <ButtonLink href={`/${l}/services`} variant="secondary">
                  {dict.hero.ctaSecondary}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 -z-10 hidden bg-accent/90 lg:block ltr:translate-x-6 ltr:translate-y-6 rtl:-translate-x-6 rtl:translate-y-6" />
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[3/2] lg:aspect-[4/5]">
              <Image
                src="/images/hero-celebration.jpg"
                alt="Confetti falling over a crowd at a live event"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="brand-photo object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* INTRO - full-width editorial statement */}
      <Section className="border-y border-line">
        <Reveal>
          <p className="mx-auto max-w-4xl text-center font-display text-3xl leading-snug md:text-4xl lg:text-[2.75rem]">
            {dict.intro.statement}
          </p>
        </Reveal>
      </Section>

      {/* CAPABILITIES - asymmetric bento (3 cells) */}
      <Section>
        <Reveal>
          <h2 className="max-w-2xl text-4xl md:text-5xl">{dict.capabilities.heading}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {/* Large cell with image */}
          <Reveal className="md:col-span-7" as="div">
            <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden p-8 text-white">
              <Image
                src="/images/stage-lights.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="brand-photo -z-10 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <Icon
                name={CAPABILITY_ICONS[dict.capabilities.items[0].key]}
                size={36}
              />
              <h3 className="mt-4 font-display text-3xl">
                {dict.capabilities.items[0].title}
              </h3>
              <p className="mt-2 max-w-md text-white/85">
                {dict.capabilities.items[0].body}
              </p>
            </article>
          </Reveal>

          {/* Two stacked text cells */}
          <div className="grid gap-5 md:col-span-5">
            {dict.capabilities.items.slice(1).map((item, i) => (
              <Reveal key={item.key} delay={i * 0.08} as="div" className="h-full">
                <article className="flex h-full flex-col border border-line bg-surface p-8">
                  <Icon
                    name={CAPABILITY_ICONS[item.key]}
                    size={32}
                    className="text-accent"
                  />
                  <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* SERVICES PREVIEW - catalog card grid */}
      <Section className="bg-surface">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="max-w-xl text-4xl md:text-5xl">{dict.servicesPreview.heading}</h2>
            <p className="mt-5 max-w-md text-muted">{dict.servicesPreview.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href={`/${l}/services`}
              className="group inline-flex items-center gap-2 text-sm uppercase tracking-wide text-accent"
            >
              {dict.servicesPreview.viewAll}
              <Icon
                name="ArrowRight"
                size={18}
                className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewServices.map((s, i) => (
            <ServiceCard
              key={s.id}
              icon={s.icon}
              image={s.image}
              title={s.title[l]}
              desc={s.desc[l]}
              index={i}
            />
          ))}
        </div>
      </Section>

      {/* VISION - image + text split */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal as="div">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/ballroom.jpg"
                alt="An elegant event hall set for a celebration"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="brand-photo object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl">{dict.vision.heading}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              {dict.vision.body}
            </p>
          </Reveal>
        </div>
      </Section>

      <CTASection dict={dict} locale={l} />
    </>
  );
}
