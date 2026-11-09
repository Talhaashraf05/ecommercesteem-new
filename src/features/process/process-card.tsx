"use client";

/**
 * One "How we work" step as a glass card. On mouse hover or keyboard focus:
 * - a brand spotlight tracks the pointer (CSS vars set on pointermove, no loop),
 * - the step number drifts up into an outlined ghost watermark,
 * - the description hands over to the timeframe + deliverables checklist
 *   (both stacked in one grid cell, so the card never changes height),
 * - a bar fills to show how far through the process this step is.
 * All motion is declarative springs toggled by state (reduced motion is
 * handled globally). Touch has no hover: a tap focuses the card instead.
 */

import { animated, useSpring, useSprings } from "@react-spring/web";
import { useState } from "react";

import { HoverRing } from "@/components/ui/hover-ring";
import type { ProcessStep } from "@/content/schemas";

const SPRING = { tension: 260, friction: 26 };

const Check = () => (
  <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ProcessCard = ({ step, index, total }: { step: ProcessStep; index: number; total: number }) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const on = hovered || focused;

  const s = useSpring({ t: on ? 1 : 0, config: SPRING });
  // Staggered by delay (not useTrail: its chained springs recurse in this build).
  const trail = useSprings(
    step.deliverables.length,
    step.deliverables.map((_, i) => ({
      opacity: on ? 1 : 0,
      x: on ? 0 : -12,
      delay: on ? 120 + i * 70 : 0,
      config: SPRING,
    })),
  );

  return (
    <HoverRing className="h-full rounded-3xl">
      <article
        tabIndex={0}
        aria-labelledby={`process-step-${step.number}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="group relative flex h-full min-h-96 flex-col overflow-hidden rounded-3xl border border-line bg-surface-glass p-8 outline-none backdrop-blur-md transition-colors duration-200 hover:border-line-strong focus-visible:border-line-strong"
      >
        {/* Pointer spotlight */}
        <animated.span
          aria-hidden="true"
          style={{ opacity: s.t }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(18rem_circle_at_var(--mx,50%)_var(--my,0%),color-mix(in_srgb,var(--brand)_22%,transparent),transparent_70%)]"
        />

        {/* Ghost number: drifts up and grows into an outlined watermark */}
        <animated.span
          aria-hidden="true"
          style={{
            opacity: s.t.to([0, 1], [0, 0.6]),
            transform: s.t.to((t) => `translate3d(0, ${(1 - t) * 24}px, 0) scale(${0.85 + t * 0.15})`),
          }}
          className="pointer-events-none absolute -bottom-6 -right-2 origin-bottom-right font-display text-[9rem] font-bold leading-none text-transparent [-webkit-text-stroke:thin_var(--line-strong)]"
        >
          {step.number}
        </animated.span>

        <div className="relative flex items-start justify-between gap-4">
          <animated.span
            style={{ transform: s.t.to((t) => `translate3d(0, ${-t * 4}px, 0)`) }}
            className="font-display text-stat leading-none text-brand"
          >
            {step.number}
          </animated.span>
          <animated.span
            style={{ opacity: s.t, transform: s.t.to((t) => `translate3d(${(1 - t) * 8}px, 0, 0)`) }}
            className="rounded-full border border-line-strong bg-surface-raised px-3 py-1 text-kicker text-brand-glow"
          >
            {step.timeframe}
          </animated.span>
        </div>

        <h3 id={`process-step-${step.number}`} className="relative mt-8 font-display text-h3 font-semibold leading-title text-fg">
          {step.title}
        </h3>

        {/* Description and deliverables share one cell: swap without reflow */}
        <div className="relative mt-4 grid flex-1 [&>*]:col-start-1 [&>*]:row-start-1">
          <animated.p
            style={{
              opacity: s.t.to([0, 1], [1, 0]),
              transform: s.t.to((t) => `translate3d(0, ${-t * 12}px, 0)`),
            }}
            className="text-muted"
          >
            {step.description}
          </animated.p>
          <div>
            <p className="sr-only">Deliverables:</p>
            <ul className="flex flex-col gap-3">
              {trail.map((style, i) => (
                <animated.li
                  key={step.deliverables[i]}
                  style={{ opacity: style.opacity, transform: style.x.to((x) => `translate3d(${x}px, 0, 0)`) }}
                  className="flex items-start gap-2.5 text-fg"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-glow">
                    <Check />
                  </span>
                  <span className="text-sm leading-snug">{step.deliverables[i]}</span>
                </animated.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process progress: fills to this step's share of the journey */}
        <div aria-hidden="true" className="relative mt-8 h-px w-full bg-line">
          <animated.span
            style={{ transform: s.t.to((t) => `scaleX(${t * ((index + 1) / total)})`) }}
            className="absolute inset-0 origin-left bg-linear-to-r from-brand to-brand-glow shadow-[0_0_0.75rem_var(--brand-glow)]"
          />
        </div>
        <p aria-hidden="true" className="relative mt-3 text-kicker tabular-nums text-muted">
          Step {index + 1} of {total}
        </p>
      </article>
    </HoverRing>
  );
};
