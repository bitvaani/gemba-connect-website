"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";

export default function ScrollVelocityText({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        velocityRef.current = self.getVelocity() / 300;
      },
    });

    const ticker = () => {
      velocityRef.current *= 0.92;
      gsap.set(el, { x: `+=${velocityRef.current}` });
      const rect = el.getBoundingClientRect();
      if (rect.right < 0) gsap.set(el, { x: 0 });
    };
    gsap.ticker.add(ticker);

    return () => {
      gsap.ticker.remove(ticker);
      st.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className={`overflow-hidden whitespace-nowrap py-6 ${className}`}>
      <div ref={textRef} className="inline-flex gap-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase tracking-wider select-none"
            style={{ color: "color-mix(in srgb, var(--mts-text-primary) 4%, transparent)" }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
