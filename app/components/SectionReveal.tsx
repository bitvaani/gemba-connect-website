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

      gsap.fromTo(
        ref.current,
        {
          opacity: 0,
          y: offset,
          scale: 0.985,
          filter: "blur(4px)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 95%",
            end: `top ${45}%`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
