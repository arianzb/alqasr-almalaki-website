import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { SERVICES } from "@/lib/services";
import { Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = await getDictionary(l);
  const s = dict.services;

  return (
    <>
      {/* Header */}
      <Section>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h1 className="mt-6 text-5xl md:text-6xl">{s.heading}</h1>
            <p className="mt-8 text-lg leading-relaxed text-muted">{s.body}</p>
          </Reveal>
        </div>
      </Section>

      {/* Full catalog - 9 cells */}
      <Section className="pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              image={service.image}
              title={service.title[l]}
              desc={service.desc[l]}
              index={i}
            />
          ))}
        </div>
      </Section>

      {/* Process - 4 step columns connected by a hairline */}
      <Section className="bg-surface">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">{s.process.heading}</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-4">
          {s.process.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="border-t-2 border-accent pt-6">
                <h3 className="font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection dict={dict} locale={l} />
    </>
  );
}
