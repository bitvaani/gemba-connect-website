"use client";

/* ════════════════════════════════════════════════════════════════════
   ROI STRIP — Horizontal scrolling ticker

   A punchy, compact marquee-style strip that replaces the full-
   viewport ROI section. Continuous auto-scroll with velocity
   boost on page scroll (like ScrollVelocityText). Counters
   animate once when the strip enters view.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";

const ITEMS = [
  { prefix: "<", value: 90, suffix: " Days to ROI", accent: "#90D1F1", accentLight: "#0E7FB8" },
  { prefix: "", value: 3, suffix: " Layers Connected", accent: "#C8F8A9", accentLight: "#4A8A3A" },
  { prefix: "", value: 0, suffix: " Disruption", accent: "#90D1F1", accentLight: "#0E7FB8" },
  { prefix: "", value: 1, suffix: " Platform", accent: "#C8F8A9", accentLight: "#4A8A3A" },
];

function useCountUp(target: number, inView: boolean, duration = 1200) {
  const [val, setVal] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;
    if (target === 0) { setVal(0); return; }
    const start = performance.now();
    function tick(now: number) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return val;
}

function TickerItem({
  item,
  inView,
  isLight,
}: {
  item: (typeof ITEMS)[0];
  inView: boolean;
  isLight: boolean;
}) {
  const count = useCountUp(item.value, inView);
  const color = isLight ? item.accentLight : item.accent;

  return (
    <span className="inline-flex items-center gap-2 px-8 whitespace-nowrap select-none">
      <span
        className="font-black text-[clamp(28px,4vw,48px)] leading-none tracking-[-0.03em]"
        style={{ color }}
      >
        {item.prefix}{count}
      </span>
      <span
        className="font-[var(--font-mono)] text-[clamp(10px,0.9vw,13px)] font-medium uppercase tracking-[0.2em]"
        style={{ color, opacity: 0.7 }}
      >
        {item.suffix}
      </span>
      {/* Separator dot */}
      <span
        className="ml-6 h-1.5 w-1.5 rounded-full"
        style={{ background: `${color}40` }}
        aria-hidden="true"
      />
    </span>
  );
}

export default function ROIStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef as React.RefObject<Element>, { once: true, margin: "-5%" });
  const velocityRef = useRef(0);
  const xRef = useRef(0);
  const theme = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    const baseSpeed = -0.4;

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        velocityRef.current = self.getVelocity() / 250;
      },
    });

    const ticker = () => {
      velocityRef.current *= 0.93;
      xRef.current += baseSpeed + velocityRef.current;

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
      className="relative overflow-hidden py-10 sm:py-14 border-y"
      style={{
        borderColor: isLight ? "rgba(10,18,32,0.06)" : "rgba(255,255,255,0.04)",
        background: isLight
          ? "linear-gradient(180deg, rgba(14,127,184,0.02) 0%, transparent 100%)"
          : "linear-gradient(180deg, rgba(144,209,241,0.02) 0%, transparent 100%)",
      }}
    >
      {/* Top shimmer line */}
      <div
        className="absolute top-0 left-[5%] right-[5%] h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(14,127,184,0.15)" : "rgba(144,209,241,0.12)"}, transparent)`,
        }}
      />

      <div ref={trackRef} className="inline-flex will-change-transform">
        {/* Render 4 copies for seamless loop */}
        {Array.from({ length: 4 }).map((_, copy) => (
          <span key={copy} className="inline-flex items-center">
            {ITEMS.map((item) => (
              <TickerItem
                key={`${copy}-${item.suffix}`}
                item={item}
                inView={isInView}
                isLight={isLight}
              />
            ))}
          </span>
        ))}
      </div>

      {/* Edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{
          background: `linear-gradient(90deg, var(--bg), transparent)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{
          background: `linear-gradient(270deg, var(--bg), transparent)`,
        }}
      />
    </div>
  );
}
