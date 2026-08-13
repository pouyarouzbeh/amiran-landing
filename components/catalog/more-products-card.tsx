import { RiceSprig } from "@/components/ui";
import { Icon } from "@/lib/icons";
import type { OrderLink, ProductSectionContent } from "@/lib/types";

type MoreProductsCardProps = {
  content: ProductSectionContent["moreProducts"];
  link: OrderLink;
};

export function MoreProductsCard({ content, link }: MoreProductsCardProps) {
  return (
    <a
      href={link.href}
      className="group relative isolate flex h-full min-h-[31rem] flex-col overflow-hidden rounded-[1.5rem] border border-[#bfa767]/55 bg-[radial-gradient(circle_at_top_right,rgba(216,180,98,0.18),transparent_38%),linear-gradient(145deg,#0d4936,#063326)] p-7 text-white shadow-[0_22px_58px_rgba(6,47,35,0.22)] transition duration-500 hover:-translate-y-1 hover:border-[#d4bc7d] hover:shadow-[0_26px_66px_rgba(6,47,35,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f5eddf]"
    >
      <RiceSprig className="pointer-events-none absolute -end-4 top-8 w-36 rotate-[-12deg] text-[#e0c477]/28" />
      <span className="text-[0.6875rem] font-bold tracking-[0.12em] text-[#e3cf98]">{content.eyebrow}</span>

      <div className="mt-auto">
        <h3 className="text-[1.65rem] font-bold leading-[1.5]">{content.title}</h3>
        <p className="mt-4 text-sm leading-7 text-white/65">{content.description}</p>
        <span className="mt-7 inline-flex items-center gap-2 border-b border-[#e8d397]/45 pb-1.5 text-sm font-bold text-[#f1dfa8]">
          {content.linkLabel}
          <Icon name="chevronLeft" size={17} />
        </span>
      </div>
    </a>
  );
}
