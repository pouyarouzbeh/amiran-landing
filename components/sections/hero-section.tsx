import Link from "next/link";

import { Button, Container, MediaFrame } from "@/components/ui";
import { Icon } from "@/lib/icons";
import type { HeroContent } from "@/lib/types";

export function HeroSection({ hero }: { hero: HeroContent }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate min-h-[calc(100svh-5.25rem)] scroll-mt-24 overflow-hidden bg-forest-950 text-white lg:min-h-[calc(100svh-9.25rem)]">
      <MediaFrame
        asset={hero.image}
        priority
        sizes="100vw"
        className="!absolute inset-0 z-0 h-full w-full"
        imageClassName="object-cover"
      />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-l from-forest-950/92 via-forest-950/46 to-forest-950/[0.03]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-forest-950/15 via-transparent to-forest-950/10" />

      <Container wide className="relative z-10 flex min-h-[calc(100svh-5.25rem)] items-center pb-12 pt-10 sm:pb-16 sm:pt-12 lg:min-h-[calc(100svh-9.25rem)] lg:py-10 2xl:py-14">
        <div className="me-auto w-full max-w-[43rem] text-right lg:me-[3.5vw] lg:text-center xl:me-[5vw] 2xl:me-[6vw]">
          <h1
            id="hero-title"
            className="max-w-[43rem] text-[clamp(2.5rem,4.35vw,4.65rem)] font-bold leading-[1.22] tracking-[-0.035em] text-white"
          >
            {hero.title}
          </h1>

          <p className="mt-4 text-base font-medium leading-8 text-rice-100/88 sm:mt-5 sm:text-xl lg:text-[1.75rem] lg:leading-[2.55rem]">
            {hero.description}
          </p>

          <div className="mt-5 h-0.5 w-[4.5rem] bg-amber-400 lg:mx-auto" aria-hidden="true" />

          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-start lg:justify-center">
            <Button
              href={hero.primaryCta.href}
              variant="accent"
              className="min-h-14 !rounded-[0.875rem] border border-amber-200/45 !bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 px-7 text-[0.9375rem] font-bold sm:min-w-[14rem] sm:px-8 sm:text-base"
            >
              {hero.primaryCta.label}
            </Button>

            {hero.secondaryCta ? (
              <Link
                href={hero.secondaryCta.href}
                className="group inline-flex min-h-12 items-center gap-2 rounded-lg px-2 text-lg font-medium text-rice-100/90 underline decoration-amber-400 decoration-1 underline-offset-8 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {hero.secondaryCta.label}
                <Icon name="chevronLeft" size={18} className="text-amber-300 transition-transform group-hover:-translate-x-1" />
              </Link>
            ) : null}
          </div>

          <ul className="mx-auto mt-10 grid w-full max-w-[39rem] grid-cols-3 items-stretch sm:mt-12" aria-label="مزیت‌های امیران">
            {hero.trustItems.map((item) => (
              <li key={item.id} className="min-h-20 border-s border-white/25 text-center first:border-s-0">
                <div className="flex min-h-20 flex-col items-center justify-center gap-2 px-1.5 sm:px-4">
                  <Icon name={item.icon} size={38} strokeWidth={1.45} className="shrink-0 text-amber-200" />
                  <span className="text-[0.68rem] font-medium leading-5 text-rice-50/90 sm:text-[0.95rem] sm:leading-7">{item.title}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
