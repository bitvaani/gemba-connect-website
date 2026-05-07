"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS EVERYTHING ELSE — GSAP scroll-animated feature list
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";
import {
  Globe,
  RefreshCw,
  DollarSign,
  FileSearch,
  Smartphone,
  AlertTriangle,
  Grid3X3,
} from "lucide-react";

const EXTRAS = [
  {
    icon: Globe,
    title: "Multi-Site Management",
    description: "Unified visibility across warehouses and store locations",
  },
  {
    icon: RefreshCw,
    title: "Cycle Count Automation",
    description: "Replace annual shutdowns with continuous counting",
  },
  {
    icon: DollarSign,
    title: "Working Capital Visibility",
    description: "Track inventory value and turnover in real time",
  },
  {
    icon: FileSearch,
    title: "Audit-Ready Traceability",
    description: "Full movement history aligned with ISO and compliance needs",
  },
  {
    icon: Smartphone,
    title: "Mobile & Barcode-First UX",
    description: "Built for shop-floor adoption",
  },
  {
    icon: AlertTriangle,
    title: "Stockout Alerts",
    description: "Proactive reorder triggers",
  },
  {
    icon: Grid3X3,
    title: "Location & Zone Management",
    description: "Bin, rack, aisle, and zone-level control",
  },
];

export default function WmsExtras() {
  const sectionRef = useRef<HTMLElement>(null);
  const theme = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Header */
      gsap.fromTo(
        ".wms-extras-label",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-extras-header", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
      gsap.fromTo(
        ".wms-extras-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-extras-header", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );

      /* Feature rows */
      const rows = gsap.utils.toArray<HTMLElement>(".wms-extra-row");
      rows.forEach((row, i) => {
        const fromLeft = i % 2 === 0;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        });

        // Accent bar draws down
        tl.fromTo(
          row.querySelector(".wms-extra-accent"),
          { scaleY: 0 },
          { scaleY: 1, duration: 0.5, ease: "power2.out" }
        );

        // Icon pops in
        tl.fromTo(
          row.querySelector(".wms-extra-icon"),
          { scale: 0, rotation: -20 },
          { scale: 1, rotation: 0, duration: 0.5, ease: "bounce-out" },
          "-=0.3"
        );

        // Text slides in from left/right
        tl.fromTo(
          row.querySelector(".wms-extra-text"),
          { opacity: 0, x: fromLeft ? -25 : 25 },
          { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        );

        // Bottom divider draws
        tl.fromTo(
          row.querySelector(".wms-extra-divider"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.4, ease: "power2.out" },
          "-=0.2"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* Header */}
        <div className="wms-extras-header text-center mb-[clamp(48px,6vw,80px)]">
          <span className="wms-extras-label block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Advanced capabilities
          </span>
          <h2 className="wms-extras-title font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            Everything else you need,{" "}
            <span style={{ color: "var(--accent-1)" }}>already built in</span>
          </h2>
        </div>

        {/* Two-column feature list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          {EXTRAS.map((item, i) => {
            const Icon = item.icon;
            const accentColor = isLight ? "#0E7FB8" : "#90D1F1";
            return (
              <div
                key={item.title}
                className="wms-extra-row group relative flex items-start gap-5 py-6"
              >
                {/* Bottom divider */}
                <div
                  className="wms-extra-divider absolute bottom-0 left-0 right-0 h-px origin-left"
                  style={{
                    background: isLight ? "rgba(10,18,32,0.07)" : "rgba(255,255,255,0.06)",
                  }}
                />

                {/* Accent bar */}
                <div
                  className="wms-extra-accent flex-shrink-0 w-[3px] self-stretch rounded-full origin-top transition-all duration-500 group-hover:scale-y-110"
                  style={{
                    background: `linear-gradient(180deg, ${accentColor}, transparent)`,
                    opacity: 0.5,
                  }}
                />

                {/* Icon */}
                <div
                  className="wms-extra-icon flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: isLight
                      ? "rgba(14,127,184,0.06)"
                      : "rgba(144,209,241,0.06)",
                  }}
                >
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    style={{ color: accentColor }}
                  />
                </div>

                {/* Text */}
                <div className="wms-extra-text min-w-0">
                  <h3 className="text-[15px] font-bold text-primary tracking-[-0.01em] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65] text-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
