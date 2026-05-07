"use client";

/* ════════════════════════════════════════════════════════════════════
   WHAT LEADERS GET — Bento grid with hover-reactive stat cards

   2×2 asymmetric bento layout. Each card has a massive stat that
   scales on hover, a glassmorphic border, and a subtle grain.
   No scroll-hijack — pure intersection-observer entrance animation.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { TrendingUp, Zap, RotateCcw, RefreshCcw } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";
import type { LucideIcon } from "lucide-react";

/* ── Data ── */
const CARDS = [
  {
    stat: "25–40",
    suffix: "%",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    accentDim: "rgba(200,248,169,0.06)",
    label: "Productivity Lift",
    icon: TrendingUp as LucideIcon,
    description:
      "Digitized execution at the point of work, eliminating manual fragmentation and driving frontline accountability.",
    span: "md:col-span-7",
  },
  {
    stat: "60",
    suffix: "%",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    accentDim: "rgba(144,209,241,0.06)",
    label: "Faster Decisions",
    icon: Zap as LucideIcon,
    description:
      "Live situational awareness across every plant, team and value chain. Lead with data, act in minutes.",
    span: "md:col-span-5",
  },
  {
    stat: "35",
    suffix: "%",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    accentDim: "rgba(144,209,241,0.06)",
    label: "Less Rework",
    icon: RotateCcw as LucideIcon,
    description:
      "ERPs, machines and people connected into one intelligent flow. Stop rebuilding the same fixes.",
    span: "md:col-span-5",
  },
  {
    stat: "∞",
    suffix: "",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    accentDim: "rgba(200,248,169,0.06)",
    label: "Continuous Improvement",
    icon: RefreshCcw as LucideIcon,
    description:
      "Lean, TPM and ISO discipline embedded into daily operations. Gains that hold, culture that shifts.",
    span: "md:col-span-7",
  },
];

/* ── Animated counter (runs once on inView) ── */
function useCountUp(target: number, inView: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;
    const start = performance.now();
    function tick(now: number) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 5); // quintic ease-out
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return val;
}

/* ── Bento card ── */
function BentoCard({
  card,
  index,
  inView,
}: {
  card: (typeof CARDS)[0];
  index: number;
  inView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const theme = useTheme();
  const isLight = theme === "light";
  // Brand accents are pale on white — swap to readable deep variants in light.
  const accent = isLight ? card.accentLight : card.accent;

  // Smooth spring follow for gradient spotlight
  const spotX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const spotY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const gradientBg = useTransform(
    [spotX, spotY],
    ([x, y]: number[]) =>
      `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, ${card.accentDim}, transparent 60%)`
  );

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY]
  );

  // Parse stat for counter
  const isInfinity = card.stat === "∞";
  const isRange = card.stat.includes("–");
  const numA = isRange ? parseInt(card.stat.split("–")[0]) : parseInt(card.stat);
  const numB = isRange ? parseInt(card.stat.split("–")[1]) : 0;
  const countA = useCountUp(isInfinity ? 0 : numA, inView);
  const countB = useCountUp(isInfinity ? 0 : numB, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${card.span} relative`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouse}
        className="group relative h-full rounded-2xl border border-white/[0.06] overflow-hidden"
        style={{ background: gradientBg }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Glass inner bg */}
        <div
          className="absolute inset-0 backdrop-blur-sm"
          style={{ background: "color-mix(in srgb, var(--surface) 92%, transparent)" }}
        />

        {/* Corner glow on hover */}
        <div
          className="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl"
          style={{ background: card.accent }}
          aria-hidden="true"
        />

        {/* Icon badge — top right, contained */}
        <div
          className="absolute top-[clamp(20px,2.5vw,36px)] right-[clamp(20px,2.5vw,36px)] z-10 flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-500 group-hover:scale-110"
          style={{
            background: `${card.accent}12`,
            border: `1px solid ${card.accent}18`,
          }}
          aria-hidden="true"
        >
          <card.icon size={32} strokeWidth={1.6} style={{ color: accent, opacity: 0.5 }} className="transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="relative z-10 p-[clamp(20px,2.5vw,32px)] flex flex-col justify-between min-h-[clamp(200px,22vw,280px)]">
          {/* Top: label + index */}
          <div className="flex items-start justify-between mb-auto">
            <span
              className="text-[11px] font-[var(--font-mono)] font-medium uppercase tracking-[0.3em]"
              style={{ color: isLight ? accent : `${card.accent}80` }}
            >
              {card.label}
            </span>
          </div>

          {/* Center: massive stat */}
          <div className="my-auto py-3">
            <div
              className="font-black leading-[0.85] tracking-[-0.05em] transition-transform duration-500 group-hover:scale-105 origin-left"
              style={{
                color: accent,
                fontSize: "clamp(52px, 8vw, 110px)",
              }}
            >
              {isInfinity ? (
                <span className="text-[1.2em]">∞</span>
              ) : isRange ? (
                <>
                  {countA}
                  <span className="text-[0.7em] opacity-40 mx-1">–</span>
                  {countB}
                  <span className="text-[0.55em] opacity-60 ml-1">{card.suffix}</span>
                </>
              ) : (
                <>
                  {countA}
                  <span className="text-[0.55em] opacity-60 ml-1">{card.suffix}</span>
                </>
              )}
            </div>
          </div>

          {/* Bottom: description */}
          <p className="text-[clamp(15px,1.15vw,18px)] leading-[1.75] text-muted group-hover:text-secondary transition-colors duration-500 max-w-[420px]">
            {card.description}
          </p>
        </div>

        {/* Bottom edge line */}
        <div
          className="absolute bottom-0 left-[10%] right-[10%] h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}30, transparent)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ── Main component ── */
export default function WhatLeadersGet() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-12%" });

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(40px,5vw,72px)] bg-bg overflow-hidden"
    >
      {/* Soft top/bottom vignettes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-0 left-0 right-0 h-[30%]"
          style={{
            background:
              "linear-gradient(180deg, var(--bg) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[20%]"
          style={{
            background:
              "linear-gradient(0deg, var(--bg) 0%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(24px,3vw,40px)] max-w-[640px]"
        >
          <span className="block mb-3 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-accent-1/70">
            The impact
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4vw,52px)] text-primary">
            What Leaders Get
          </h2>
          <p className="mt-3 text-[clamp(14px,1.1vw,17px)] leading-[1.65] text-muted max-w-[480px]">
            Measurable outcomes from day one. Not slides, not dashboards, real operational shift.
          </p>
        </motion.div>

        {/* ── Bento grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {CARDS.map((card, i) => (
            <BentoCard key={card.label} card={card} index={i} inView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
