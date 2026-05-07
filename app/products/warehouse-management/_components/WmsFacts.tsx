"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS FACTS — GSAP scroll-animated editorial layout
   Inspired by the MTS NumberedFeatures / Metrics sections
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";

const FACTS = [
  {
    title: "Poor inventory visibility is one of the biggest causes of operational loss in warehouses",
    problem: "Without real-time tracking, businesses face stock mismatches, overstocking, and missed orders.",
    solution: "A WMS provides complete inventory visibility across locations, bins, and movements in real time.",
  },
  {
    title: "A modern WMS can improve inventory accuracy to 99%+",
    problem: "Manual tracking and disconnected systems often result in frequent errors.",
    solution: "A digital WMS ensures every movement is recorded, validated, and traceable — reducing discrepancies significantly.",
  },
  {
    title: "Inefficient picking processes can slow down order fulfillment by up to 40%",
    problem: "Unstructured picking leads to delays, errors, and increased labor costs.",
    solution: "A WMS optimizes picking routes, batching, and task allocation to improve speed and accuracy.",
  },
  {
    title: "Real-time warehouse execution improves order fulfillment speed by up to 30–50%",
    problem: "Delayed updates and a lack of coordination create bottlenecks.",
    solution: "A WMS enables real-time task execution, ensuring faster processing from inbound to dispatch.",
  },
  {
    title: "Lack of system integration creates data silos across warehouse operations",
    problem: "When ERP, inventory, and warehouse systems don't sync, errors and delays increase.",
    solution: "A WMS integrates with ERP and other systems to create a single source of truth for inventory and operations.",
  },
  {
    title: "Data-driven warehouse operations reduce inventory holding costs by up to 25%",
    problem: "Without insights, businesses overstock or understock critical items.",
    solution: "A WMS provides analytics on stock movement, demand patterns, and storage optimization.",
  },
  {
    title: "Digitized warehouse systems enable scalable and error-free operations",
    problem: "As operations grow, manual systems fail to handle complexity.",
    solution: "A WMS standardizes workflows, improves traceability, and supports multi-location warehouse management.",
  },
];

export default function WmsFacts() {
  const sectionRef = useRef<HTMLElement>(null);
  const theme = useTheme();
  const isLight = theme === "light";

  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";
  const dividerColor = isLight
    ? "rgba(10,18,32,0.08)"
    : "rgba(255,255,255,0.06)";

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Header ─────────────────────────────── */
      gsap.fromTo(
        ".wms-facts-label",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wms-facts-header",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".wms-facts-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".wms-facts-header",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /* ── Fact rows — slide in from left with number scale ──── */
      const rows = gsap.utils.toArray<HTMLElement>(".wms-fact-row");
      rows.forEach((row, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        });

        // Number pops in with rotation
        tl.fromTo(
          row.querySelector(".wms-fact-number"),
          { scale: 0, rotation: -25, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.6,
            ease: "bounce-out",
          }
        );

        // Divider draws in
        tl.fromTo(
          row.querySelector(".wms-fact-divider"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: "power2.out" },
          "-=0.3"
        );

        // Text fades up
        tl.fromTo(
          row.querySelector(".wms-fact-text"),
          { opacity: 0, y: 20, x: -15 },
          { opacity: 1, y: 0, x: 0, duration: 0.6, ease: "power3.out" },
          "-=0.35"
        );

        // Progress accent bar fills
        tl.fromTo(
          row.querySelector(".wms-fact-accent"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] bg-bg overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[900px] px-[var(--spacing-gutter)]">
        {/* Header */}
        <div className="wms-facts-header mb-[clamp(48px,6vw,72px)]">
          <span className="wms-facts-label block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Key facts
          </span>
          <h2 className="wms-facts-title font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,52px)] text-primary max-w-[700px]">
            7 Key Facts About{" "}
            <span style={{ color: "var(--accent-1)" }}>Warehouse Management Systems</span>
          </h2>
        </div>

        {/* Facts — full-width stacked rows with animated numbers */}
        <div className="flex flex-col">
          {FACTS.map((fact, i) => (
            <div
              key={i}
              className="wms-fact-row group flex flex-col sm:flex-row items-start gap-3 sm:gap-10 py-8 sm:py-10 relative"
            >
              {/* Animated accent bar at top */}
              <div
                className="wms-fact-accent absolute top-0 left-0 h-[2px] w-full origin-left"
                style={{
                  background: `linear-gradient(90deg, ${accentColor}, transparent)`,
                  opacity: 0.3,
                }}
              />

              {/* Oversized number */}
              <span
                className="wms-fact-number flex-shrink-0 font-black leading-none tracking-[-0.06em] select-none text-[clamp(40px,8vw,80px)]"
                style={{
                  color: isLight
                    ? "rgba(14,127,184,0.12)"
                    : "rgba(144,209,241,0.08)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Fact content */}
              <div className="min-w-0 pt-0 sm:pt-4">
                <div
                  className="wms-fact-divider h-[1px] mb-4 origin-left"
                  style={{ background: dividerColor }}
                />
                <h3 className="wms-fact-text text-[clamp(15px,1.8vw,18px)] font-bold leading-[1.4] text-primary mb-3">
                  {fact.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-muted mb-1.5">
                  {fact.problem}
                </p>
                <p className="text-[14px] leading-[1.7] text-secondary">
                  {fact.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
