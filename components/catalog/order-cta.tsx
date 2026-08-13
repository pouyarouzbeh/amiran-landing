import Image from "next/image";

import { Button, Container } from "@/components/ui";
import { Icon } from "@/lib/icons";
import type { ImageAsset, OrderLink } from "@/lib/types";

type OrderCtaProps = {
  image: ImageAsset;
  title: string;
  description: string;
  link: OrderLink;
};

export function OrderCTA({ image, title, description, link }: OrderCtaProps) {
  return (
    <Container className="mt-14 sm:mt-16">
      <div id="order" className="relative isolate scroll-mt-40 overflow-hidden rounded-[2rem] border border-[#d8c49d] bg-[#f8f2e7] px-5 py-5 text-forest-950 shadow-[0_22px_70px_rgba(113,80,35,0.12)] sm:px-7 sm:py-7 lg:px-8">
        <div className="pointer-events-none absolute -end-24 -top-28 z-0 size-72 rounded-full border border-amber-500/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -start-20 z-0 size-72 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.78fr)] lg:items-center lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" aria-hidden="true" />
              <span className="text-[0.6875rem] font-bold tracking-[0.18em] text-amber-600">سفارش مستقیم از امیران</span>
            </div>
            <h2 className="mt-4 text-2xl font-black leading-[1.45] text-forest-950 sm:text-3xl lg:text-[2.15rem]">{title}</h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-forest-900/65 sm:text-[0.9375rem]">{description}</p>
            <Button href={link.href} variant="accent" className="mt-7 min-h-14 rounded-[0.9rem] px-6 shadow-[0_12px_28px_rgba(200,135,36,0.2)] sm:px-7">
              <Icon name="phone" size={17} />
              {link.label}
            </Button>
          </div>
          <div className="relative min-h-[15rem] overflow-hidden rounded-[1.5rem] border border-white/80 bg-[#e7d5b4] shadow-[0_16px_40px_rgba(113,80,35,0.12)] sm:min-h-[18rem]">
            <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover object-[24%_center] saturate-[0.82]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#432b1d]/25 via-transparent to-white/20" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-white/35" aria-hidden="true" />
          </div>
        </div>
      </div>
    </Container>
  );
}
