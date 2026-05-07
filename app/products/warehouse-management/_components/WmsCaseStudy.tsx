"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS CASE STUDY — Pulls warehouse/supply-chain related cases
   from the shared data source. Same card design as listing page.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";
import { CASE_STUDIES } from "@/app/resources/case-studies/_data/caseStudies";

const WMS_SLUGS = [
  "warehouse-management-system-implementation",
  "rsi-sales-inventory-digitization",
];

const CASES = WMS_SLUGS
  .map((slug) => CASE_STUDIES.find((cs) => cs.slug === slug))
  .filter(Boolean) as typeof CASE_STUDIES;

export default function WmsCaseStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const isGridInView = useInView(gridRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(40px,5vw,72px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Case Studies
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5vw,68px)] text-primary">
              Real-World Impact
            </h2>
            <Link
              href="/resources/case-studies"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-md"
              style={{ background: "var(--accent-1)", color: "var(--bg)" }}
            >
              View all case studies
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* ── Grid ── */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASES.map((cs, i) => {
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
                      <ArrowUpRight className="w-4 h-4 text-muted opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </div>

                    <h3 className="text-[clamp(18px,2vw,22px)] font-bold leading-[1.2] tracking-[-0.02em] text-primary mb-3 group-hover:text-accent-1 transition-colors duration-300">
                      {cs.title}
                    </h3>

                    <p className="text-[13.5px] leading-[1.7] text-secondary mb-6 line-clamp-3">
                      {cs.description}
                    </p>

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
                  </div>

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
  );
}
