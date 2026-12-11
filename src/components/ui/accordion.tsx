"use client";

// Single-open accordion. Open/close is smooth: one SpringValue `p` (0 closed → 1 open)
// per item is eased toward its target on the shared ticker (self-running springs don't
// progress in this project — ADR-0015), and drives the panel height, fade and the
// "+" rotation. Fully open the panel is `height: auto` so it reflows with the
// viewport; fully closed it is `visibility: hidden`, so its text is out of the
// accessibility tree and tab order. Reduced motion jumps straight to the target.
import { useEffect, useId, useRef, useState } from "react";
import { animated, useSpringValue } from "@react-spring/web";
import { subscribeToTicker } from "@/lib/animation/ticker";

export interface AccordionItem { id: string; q: string; a: string }

const TAU = 90; // ms time constant of the ease toward the target (~95% in 270ms)

const Item = ({
  item,
  isOpen,
  onToggle,
  base,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  base: string;
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const p = useSpringValue(isOpen ? 1 : 0);
  // First-render height only; React must not re-apply it on toggle (the ticker owns it).
  const [initialOpen] = useState(isOpen);

  useEffect(() => {
    const target = isOpen ? 1 : 0;
    const panel = panelRef.current;
    // Height is written here, not in render: it needs the measured content height.
    const set = (v: number) => {
      p.set(v);
      if (panel) panel.style.height = v >= 1 ? "auto" : `${v * panel.scrollHeight}px`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(target);
      return;
    }
    let last: number | null = null;
    const unsubscribe = subscribeToTicker(
      (time) => {
        const dt = last === null ? 16 : time - last;
        last = time;
        const v = p.get();
        const next = v + (target - v) * (1 - Math.exp(-dt / TAU));
        if (Math.abs(target - next) < 0.002) {
          set(target);
          unsubscribe();
        } else {
          set(next);
        }
      },
      () => 0,
    );
    return unsubscribe;
  }, [isOpen, p]);

  const btnId = `${base}-${item.id}-b`;
  const panelId = `${base}-${item.id}-p`;
  return (
    <div>
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg text-fg"
        >
          {item.q}
          <animated.span
            aria-hidden="true"
            className="text-brand"
            style={{ transform: p.to((v) => `rotate(${v * 45}deg)`) }}
          >
            +
          </animated.span>
        </button>
      </h3>
      <animated.div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        ref={panelRef}
        className="overflow-hidden"
        style={{
          height: initialOpen ? "auto" : 0,
          opacity: p,
          visibility: p.to((v) => (v <= 0 ? "hidden" : "visible")),
        }}
      >
        <div className="pb-5 pr-10 text-[0.9375rem] text-muted">
          {item.a}
        </div>
      </animated.div>
    </div>
  );
};

export const Accordion = ({ items }: { items: AccordionItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const base = useId();
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          base={base}
          isOpen={open === item.id}
          onToggle={() => setOpen(open === item.id ? null : item.id)}
        />
      ))}
    </div>
  );
};
