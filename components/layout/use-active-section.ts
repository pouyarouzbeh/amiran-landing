"use client";

import { useEffect, useState } from "react";

import type { NavigationItem } from "@/lib/types";

export function useActiveSection(items: NavigationItem[]) {
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "#home");

  useEffect(() => {
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      const marker = Math.min(window.innerHeight * 0.32, 220);
      let nextHref = items[0]?.href ?? "#home";

      for (const item of items) {
        if (!item.href.startsWith("#")) continue;

        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= marker) {
          nextHref = item.href;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        nextHref = items.at(-1)?.href ?? nextHref;
      }

      setActiveHref((current) => (current === nextHref ? current : nextHref));
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [items]);

  return activeHref;
}
