"use client";

/**
 * Hero scroll cue: a bare down-arrow button pinned to the bottom of a hero.
 * The chevron glides down through its box and fades, then re-enters from
 * the top, on a loop to draw the eye (driven by the shared ticker, per
 * ADR-0002 — never a self-running spring or CSS keyframe),
 * and a click smooth-scrolls to the section right after the hero.
 *
 * The bob runs only while the cue is on screen and is skipped under
 * `prefers-reduced-motion`, so the arrow simply sits still.
 */

import { useEffect, useRef } from "react";
import { subscribeToTicker } from "@/lib/animation/ticker";
import { ChevronDownIcon } from "./icons";

const PERIOD = 1800; // ms per glide
const TRAVEL = 7; // px the chevron travels each side of centre
const HEADER = 80; // fixed header (h-18 = 72px) plus a little breathing room

// One period: ease in from -TRAVEL to +TRAVEL, faded in/out at the ends, so the
// chevron reads as moving "down and through" rather than bouncing.
const glide = (t: number) => {
  const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  return { y: (eased * 2 - 1) * TRAVEL, opacity: Math.sin(t * Math.PI) };
};

interface LenisLike {
  scrollTo: (target: HTMLElement | number, opts?: { offset?: number }) => void;
}

export const ScrollCue = ({ label = "Scroll to content" }: { label?: string }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const icon = iconRef.current;
    if (!el || !icon) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let unsubscribe: (() => void) | null = null;
    const stop = () => {
      unsubscribe?.();
      unsubscribe = null;
    };
    const start = () => {
      if (unsubscribe) return;
      unsubscribe = subscribeToTicker(
        (time) => {
          const { y, opacity } = glide((time % PERIOD) / PERIOD);
          icon.style.transform = `translateY(${y.toFixed(2)}px)`;
          icon.style.opacity = opacity.toFixed(3);
        },
        () => 16, // ~60fps: the glide crosses the circle, so keep it smooth
      );
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
      else stop();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  const onClick = () => {
    const header = ref.current?.closest("header");
    const target = header?.nextElementSibling as HTMLElement | null;
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
    if (target) {
      // Skip the section's own top padding so content lands just under the header.
      const pad = parseFloat(getComputedStyle(target).paddingTop) || 0;
      const top = target.getBoundingClientRect().top + window.scrollY + pad - HEADER;
      if (lenis) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    const top = window.scrollY + window.innerHeight * 0.9;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group absolute bottom-8 left-1/2 z-10 flex size-12 -translate-x-1/2 items-center justify-center overflow-hidden text-fg transition-colors duration-200 hover:text-brand-glow motion-reduce:transition-none"
    >
      <span ref={iconRef} className="flex will-change-transform">
        <ChevronDownIcon className="size-5" />
      </span>
    </button>
  );
};
