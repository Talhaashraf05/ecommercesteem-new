"use client";

// Sticky contents rail for the case-study deep dive (lg+): links to each section and marks
// the one crossing the upper-middle of the viewport. An IntersectionObserver whose root is
// shrunk to that band picks the active link. Colour only, so it runs under reduced motion.
import { useEffect, useState } from "react";

export interface CaseTocProps {
  label: string;
  items: { id: string; title: string }[];
}

const pad = (n: number) => String(n).padStart(2, "0");

export const CaseToc = ({ label, items }: CaseTocProps) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-28">
      <p className="text-kicker font-medium uppercase tracking-widest text-muted">{label}</p>
      <ol className="mt-5 flex flex-col border-l border-line">
        {items.map(({ id, title }, i) => {
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex gap-3 border-l py-2 pl-4 text-sm transition-colors duration-200 ${
                  on ? "border-brand text-fg" : "border-transparent text-muted hover:text-fg"
                }`}
              >
                <span aria-hidden="true" className={`tabular-nums ${on ? "text-brand-glow" : ""}`}>
                  {pad(i + 1)}
                </span>
                {title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
