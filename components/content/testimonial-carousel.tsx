"use client";

import { useEffect, useState, type CSSProperties } from "react";

import { Icon } from "@/lib/icons";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

import { TestimonialCard } from "./testimonial-card";
import styles from "./testimonial-carousel.module.css";

const AUTOPLAY_MS = 6500;

export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setReducedMotion(mediaQuery.matches);

    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);

    return () => mediaQuery.removeEventListener("change", syncReducedMotion);
  }, []);

  useEffect(() => {
    if (testimonials.length < 2 || isPaused || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [active, isPaused, reducedMotion, testimonials.length]);

  if (!testimonials.length) {
    return (
      <div className="rounded-[2rem] border border-white/70 bg-white/45 px-6 py-12 text-center shadow-card backdrop-blur-xl sm:px-10">
        <p className="text-sm font-medium leading-8 text-forest-800/65">نظر مشتری پس از تأیید در اینجا نمایش داده می‌شود.</p>
      </div>
    );
  }

  const activeIndex = active < testimonials.length ? active : 0;
  const current = testimonials[activeIndex] ?? testimonials[0];
  const progressStyle = { "--testimonial-duration": String(AUTOPLAY_MS) + "ms" } as CSSProperties;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className={styles.shell}>
        <div className="pointer-events-none absolute -end-20 -top-24 size-64 rounded-full border border-amber-500/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -start-16 size-72 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_8rem] lg:gap-12 lg:p-14">
          <div>
            <div key={current.id} className={styles.slide} aria-live="polite">
              <TestimonialCard testimonial={current} />
            </div>

            {testimonials.length > 1 ? (
              <div className="mt-10 flex items-center gap-4" aria-hidden="true">
                <span className="size-1.5 rotate-45 bg-amber-500" />
                <div className="flex-1" style={progressStyle}>
                  <div className={styles.progressTrack}>
                    <span
                      key={activeIndex}
                      className={cn(styles.progressFill, (isPaused || reducedMotion) && styles.progressPaused)}
                    />
                  </div>
                </div>
                <span className="size-1.5 rotate-45 bg-amber-500/35" />
              </div>
            ) : null}
          </div>

          <div className="hidden items-end justify-center border-s border-forest-800/10 pb-1 lg:flex" aria-hidden="true">
            <div className="flex flex-col items-center gap-4 text-amber-600/65">
              <span className="h-24 w-px bg-gradient-to-b from-transparent via-amber-500/55 to-transparent" />
              <span className="size-2 rotate-45 border border-amber-500/70" />
              <span className="h-12 w-px bg-gradient-to-b from-amber-500/55 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {testimonials.length > 1 ? (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="نظر قبلی"
            onClick={() => setActive((activeIndex - 1 + testimonials.length) % testimonials.length)}
            className="grid size-11 place-items-center rounded-full border border-forest-800/10 bg-white/70 text-forest-800 shadow-sm transition hover:border-amber-500/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Icon name="chevronRight" size={17} />
          </button>
          <div className="flex items-center gap-2 px-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                aria-label={"نمایش نظر " + (index + 1)}
                aria-pressed={activeIndex === index}
                onClick={() => setActive(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500",
                  activeIndex === index ? "w-7 bg-amber-500" : "w-2 bg-forest-800/20 hover:bg-forest-800/40",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="نظر بعدی"
            onClick={() => setActive((activeIndex + 1) % testimonials.length)}
            className="grid size-11 place-items-center rounded-full border border-forest-800/10 bg-white/70 text-forest-800 shadow-sm transition hover:border-amber-500/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Icon name="chevronLeft" size={17} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
