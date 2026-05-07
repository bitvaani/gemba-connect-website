"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS METRICS — Measurable outcomes counter strip
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";

const METRICS = [
  { value: 99, suffix: "%+", label: "Inventory Accuracy", description: "Eliminate manual errors through barcode validation and system control", accent: "#90D1F1", accentLight: "#0E7FB8" },
  { value: 25, suffix: "%", label: "Reduction in Holding Costs", description: "Better visibility and planning reduce excess stock", accent: "#C8F8A9", accentLight: "#4A8A3A" },
  { value: 40, suffix: "%", label: "Faster Picking & Dispatch", description: "Guided workflows minimize delays and search time", accent: "#90D1F1", accentLight: "#0E7FB8" },
  { value: 20, suffix: "%", label: "Fewer Stockouts", description: "Real-time tracking and early warnings prevent shortages", accent: "#C8F8A9", accentLight: "#4A8A3A" },
  { value: 4, suffix: "–6", label: "Weeks to Go Live", description: "Fast deployment with minimal disruption to operations", accent: "#90D1F1", accentLight: "#0E7FB8" },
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

export default function WmsMetrics() {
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
          background: "linear-gradient(90deg, transparent, rgba(144,209,241,0.2), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(56px,7vw,100px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Measurable outcomes
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,60px)] text-primary max-w-[800px] mx-auto">
            Numbers that{" "}
            <span style={{ color: "var(--accent-1)" }}>move the needle</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0">
          {METRICS.map((item, i) => (
            <MetricCell key={item.label} item={item} index={i} inView={isInView} isLast={i === METRICS.length - 1} />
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
          background: "linear-gradient(90deg, transparent, rgba(144,209,241,0.2), transparent)",
        }}
      />
    </section>
  );
}

function MetricCell({
  item,
  index,
  inView,
  isLast,
}: {
  item: (typeof METRICS)[0];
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
      transition={{ duration: 0.7, delay: 0.2 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center text-center px-6 py-10 lg:py-12"
    >
      {!isLast && (
        <div
          className="hidden lg:block absolute right-0 top-[15%] bottom-[15%] w-px"
          style={{
            background: "linear-gradient(180deg, transparent, color-mix(in srgb, var(--text-primary) 12%, transparent), transparent)",
          }}
        />
      )}
      <div
        className="lg:hidden absolute bottom-0 left-[15%] right-[15%] h-px"
        style={{
          background: "linear-gradient(90deg, transparent, color-mix(in srgb, var(--text-primary) 12%, transparent), transparent)",
        }}
      />
      <div className="mb-2">
        <span className="font-black leading-[0.9] tracking-[-0.04em] text-[clamp(36px,4.5vw,52px)]" style={{ color }}>
          {count}{item.suffix}
        </span>
      </div>
      <span className="block text-[clamp(13px,1vw,15px)] font-medium tracking-[-0.01em] text-secondary max-w-[200px] mb-2">
        {item.label}
      </span>
      <span className="block text-[12px] leading-[1.5] text-muted max-w-[180px]">
        {item.description}
      </span>
    </motion.div>
  );
}
