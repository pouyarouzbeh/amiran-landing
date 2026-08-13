"use client";

import { useEffect, useRef } from "react";
import type { HTMLAttributes } from "react";

export function TrustMotionList({ children, ...props }: HTMLAttributes<HTMLUListElement>) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      list.dataset.motion = "visible";
      return;
    }

    list.dataset.motion = "armed";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        list.dataset.motion = "visible";
        observer.disconnect();
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -5% 0px",
      },
    );

    observer.observe(list);

    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={listRef} data-motion="static" {...props}>
      {children}
    </ul>
  );
}
