"use client";

/* ════════════════════════════════════════════════════════════════════
   CASE STUDIES — Global reusable component

   Auto-playing horizontal carousel with arrows, snap scrolling,
   and auto-advance every 5s. Pauses on hover.
   Used on homepage, WMS, and any product page.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";

export type CaseStudy = {
  tag: string;
  title: string;
  description: string;
  accent: string;
  accentLight: string;
  stats: { value: string; label: string }[];
  href?: string;
  /** Optional background image for the card */
  image?: string;
};

const AUTO_INTERVAL = 5000;

interface CaseStudiesProps {
  cases: CaseStudy[];
  /** Override the section eyebrow text */
  eyebrow?: string;
  /** Override the section heading */
  heading?: string;
}

export default function CaseStudies({
  cases,
  eyebrow = "Proof it works",
  heading = "The Breakthrough",
}: CaseStudiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const theme = useTheme();
  const isLight = theme === "light";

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
      const next = (prev + 1) % cases.length;
      scrollTo(next);
      return next;
    });
  }, [scrollTo, cases.length]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => {
      const next = (prev - 1 + cases.length) % cases.length;
      scrollTo(next);
      return next;
    });
  }, [scrollTo, cases.length]);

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
              {eyebrow}
            </span>
            <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5vw,68px)] text-primary">
              {heading}
            </h2>
          </div>

          {/* Navigation arrows + indicators */}
          <div className="flex items-center gap-4 pb-1">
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

            <div className="flex items-center gap-2">
              {cases.map((cs, i) => (
                <button
                  key={i}
                  onClick={() => { scrollTo(i); setActiveIdx(i); }}
                  className="relative h-1.5 rounded-full transition-all duration-500 cursor-pointer"
                  style={{
                    width: i === activeIdx ? 32 : 12,
                    background:
                      i === activeIdx
                        ? (isLight ? cs.accentLight : cs.accent)
                        : "color-mix(in srgb, var(--text-primary) 24%, transparent)",
                  }}
                  aria-label={`Go to case study ${i + 1}`}
                />
              ))}
            </div>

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
          {cases.map((cs, i) => {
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
                {/* Background image with zoom on hover */}
                {cs.image && (
                  <div className="absolute inset-0 overflow-hidden rounded-2xl z-[0]">
                    <Image
                      src={cs.image}
                      alt=""
                      fill
                      quality={90}
                      className="object-cover transition-transform duration-[800ms] ease-out will-change-transform group-hover:scale-[1.08]"
                      sizes="(max-width: 768px) 85vw, 680px"
                    />
                  </div>
                )}

                {/* Overlay — adapts when image is present */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: cs.image
                      ? isLight
                        ? "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.78) 30%, rgba(255,255,255,0.92) 60%, #FFFFFF 100%)"
                        : "linear-gradient(180deg, rgba(10,14,20,0.50) 0%, rgba(10,14,20,0.68) 30%, rgba(10,14,20,0.86) 60%, rgba(10,14,20,1) 100%)"
                      : isLight
                        ? "#FFFFFF"
                        : "rgba(10,14,20,0.65)",
                    backdropFilter: cs.image ? undefined : "blur(12px)",
                  }}
                />

                <div
                  className="absolute top-0 left-[8%] right-[8%] h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${csAccent}${isLight ? "66" : "30"}, transparent)`,
                  }}
                />

                <div
                  className="absolute -top-32 -right-32 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[80px] pointer-events-none"
                  style={{ background: csAccent }}
                  aria-hidden="true"
                />

                <div className="relative z-10 p-[clamp(28px,3.5vw,48px)] flex flex-col justify-between min-h-[clamp(380px,42vw,480px)]">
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

                  <div>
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

                    <Link
                      href={cs.href || "/case-studies"}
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
