"use client";

/* ════════════════════════════════════════════════════════════════════
   HOW IT WORKS — Horizontal timeline with animated connecting line

   4 steps laid out as a horizontal timeline on desktop. A gradient
   line draws between nodes as you scroll into view. Each step node
   pulses. On mobile, falls back to a vertical timeline.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";

const STEPS = [
  {
    num: "01",
    title: "Diagnose",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    description:
      "We map gaps across workflows, systems, teams and operational blind spots, building a precise blueprint before writing a single line of code.",
  },
  {
    num: "02",
    title: "Digitize",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    description:
      "Replace manual, fragmented processes with structured, real-time operational workflows that your frontline actually uses.",
  },
  {
    num: "03",
    title: "Connect",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    description:
      "Unify ERP, machines, maintenance, planning, inventory and reporting into one live operating layer. No more silos.",
  },
  {
    num: "04",
    title: "Improve",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    description:
      "Turn live signals into accountability, faster decisions and continuous improvement loops that compound over time.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-12%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const steps = STEPS.map((s) => ({ ...s, color: isLight ? s.accentLight : s.accent }));
  const connectorStops = isLight
    ? "#0E7FB8, #4A8A3A, #0E7FB8, #4A8A3A"
    : "#90D1F1, #C8F8A9, #90D1F1, #C8F8A9";

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(56px,7vw,100px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            The process
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,60px)] text-primary max-w-[780px] mx-auto">
            How Gemba Connect{" "}
            <span style={{ color: "var(--accent-1)" }}>Transforms Operations</span>
          </h2>
        </motion.div>

        {/* ── Desktop: horizontal timeline ── */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-[52px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left"
              style={{
                background: `linear-gradient(90deg, ${connectorStops})`,
                opacity: isLight ? 0.55 : 0.25,
              }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.3 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                {/* Node */}
                <div className="relative mb-8">
                  {/* Pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${step.color}` }}
                  />
                  {/* Outer ring */}
                  <div
                    className="w-[44px] h-[44px] rounded-full flex items-center justify-center border"
                    style={{
                      borderColor: `${step.color}${isLight ? "66" : "30"}`,
                      background: `${step.color}${isLight ? "14" : "08"}`,
                    }}
                  >
                    {/* Inner dot */}
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: step.color,
                        boxShadow: `0 0 12px ${step.color}${isLight ? "80" : "60"}`,
                      }}
                    />
                  </div>
                  {/* Step number floating */}
                  <span
                    className="absolute -top-6 left-1/2 -translate-x-1/2 font-[var(--font-mono)] text-[10px] font-medium tracking-[0.3em]"
                    style={{ color: `${step.color}${isLight ? "CC" : "60"}` }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-[clamp(18px,1.6vw,24px)] font-black tracking-[-0.02em] mb-4"
                  style={{ color: step.color }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[clamp(12px,0.9vw,14px)] leading-[1.7] text-secondary max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Mobile: vertical timeline ── */}
        <div className="lg:hidden relative pl-8">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[11px] top-0 bottom-0 w-px origin-top"
            style={{
              background: `linear-gradient(180deg, ${connectorStops})`,
              opacity: isLight ? 0.5 : 0.2,
            }}
          />

          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Node on line */}
                <div
                  className="absolute -left-8 top-1 w-[22px] h-[22px] rounded-full flex items-center justify-center border"
                  style={{
                    borderColor: `${step.color}${isLight ? "66" : "30"}`,
                    background: `${step.color}${isLight ? "14" : "08"}`,
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: step.color,
                      boxShadow: `0 0 8px ${step.color}${isLight ? "80" : "60"}`,
                    }}
                  />
                </div>

                {/* Content */}
                <span
                  className="block mb-2 font-[var(--font-mono)] text-[10px] font-medium tracking-[0.3em]"
                  style={{ color: `${step.color}${isLight ? "CC" : "60"}` }}
                >
                  {step.num}
                </span>
                <h3
                  className="text-[20px] font-black tracking-[-0.02em] mb-3"
                  style={{ color: step.color }}
                >
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-secondary max-w-[400px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
