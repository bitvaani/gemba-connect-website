"use client";

/* ════════════════════════════════════════════════════════════════════
   OPERATIONAL LAYERS — Compact tabbed layout

   Three clickable layer tabs on the left, content panel on the right.
   Single fixed-height section — no extra scroll length.
   Smooth crossfade between layers with animated pill reveals.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";

const LAYERS = [
  {
    tag: "01",
    title: "People",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    items: [
      "Frontline execution",
      "Accountability & approvals",
      "Handoffs & escalations",
      "Audits & daily management",
    ],
    description:
      "Digitize every human touchpoint, from shift handoffs to gemba walks, so nothing falls through the cracks.",
  },
  {
    tag: "02",
    title: "Machines",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    items: [
      "Maintenance events",
      "Performance signals",
      "Downtime patterns",
      "Production context",
    ],
    description:
      "Capture machine intelligence in real time, turning raw signals into actionable operational insight.",
  },
  {
    tag: "03",
    title: "Management Systems",
    accent: "#F5F7FA",
    accentLight: "#0A1220",
    items: [
      "ERP integration",
      "SOPs & KPIs",
      "Continuous improvement",
      "Decision-ready reporting",
    ],
    description:
      "Connect your entire management backbone into one live operating system. No more data silos.",
  },
];

export default function OperationalLayers() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const [active, setActive] = useState(0);
  const theme = useTheme();
  const isLight = theme === "light";
  const layer = LAYERS[active];
  const layerAccent = isLight ? layer.accentLight : layer.accent;

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(48px,6vw,80px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            The architecture
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5vw,68px)] text-primary max-w-[700px]">
            Three Layers.{" "}
            <span className="text-[#90D1F1]">One Connected System.</span>
          </h2>
        </motion.div>

        {/* ── Main layout: tabs left, content right ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0"
        >
          {/* ── Left: Layer tabs ── */}
          <div className="md:col-span-4 flex flex-col">
            {LAYERS.map((l, i) => {
              const isActive = i === active;
              const lAccent = isLight ? l.accentLight : l.accent;
              return (
                <button
                  key={l.title}
                  onClick={() => setActive(i)}
                  className="group relative text-left py-6 md:py-8 transition-all duration-500 cursor-pointer"
                  style={{
                    borderBottom:
                      i < LAYERS.length - 1
                        ? "1px solid var(--border)"
                        : "none",
                  }}
                >
                  {/* Active indicator bar */}
                  <div
                    className="absolute left-0 top-[20%] bottom-[20%] w-[2px] rounded-full transition-all duration-500"
                    style={{
                      background: isActive ? lAccent : "transparent",
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  <div className="pl-5">
                    <span
                      className="block mb-2 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.3em] transition-colors duration-400"
                      style={{
                        color: isActive
                          ? `${lAccent}CC`
                          : "color-mix(in srgb, var(--text-primary) 40%, transparent)",
                      }}
                    >
                      Layer {l.tag}
                    </span>
                    <span
                      className="block text-[clamp(22px,2.5vw,36px)] font-black tracking-[-0.03em] leading-[1.1] transition-colors duration-400"
                      style={{
                        color: isActive ? lAccent : "color-mix(in srgb, var(--text-primary) 55%, transparent)",
                      }}
                    >
                      {l.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Right: Content panel ── */}
          <div className="md:col-span-8 relative md:pl-12 lg:pl-16 md:border-l min-h-[320px]" style={{ borderColor: "var(--border)" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Description */}
                <p className="text-[clamp(15px,1.2vw,18px)] leading-[1.8] text-muted max-w-[520px] mb-10">
                  {layer.description}
                </p>

                {/* Capability pills */}
                <div className="flex flex-wrap gap-3">
                  {layer.items.map((item, j) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, scale: 0.92, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: j * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative px-5 py-3.5 rounded-xl border transition-all duration-400 cursor-default"
                      style={{
                        background: isLight ? "#FFFFFF" : "rgba(12,16,22,0.6)",
                        borderColor: isLight ? "rgba(10,18,32,0.10)" : "rgba(255,255,255,0.06)",
                        boxShadow: isLight ? "0 1px 2px rgba(10,18,32,0.04)" : "none",
                      }}
                    >
                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, ${layerAccent}${isLight ? "1A" : "0A"}, transparent 70%)`,
                        }}
                      />
                      <span className="relative z-10 flex items-center gap-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: layerAccent, opacity: isLight ? 0.85 : 0.5 }}
                        />
                        <span className="text-[clamp(13px,1vw,15px)] text-secondary group-hover:text-primary transition-colors duration-400 whitespace-nowrap">
                          {item}
                        </span>
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Ambient accent glow behind content */}
                <div
                  className="absolute -right-20 top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none blur-3xl"
                  style={{ background: layerAccent, opacity: isLight ? 0.06 : 0.03 }}
                  aria-hidden="true"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
