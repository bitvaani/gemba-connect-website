"use client";

/* ════════════════════════════════════════════════════════════════════
   RevealText — SplitText-powered word/char/line reveal on scroll.

   Usage:
     <RevealText as="h1" className="text-hero" splitBy="words">
       Headline copy.
     </RevealText>
   ════════════════════════════════════════════════════════════════════ */

import { useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type Props = {
  as?: ElementType;
  className?: string;
  splitBy?: "words" | "chars" | "lines";
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
  once?: boolean;
  from?: Record<string, unknown>;
  children: ReactNode;
};
export default function RevealText({
  as: asProp = "h2",
  className = "",
  splitBy = "words",
  stagger = 0.05,
  delay = 0,
  duration = 0.9,
  start = "top 80%",
  once = true,
  from: fromOverride,
  children,
}: Props) {
  const el = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!el.current || reduced) return;

      const split = SplitText.create(el.current, {
        type: splitBy,
        mask: splitBy === "lines" ? "lines" : splitBy === "words" ? "words" : undefined,
        autoSplit: true,
        linesClass: "reveal-line",
        wordsClass: "reveal-word",
        charsClass: "reveal-char",
      });

      const targets =
        splitBy === "chars" ? split.chars :
        splitBy === "lines" ? split.lines :
                              split.words;

      const tween = gsap.from(targets, {
        yPercent: 110,
        opacity: 0,
        ...fromOverride,
        duration,
        delay,
        stagger,
        ease: "brand",
        scrollTrigger: {
          trigger: el.current,
          start,
          once,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        split.revert();
      };
    },
    { scope: el, dependencies: [reduced, splitBy] },
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component = asProp as any;
  return (
    <Component ref={el} className={className}>
      {children}
    </Component>
  );
}
