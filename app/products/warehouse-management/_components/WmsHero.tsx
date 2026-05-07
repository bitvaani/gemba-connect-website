"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS HERO — Full-viewport opening statement

   Cinematic headline, subtext, and trust badges.
   Uses the global design tokens (--accent-1, --bg, etc.).
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";
import { Package, BarChart3, Zap } from "lucide-react";

const ParticleField = dynamic(
  () => import("@/app/app/maintenance-tracking-system/_components/ParticleField"),
  { ssr: false }
);

const Scene3D = dynamic(
  () => import("@/app/app/maintenance-tracking-system/_components/Scene3D"),
  { ssr: false }
);

export default function WmsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5%" });
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* 3D Scene — particles, connection lines, glow orbs */}
      <Scene3D />

      {/* Radial glow + bottom fade */}
      <div className="absolute inset-0 z-[1]">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% -20%, var(--glow), transparent)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--border-strong) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[920px] px-[var(--spacing-gutter)] py-[clamp(120px,16vh,200px)] text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5.5vw,72px)] text-primary mb-4"
        >
          Warehouse Management System{" "}
          <span style={{ color: "var(--accent-1)" }}>(WMS)</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(16px,1.4vw,22px)] leading-[1.5] font-medium text-secondary max-w-[680px] mx-auto mb-8"
        >
          Real-Time Inventory Control &amp; Execution for Modern Warehouses
        </motion.p>

        {/* Tagline h2 */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(18px,2vw,28px)] font-bold leading-[1.3] tracking-[-0.02em] text-primary max-w-[700px] mx-auto mb-6"
        >
          When a customer asks where their order is, you should know in seconds.
        </motion.h2>

        {/* Bold subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(15px,1.15vw,18px)] leading-[1.8] font-semibold text-secondary max-w-[680px] mx-auto mb-5"
        >
          Our Warehouse Management System (WMS) is a real-time inventory and execution platform
          that helps you track, control, and optimize every warehouse movement — from inbound
          to dispatch, across all locations.
        </motion.p>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(14px,1.05vw,16px)] leading-[1.8] text-muted max-w-[640px] mx-auto mb-12"
        >
          It transforms your warehouse from a storage space into a digitally governed execution engine,
          where every movement is tracked, every pick is validated, and live data backs every decision.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center gap-2.5 font-semibold text-[14px] px-9 py-4 rounded-full overflow-hidden transition-all duration-500"
            style={{
              boxShadow: isLight ? "0 6px 20px rgba(14,127,184,0.18)" : "none",
            }}
          >
            <div
              className="absolute inset-0 rounded-full border transition-all duration-500"
              style={{
                background: isLight ? "rgba(14,127,184,0.14)" : "rgba(144,209,241,0.10)",
                borderColor: isLight ? "rgba(14,127,184,0.45)" : "rgba(144,209,241,0.20)",
              }}
            />
            <span className="relative z-10" style={{ color: isLight ? "#0E7FB8" : "#90D1F1" }}>
              Talk to an Expert
            </span>
            <svg
              className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" viewBox="0 0 24 24" stroke={isLight ? "#0E7FB8" : "#90D1F1"} strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-5 sm:gap-8 justify-center flex-wrap"
        >
          <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-muted">
            <Package size={16} strokeWidth={2} className="text-accent-1" />
            Real-time Inventory
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-muted">
            <BarChart3 size={16} strokeWidth={2} className="text-accent-1" />
            Live Dashboards
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-muted">
            <Zap size={16} strokeWidth={2} className="text-accent-1" />
            4–6 Weeks to Go-Live
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border flex items-start justify-center p-1.5"
          style={{ borderColor: isLight ? "rgba(10,18,32,0.18)" : "rgba(255,255,255,0.12)" }}
        >
          <div className="w-1 h-2 rounded-full bg-accent-1" />
        </motion.div>
      </motion.div>
    </section>
  );
}
