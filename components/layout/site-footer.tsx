import Link from "next/link";

import { BrandMark } from "@/components/layout/brand-mark";
import { Container, RiceSprig } from "@/components/ui";
import { Icon } from "@/lib/icons";
import type { FooterContent, NavigationItem, SiteConfig } from "@/lib/types";

type SiteFooterProps = {
  config: SiteConfig;
  content: FooterContent;
};

function FooterLink({ link }: { link: NavigationItem }) {
  const external = link.href.startsWith("http") || link.href.startsWith("tel:") || link.href.startsWith("mailto:");
  const className = "group inline-flex min-h-9 items-center gap-2 rounded-lg text-sm text-white/62 transition hover:text-rice-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
  const copy = (
    <>
      <span className="size-1.5 rotate-45 border border-amber-300/55 transition group-hover:bg-amber-300" aria-hidden="true" />
      {link.label}
    </>
  );

  return external ? (
    <a
      href={link.href}
      target={link.href.startsWith("http") ? "_blank" : undefined}
      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
      className={className}
    >
      {copy}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {copy}
    </Link>
  );
}

export function SiteFooter({ config, content }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative isolate scroll-mt-6 overflow-hidden bg-[#071d15] text-white" aria-labelledby="footer-title">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-amber-300/55 to-transparent" />
        <div className="absolute -end-48 -top-56 size-[34rem] rounded-full border border-amber-300/10" />
        <div className="absolute -bottom-72 -start-40 size-[38rem] rounded-full bg-amber-400/[0.055] blur-3xl" />
        <RiceSprig className="absolute -end-20 bottom-10 w-[28rem] -rotate-12 text-amber-200/[0.055]" />
      </div>

      <Container className="relative pb-7 pt-14 sm:pt-16 lg:pt-20">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-amber-200/20 bg-[linear-gradient(115deg,rgba(255,255,255,0.1),rgba(255,255,255,0.035))] px-6 py-7 shadow-[0_24px_70px_rgba(2,13,9,0.28)] backdrop-blur-md sm:px-8 sm:py-9 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-11">
          <div className="pointer-events-none absolute -end-16 -top-20 -z-10 size-56 rounded-full bg-amber-300/[0.09] blur-3xl" aria-hidden="true" />
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.13em] text-amber-200/78">{content.eyebrow}</p>
            <h2 id="footer-title" className="mt-3 text-2xl font-bold leading-[1.55] text-white sm:text-3xl lg:text-[2.15rem]">
              {content.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/58 sm:text-[0.9375rem] sm:leading-8">{content.description}</p>
          </div>
          <a
            href={config.phoneHref}
            className="mt-6 inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-2xl border border-amber-200/65 bg-gradient-to-b from-amber-300 to-amber-500 px-6 text-sm font-bold text-forest-950 shadow-[0_14px_32px_rgba(1,15,10,0.28)] transition hover:-translate-y-0.5 hover:from-amber-200 hover:to-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950 lg:mt-0"
          >
            <Icon name="phone" size={18} strokeWidth={1.8} />
            {content.ctaLabel}
          </a>
        </div>

        <div className="grid gap-12 py-12 sm:py-14 lg:grid-cols-[1.05fr_2fr] lg:gap-20 lg:py-16">
          <div className="max-w-md">
            <BrandMark />
            <p className="mt-6 text-sm leading-8 text-white/52">{config.description}</p>
            <div className="mt-7 flex items-center gap-3 text-xs font-bold text-amber-200/72">
              <span className="h-px w-9 bg-amber-300/45" aria-hidden="true" />
              <span>{content.signature}</span>
            </div>
          </div>

          <nav aria-label="لینک‌های فوتر" className="grid gap-9 sm:grid-cols-3 sm:gap-6">
            {content.groups.map((group) => (
              <div key={group.title}>
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-amber-300/65" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-rice-100">{group.title}</h3>
                </div>
                <ul className="mt-5 grid gap-2">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {config.latinName}. {content.copyrightText}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="#home"
              aria-label={content.backToTopLabel}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg text-white/62 transition hover:text-rice-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {content.backToTopLabel}
              <Icon name="arrowUpLeft" size={14} />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
