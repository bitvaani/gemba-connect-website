"use client";

/* ════════════════════════════════════════════════════════════════════
   StickyStack — each child `.stack-card` (h-screen) is pinned until
   the next one reaches the viewport, creating a "dealing" card stack.

   Usage:
     <StickyStack>
       <article className="stack-card ..."> ... </article>
       <article className="stack-card ..."> ... </article>
       <article className="stack-card ..."> ... </article>
     </StickyStack>
   ════════════════════════════════════════════════════════════════════ */

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

export default function StickyStack({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card", root.current);
      if (cards.length < 2) return;

      cards.forEach((card, i) => {
        if (i >= cards.length - 1) return;

        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: cards[i + 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        gsap.to(card, {
          scale: 0.94,
          filter: "brightness(0.55)",
          ease: "brand",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
