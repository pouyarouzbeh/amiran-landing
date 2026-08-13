import { ArticleCard } from "@/components/content/article-card";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { Article } from "@/lib/types";

export function EditorialSection({ articles }: { articles: Article[] }) {
  return (
    <Section tone="white" id="magazine" aria-labelledby="magazine-title">
      <Container>
        <SectionHeading id="magazine-title" eyebrow="مجله امیران" title="چیزهایی که انتخاب برنج را ساده‌تر می‌کنند" description="محتوای آموزشی و واقعی امیران به‌زودی منتشر می‌شود." />
        {articles.length ? (
          <div className="grid gap-5 md:grid-cols-3">{articles.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
        ) : (
          <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-dashed border-[#d8cfbd] bg-[#fbfaf7] px-6 py-12 text-center sm:px-10">
            <span className="text-3xl">✦</span>
            <h3 className="mt-4 text-xl font-black text-forest-900">اولین مقاله‌ها در راه‌اند</h3>
            <p className="mt-3 text-sm leading-7 text-forest-800/55">راهنماهای انتخاب، نگهداری و پخت برنج را بعد از آماده‌شدن محتوای واقعی اینجا اضافه می‌کنیم.</p>
          </div>
        )}
      </Container>
    </Section>
  );
}
