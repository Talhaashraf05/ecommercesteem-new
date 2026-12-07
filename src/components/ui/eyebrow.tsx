// 📖 Docs: obsidian/frontend/components/ui.md
import { AnimatedGradientBorder } from "./animated-gradient-border";

/**
 * Frosted pill label with an animated shimmer ring —
 * the `.top-label` element from style.css.
 */
export interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

const SHIMMER_RING =
  "linear-gradient(90deg, color-mix(in srgb, var(--brand) 15%, transparent), color-mix(in srgb, var(--brand-glow) 70%, transparent), color-mix(in srgb, var(--brand) 15%, transparent))";

export const Eyebrow = ({ children, className }: EyebrowProps) => (
  <span
    className={`relative inline-flex h-10 items-center rounded-full bg-surface-glass px-5 text-eyebrow font-medium text-fg shadow-card backdrop-blur-md${
      className ? ` ${className}` : ""
    }`}
  >
    <AnimatedGradientBorder
      gradient={SHIMMER_RING}
      durationMs={3000}
      className="rounded-full"
    />
    <span className="relative">{children}</span>
  </span>
);
