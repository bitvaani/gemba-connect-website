"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";

export default function SectionDivider({ label }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const line = el.querySelector(".divider-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      }
      if (label) {
        const labelEl = el.querySelector(".divider-label");
        if (labelEl) {
          gsap.fromTo(
            labelEl,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: 0.5,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%" },
            }
          );
        }
      }
    }, el);
    return () => ctx.revert();
  }, [label]);

  return (
    <div ref={ref} className="relative py-4 sm:py-8 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
      <div className="divider-line h-px bg-gradient-to-r from-transparent via-accent-1/30 to-transparent origin-center" />
      {label && (
        <div className="divider-label absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 bg-bg">
          <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-[var(--font-mono)]">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
