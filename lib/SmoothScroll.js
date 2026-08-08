"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Wraps the app in Lenis smooth scrolling.
 *
 * Lenis runs with autoRaf disabled, so the rAF loop is driven here and torn
 * down together with the instance on unmount.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Reduced motion: leave native scrolling alone, never instantiate Lenis.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // Slow, engineered feel — lower lerp = more weight behind the scroll.
      lerp: 0.08,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
