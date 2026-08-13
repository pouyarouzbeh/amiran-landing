"use client";

import { Children, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";

import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

import styles from "./product-rail.module.css";

type ProductRailProps = {
  id?: string;
  ariaLabel: string;
  navigationLabel: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
  className?: string;
};

type AnimationState = "idle" | "waiting" | "visible";
type ScrollDirection = "previous" | "next";

function scrollProducts(rail: HTMLDivElement | null, direction: ScrollDirection) {
  if (!rail) {
    return;
  }

  const distance = Math.max(280, Math.round(rail.clientWidth * 0.72));
  rail.scrollBy({
    left: direction === "next" ? -distance : distance,
    behavior: "smooth",
  });
}

export function ProductRail({
  id,
  ariaLabel,
  navigationLabel,
  previousLabel,
  nextLabel,
  children,
  className,
}: ProductRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, lastX: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [animationState, setAnimationState] = useState<AnimationState>("idle");
  const [navigationState, setNavigationState] = useState({ canGoPrevious: false, canGoNext: false });

  useEffect(() => {
    const rail = railRef.current;

    if (!rail || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setAnimationState("visible");
      return;
    }

    setAnimationState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationState("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const updateNavigationState = () => {
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const position = Math.min(maxScroll, Math.abs(rail.scrollLeft));
      const nextState = {
        canGoPrevious: position > 2,
        canGoNext: position < maxScroll - 2,
      };

      setNavigationState((currentState) =>
        currentState.canGoPrevious === nextState.canGoPrevious && currentState.canGoNext === nextState.canGoNext
          ? currentState
          : nextState,
      );
    };

    updateNavigationState();
    const animationFrame = window.requestAnimationFrame(updateNavigationState);
    const updateAfterFonts = () => updateNavigationState();
    void document.fonts?.ready.then(updateAfterFonts);
    window.addEventListener("load", updateNavigationState);
    rail.addEventListener("scroll", updateNavigationState, { passive: true });

    const resizeObserver = new ResizeObserver(updateNavigationState);
    resizeObserver.observe(rail);
    Array.from(rail.children).forEach((child) => resizeObserver.observe(child));

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("load", updateNavigationState);
      rail.removeEventListener("scroll", updateNavigationState);
      resizeObserver.disconnect();
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || (event.target as HTMLElement).closest("a, button")) {
      return;
    }

    dragState.current = { active: true, lastX: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) {
      return;
    }

    const delta = event.clientX - dragState.current.lastX;
    // Keep the content under the pointer in both LTR and Chrome's negative-scroll RTL model.
    event.currentTarget.scrollLeft -= delta;
    dragState.current.lastX = event.clientX;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) {
      return;
    }

    dragState.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    scrollProducts(event.currentTarget, event.key === "ArrowLeft" ? "next" : "previous");
  };

  return (
    <div className={cn(styles.root, className)}>
      {navigationState.canGoPrevious || navigationState.canGoNext ? (
        <div className={styles.controls} role="group" aria-label={navigationLabel}>
          <button
            type="button"
            className={cn(styles.control, styles.previousControl)}
            aria-label={previousLabel}
            aria-controls={id}
            disabled={!navigationState.canGoPrevious}
            onClick={() => scrollProducts(railRef.current, "previous")}
          >
            <Icon name="arrowLeft" size={17} strokeWidth={1.7} className="rotate-180" />
          </button>
          <button
            type="button"
            className={cn(styles.control, styles.nextControl)}
            aria-label={nextLabel}
            aria-controls={id}
            disabled={!navigationState.canGoNext}
            onClick={() => scrollProducts(railRef.current, "next")}
          >
            <Icon name="arrowLeft" size={17} strokeWidth={1.7} />
          </button>
        </div>
      ) : null}

      <div
        ref={railRef}
        id={id}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        className={cn(
          styles.rail,
          animationState === "waiting" && styles.waiting,
          animationState === "visible" && styles.visible,
          isDragging && styles.dragging,
        )}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {Children.map(children, (child, index) => (
          <div className={styles.item} style={{ "--item-index": index } as CSSProperties}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
