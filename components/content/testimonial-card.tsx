import type { Testimonial } from "@/lib/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="relative">
      <div className="mb-7 flex items-center gap-3 text-amber-600" aria-hidden="true">
        <span className="text-5xl font-serif leading-none">“</span>
        <span className="h-px w-16 bg-amber-500/45" />
      </div>
      <blockquote className="max-w-3xl text-lg font-medium leading-[2.1] text-forest-950 sm:text-2xl sm:leading-[2] lg:text-[1.7rem]">
        {testimonial.quote}
      </blockquote>
      <div className="mt-8 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full border border-amber-500/35 bg-amber-400/10" aria-hidden="true">
          <span className="size-2 rounded-full bg-amber-500" />
        </span>
        <p className="text-sm font-black text-forest-950 sm:text-base">{testimonial.name}</p>
      </div>
    </article>
  );
}
