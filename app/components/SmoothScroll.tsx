"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/**
 * Boots Lenis once for the whole app and wires it to GSAP ScrollTrigger.
 *
 * Key decisions:
 *  - `lerp: 0.1`  — natural inertia feel; no fixed-duration coast
 *  - ScrollTrigger.refresh() fires on window "load" (all resources done)
 *    AND document.fonts.ready so pin spacers, images, and custom fonts
 *    are all fully laid out before trigger positions are locked in.
 *  - A 600ms fallback refresh handles edge-cases (lazy chunks, etc.)
 *  - gsap.ticker drives lenis.raf — single RAF loop, no duplicates
 *  - lagSmoothing(0) prevents position jumps on tab refocus
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      overscroll: false,
    });

    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // Wire Lenis → ScrollTrigger so scrub animations track the smooth position
    lenis.on("scroll", ScrollTrigger.update);

    // Single RAF loop: GSAP ticker drives Lenis
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh on resize (handles orientation changes and window resizing)
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    // Refresh strategy — must happen AFTER:
    //  1. document.fonts.ready — custom fonts affect line heights & section heights
    //  2. window "load"        — images loaded, pin spacers inserted by GSAP, full layout known
    //  3. A 600ms fallback     — catches lazily-loaded JS chunks that mount after "load"
    let fallbackTimer: ReturnType<typeof setTimeout>;

    const doRefresh = () => {
      ScrollTrigger.refresh(true);
    };

    if (document.readyState === "complete") {
      // Already loaded (e.g. hot-reload)
      fallbackTimer = setTimeout(doRefresh, 100);
    } else {
      window.addEventListener("load", doRefresh, { once: true });
    }

    if ("fonts" in document) {
      document.fonts.ready.then(doRefresh);
    }

    fallbackTimer = setTimeout(doRefresh, 600);

    return () => {
      clearTimeout(fallbackTimer);
      gsap.ticker.remove(onTick);
      window.removeEventListener("resize", onResize);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reduced]);

  return null;
}
