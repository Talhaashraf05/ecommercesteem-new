"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { animated, to, useSpring } from "@react-spring/web";
import { subscribeToTicker } from "@/lib/animation/ticker";
import { useTickerLoopValue } from "@/hooks/use-ticker-value";

const FADE_MS = 500;
const MIN_SHOW_MS = 1600; // one full shine pass, so the effect is always seen
const LOGO_SRC = "/brand/logo-lockup-white.png";
const MAX_WAIT_MS = 8000; // never trap the user behind a stuck asset

/** Resolves once every asset (images, fonts) has loaded, capped at MAX_WAIT_MS. */
const whenReady = (): Promise<void> => {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
  const fonts = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
  const cap = new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS));
  return Promise.race([Promise.all([loaded, fonts]).then(() => undefined), cap]);
};

/**
 * Full-screen loader rendered in the server HTML, so it covers the page from
 * first paint. Fades out (shared ticker) once the window `load` event and
 * fonts are ready, then unmounts. Mount once at the app root.
 */
export const SiteLoader = () => {
  const [done, setDone] = useState(false);
  const [{ opacity }, api] = useSpring(() => ({ opacity: 1 }));
  const bar = useTickerLoopValue(1200);
  const shine = useTickerLoopValue(1600);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;

    const minShow = new Promise<void>((resolve) => setTimeout(resolve, MIN_SHOW_MS));
    void Promise.all([whenReady(), minShow]).then(() => {
      if (cancelled) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDone(true);
        return;
      }
      const start = performance.now();
      unsubscribe = subscribeToTicker(
        (time) => {
          const t = Math.min((time - start) / FADE_MS, 1);
          api.start({ opacity: 1 - t, immediate: true });
          if (t >= 1) {
            unsubscribe?.();
            setDone(true);
          }
        },
        () => 16,
      );
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [api]);

  if (done) return null;

  return (
    <animated.div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      style={{ opacity, pointerEvents: to([opacity], (o) => (o < 0.5 ? "none" : "auto")) }}
      className="fixed inset-0 z-60 flex flex-col items-center justify-center gap-6 bg-bg"
    >
      <div className="relative">
        {/* Blink: soft opacity breathe, two pulses per shine pass. */}
        <animated.div style={{ opacity: shine.to((v) => 0.55 + 0.45 * Math.abs(Math.cos(v * Math.PI * 2))) }}>
          <Image
            src={LOGO_SRC}
            alt="EcommerceSteem"
            width={1566}
            height={240}
            priority
            sizes="14rem"
            className="h-8 w-auto"
          />
        </animated.div>
        {/* Shine: a light band sweeping left→right, clipped to the logo's shape. */}
        <animated.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage: `url(${LOGO_SRC})`,
            WebkitMaskImage: `url(${LOGO_SRC})`,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            backgroundImage: "linear-gradient(100deg, transparent 35%, var(--fg) 50%, transparent 65%)",
            backgroundSize: "250% 100%",
            backgroundPositionX: shine.to((v) => `${150 - v * 200}%`),
          }}
        />
      </div>
      <div className="relative h-px w-40 overflow-hidden bg-line">
        <animated.div
          className="absolute inset-y-0 left-0 w-1/3 bg-brand"
          style={{ transform: bar.to((v) => `translateX(${(v * 4 - 1) * 100}%)`) }}
        />
      </div>
    </animated.div>
  );
};
