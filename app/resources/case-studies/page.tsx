"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useTheme } from "@/app/hooks/useTheme";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Layers,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { CASE_STUDIES } from "./_data/caseStudies";

const FlowField = dynamic(() => import("@/app/components/home/FlowField"), { ssr: false });

export default function CaseStudiesPage() {
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, margin: "-5%" });
  const isGridInView = useInView(gridRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";

  const accent = isLight ? "#0E7FB8" : "#90D1F1";

  return (
    <>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-32 pb-20"
        style={{
          background: isLight
            ? "linear-gradient(160deg, #eaf2fa 0%, #e0edf8 30%, #f0f5fa 60%, #f7f9fc 100%)"
            : "linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #0b1117 100%)",
        }}
      >
        {/* GPU Flow Field background */}
        <FlowField isLight={isLight} />

        {/* Center fade — clears particles behind text */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background: isLight
              ? "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(234,242,250,0.85) 0%, transparent 100%)"
              : "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(10,22,40,0.7) 0%, transparent 100%)",
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 z-[0] opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-[var(--spacing-gutter)] text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border backdrop-blur-sm px-5 py-2.5 mb-8"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.14)" : "rgba(255,255,255,0.06)",
              background: isLight ? "rgba(255,255,255,0.85)" : "rgba(10,14,20,0.6)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                style={{ background: accent }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: accent }}
              />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Proven Results
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black leading-[1.0] tracking-[-0.04em] text-[clamp(36px,6vw,72px)] text-primary mb-10"
          >
            Case Studies
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(15px,1.3vw,18px)] leading-[1.7] text-secondary max-w-[600px] mx-auto mb-14"
          >
            Real outcomes from manufacturers, warehouses, and distributors who
            transformed their operations with Gemba Connect.
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-8 rounded-2xl border backdrop-blur-sm px-8 py-4"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
              background: isLight ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.03)",
            }}
          >
            {[
              { value: "7+", label: "Case Studies" },
              { value: "95%", label: "Avg Accuracy" },
              { value: "60%+", label: "Avg Cost Savings" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-[22px] font-black tracking-[-0.02em]" style={{ color: accent }}>
                  {s.value}
                </div>
                <div className="text-[10px] uppercase tracking-[0.1em] text-muted mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Case Study Grid ── */}
      <section
        className="relative pb-[clamp(80px,12vw,160px)] pt-[clamp(48px,6vw,80px)] overflow-hidden"
        style={{
          background: isLight
            ? "linear-gradient(180deg, #f0f4f8 0%, #fff 20%, #fff 80%, #f8fafc 100%)"
            : "linear-gradient(180deg, #0b1117 0%, transparent 20%, transparent 80%, rgba(255,255,255,0.01) 100%)",
        }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        {/* Side orbs */}
        <motion.div
          className="absolute rounded-full blur-[120px] pointer-events-none"
          style={{
            width: 400, height: 400, top: "20%", right: "-10%",
            background: `radial-gradient(circle, ${accent}${isLight ? "0c" : "06"}, transparent 70%)`,
          }}
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full blur-[120px] pointer-events-none"
          style={{
            width: 350, height: 350, bottom: "15%", left: "-8%",
            background: `radial-gradient(circle, ${accent}${isLight ? "0a" : "05"}, transparent 70%)`,
          }}
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Horizontal accent lines */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}${isLight ? "15" : "0a"}, transparent)` }}
        />

        <div
          ref={gridRef}
          className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs, i) => {
              const accent = isLight ? cs.accentLight : cs.accent;
              return (
                <motion.article
                  key={cs.slug}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isGridInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative"
                >
                  <Link
                    href={`/resources/case-studies/${cs.slug}`}
                    className="block relative rounded-2xl border overflow-hidden h-full transition-all duration-500 hover:-translate-y-1"
                    style={{
                      borderColor: isLight ? "rgba(10,18,32,0.10)" : "rgba(255,255,255,0.06)",
                      background: isLight ? "#FFFFFF" : "rgba(11,17,23,0.6)",
                      boxShadow: isLight
                        ? "0 4px 20px rgba(10,18,32,0.06)"
                        : "0 4px 20px rgba(0,0,0,0.2)",
                    }}
                  >
                    {/* Card image */}
                    {cs.image && (
                      <div className="relative w-full h-[200px] overflow-hidden">
                        <Image
                          src={cs.image}
                          alt={cs.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(to top, ${isLight ? "#fff" : "rgba(11,17,23,0.6)"} 0%, transparent 40%)`,
                          }}
                        />
                      </div>
                    )}

                    <div className="p-8">
                    {/* Accent top bar */}
                    {!cs.image && (
                    <div
                      className="absolute top-0 left-[10%] right-[10%] h-px"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${accent}66, transparent)`,
                      }}
                    />
                    )}

                    {/* Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full"
                        style={{
                          color: accent,
                          background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                        }}
                      >
                        {cs.tag}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-[clamp(18px,2vw,22px)] font-bold leading-[1.2] tracking-[-0.02em] text-primary mb-3 group-hover:text-accent-1 transition-colors duration-300">
                      {cs.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[13.5px] leading-[1.7] text-secondary mb-6 line-clamp-3">
                      {cs.description}
                    </p>

                    {/* Stats */}
                    <div className="flex gap-6 mt-auto">
                      {cs.stats.map((stat) => (
                        <div key={stat.label}>
                          <div
                            className="text-[22px] font-black tracking-[-0.02em]"
                            style={{ color: accent }}
                          >
                            {stat.value}
                          </div>
                          <div className="text-[10px] uppercase tracking-[0.1em] text-muted mt-0.5">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    </div>{/* end p-8 wrapper */}

                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        boxShadow: `inset 0 0 0 1px ${accent}33, 0 8px 40px ${accent}15`,
                      }}
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ── */}
      <section
        className="relative overflow-hidden py-[clamp(80px,10vw,130px)]"
        style={{
          background: isLight
            ? "linear-gradient(160deg, #d0e4f7 0%, #c8ddf0 30%, #e2ecf6 60%, #f0f4f8 100%)"
            : "linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #0b1117 100%)",
        }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Floating orbs */}
        <motion.div
          className="absolute rounded-full blur-[100px] pointer-events-none"
          style={{
            width: 450, height: 450, top: "-20%", right: "-5%",
            background: `radial-gradient(circle, ${accent}${isLight ? "18" : "0c"}, transparent 70%)`,
          }}
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full blur-[80px] pointer-events-none"
          style={{
            width: 300, height: 300, bottom: "-15%", left: "-3%",
            background: `radial-gradient(circle, ${accent}${isLight ? "14" : "08"}, transparent 70%)`,
          }}
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {/* Decorative accent lines */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}${isLight ? "20" : "12"}, transparent)` }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)"}, transparent)` }}
        />

        <div className="relative z-10 mx-auto max-w-[1100px] px-[var(--spacing-gutter)]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left — Content */}
              <div>
                <div
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
                  style={{
                    background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" style={{ color: accent }} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>
                    Get Started
                  </span>
                </div>

                <h2 className="text-[clamp(28px,4vw,46px)] font-bold tracking-[-0.03em] text-primary mb-5 leading-[1.15]">
                  Ready to become the{" "}
                  <span style={{ color: accent }}>next success story?</span>
                </h2>

                <p className="text-secondary text-[15px] leading-[1.8] mb-8 max-w-[440px]">
                  Join 50+ manufacturers and distributors who transformed their operations.
                  Our experts will create a tailored roadmap for your business.
                </p>

                {/* Proof points */}
                <div className="space-y-3 mb-8">
                  {[
                    "Free operational assessment",
                    "Custom digital transformation roadmap",
                    "ROI projection within 48 hours",
                  ].map((point, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                      >
                        <CheckCircle2 className="w-3 h-3" style={{ color: accent }} />
                      </div>
                      <span className="text-[13px] text-secondary font-medium">{point}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    style={{
                      background: accent,
                      color: isLight ? "#fff" : "#0a1220",
                    }}
                  >
                    Talk to an expert
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/resources/case-studies"
                    className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-4 text-[13px] font-medium text-secondary hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      borderColor: isLight ? "rgba(10,18,32,0.12)" : "rgba(255,255,255,0.08)",
                      background: isLight ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.03)",
                    }}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Schedule a call
                  </Link>
                </div>
              </div>

              {/* Right — Visual cards */}
              <div className="space-y-4">
                {/* Top card — engagement options */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  className="rounded-2xl border p-6"
                  style={{
                    borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
                    background: isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.03)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <h3 className="text-[14px] font-bold text-primary mb-4 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" style={{ color: accent }} />
                    How can we help?
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { icon: BarChart3, label: "Product demo" },
                      { icon: Layers, label: "Free assessment" },
                      { icon: Send, label: "Custom proposal" },
                      { icon: Sparkles, label: "AI consultation" },
                    ].map(({ icon: Icon, label }, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl border transition-colors duration-200"
                        style={{
                          borderColor: isLight ? "rgba(10,18,32,0.06)" : "rgba(255,255,255,0.04)",
                          background: isLight ? "rgba(248,250,252,0.8)" : "rgba(255,255,255,0.02)",
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: accent }} />
                        <span className="text-[12px] font-medium text-secondary">{label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Bottom card — trust signals */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="rounded-2xl border p-6"
                  style={{
                    borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
                    background: isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.03)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                    >
                      <span className="text-[16px] font-black" style={{ color: accent }}>G</span>
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-primary">Gemba Connect</div>
                      <div className="text-[11px] text-muted">Digitization & Operational Excellence</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "50+", label: "Clients" },
                      { value: "7", label: "Industries" },
                      { value: "99%", label: "Uptime" },
                    ].map((s, i) => (
                      <div
                        key={i}
                        className="text-center py-3 rounded-lg"
                        style={{
                          background: isLight ? "rgba(248,250,252,0.8)" : "rgba(255,255,255,0.02)",
                        }}
                      >
                        <div className="text-[18px] font-black" style={{ color: accent }}>
                          {s.value}
                        </div>
                        <div className="text-[9px] uppercase tracking-[0.1em] text-muted mt-0.5">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
