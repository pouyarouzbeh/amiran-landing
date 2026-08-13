import { NewsletterForm } from "@/components/content/newsletter-form";
import { Container, Section, SectionHeading } from "@/components/ui";

export function NewsletterSection() {
  return (
    <Section id="newsletter" aria-labelledby="newsletter-title" tone="cream" className="!bg-[#fbfaf7] py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[#173d2b] px-6 py-9 text-white shadow-soft sm:px-10 sm:py-11 lg:px-14">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(230,211,172,0.15),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_55%)]" aria-hidden="true" />
          <div className="grid items-end gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <SectionHeading
              id="newsletter-title"
              eyebrow="خبرنامه امیران"
              title="از تخفیف‌ها و محصولات جدید باخبر شوید"
              description="ایمیل‌تان را ثبت کنید تا وقتی سرویس خبرنامه فعال شد، راهنمایی‌ها و خبرهای امیران را از دست ندهید."
              align="start"
              light
              className="!mb-0"
            />
            <NewsletterForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
