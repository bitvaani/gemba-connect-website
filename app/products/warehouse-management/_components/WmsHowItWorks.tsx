"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS HOW IT WORKS — 5-step process flow
   Vertical timeline with numbered steps and GSAP scroll reveals
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";
import { ScanBarcode, MapPin, Eye, PackageCheck, Plug } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Capture Inbound Inventory",
    description: "Barcode-based receiving with batch and lot tracking",
    icon: ScanBarcode,
  },
  {
    number: "02",
    title: "Optimize Storage (Putaway)",
    description: "System-driven location allocation based on rules and availability",
    icon: MapPin,
  },
  {
    number: "03",
    title: "Track Inventory in Real Time",
    description: "Full visibility across bins, racks, and warehouses",
    icon: Eye,
  },
  {
    number: "04",
    title: "Guide Picking & Dispatch",
    description: "Barcode-validated picking ensures accuracy",
    icon: PackageCheck,
  },
  {
    number: "05",
    title: "Sync with ERP Systems",
    description: "Seamless integration with systems like SAP, Tally, and others",
    icon: Plug,
  },
];

export default function WmsHowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const theme = useTheme();
  const isLight = theme === "light";
  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wms-hiw-label",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-hiw-header", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
      gsap.fromTo(
        ".wms-hiw-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".wms-hiw-header", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );

      // Timeline line draws down
      gsap.fromTo(
        ".wms-hiw-line",
        { scaleY: 0 },
        {
          scaleY: 1, duration: 1.5, ease: "power2.out",
          scrollTrigger: { trigger: ".wms-hiw-steps", start: "top 80%", toggleActions: "play none none reverse" },
        }
      );

      // Steps stagger in
      const steps = gsap.utils.toArray<HTMLElement>(".wms-hiw-step");
      steps.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1, x: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 88%", toggleActions: "play none none reverse" },
          }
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
        <div className="wms-hiw-header text-center mb-[clamp(48px,6vw,80px)]">
          <span className="wms-hiw-label block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            How it works
          </span>
          <h2 className="wms-hiw-title font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            A structured, real-time approach to{" "}
            <span style={{ color: "var(--accent-1)" }}>warehouse execution</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="wms-hiw-steps relative">
          {/* Vertical line */}
          <div
            className="wms-hiw-line absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px origin-top"
            style={{
              background: `linear-gradient(180deg, ${accentColor}40, ${accentColor}10)`,
            }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isEven = i % 2 === 0;

              return (
                <div
                  key={step.number}
                  className={`wms-hiw-step relative flex items-start gap-6 md:gap-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot on timeline */}
                  <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className="w-[14px] h-[14px] rounded-full border-2"
                      style={{
                        borderColor: accentColor,
                        background: isLight ? "#fff" : "var(--bg)",
                      }}
                    />
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 ${isEven ? "md:w-[calc(50%-40px)] md:mr-auto" : "md:w-[calc(50%-40px)] md:ml-auto"}`}>
                    <div
                      className="relative p-6 rounded-xl border transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        background: isLight ? "rgba(14,127,184,0.03)" : "rgba(144,209,241,0.03)",
                        borderColor: isLight ? "rgba(14,127,184,0.10)" : "rgba(144,209,241,0.06)",
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="font-[var(--font-mono)] text-[28px] font-black leading-none tracking-[-0.04em]"
                          style={{ color: `${accentColor}20` }}
                        >
                          {step.number}
                        </span>
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{
                            background: `${accentColor}10`,
                            border: `1px solid ${accentColor}18`,
                          }}
                        >
                          <Icon size={16} strokeWidth={1.5} style={{ color: accentColor }} />
                        </div>
                      </div>
                      <h3 className="text-[17px] font-bold text-primary tracking-[-0.01em] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-[1.7] text-secondary">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
