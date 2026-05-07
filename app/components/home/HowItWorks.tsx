"use client";

/* ════════════════════════════════════════════════════════════════════
   HOW IT WORKS — Vertical stacked timeline with product screenshots

   4 steps in an alternating layout: text on one side, a laptop-framed
   product screenshot on the other. Connected by a vertical timeline.
   Each step showcases a different product to demonstrate breadth.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";

const EnergyBeam = dynamic(() => import("./EnergyBeam"), { ssr: false });

const STEPS = [
  {
    num: "01",
    title: "Diagnose",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    description:
      "We map gaps across workflows, systems, teams and operational blind spots, building a precise blueprint before writing a single line of code.",
    product: "Quality Control System",
    image: "/QCS-images/07 Live dashboards that enable real-time decisions.png",
  },
  {
    num: "02",
    title: "Digitize",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    description:
      "Replace manual, fragmented processes with structured, real-time operational workflows that your frontline actually uses.",
    product: "Warehouse Management",
    image: "/WMS-images/01 Inbound that actually closes the loop.png",
  },
  {
    num: "03",
    title: "Connect",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    description:
      "Unify ERP, machines, maintenance, planning, inventory and reporting into one live operating layer. No more silos.",
    product: "Fleet Tracking",
    image: "/FTS-images/03 Multi-branch visibility, one control tower.png",
  },
  {
    num: "04",
    title: "Improve",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    description:
      "Turn live signals into accountability, faster decisions and continuous improvement loops that compound over time.",
    product: "CRM & Service Desk",
    image: "/CRM-images/04 Performance Dashboards Leadership Actually Wants.png",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";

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

        {/* ── Steps with alternating layout ── */}
        <div className="relative">
          {/* Energy beam — GPU particle stream along timeline */}
          <EnergyBeam isLight={isLight} />

          {/* Vertical timeline line — desktop only */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-top"
              style={{
                background: isLight
                  ? "linear-gradient(180deg, #0E7FB8, #4A8A3A, #0E7FB8, #4A8A3A)"
                  : "linear-gradient(180deg, #90D1F1, #C8F8A9, #90D1F1, #C8F8A9)",
                opacity: isLight ? 0.25 : 0.12,
              }}
            />
          </div>

          {/* Mobile vertical line */}
          <div className="lg:hidden absolute left-[15px] top-0 bottom-0 w-px overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-top"
              style={{
                background: isLight
                  ? "linear-gradient(180deg, #0E7FB8, #4A8A3A, #0E7FB8, #4A8A3A)"
                  : "linear-gradient(180deg, #90D1F1, #C8F8A9, #90D1F1, #C8F8A9)",
                opacity: isLight ? 0.25 : 0.12,
              }}
            />
          </div>

          <div className="flex flex-col gap-[clamp(48px,8vw,96px)]">
            {STEPS.map((step, i) => {
              const color = isLight ? step.accentLight : step.accent;
              const isEven = i % 2 === 0;

              return (
                <StepCard
                  key={step.num}
                  step={step}
                  index={i}
                  color={color}
                  isEven={isEven}
                  isLight={isLight}
                  isInView={isInView}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Step Card ── */
function StepCard({
  step,
  index,
  color,
  isEven,
  isLight,
  isInView,
}: {
  step: (typeof STEPS)[0];
  index: number;
  color: string;
  isEven: boolean;
  isLight: boolean;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-15%" });

  return (
    <div ref={cardRef}>
      {/* ── Desktop: alternating layout ── */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={cardInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.8,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="hidden lg:flex items-center gap-10"
      >
        {/* Text side */}
        <div className={`flex-1 min-w-0 ${isEven ? "order-1" : "order-3"}`}>
          <StepText step={step} color={color} isLight={isLight} />
        </div>

        {/* Center — timeline node */}
        <div className="order-2 flex-shrink-0 flex justify-center relative z-10 w-[60px]">
          <motion.div
            initial={{ scale: 0 }}
            animate={cardInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative"
          >
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 2, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${color}` }}
            />
            <div
              className="w-[48px] h-[48px] rounded-full flex items-center justify-center border-2"
              style={{
                borderColor: `${color}${isLight ? "55" : "30"}`,
                background: isLight ? "#FFFFFF" : "rgba(10,14,20,0.9)",
                boxShadow: `0 0 24px ${color}${isLight ? "20" : "15"}`,
              }}
            >
              <span
                className="font-[var(--font-mono)] text-[12px] font-bold tracking-wider"
                style={{ color }}
              >
                {step.num}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Image side */}
        <div className={`flex-1 min-w-0 ${isEven ? "order-3" : "order-1"}`}>
          <StepImage step={step} color={color} isLight={isLight} />
        </div>
      </motion.div>

      {/* ── Mobile: vertical layout ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={cardInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="lg:hidden relative pl-10"
      >
        {/* Timeline node — mobile */}
        <motion.div
          initial={{ scale: 0 }}
          animate={cardInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          className="absolute left-0 top-0"
        >
          <div
            className="w-[30px] h-[30px] rounded-full flex items-center justify-center border-2"
            style={{
              borderColor: `${color}${isLight ? "55" : "30"}`,
              background: isLight ? "#FFFFFF" : "rgba(10,14,20,0.9)",
              boxShadow: `0 0 16px ${color}${isLight ? "20" : "15"}`,
            }}
          >
            <span
              className="font-[var(--font-mono)] text-[9px] font-bold tracking-wider"
              style={{ color }}
            >
              {step.num}
            </span>
          </div>
        </motion.div>

        <StepText step={step} color={color} isLight={isLight} />
        <div className="mt-6">
          <StepImage step={step} color={color} isLight={isLight} />
        </div>
      </motion.div>
    </div>
  );
}

/* ── Step Text Block ── */
function StepText({
  step,
  color,
  isLight,
}: {
  step: (typeof STEPS)[0];
  color: string;
  isLight: boolean;
}) {
  return (
    <div>
      <span
        className="inline-block mb-3 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.3em]"
        style={{ color: `${color}${isLight ? "CC" : "70"}` }}
      >
        Step {step.num}
      </span>
      <h3
        className="text-[clamp(24px,2.5vw,36px)] font-black tracking-[-0.03em] leading-[1.1] mb-4"
        style={{ color }}
      >
        {step.title}
      </h3>
      <p className="text-[clamp(14px,1.1vw,16px)] leading-[1.75] text-secondary max-w-[440px]">
        {step.description}
      </p>
      {/* Product pill */}
      <div
        className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full text-[11px] font-medium tracking-wide"
        style={{
          background: `${color}${isLight ? "0D" : "08"}`,
          border: `1px solid ${color}${isLight ? "22" : "15"}`,
          color: `${color}${isLight ? "DD" : "90"}`,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: color, opacity: 0.7 }}
        />
        {step.product}
      </div>
    </div>
  );
}

/* ── Step Image — laptop-framed screenshot ── */
function StepImage({
  step,
  color,
  isLight,
}: {
  step: (typeof STEPS)[0];
  color: string;
  isLight: boolean;
}) {
  return (
    <div className="group/img">
      {/* Laptop screen body */}
      <div
        className="relative rounded-xl p-[5px] transition-transform duration-500 group-hover/img:-translate-y-1"
        style={{
          background: isLight ? "#1A1A1A" : "var(--grey-700)",
          boxShadow: isLight
            ? "0 20px 60px rgba(10,18,32,0.15), 0 8px 20px rgba(10,18,32,0.08)"
            : `0 20px 60px rgba(0,0,0,0.45), 0 0 40px ${color}08`,
        }}
      >
        {/* Accent border glow */}
        <div
          className="absolute -inset-[1.5px] rounded-[14px] -z-10 opacity-60 group-hover/img:opacity-100 transition-opacity duration-500"
          style={{
            background: isLight
              ? `linear-gradient(135deg, ${color}25, ${color}08, ${color}18)`
              : `linear-gradient(135deg, ${color}40, ${color}12, ${color}30)`,
          }}
        />

        {/* Top bar with dots */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg"
          style={{ background: isLight ? "#2A2A2A" : "var(--grey-600)" }}
        >
          <div className="w-[6px] h-[6px] rounded-full bg-[#FF5F57]" />
          <div className="w-[6px] h-[6px] rounded-full bg-[#FEBC2E]" />
          <div className="w-[6px] h-[6px] rounded-full bg-[#28C840]" />
          <div
            className="ml-3 flex-1 h-3.5 rounded-sm max-w-[140px]"
            style={{ background: isLight ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.08)" }}
          />
        </div>

        {/* Screen */}
        <div className="relative rounded-b-lg overflow-hidden bg-white">
          <Image
            src={step.image}
            alt={`${step.product} — ${step.title}`}
            width={1006}
            height={565}
            quality={90}
            className="w-full h-auto block transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
            sizes="(max-width: 1024px) 90vw, 520px"
          />
          {/* Screen glare */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
            }}
          />
        </div>
      </div>

      {/* Laptop base / chin */}
      <div className="flex justify-center">
        <div
          className="h-[12px] rounded-b-xl"
          style={{
            width: "55%",
            background: isLight
              ? "linear-gradient(to bottom, #1A1A1A, #2A2A2A)"
              : "linear-gradient(to bottom, var(--grey-700), var(--grey-600))",
            boxShadow: isLight
              ? "0 4px 12px rgba(10,18,32,0.10)"
              : "0 4px 12px rgba(0,0,0,0.25)",
          }}
        />
      </div>
    </div>
  );
}
