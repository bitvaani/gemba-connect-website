"use client";

/* ════════════════════════════════════════════════════════════════════
   OPERATIONAL LAYERS — Three Layers. One Connected System.

   Modern stacking card layout. Each layer is a full-width card that
   reveals on scroll with distinct visual identity. Clicking a layer
   expands its content. Each card has a gradient accent, large metric,
   and capability grid. Visual storytelling > text walls.

   SEO/AEO/GEO preserved: semantic tablist, FAQPage JSON-LD.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Users, Cpu, BarChart3, ChevronDown } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";
import type { LucideIcon } from "lucide-react";

type Layer = {
  tag: string;
  title: string;
  kicker: string;
  accent: string;
  accentLight: string;
  tint: string;
  tintLight: string;
  Icon: LucideIcon;
  lead: string;
  capabilities: { label: string; detail: string }[];
  metric: { value: string; label: string };
  faq: { q: string; a: string };
};

const LAYERS: Layer[] = [
  {
    tag: "01",
    title: "People",
    kicker: "Frontline · Supervisors · Leadership",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    tint: "rgba(144, 209, 241, 0.06)",
    tintLight: "rgba(14, 127, 184, 0.04)",
    Icon: Users,
    lead:
      "Digitize every human touchpoint on the shop floor: operator checklists, shift handovers, supervisor approvals and digital gemba walks, in one connected workflow.",
    capabilities: [
      {
        label: "Frontline execution",
        detail: "Operator-first SOPs, checklists and job-step workflows.",
      },
      {
        label: "Approvals",
        detail: "Multi-step chains with full audit trail and timestamps.",
      },
      {
        label: "Handoffs",
        detail: "Shift notes, machine carry-over and SLA-based escalations.",
      },
      {
        label: "Gemba & audits",
        detail: "Digital walks, 5S scoring and daily management boards.",
      },
    ],
    metric: { value: "60%", label: "Faster escalation closure" },
    faq: {
      q: "What is the People layer in a connected operations platform?",
      a: "The People layer digitizes every human touchpoint on the shop floor: operator checklists, shift handovers, supervisor approvals, gemba walks and audit closures, so no context is lost between roles or shifts.",
    },
  },
  {
    tag: "02",
    title: "Machines",
    kicker: "PLC · IoT · OEE intelligence",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    tint: "rgba(200, 248, 169, 0.06)",
    tintLight: "rgba(92, 166, 54, 0.04)",
    Icon: Cpu,
    lead:
      "Turn raw machine signals from PLCs, IoT sensors and CNC controllers into real-time OEE, downtime patterns and predictive-maintenance triggers, enriched with production context.",
    capabilities: [
      {
        label: "Live performance",
        detail: "Real-time OEE, takt time, cycle time and quality rate.",
      },
      {
        label: "Downtime signals",
        detail: "Pareto of stoppages, MTBF trending, reason-code standardization.",
      },
      {
        label: "Maintenance",
        detail: "Condition-based triggers, PM schedules, MRO inventory.",
      },
      {
        label: "Context enrichment",
        detail: "Each signal tied to SKU, batch, shift and operator.",
      },
    ],
    metric: { value: "25–40%", label: "Productivity lift" },
    faq: {
      q: "How does the Machines layer collect data from factory equipment?",
      a: "The Machines layer connects to PLCs, IoT gateways and CNC controllers via OPC-UA, MQTT and Modbus, then enriches each signal with SKU, batch, shift and operator context.",
    },
  },
  {
    tag: "03",
    title: "Management systems",
    kicker: "ERP · MES · QMS · Decision layer",
    accent: "#B8D9F0",
    accentLight: "#1E6FA8",
    tint: "rgba(184, 217, 240, 0.06)",
    tintLight: "rgba(30, 111, 168, 0.04)",
    Icon: BarChart3,
    lead:
      "Connect your governance backbone (ERP, MES, QMS, planning and reporting) to live floor data for closed-loop decisions, synchronized transactions and executive-ready reporting.",
    capabilities: [
      {
        label: "ERP integration",
        detail: "Bi-directional sync with SAP, Oracle, Dynamics, NetSuite, Infor.",
      },
      {
        label: "KPI & tier meetings",
        detail: "Balanced scorecards, daily management boards as code.",
      },
      {
        label: "Continuous improvement",
        detail: "Kaizen, A3 problem-solving, measurable before/after impact.",
      },
      {
        label: "Executive reporting",
        detail: "Plant-vs-plant benchmarks, scheduled board-ready summaries.",
      },
    ],
    metric: { value: "60%", label: "Faster decisions" },
    faq: {
      q: "How does the Management systems layer integrate with an existing ERP?",
      a: "Gemba Connect integrates with SAP, Oracle, Microsoft Dynamics, NetSuite and Infor through pre-built bi-directional connectors that keep production orders, inventory, labor and cost postings in sync.",
    },
  },
];

/* ── Layer Card ── */
function LayerCard({ layer, index }: { layer: Layer; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accent = isLight ? layer.accentLight : layer.accent;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-2xl border overflow-hidden"
      style={{
        borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
        background: isLight ? layer.tintLight : layer.tint,
      }}
    >
      {/* Header — always visible, clickable */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left"
      >
        <div className="relative px-[clamp(20px,3vw,40px)] py-[clamp(20px,2.5vw,32px)] flex items-center gap-5 sm:gap-8">
          {/* Icon */}
          <div
            className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 transition-transform duration-500 group-hover:scale-105"
            style={{
              background: `${accent}12`,
              border: `1px solid ${accent}18`,
            }}
          >
            <layer.Icon
              size={28}
              strokeWidth={1.6}
              style={{ color: accent }}
            />
          </div>

          {/* Title + kicker */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <span
                className="font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.3em]"
                style={{ color: accent }}
              >
                Layer {layer.tag}
              </span>
            </div>
            <h3 className="text-[clamp(20px,2.2vw,30px)] font-black tracking-[-0.03em] leading-[1.1] text-primary">
              {layer.title}
            </h3>
            <p className="mt-1 text-[12px] text-muted hidden sm:block">
              {layer.kicker}
            </p>
          </div>

          {/* Metric — visible in header */}
          <div className="hidden sm:flex flex-col items-end shrink-0">
            <span
              className="text-[clamp(28px,3vw,40px)] font-black leading-none tracking-[-0.02em]"
              style={{ color: accent }}
            >
              {layer.metric.value}
            </span>
            <span className="text-[11px] text-muted mt-1">
              {layer.metric.label}
            </span>
          </div>

          {/* Expand toggle */}
          <ChevronDown
            className="h-5 w-5 shrink-0 transition-transform duration-300 text-muted"
            style={{
              transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-[clamp(20px,3vw,40px)] pb-[clamp(24px,3vw,40px)]">
              {/* Divider */}
              <div
                className="h-px mb-7"
                style={{
                  background: `linear-gradient(90deg, ${accent}20, ${accent}08)`,
                }}
              />

              {/* Lead text */}
              <p className="mb-8 max-w-[680px] text-[clamp(14px,1.1vw,16px)] leading-[1.75] text-secondary">
                {layer.lead}
              </p>

              {/* Mobile metric */}
              <div className="sm:hidden mb-8 flex items-baseline gap-3">
                <span
                  className="text-[32px] font-black leading-none tracking-[-0.02em]"
                  style={{ color: accent }}
                >
                  {layer.metric.value}
                </span>
                <span className="text-[12px] text-muted">
                  {layer.metric.label}
                </span>
              </div>

              {/* Capabilities — 2×2 grid with accent dots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {layer.capabilities.map((c) => (
                  <div
                    key={c.label}
                    className="relative pl-5 border-l-2"
                    style={{ borderColor: `${accent}30` }}
                  >
                    <h4 className="text-[14px] font-semibold text-primary mb-1">
                      {c.label}
                    </h4>
                    <p className="text-[13px] leading-[1.6] text-muted">
                      {c.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, ${accent}40, ${accent}10, transparent)`,
        }}
      />
    </motion.div>
  );
}

/* ── Main component ── */
export default function OperationalLayers() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerInView = useInView(sectionRef, { once: true, margin: "-5%" });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LAYERS.map((l) => ({
      "@type": "Question",
      name: l.faq.q,
      acceptedAnswer: { "@type": "Answer", text: l.faq.a },
    })),
  };

  return (
    <section
      ref={sectionRef}
      id="three-layers"
      aria-labelledby="three-layers-heading"
      className="relative overflow-hidden bg-bg py-[clamp(80px,12vw,160px)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.header
          initial={{ opacity: 0, y: 48 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(48px,6vw,80px)] grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span
                aria-hidden
                className="h-px w-10"
                style={{ background: "var(--border-strong)" }}
              />
              <p className="font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.4em] text-muted">
                The architecture
              </p>
            </div>
            <h2
              id="three-layers-heading"
              className="font-black leading-[1.08] tracking-[-0.035em] text-[clamp(30px,4.2vw,52px)] text-primary"
            >
              Three layers.
              <br />
              <span style={{ color: "var(--accent-1)" }}>
                One connected system.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.7] text-secondary lg:justify-self-end lg:text-right">
            Gemba Connect unifies{" "}
            <strong className="text-primary">people, machines and management systems</strong>{" "}
            into one industrial operating system, purpose-built for connected operations.
          </p>
        </motion.header>

        {/* ── Stacking layer cards ── */}
        <div className="flex flex-col gap-4">
          {LAYERS.map((layer, i) => (
            <LayerCard key={layer.title} layer={layer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
