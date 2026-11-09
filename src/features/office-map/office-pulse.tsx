"use client";

import { useEffect, useRef } from "react";
import { subscribeToTicker } from "@/lib/animation/ticker";
import { MAP_H, MAP_W, VB_H, VB_Y, markerPercent, project } from "./project";

const PERIOD = 2400; // ms per pulse loop
const STAGGER = 800; // ms phase offset between markers
const SCALE_FROM = 1;
const SCALE_TO = 2.4;
const OPACITY_FROM = 0.6;
const GLOW = "0 0 0.75rem 0.125rem var(--brand-glow)";
const ARC_PERIOD = 3200; // ms for a comet to cross one arc
const ARC_STAGGER = 1600; // ms phase offset between arcs
const COMET = 0.18; // comet length as a fraction of the arc (pathLength = 1)
const LIFT = 0.35; // arc height relative to the hop distance

export interface PulseMarker {
  label: string;
  /** Short name drawn beside the pin (e.g. "USA"); falls back to `label`. */
  tag?: string;
  lon: number;
  lat: number;
}

const ringStyle = (t: number) => ({
  transform: `scale(${(SCALE_FROM + (SCALE_TO - SCALE_FROM) * t).toFixed(3)})`,
  opacity: (OPACITY_FROM * (1 - t)).toFixed(3),
});

/** Curved arc between two markers, bowed "north" like a flight path. */
const arcPath = (a: PulseMarker, b: PulseMarker) => {
  const p = project(a.lon, a.lat, MAP_W, MAP_H);
  const q = project(b.lon, b.lat, MAP_W, MAP_H);
  const cx = (p.x + q.x) / 2;
  const cy = (p.y + q.y) / 2 - Math.hypot(q.x - p.x, q.y - p.y) * LIFT;
  return `M${p.x} ${p.y}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${q.x} ${q.y}`;
};

// Comet head at t (0→1): dash slides from before the start to past the end.
const cometStyle = (t: number) => ({
  strokeDashoffset: (COMET - t * (1 + COMET)).toFixed(4),
  opacity: Math.sin(t * Math.PI).toFixed(3),
});

/**
 * Brand dots with a ring pulse (scale 1→2.4, opacity 0.6→0, 2.4 s loop), plus
 * a dotted flight arc between consecutive offices with a glowing comet running
 * along it. All driven by the shared ticker. Runs only while on screen; static under reduced motion.
 */
export const OfficePulse = ({ markers }: { markers: PulseMarker[] }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rings = Array.from(root.querySelectorAll<HTMLElement>("[data-ring]"));
    const comets = Array.from(root.querySelectorAll<SVGPathElement>("[data-comet]"));

    let unsubscribe: (() => void) | null = null;
    const stop = () => {
      unsubscribe?.();
      unsubscribe = null;
    };
    const start = () => {
      if (unsubscribe) return;
      unsubscribe = subscribeToTicker(
        (time) => {
          rings.forEach((ring, i) => {
            const t = ((time + i * STAGGER) % PERIOD) / PERIOD;
            Object.assign(ring.style, ringStyle(t));
          });
          comets.forEach((comet, i) => {
            const t = ((time + i * ARC_STAGGER) % ARC_PERIOD) / ARC_PERIOD;
            Object.assign(comet.style, cometStyle(t));
          });
        },
        () => 16, // ~60fps: comets travel far enough that 30fps steps show
      );
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
      else stop();
    });
    io.observe(root);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0">
      <svg viewBox={`0 ${VB_Y} ${MAP_W} ${VB_H}`} className="absolute inset-0 size-full overflow-visible" focusable="false">
        {markers.slice(1).map((b, i) => {
          const d = arcPath(markers[i], b);
          return (
            <g key={`${markers[i].label}-${b.label}`} fill="none" strokeLinecap="round">
              <path d={d} pathLength={1} strokeWidth={0.4} strokeDasharray="0.01 0.015" className="stroke-brand/40" />
              <path
                data-comet=""
                d={d}
                pathLength={1}
                strokeWidth={1.1}
                strokeDasharray={`${COMET} 2`}
                className="stroke-brand-glow"
                style={{ ...cometStyle(0.5), filter: "drop-shadow(0 0 1.5px var(--brand-glow))" }}
              />
            </g>
          );
        })}
      </svg>
      {markers.map(({ label, tag, lon, lat }) => {
        const { left, top } = markerPercent(lon, lat);
        return (
          <span
            key={label}
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left.toFixed(3)}%`, top: `${top.toFixed(3)}%` }}
          >
            <span
              data-ring=""
              className="absolute inset-0 rounded-full border border-brand will-change-transform"
              style={ringStyle(0.25)}
            />
            <span className="absolute inset-0 rounded-full bg-brand" style={{ boxShadow: GLOW }} />
            <span className="absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface-glass px-2 py-0.5 text-xs font-semibold tracking-wider text-fg backdrop-blur-md">
              {tag ?? label}
            </span>
          </span>
        );
      })}
    </div>
  );
};
