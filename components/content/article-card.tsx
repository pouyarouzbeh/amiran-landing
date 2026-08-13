import Link from "next/link";

import { MediaFrame } from "@/components/ui";
import { Icon } from "@/lib/icons";
import type { Article } from "@/lib/types";

export function ArticleCard({ article }: { article: Article }) {
  const href = article.href ?? "#latest-products";

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-forest-800/10 bg-white p-2 shadow-card">
      <MediaFrame asset={article.image} sizes="(min-width: 1024px) 33vw, 90vw" className="aspect-[1.8] rounded-[1.15rem] bg-rice-100" imageClassName="object-cover" />
      <div className="p-4 sm:p-5">
        <span className="text-xs font-bold text-forest-600">مجله امیران</span>
        <h3 className="mt-2 text-lg font-black text-forest-900">{article.title}</h3>
        <p className="mt-2 text-xs leading-6 text-forest-800/55">{article.excerpt}</p>
        <Link href={href} className="mt-4 inline-flex items-center gap-2 text-xs font-black text-forest-800 hover:text-amber-600">
          مطالعه‌ی بیشتر
          <Icon name="arrowUpLeft" size={15} />
        </Link>
      </div>
    </article>
  );
}
