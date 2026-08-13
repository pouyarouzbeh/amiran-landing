import { GuideCard } from "@/components/content/guide-card";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { GuideCardData } from "@/lib/types";

export function GuideSection({ guides }: { guides: GuideCardData[] }) {
  return (
    <Section id="guide" aria-labelledby="guide-title" tone="white">
      <Container>
        <SectionHeading id="guide-title" eyebrow="راهنمای انتخاب برنج" title="انتخابت را با سبک زندگی‌ات هماهنگ کن" description="نوع مصرف، تعداد نفرات و سلیقه‌ی خانواده سه سرنخ ساده برای شروع هستند." />
        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide, index) => <GuideCard key={guide.id} guide={guide} featured={index === 1} />)}
        </div>
      </Container>
    </Section>
  );
}
