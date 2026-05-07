"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS FINAL CTA — Urgency-driven closing section
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";

export default function WmsCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] flex items-center justify-center bg-bg overflow-hidden py-[clamp(80px,14vw,160px)]"
    >
      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(144,209,241,0.04) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-[10%] right-[10%] h-px origin-center"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(144,209,241,0.15), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[820px] px-[var(--spacing-gutter)] text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(26px,4.5vw,56px)] text-primary mb-8"
        >
          Take Control of Your{" "}
          <span style={{ color: "var(--accent-1)" }}>Warehouse Operations</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(15px,1.2vw,19px)] leading-[1.8] text-secondary max-w-[640px] mx-auto mb-12"
        >
          Every day without visibility increases cost, risk, and inefficiency.
          Gain real-time control. Improve accuracy. Reduce costs.
        </motion.p>

        {/* 3 CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2.5 font-semibold text-[14px] px-9 py-4 rounded-full transition-all duration-500 hover:-translate-y-0.5"
            style={{
              background: isLight ? "#0E7FB8" : "#90D1F1",
              color: isLight ? "#fff" : "#0A1220",
              boxShadow: isLight
                ? "0 6px 24px rgba(14,127,184,0.30)"
                : "0 6px 24px rgba(144,209,241,0.20)",
            }}
          >
            Book a Warehouse Audit
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 text-[14px] font-semibold px-9 py-4 rounded-full border transition-all duration-400 hover:-translate-y-0.5"
            style={{
              borderColor: isLight ? "rgba(14,127,184,0.35)" : "rgba(144,209,241,0.25)",
              color: isLight ? "#0E7FB8" : "#90D1F1",
              background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.06)",
            }}
          >
            See a Live Demo
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 text-[14px] font-semibold px-9 py-4 rounded-full border transition-all duration-400 hover:-translate-y-0.5"
            style={{
              borderColor: isLight ? "rgba(14,127,184,0.35)" : "rgba(144,209,241,0.25)",
              color: isLight ? "#0E7FB8" : "#90D1F1",
              background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.06)",
            }}
          >
            Get a Custom ROI Estimate
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
