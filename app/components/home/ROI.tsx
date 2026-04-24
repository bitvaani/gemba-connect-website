"use client";

/* ════════════════════════════════════════════════════════════════════
   ROI — Full-width cinematic counter strip

   Giant centered headline, then a single horizontal row of 4 stats
   separated by vertical gradient dividers. Counters animate on scroll.
   Minimal, typographic, high contrast — a breathing moment.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";

const ITEMS = [
  {
    prefix: "<",
    value: 90,
    suffix: "",
    unit: "Days",
    label: "to measurable ROI, designed for fast adoption, not slow roll-outs",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
  },
  {
    prefix: "",
    value: 3,
    suffix: "",
    unit: "Layers",
    label: "connected across people, machines and management systems",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
  },
  {
    prefix: "",
    value: 0,
    suffix: "",
    unit: "Disruption",
    label: "to live operations during implementation, we work around you",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
  },
  {
    prefix: "",
    value: 1,
    suffix: "",
    unit: "Platform",
    label: "for execution, visibility, and continuous improvement",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
  },
];

function useCountUp(target: number, inView: boolean, duration = 1400) {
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

export default function ROI() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-[10%] right-[10%] h-px origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(144,209,241,0.2), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Headline ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(56px,7vw,100px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Time to value
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,60px)] text-primary max-w-[800px] mx-auto">
            Watch Your ROI Take Shape,{" "}
            <span style={{ color: "var(--accent-1)" }}>Sooner Than You Think</span>
          </h2>
        </motion.div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {ITEMS.map((item, i) => (
            <StatCell key={item.unit} item={item} index={i} inView={isInView} isLast={i === ITEMS.length - 1} />
          ))}
        </div>
      </div>

      {/* Bottom gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-[10%] right-[10%] h-px origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(144,209,241,0.2), transparent)",
        }}
      />
    </section>
  );
}

function StatCell({
  item,
  index,
  inView,
  isLast,
}: {
  item: (typeof ITEMS)[0];
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  const count = useCountUp(item.value, inView);
  const theme = useTheme();
  const isLight = theme === "light";
  const color = isLight ? item.accentLight : item.accent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.2 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex flex-col items-center text-center px-6 py-10 lg:py-12"
    >
      {/* Vertical divider (not on last) */}
      {!isLast && (
        <div
          className="hidden lg:block absolute right-0 top-[15%] bottom-[15%] w-px"
          style={{
            background:
              "linear-gradient(180deg, transparent, color-mix(in srgb, var(--text-primary) 12%, transparent), transparent)",
          }}
        />
      )}

      {/* Horizontal divider on mobile between rows */}
      <div
        className="lg:hidden absolute bottom-0 left-[15%] right-[15%] h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--text-primary) 12%, transparent), transparent)",
        }}
      />

      {/* Number */}
      <div className="mb-2">
        <span
          className="font-black leading-[0.9] tracking-[-0.04em] text-[clamp(48px,7vw,80px)]"
          style={{ color }}
        >
          {item.prefix}{count}
        </span>
      </div>

      {/* Unit */}
      <span
        className="block mb-4 text-[clamp(14px,1.2vw,18px)] font-bold tracking-[-0.01em]"
        style={{ color, opacity: isLight ? 0.95 : 0.7 }}
      >
        {item.unit}
      </span>

      {/* Label */}
      <p className="text-[clamp(12px,0.9vw,14px)] leading-[1.6] text-muted max-w-[220px]">
        {item.label}
      </p>
    </motion.div>
  );
}
