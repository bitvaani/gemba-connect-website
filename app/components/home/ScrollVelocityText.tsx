"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";

export default function ScrollVelocityText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);
  const xRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    // Continuous auto-scroll + velocity boost on scroll
    const baseSpeed = -0.5; // px per frame

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        velocityRef.current = self.getVelocity() / 200;
      },
    });

    const ticker = () => {
      velocityRef.current *= 0.93; // decay
      xRef.current += baseSpeed + velocityRef.current;

      // Reset when first copy scrolls out
      const trackWidth = track.scrollWidth / 2;
      if (Math.abs(xRef.current) >= trackWidth) {
        xRef.current = 0;
      }

      gsap.set(track, { x: xRef.current });
    };
    gsap.ticker.add(ticker);

    return () => {
      gsap.ticker.remove(ticker);
      st.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden whitespace-nowrap py-8 sm:py-10 ${className}`}
    >
      <div ref={trackRef} className="inline-flex will-change-transform">
        {/* Duplicate text 4× for seamless loop */}
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="text-[clamp(2.5rem,6vw,6rem)] font-black uppercase tracking-wider select-none px-6"
            style={{
              WebkitTextStroke: "2px",
              WebkitTextStrokeColor: "color-mix(in srgb, var(--accent-1) 70%, transparent)",
              color: "transparent",
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
