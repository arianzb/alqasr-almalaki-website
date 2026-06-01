import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Container } from "./Section";
import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";

// Full-width cobalt band. One theme, accent-locked. Different layout family
// from every other section on the page.
export function CTASection({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative overflow-hidden bg-accent text-accent-ink">
      <Image
        src="/logo/logo-mark.png"
        alt=""
        width={520}
        height={520}
        aria-hidden
        className="mark-on-accent pointer-events-none absolute -bottom-16 end-[-3rem] w-[22rem] opacity-10"
      />
      <Container className="relative py-24 md:py-32">
        <Reveal className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl">{dict.cta.heading}</h2>
          <p className="mt-6 max-w-lg text-lg text-accent-ink/85">{dict.cta.body}</p>
          <div className="mt-10">
            <ButtonLink href={`/${locale}/contact`} variant="onAccent" withArrow>
              {dict.cta.button}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
