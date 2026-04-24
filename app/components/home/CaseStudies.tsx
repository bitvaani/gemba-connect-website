"use client";

/* ════════════════════════════════════════════════════════════════════
   CASE STUDIES — Auto-playing horizontal carousel with arrows

   Full-bleed horizontal cards with snap scrolling, left/right
   arrows, and auto-advance every 5s. Pauses on hover.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";

const CASES = [
  {
    tag: "Apparel Manufacturing",
    title: "From Manual Mayhem to Automated Mastery",
    description:
      "Discover how Gemba Connect created a single ERP-driven platform to automate sales orders, warehouse visibility, distributor tracking and production workflows. This cut down on manual work by 80%, gave us 100% real-time inventory insights and made it possible for our fragmented apparel distribution network to grow.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "80%", label: "Less manual work" },
      { value: "100%", label: "Real-time inventory" },
      { value: "∞", label: "Scalable distribution" },
    ],
  },
  {
    tag: "Chemical Operations",
    title: "Pioneering Precision Costing for Complex Chemical Flows",
    description:
      "A chemical intermediates producer had no reliable way to track costs across partial consumption and cross-unit flows. We built a structured costing engine on top of their SAP environment, achieving 95% cost accuracy, 100% batch visibility and margins leadership could finally act on.",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    stats: [
      { value: "100%", label: "Batch visibility" },
      { value: "95%", label: "Costing accuracy" },
      { value: "↑", label: "Margin control" },
    ],
  },
  {
    tag: "Plastics Manufacturing",
    title: "From Manual Chaos to Manufacturing Excellence",
    description:
      "Discover how we digitized production planning, preventive maintenance, and sales-to-production flows, driving 20% machine utilization gains, 15% faster lead times and 25% inventory cost cuts in a high-volume plastics environment.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "20%", label: "Machine utilization" },
      { value: "15%", label: "Faster lead times" },
      { value: "25%", label: "Lower inventory cost" },
    ],
  },
];

const AUTO_INTERVAL = 5000; // ms

export default function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const theme = useTheme();
  const isLight = theme === "light";

  // Scroll to specific card
  const scrollTo = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const children = el.children;
    if (!children[idx]) return;
    const child = children[idx] as HTMLElement;
    el.scrollTo({
      left: child.offsetLeft - parseInt(getComputedStyle(el).paddingLeft),
      behavior: "smooth",
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => {
      const next = (prev + 1) % CASES.length;
      scrollTo(next);
      return next;
    });
  }, [scrollTo]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => {
      const next = (prev - 1 + CASES.length) % CASES.length;
      scrollTo(next);
      return next;
    });
  }, [scrollTo]);

  // Track scroll position for indicators
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    const padLeft = parseInt(getComputedStyle(el).paddingLeft);
    let closest = 0;
    let minDist = Infinity;
    children.forEach((child, i) => {
      const dist = Math.abs(child.offsetLeft - padLeft - el.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    setActiveIdx(closest);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(goNext, AUTO_INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, goNext]);

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-[clamp(40px,5vw,72px)]"
        >
          <div>
            <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
              Proof it works
            </span>
            <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5vw,68px)] text-primary">
              The Breakthrough
            </h2>
          </div>

          {/* Navigation arrows + indicators */}
          <div className="flex items-center gap-4 pb-1">
            {/* Prev */}
            <button
              onClick={goPrev}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer"
              style={{
                borderColor: isLight ? "rgba(10,18,32,0.18)" : "rgba(255,255,255,0.08)",
                background: isLight ? "#FFFFFF" : "transparent",
              }}
              aria-label="Previous case study"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-secondary">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Indicators */}
            <div className="flex items-center gap-2">
              {CASES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { scrollTo(i); setActiveIdx(i); }}
                  className="relative h-1.5 rounded-full transition-all duration-500 cursor-pointer"
                  style={{
                    width: i === activeIdx ? 32 : 12,
                    background:
                      i === activeIdx
                        ? (isLight ? CASES[i].accentLight : CASES[i].accent)
                        : "color-mix(in srgb, var(--text-primary) 24%, transparent)",
                  }}
                  aria-label={`Go to case study ${i + 1}`}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={goNext}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer"
              style={{
                borderColor: isLight ? "rgba(10,18,32,0.18)" : "rgba(255,255,255,0.08)",
                background: isLight ? "#FFFFFF" : "transparent",
              }}
              aria-label="Next case study"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-secondary">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── Horizontal scroll track ── */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 hide-scrollbar"
          style={{
            paddingLeft: "max(var(--spacing-gutter), calc((100vw - 1200px) / 2 + var(--spacing-gutter)))",
            paddingRight: "var(--spacing-gutter)",
          }}
        >
          {CASES.map((cs, i) => {
            const csAccent = isLight ? cs.accentLight : cs.accent;
            return (
            <motion.article
              key={cs.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex-shrink-0 w-[min(85vw,680px)] snap-start rounded-2xl border overflow-hidden"
              style={{
                borderColor: isLight ? "rgba(10,18,32,0.10)" : "rgba(255,255,255,0.06)",
                boxShadow: isLight ? "0 12px 40px rgba(10,18,32,0.08), 0 2px 4px rgba(10,18,32,0.04)" : "none",
              }}
            >
              {/* Glass bg */}
              <div
                className="absolute inset-0 backdrop-blur-sm"
                style={{ background: isLight ? "#FFFFFF" : "rgba(10,14,20,0.65)" }}
              />

              {/* Top accent line */}
              <div
                className="absolute top-0 left-[8%] right-[8%] h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${csAccent}${isLight ? "66" : "30"}, transparent)`,
                }}
              />

              {/* Hover glow */}
              <div
                className="absolute -top-32 -right-32 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[80px] pointer-events-none"
                style={{ background: csAccent }}
                aria-hidden="true"
              />

              <div className="relative z-10 p-[clamp(28px,3.5vw,48px)] flex flex-col justify-between min-h-[clamp(380px,42vw,480px)]">
                {/* Top */}
                <div>
                  <span
                    className="inline-block mb-5 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.3em]"
                    style={{ color: `${csAccent}${isLight ? "DD" : "90"}` }}
                  >
                    {cs.tag}
                  </span>
                  <h3 className="text-[clamp(22px,2.5vw,32px)] font-black tracking-[-0.02em] leading-[1.15] text-primary mb-5 max-w-[520px]">
                    {cs.title}
                  </h3>
                  <p className="text-[clamp(13px,1vw,15px)] leading-[1.75] text-secondary max-w-[520px]">
                    {cs.description}
                  </p>
                </div>

                {/* Bottom: stats row + link */}
                <div>
                  {/* Stats */}
                  <div
                    className="flex gap-8 mb-8 pt-6 border-t"
                    style={{ borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.04)" }}
                  >
                    {cs.stats.map((s) => (
                      <div key={s.label}>
                        <div
                          className="text-[clamp(24px,3vw,36px)] font-black leading-none tracking-tight"
                          style={{ color: csAccent }}
                        >
                          {s.value}
                        </div>
                        <div className="mt-1.5 text-[10px] font-[var(--font-mono)] uppercase tracking-[0.25em] text-muted">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2.5 text-[13px] font-semibold transition-colors duration-300 group/link"
                    style={{ color: csAccent }}
                  >
                    Learn more
                    <svg
                      className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>
      </motion.div>

      {/* Hide scrollbar CSS */}
      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
