"use client";

/* ════════════════════════════════════════════════════════════════════
   BLOG POST 03 — 90% of Dashboards Don't Drive Decisions
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  Globe,
  ArrowRight,
  AlertTriangle,
  TrendingDown,
  BarChart3,
  User,
  Zap,
  Timer,
  Search,
  CheckCircle2,
  XCircle,
  Gauge,
} from "lucide-react";

export default function BlogPost() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, margin: "-5%" });
  const isContentInView = useInView(contentRef, { once: true, margin: "-5%" });
  const theme = useTheme();
  const isLight = theme === "light";

  const accent = isLight ? "#0E7FB8" : "#90D1F1";
  const accent2 = isLight ? "#5CA636" : "#C8F8A9";

  const prose =
    "text-[clamp(16px,1.15vw,18px)] leading-[1.85] text-secondary";
  const h2Class =
    "text-[clamp(24px,2.5vw,36px)] font-black leading-[1.15] tracking-[-0.03em] text-primary mt-[clamp(48px,6vw,80px)] mb-6";
  const h3Class =
    "text-[clamp(18px,1.8vw,24px)] font-bold leading-[1.25] tracking-[-0.02em] text-primary mt-10 mb-4";

  const calloutStyle: React.CSSProperties = {
    background: isLight
      ? "rgba(14,127,184,0.04)"
      : "rgba(144,209,241,0.03)",
    borderLeft: `3px solid ${accent}`,
    borderRadius: "0 12px 12px 0",
  };

  const cardStyle: React.CSSProperties = {
    background: "var(--surface)",
    borderColor: "var(--border)",
    boxShadow: isLight
      ? "0 4px 20px rgba(10,18,32,0.05)"
      : "0 4px 20px rgba(0,0,0,0.25)",
  };

  return (
    <>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-28 pb-0"
        style={{
          background: isLight
            ? "linear-gradient(160deg, #d0e4f7 0%, #c8ddf0 30%, #e2ecf6 60%, #f0f4f8 100%)"
            : "linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #0b1117 100%)",
        }}
      >
        <div
          className="absolute inset-0 z-[0] opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="pointer-events-none absolute top-[10%] right-[5%] w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{
            background: isLight
              ? "rgba(14,127,184,0.06)"
              : "rgba(144,209,241,0.04)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[960px] px-[var(--spacing-gutter)]">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/resources/blogs"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-muted hover:text-primary transition-colors duration-300 mb-8"
            >
              <ArrowLeft size={14} strokeWidth={2} />
              Back to Blog
            </Link>
          </motion.div>

          {/* Category + Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="flex flex-wrap items-center gap-4 mb-5"
          >
            <span
              className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em]"
              style={{
                background: isLight
                  ? "rgba(14,127,184,0.08)"
                  : "rgba(144,209,241,0.08)",
                color: accent,
                border: `1px solid ${isLight ? "rgba(14,127,184,0.15)" : "rgba(144,209,241,0.15)"}`,
              }}
            >
              Decision Intelligence
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Calendar size={12} strokeWidth={1.5} />6 May 2026
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Clock size={12} strokeWidth={1.5} />9 min read
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-[-0.04em] text-primary mb-4"
          >
            90% of Dashboards{" "}
            <span style={{ color: "var(--accent-1)" }}>
              Don&apos;t Drive Decisions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[clamp(17px,1.4vw,22px)] leading-[1.6] text-secondary font-medium mb-10"
          >
            The ₹15 Cr Cost of Inaction in Manufacturing Operations
          </motion.p>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative aspect-[16/8] rounded-t-2xl overflow-hidden"
            style={{
              boxShadow: isLight
                ? "0 -8px 40px rgba(10,18,32,0.1)"
                : "0 -8px 40px rgba(0,0,0,0.4)",
            }}
          >
            <Image
              src="/blog-images/03-dashboards-dont-drive-decisions.jpg"
              alt="90% of Dashboards Don't Drive Decisions"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Article Body ── */}
      <section
        className="relative py-[clamp(48px,6vw,80px)]"
        style={{ background: "var(--bg)" }}
      >
        <div
          className="pointer-events-none absolute top-[20%] left-0 w-[300px] h-[600px] blur-[100px] rounded-full"
          style={{
            background: isLight
              ? "rgba(14,127,184,0.03)"
              : "rgba(144,209,241,0.02)",
          }}
        />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto max-w-[860px] px-[var(--spacing-gutter)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* ═══════════════════════════════════════════════════════
                SECTION 1 — The ₹15 Cr Delay
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class} style={{ marginTop: 0 }}>
              The ₹15 Cr Delay You&apos;re Not Measuring
            </h2>

            <div className={prose}>
              <p className="mb-6">
                You have real-time dashboards across production, sales, and the
                supply chain. Yet decisions still take days.
              </p>
              <p className="mb-6">
                Production deviations are reviewed in weekly meetings. Stockouts
                are discussed after they happen. Customer escalations are
                analyzed post-facto.
              </p>
              <p className="mb-6">
                This delay is not operational noise. It is a hidden cost.
              </p>
              <p className="mb-6">
                In a ₹500 Cr business, slow decision-making can translate into a
                ₹12–18 Cr annual impact — driven by delayed responses, missed
                interventions, and reactive execution.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                The issue is not a lack of data. It is a lack of decision
                velocity.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 2 — The Misdiagnosis
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>The Misdiagnosis</h2>

            <div className={prose}>
              <p className="mb-6">
                Most organizations believe better dashboards will solve decision
                problems. So they invest in:
              </p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "More tools",
                "More reports",
                "More analytics layers",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: isLight ? "#DC2626" : "#FC8181",
                    }}
                  />
                  <p className="text-[16px] leading-[1.7] text-primary font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className={prose}>
              <p className="mb-6">
                But dashboards are passive systems. They display information.
                They do not enforce action.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                More visibility without accountability further delays decisions.
                It creates analysis loops instead of action loops.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 3 — Business Impact
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              The Real Business Impact of Delayed Decisions
            </h2>

            <div className={prose}>
              <p className="mb-8">
                Decision delays don&apos;t look like failures — but they create
                measurable financial losses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-8">
              {[
                {
                  icon: TrendingDown,
                  value: "2–4%",
                  label: "EBITDA Impact",
                  body: "From slow response to disruptions across production and supply chain.",
                  color: isLight ? "#DC2626" : "#FC8181",
                  bg: isLight
                    ? "rgba(220,38,38,0.08)"
                    : "rgba(252,129,129,0.06)",
                },
                {
                  icon: BarChart3,
                  value: "15–25%",
                  label: "Planning Inefficiency",
                  body: "Due to outdated decisions driving production and procurement cycles.",
                  color: isLight ? "#D97706" : "#FBBF24",
                  bg: isLight
                    ? "rgba(234,179,8,0.08)"
                    : "rgba(250,204,21,0.06)",
                },
                {
                  icon: AlertTriangle,
                  value: "10–18%",
                  label: "OTIF Impact",
                  body: "From delayed interventions that miss dispatch windows and quality gates.",
                  color: accent,
                  bg: isLight
                    ? "rgba(14,127,184,0.08)"
                    : "rgba(144,209,241,0.06)",
                },
                {
                  icon: Timer,
                  value: "₹10–20 Cr",
                  label: "Annual Cost Leakage",
                  body: "From reactive firefighting that could have been prevented with faster decisions.",
                  color: accent2,
                  bg: isLight
                    ? "rgba(92,166,54,0.08)"
                    : "rgba(200,248,169,0.06)",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-6"
                  style={cardStyle}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: item.bg }}
                  >
                    <item.icon
                      size={18}
                      strokeWidth={1.5}
                      style={{ color: item.color }}
                    />
                  </div>
                  <p
                    className="text-[28px] font-black tracking-[-0.03em] mb-1"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </p>
                  <p className="text-[13px] font-bold text-primary uppercase tracking-[0.05em] mb-2">
                    {item.label}
                  </p>
                  <p className="text-[13px] leading-[1.6] text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                The cost is not in bad decisions. It is in delayed decisions.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 4 — Gemba Decision Velocity Model
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              The Gemba Decision Velocity Model
            </h2>

            <div className={prose}>
              <p className="mb-8">
                We address this through a structured decision system built on
                four execution drivers:
              </p>
            </div>

            <div className="space-y-5 my-8">
              {[
                {
                  icon: Gauge,
                  num: "1",
                  label: "Data Relevance",
                  body: "Only decision-critical data should be visible. Most dashboards contain 60-70% non-actionable information, creating noise instead of clarity.",
                },
                {
                  icon: User,
                  num: "2",
                  label: "Action Ownership",
                  body: "Every metric must have a single accountable owner. Shared ownership leads to no ownership and delayed action.",
                },
                {
                  icon: Zap,
                  num: "3",
                  label: "Trigger-Based Systems",
                  body: "Decisions should be system-triggered, not meeting-driven. Alerts must replace reports. Action must replace observation.",
                },
                {
                  icon: Timer,
                  num: "4",
                  label: "Decision Time Compression",
                  body: "Reduce decision cycles from days to hours. Speed is not efficiency — it is a competitive advantage.",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-6 flex items-start gap-4"
                  style={cardStyle}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: isLight
                        ? "rgba(14,127,184,0.08)"
                        : "rgba(144,209,241,0.06)",
                      border: `1px solid ${isLight ? "rgba(14,127,184,0.12)" : "rgba(144,209,241,0.10)"}`,
                    }}
                  >
                    <item.icon
                      size={18}
                      strokeWidth={1.5}
                      style={{ color: accent }}
                    />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-primary mb-2">
                      <span
                        className="text-[13px] font-black mr-2"
                        style={{ color: accent }}
                      >
                        {item.num}.
                      </span>
                      {item.label}
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-secondary">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 5 — Diagnose Your Decision Gap
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Diagnose Your Decision Gap in 48 Hours
            </h2>

            <div className={prose}>
              <p className="mb-6">
                You can identify decision inefficiencies quickly. Ask:
              </p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "How many decisions happen outside scheduled meetings?",
                "How often do teams wait for reviews before acting?",
                "Which KPIs have no clear owner?",
              ].map((q, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: isLight
                        ? "rgba(14,127,184,0.10)"
                        : "rgba(144,209,241,0.08)",
                    }}
                  >
                    <Search
                      size={12}
                      strokeWidth={2}
                      style={{ color: accent }}
                    />
                  </div>
                  <p className="text-[15px] leading-[1.7] text-primary font-medium">
                    {q}
                  </p>
                </div>
              ))}
            </div>

            <h3 className={h3Class}>
              Red Flags That Signal a Decision Gap
            </h3>

            <div className="space-y-3 my-6">
              {[
                "Dependence on weekly or daily review meetings",
                "Multiple dashboards with overlapping metrics",
                "Delayed escalation of operational issues",
                "Decisions are dependent on approvals instead of triggers",
              ].map((flag, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-1"
                    style={{
                      background: isLight
                        ? "rgba(220,38,38,0.08)"
                        : "rgba(252,129,129,0.06)",
                    }}
                  >
                    <XCircle
                      size={12}
                      strokeWidth={2}
                      style={{ color: isLight ? "#DC2626" : "#FC8181" }}
                    />
                  </div>
                  <p className="text-[15px] leading-[1.7] text-secondary">
                    {flag}
                  </p>
                </div>
              ))}
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 6 — Quick Wins
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Quick Wins to Improve Decision Velocity
            </h2>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                You don&apos;t need more dashboards. You need better decision
                systems.
              </p>
            </div>

            <div className={prose}>
              <p className="mb-4">Start with:</p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Assigning clear ownership to every critical KPI",
                "Converting dashboards into alert-based systems",
                "Eliminating non-actionable reports",
                "Defining decision SLAs for key workflows",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: isLight
                        ? "rgba(92,166,54,0.10)"
                        : "rgba(200,248,169,0.08)",
                    }}
                  >
                    <CheckCircle2
                      size={13}
                      strokeWidth={2}
                      style={{ color: accent2 }}
                    />
                  </div>
                  <p className="text-[15px] leading-[1.7] text-primary font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className={prose}>
              <p>
                Execution improves when decisions are triggered, not delayed.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 7 — Real-World Impact
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Real-World Impact: From Visibility to Action
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Across multiple transformations, one pattern is consistent: High
                visibility. Low decision speed.
              </p>
            </div>

            {/* Case study card */}
            <div
              className="my-10 rounded-2xl border p-8"
              style={{
                ...cardStyle,
                background: isLight
                  ? "linear-gradient(135deg, rgba(14,127,184,0.03), rgba(92,166,54,0.03))"
                  : "linear-gradient(135deg, rgba(144,209,241,0.03), rgba(200,248,169,0.03))",
              }}
            >
              <p
                className="text-[12px] font-bold uppercase tracking-[0.15em] mb-4"
                style={{ color: accent }}
              >
                Scenario: Industrial Manufacturer
              </p>

              <div className="space-y-2 mb-6">
                {[
                  "60+ dashboards in use",
                  "Decision cycles of 48–72 hours",
                  "Real-time data available, but action delayed",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <XCircle
                      size={14}
                      strokeWidth={2}
                      style={{ color: isLight ? "#DC2626" : "#FC8181" }}
                    />
                    <p className="text-[14px] text-secondary">{item}</p>
                  </div>
                ))}
              </div>

              <h4 className="text-[15px] font-bold text-primary mb-3">
                What Changed
              </h4>
              <div className="space-y-2 mb-6">
                {[
                  "Alert-based escalation for critical deviations",
                  "KPI ownership defined at every level",
                  "Decision SLAs implemented for key workflows",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2
                      size={14}
                      strokeWidth={2}
                      style={{ color: accent2 }}
                    />
                    <p className="text-[14px] text-primary">{item}</p>
                  </div>
                ))}
              </div>

              <p
                className="text-[12px] font-bold uppercase tracking-[0.15em] mb-4"
                style={{ color: accent }}
              >
                Results in 90 Days
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { value: "60%", label: "Decision Cycle Reduction" },
                  { value: "14%", label: "OTIF Improvement" },
                  { value: "2.5%", label: "EBITDA Improvement" },
                  { value: "₹18 Cr", label: "Annual Cost Savings" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-[22px] font-black tracking-[-0.02em] mb-1"
                      style={{ color: accent }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[12px] text-muted leading-[1.4]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className={prose}>
              <p>No additional analytics tools were added.</p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 8 — Why Traditional Approaches Fail
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>Why Traditional Approaches Fail</h2>

            <div className={prose}>
              <p className="mb-6">
                Most organizations invest in visibility. Few invest in decision
                systems.
              </p>
              <p className="mb-6">
                Dashboards show problems. They don&apos;t solve them. Execution
                fails when insights don&apos;t convert into immediate action.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 9 — The Gemba Approach
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>The Gemba Approach</h2>

            <div className={prose}>
              <p className="mb-6">
                We don&apos;t build dashboards. We build decision engines.
              </p>
              <p className="mb-4">We ensure every insight leads to:</p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Immediate action",
                "Clear ownership",
                "System-driven execution",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: accent }}
                  />
                  <p className="text-[16px] leading-[1.7] text-primary font-semibold">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                Because data only creates value when it drives decisions — and
                decisions only matter when they are executed fast.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 10 — Unlock Your Opportunity
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Unlock Your ₹15 Cr Opportunity
            </h2>

            <div className={prose}>
              <p className="mb-6">
                If your dashboards show everything, but decisions still take
                time — you are facing a decision velocity gap.
              </p>
              <p className="mb-6">
                The opportunity is not in more data. It is in faster execution.
              </p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Identify decision delays",
                "Convert insights into triggers",
                "Reduce response time across operations",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[12px] font-bold"
                    style={{
                      background: isLight
                        ? "rgba(14,127,184,0.10)"
                        : "rgba(144,209,241,0.08)",
                      color: accent,
                    }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-[15px] leading-[1.7] text-primary font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* ═══════════════════════════════════════════════════════
                CTA
                ═══════════════════════════════════════════════════════ */}
            <div
              className="my-[clamp(48px,6vw,80px)] rounded-2xl border p-[clamp(24px,4vw,40px)] text-center"
              style={{
                background: isLight
                  ? "linear-gradient(135deg, rgba(14,127,184,0.04), rgba(92,166,54,0.04))"
                  : "linear-gradient(135deg, rgba(144,209,241,0.04), rgba(200,248,169,0.03))",
                borderColor: isLight
                  ? "rgba(14,127,184,0.12)"
                  : "rgba(144,209,241,0.10)",
                boxShadow: isLight
                  ? "0 8px 32px rgba(10,18,32,0.06)"
                  : "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <p className="text-[clamp(18px,2vw,24px)] font-bold text-primary leading-[1.3] tracking-[-0.02em] mb-3">
                Ready to turn dashboards into decision engines?
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 font-semibold text-[14px] px-8 py-3.5 rounded-full transition-all duration-500 hover:-translate-y-0.5"
                  style={{
                    background: isLight ? "#0E7FB8" : "#90D1F1",
                    color: isLight ? "#fff" : "#0A1220",
                    boxShadow: isLight
                      ? "0 6px 24px rgba(14,127,184,0.25)"
                      : "0 6px 24px rgba(144,209,241,0.15)",
                  }}
                >
                  Schedule a Consultation
                  <ArrowRight
                    size={16}
                    strokeWidth={2}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-6 text-[13px] text-muted">
                <a
                  href="mailto:sales@gembaconcepts.com"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail size={14} strokeWidth={1.5} />
                  sales@gembaconcepts.com
                </a>
                <a
                  href="https://gembaconcepts.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Globe size={14} strokeWidth={1.5} />
                  gembaconcepts.com
                </a>
              </div>
            </div>

            {/* ── Divider ── */}
            <div
              className="h-px my-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--border), transparent)",
              }}
            />

            {/* ── Back to blog ── */}
            <div className="flex items-center justify-between">
              <Link
                href="/resources/blogs"
                className="inline-flex items-center gap-2 text-[14px] font-semibold hover:text-[var(--accent-1)] transition-colors duration-300 text-muted"
              >
                <ArrowLeft size={16} strokeWidth={2} />
                All articles
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
