import { TestimonialCarousel } from "@/components/content/testimonial-carousel";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { Testimonial } from "@/lib/types";

export function CommunitySection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Section id="community" aria-labelledby="community-title" tone="cream">
      <Container>
        <SectionHeading id="community-title" eyebrow="تجربه‌ی واقعی امیران" title="اعتماد، از گفت‌وگوی واقعی می‌آید" description="بازخوردهای تأییدشده به‌مرور در این بخش قرار می‌گیرند؛ فعلاً برای شناخت محصول با ما در ارتباط باشید." />
        <TestimonialCarousel testimonials={testimonials} />
      </Container>
    </Section>
  );
}
