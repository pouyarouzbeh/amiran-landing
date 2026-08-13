import Link from "next/link";

import { MediaFrame, RiceSprig } from "@/components/ui";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

type CategoryCardProps = {
  category: Category;
  className?: string;
};

export function CategoryCard({ category, className }: CategoryCardProps) {
  const titleId = `category-${category.id}-title`;

  return (
    <Link
      href="#latest-products"
      aria-labelledby={titleId}
      className={cn(
        "group relative mx-auto flex h-full w-full max-w-xl flex-col rounded-[1.625rem] border border-[#d9d2c3] bg-[#fffefa]/95 p-3.5 text-start shadow-[0_18px_44px_rgba(27,51,36,0.11)] outline-none backdrop-blur-[2px] transition-shadow duration-300 hover:shadow-[0_24px_52px_rgba(45,62,43,0.16)] focus-visible:z-10 focus-visible:ring-4 focus-visible:ring-amber-500/45 sm:p-4 lg:max-w-none",
        className,
      )}
    >
      <div className="relative aspect-[3/2] w-full overflow-visible">
        <MediaFrame
          asset={category.image}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, (min-width: 640px) 34rem, calc(100vw - 3.75rem)"
          className="h-full w-full rounded-[1.45rem] bg-[#f7f0e2] shadow-[inset_0_0_0_1px_rgba(198,161,91,0.12)]"
          imageClassName="object-cover transition duration-500 group-hover:scale-[1.025]"
        />
        <RiceSprig
          className="pointer-events-none absolute -start-2 bottom-1 z-10 w-[6.4rem] rotate-[8deg] text-[#d6c397] drop-shadow-[0_3px_4px_rgba(80,64,29,0.08)]"
        />
      </div>

      <div className="flex min-h-[7.25rem] items-center px-1 py-4 sm:min-h-[7.75rem] sm:px-2 sm:py-5">
        <div className="min-w-0 flex-1">
          <h3
            id={titleId}
            className="text-xl font-bold leading-[1.45] text-[#073b2b] sm:text-2xl"
          >
            {category.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium leading-7 text-[#61776b]">
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
