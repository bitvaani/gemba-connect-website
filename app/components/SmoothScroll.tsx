"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/**
 * Boots Lenis once for the whole app and correctly wires it to
 * GSAP's ScrollTrigger + ticker so scroll-scrubs stay in sync.
 *
 *  - lenis.on("scroll", ScrollTrigger.update)   — triggers recompute
 *  - gsap.ticker drives lenis.raf                — single RAF loop
 *  - gsap.ticker.lagSmoothing(0)                 — no jump on tab-refocus
 *  - ScrollTrigger.refresh() on resize           — belt & braces
 *
 * Disabled when the user has requested reduced motion.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    // Expose globally so components can use lenis.scrollTo()
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // Pipe Lenis scroll events into ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker — single RAF loop = stable
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh triggers on resize
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(onTick);
      window.removeEventListener("resize", onResize);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reduced]);

  return null;
}
