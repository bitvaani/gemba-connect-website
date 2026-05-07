"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS CORE CAPABILITIES — Interactive accordion with screenshots

   Left: text accordion with 6 capabilities.
   Right: screenshot that changes based on active capability.
   Each capability maps to a WMS screenshot image.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import {
  PackageCheck,
  MapPin,
  Layers,
  ScanBarcode,
  LayoutDashboard,
  Plug,
} from "lucide-react";

const CAPABILITIES = [
  {
    number: "01",
    title: "Inbound Management",
    description:
      "Every receipt is captured at the point of entry — barcode-scanned, batch-tagged, and instantly visible.",
    bullets: ["Barcode-based receiving", "Batch and lot tracking", "Instant inventory visibility", "Real-time ERP sync"],
    icon: PackageCheck,
    image: "/WMS-images/01%20Inbound%20that%20actually%20closes%20the%20loop.png",
  },
  {
    number: "02",
    title: "Smart Putaway",
    description:
      "Stop relying on operator memory. The system assigns optimal putaway locations based on SKU rules, turnover, and space.",
    bullets: ["Rule-based location assignment", "Space optimization", "SKU-wise storage logic"],
    icon: MapPin,
    image: "/WMS-images/02%20Putaway%20that%20thinks%20for%20you.png",
  },
  {
    number: "03",
    title: "Inventory Control",
    description:
      "FIFO, FEFO, batch traceability — built in, not bolted on. The system enforces the rules so your team doesn't have to remember them.",
    bullets: ["FIFO / FEFO compliance", "Batch and serial traceability", "Aging and slow-moving stock visibility"],
    icon: Layers,
    image: "/WMS-images/03%20Full%20inventory%20control%20%E2%80%94%20batch%2C%20location%2C%20aging.png",
  },
  {
    number: "04",
    title: "Picking & Dispatch",
    description:
      "Barcode-guided pick lists replace manual interpretation. The system validates each pick before it moves.",
    bullets: ["Barcode-guided picking", "Real-time validation", "Error prevention (wrong item, quantity, location)"],
    icon: ScanBarcode,
    image: "/WMS-images/04%20Picking%20and%20dispatch%20that%20never%20misses.png",
  },
  {
    number: "05",
    title: "Live Dashboards & Visibility",
    description:
      "Leadership and operations see the same live picture. No waiting for month-end. No decisions on last week's Excel.",
    bullets: ["Real-time inventory levels", "Location utilization tracking", "Slow-moving and dead stock insights"],
    icon: LayoutDashboard,
    image: "/WMS-images/05%20Live%20dashboards%20%E2%80%94%20no%20more%20stale%20reports.png",
  },
  {
    number: "06",
    title: "ERP Integration",
    description:
      "Connects to your existing ERP without requiring a rip-and-replace. Extends your ERP into the execution layer.",
    bullets: ["Works with existing ERP systems", "No disruption to current operations", "Extends ERP into the execution layer"],
    icon: Plug,
    image: "/WMS-images/06%20ERP%20integration%20that%20doesn_t%20disrupt%20operations.png",
  },
];

export default function WmsCapabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";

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
          className="mb-[clamp(48px,6vw,80px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Core capabilities
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px]">
            Everything your warehouse{" "}
            <span style={{ color: "var(--accent-1)" }}>needs to execute</span>
          </h2>
        </motion.div>

        {/* Vertical stack of capabilities */}
        <div className="flex flex-col gap-[clamp(48px,6vw,80px)]">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            const accentColor = isLight ? "#0E7FB8" : "#90D1F1";
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={cap.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 sm:gap-10 lg:gap-16 items-center ${
                  !isEven ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Text side */}
                <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="font-[var(--font-mono)] text-[clamp(32px,4vw,48px)] font-black leading-none tracking-[-0.04em]"
                      style={{ color: `${accentColor}20` }}
                    >
                      {cap.number}
                    </span>
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{
                        background: isLight ? "rgba(14,127,184,0.08)" : "rgba(144,209,241,0.08)",
                        border: `1px solid ${isLight ? "rgba(14,127,184,0.15)" : "rgba(144,209,241,0.12)"}`,
                      }}
                    >
                      <Icon size={18} strokeWidth={1.5} style={{ color: accentColor }} />
                    </div>
                  </div>
                  <h3 className="text-[clamp(20px,2.5vw,28px)] font-bold tracking-[-0.02em] leading-[1.2] text-primary mb-4">
                    {cap.title}
                  </h3>
                  <p className="text-[clamp(14px,1.1vw,16px)] leading-[1.75] text-secondary max-w-[500px]">
                    {cap.description}
                  </p>
                  {cap.bullets && (
                    <ul className="mt-4 space-y-2">
                      {cap.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                            style={{ background: accentColor, opacity: 0.5 }}
                          />
                          <span className="text-[13px] leading-[1.6] text-muted">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Image side — laptop frame with bounce */}
                <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                  <div className={`animate-float-d${i}`}>
                    {/* Laptop screen body */}
                    <div
                      className="relative rounded-xl p-[6px]"
                      style={{
                        background: isLight ? "#1A1A1A" : "var(--grey-700)",
                        boxShadow: isLight
                          ? "0 20px 60px rgba(10,18,32,0.18), 0 8px 20px rgba(10,18,32,0.10)"
                          : `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${accentColor}12`,
                      }}
                    >
                      {/* Accent border glow */}
                      <div
                        className="absolute -inset-[1.5px] rounded-[14px] -z-10"
                        style={{
                          background: isLight
                            ? `linear-gradient(135deg, ${accentColor}30, ${accentColor}08, ${accentColor}20)`
                            : `linear-gradient(135deg, ${accentColor}50, ${accentColor}18, ${accentColor}40)`,
                        }}
                      />

                      {/* Top bar with dots */}
                      <div
                        className="flex items-center gap-1.5 px-3 py-2 rounded-t-lg"
                        style={{ background: isLight ? "#2A2A2A" : "var(--grey-600)" }}
                      >
                        <div className="w-[7px] h-[7px] rounded-full bg-[#FF5F57]" />
                        <div className="w-[7px] h-[7px] rounded-full bg-[#FEBC2E]" />
                        <div className="w-[7px] h-[7px] rounded-full bg-[#28C840]" />
                        <div
                          className="ml-3 flex-1 h-4 rounded-sm max-w-[180px]"
                          style={{ background: isLight ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.08)" }}
                        />
                      </div>

                      {/* Screen */}
                      <div className="relative rounded-b-lg overflow-hidden bg-white">
                        <Image
                          src={cap.image}
                          alt={cap.title}
                          width={1006}
                          height={565}
                          className="w-full h-auto block"
                          sizes="(max-width: 1024px) 100vw, 640px"
                          priority={i === 0}
                        />
                        {/* Screen glare */}
                        <div
                          className="absolute inset-0 pointer-events-none z-10"
                          style={{
                            background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
                          }}
                        />
                      </div>
                    </div>

                    {/* Laptop base / chin */}
                    <div className="flex justify-center">
                      <div
                        className="h-[14px] rounded-b-xl"
                        style={{
                          width: "60%",
                          background: isLight
                            ? "linear-gradient(to bottom, #1A1A1A, #2A2A2A)"
                            : "linear-gradient(to bottom, var(--grey-700), var(--grey-600))",
                          boxShadow: isLight
                            ? "0 4px 12px rgba(10,18,32,0.12)"
                            : "0 4px 12px rgba(0,0,0,0.3)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
