"use client";

/* ════════════════════════════════════════════════════════════════════
   SECTION SNAPPER — smooth snap between top-level sections

   Uses scroll velocity detection + Lenis scrollTo to auto-complete
   scroll to the nearest section boundary. Lightweight, no wrappers.
   ════════════════════════════════════════════════════════════════════ */

import { useEffect } from "react";

export default function SectionSnapper() {
  useEffect(() => {
    let ticking = false;
    let lastScroll = window.scrollY;
    let lastTime = performance.now();
    let snapTimeout: ReturnType<typeof setTimeout>;
    let isSnapping = false;

    const getSnapTargets = () => {
      // Get all direct section children of main or body
      const sections = document.querySelectorAll<HTMLElement>(
        "main > section, main > div > section, body > div > main > section"
      );
      if (sections.length === 0) {
        // Fallback: find all top-level sections
        return Array.from(document.querySelectorAll<HTMLElement>("section"));
      }
      return Array.from(sections);
    };

    const snapToNearest = () => {
      if (isSnapping) return;
      const sections = getSnapTargets();
      if (sections.length === 0) return;

      const viewportCenter = window.scrollY + window.innerHeight * 0.4;
      let closest: HTMLElement | null = null;
      let closestDist = Infinity;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const dist = Math.abs(sectionTop - window.scrollY);

        // Only snap to sections whose top is within 40% of viewport height
        if (dist < window.innerHeight * 0.4 && dist < closestDist && dist > 10) {
          closestDist = dist;
          closest = section;
        }
      }

      if (closest) {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, options?: Record<string, unknown>) => void } }).__lenis;
        if (lenis) {
          isSnapping = true;
          const targetTop = closest.getBoundingClientRect().top + window.scrollY;
          lenis.scrollTo(targetTop, {
            duration: 1.0,
            easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
            onComplete: () => {
              isSnapping = false;
            },
          });
        }
      }
    };

    const onScroll = () => {
      if (isSnapping) return;
      const now = performance.now();
      const dt = now - lastTime;
      const dy = Math.abs(window.scrollY - lastScroll);
      const velocity = dt > 0 ? dy / dt : 0;

      lastScroll = window.scrollY;
      lastTime = now;

      // When scroll slows down (user stopped scrolling), snap
      clearTimeout(snapTimeout);
      if (velocity < 0.3) {
        snapTimeout = setTimeout(snapToNearest, 150);
      } else {
        snapTimeout = setTimeout(snapToNearest, 300);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(snapTimeout);
    };
  }, []);

  return null;
}
