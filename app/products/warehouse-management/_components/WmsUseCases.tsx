"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS USE CASES — 5 target use cases with icon badges
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import { Building2, Factory, Truck, ShoppingBag, FlaskConical } from "lucide-react";

const USE_CASES = [
  {
    icon: Building2,
    title: "Multi-warehouse inventory management",
    description: "Unified control across distributed warehouse locations with real-time sync",
  },
  {
    icon: Factory,
    title: "Manufacturing warehouse operations",
    description: "Raw material tracking, WIP visibility, and finished goods management",
  },
  {
    icon: Truck,
    title: "Distribution and trading businesses",
    description: "Fast-moving stock control with accurate picking and dispatch workflows",
  },
  {
    icon: ShoppingBag,
    title: "Retail inventory tracking",
    description: "Store-level visibility with replenishment triggers and stock transfers",
  },
  {
    icon: FlaskConical,
    title: "Batch and expiry-sensitive handling",
    description: "FIFO/FEFO compliance, expiry tracking, and regulated batch traceability",
  },
];

export default function WmsUseCases() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(48px,6vw,80px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Use cases
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            Built for{" "}
            <span style={{ color: "var(--accent-1)" }}>your industry</span>
          </h2>
        </motion.div>

        {/* Use case cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
                  background: isLight ? "rgba(14,127,184,0.02)" : "rgba(144,209,241,0.02)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `${accentColor}10`,
                    border: `1px solid ${accentColor}18`,
                  }}
                >
                  <Icon size={20} strokeWidth={1.5} style={{ color: accentColor }} />
                </div>
                <h3 className="text-[16px] font-bold text-primary tracking-[-0.01em] mb-2 group-hover:text-[var(--accent-1)] transition-colors duration-300">
                  {uc.title}
                </h3>
                <p className="text-[13px] leading-[1.7] text-secondary">
                  {uc.description}
                </p>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${accentColor}22, 0 4px 20px ${accentColor}08`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
