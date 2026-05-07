"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS PROBLEM — Why Warehouses Lose Money
   Two-column pain-point layout with GSAP scroll reveals
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";
import { AlertTriangle, XCircle } from "lucide-react";

const CAUSES = [
  "Manual processes and paper-based tracking",
  "Disconnected systems across operations",
  "No real-time inventory visibility",
  "Delayed or reactive decision-making",
];

const RESULTS = [
  "Stockouts and excess inventory",
  "Picking errors and rework",
  "Poor customer experience",
  "Working capital locked in inventory",
];

export default function WmsProblem() {
  const sectionRef = useRef<HTMLElement>(null);
  const theme = useTheme();
  const isLight = theme === "light";

  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";
  const warnColor = isLight ? "#C05621" : "#F6AD55";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wms-problem-label",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-problem-header", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
      gsap.fromTo(
        ".wms-problem-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-problem-header", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );

      gsap.fromTo(
        ".wms-cause-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-causes", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );

      gsap.fromTo(
        ".wms-result-item",
        { opacity: 0, x: 30 },
        {
          opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-results", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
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
        <div className="wms-problem-header text-center mb-[clamp(48px,6vw,80px)]">
          <span className="wms-problem-label block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em]" style={{ color: `${warnColor}99` }}>
            The problem
          </span>
          <h2 className="wms-problem-title font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            Why Warehouses{" "}
            <span style={{ color: warnColor }}>Lose Money</span>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {/* Causes */}
          <div className="wms-causes">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: isLight ? "rgba(192,86,33,0.08)" : "rgba(246,173,85,0.08)",
                  border: `1px solid ${isLight ? "rgba(192,86,33,0.15)" : "rgba(246,173,85,0.12)"}`,
                }}
              >
                <AlertTriangle size={16} strokeWidth={1.5} style={{ color: warnColor }} />
              </div>
              <h3 className="text-[18px] font-bold text-primary tracking-[-0.01em]">
                Most warehouses operate with:
              </h3>
            </div>
            <div className="space-y-4">
              {CAUSES.map((item, i) => (
                <div
                  key={i}
                  className="wms-cause-item flex items-start gap-4 py-3 px-4 rounded-xl"
                  style={{
                    background: isLight ? "rgba(192,86,33,0.04)" : "rgba(246,173,85,0.03)",
                    border: `1px solid ${isLight ? "rgba(192,86,33,0.08)" : "rgba(246,173,85,0.06)"}`,
                  }}
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[11px] font-bold"
                    style={{
                      background: `${warnColor}15`,
                      color: warnColor,
                    }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-[1.65] text-secondary">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="wms-results">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: isLight ? "rgba(220,38,38,0.08)" : "rgba(252,129,129,0.08)",
                  border: `1px solid ${isLight ? "rgba(220,38,38,0.15)" : "rgba(252,129,129,0.12)"}`,
                }}
              >
                <XCircle size={16} strokeWidth={1.5} style={{ color: isLight ? "#DC2626" : "#FC8181" }} />
              </div>
              <h3 className="text-[18px] font-bold text-primary tracking-[-0.01em]">
                The result:
              </h3>
            </div>
            <div className="space-y-4">
              {RESULTS.map((item, i) => (
                <div
                  key={i}
                  className="wms-result-item flex items-start gap-4 py-3 px-4 rounded-xl"
                  style={{
                    background: isLight ? "rgba(220,38,38,0.04)" : "rgba(252,129,129,0.03)",
                    border: `1px solid ${isLight ? "rgba(220,38,38,0.08)" : "rgba(252,129,129,0.06)"}`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2.5"
                    style={{ background: isLight ? "#DC2626" : "#FC8181", opacity: 0.6 }}
                  />
                  <p className="text-[15px] leading-[1.65] text-secondary">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
