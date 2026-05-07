"use client";

/* ════════════════════════════════════════════════════════════════════
   SECTION REVEAL — smooth scroll-driven entrance for each section

   Wraps children in a div that fades + translates up as the user
   scrolls toward it, creating the "section rises into view" feel.
   Driven entirely by scroll position (scrub), not snap.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";

interface Props {
  children: ReactNode;
  /** How far below viewport before it starts revealing (default 120px) */
  offset?: number;
  /** Fade in duration as scroll % of element height (default 0.5) */
  duration?: number;
}

export default function SectionReveal({ children, offset = 120, duration = 0.5 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      // gsap.from with immediateRender:true (default) sets the element to the
      // "from" state immediately on mount — elements are correctly invisible
      // below the fold from the start, with no flash of content.
      gsap.from(ref.current, {
        opacity: 0,
        y: offset,
        scale: 0.985,
        filter: "blur(4px)",
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
