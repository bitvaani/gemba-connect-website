"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS IMPLEMENTATION & ROI — Two-column deployment + ROI sources
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import { Rocket, TrendingUp, CheckCircle2 } from "lucide-react";

const DEPLOYMENT = [
  "Go live in 4–6 weeks with measurable impact",
  "No disruption to ongoing operations",
  "Works alongside your current systems",
  "Rapid adoption with minimal training",
];

const ROI_SOURCES = [
  "Reduced inventory carrying costs",
  "Fewer errors and rework",
  "Faster order fulfillment",
  "Improved working capital efficiency",
];

export default function WmsImplementation() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";
  const greenColor = isLight ? "#4A8A3A" : "#C8F8A9";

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
            Implementation & ROI
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            Fast to deploy,{" "}
            <span style={{ color: "var(--accent-1)" }}>quick to pay back</span>
          </h2>
        </motion.div>

        {/* Two-column cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Deployment */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="p-8 rounded-2xl border"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
              background: isLight ? "rgba(14,127,184,0.02)" : "rgba(144,209,241,0.02)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${accentColor}10`, border: `1px solid ${accentColor}18` }}
              >
                <Rocket size={20} strokeWidth={1.5} style={{ color: accentColor }} />
              </div>
              <h3 className="text-[20px] font-bold text-primary tracking-[-0.01em]">
                Deployment
              </h3>
            </div>
            <div className="space-y-4">
              {DEPLOYMENT.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} strokeWidth={2} className="flex-shrink-0 mt-1" style={{ color: accentColor }} />
                  <p className="text-[15px] leading-[1.65] text-secondary">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ROI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-8 rounded-2xl border"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
              background: isLight ? "rgba(74,138,58,0.02)" : "rgba(200,248,169,0.02)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${greenColor}10`, border: `1px solid ${greenColor}18` }}
              >
                <TrendingUp size={20} strokeWidth={1.5} style={{ color: greenColor }} />
              </div>
              <h3 className="text-[20px] font-bold text-primary tracking-[-0.01em]">
                Where ROI Comes From
              </h3>
            </div>
            <div className="space-y-4">
              {ROI_SOURCES.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} strokeWidth={2} className="flex-shrink-0 mt-1" style={{ color: greenColor }} />
                  <p className="text-[15px] leading-[1.65] text-secondary">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
