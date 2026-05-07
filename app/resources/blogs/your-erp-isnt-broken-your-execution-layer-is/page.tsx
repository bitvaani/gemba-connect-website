"use client";

/* ════════════════════════════════════════════════════════════════════
   BLOG POST — Your ERP Isn't Broken. Your Execution Layer Is.

   Long-form article layout matching the site's cinematic design
   language. Theme-aware using global design tokens.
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
  Timer,
  Users,
  Eye,
  Workflow,
  CheckCircle2,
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

  /* ── Reusable prose styles ── */
  const prose = "text-[clamp(16px,1.15vw,18px)] leading-[1.85] text-secondary";
  const h2Class =
    "text-[clamp(24px,2.5vw,36px)] font-black leading-[1.15] tracking-[-0.03em] text-primary mt-[clamp(48px,6vw,80px)] mb-6";
  const h3Class =
    "text-[clamp(18px,1.8vw,24px)] font-bold leading-[1.25] tracking-[-0.02em] text-primary mt-10 mb-4";

  const calloutStyle: React.CSSProperties = {
    background: isLight ? "rgba(14,127,184,0.04)" : "rgba(144,209,241,0.03)",
    borderLeft: `3px solid ${accent}`,
    borderRadius: "0 12px 12px 0",
  };

  const statCardStyle: React.CSSProperties = {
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
        {/* Grid overlay */}
        <div
          className="absolute inset-0 z-[0] opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Accent orbs */}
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
              Manufacturing Operations
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Calendar size={12} strokeWidth={1.5} />5 May 2026
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Clock size={12} strokeWidth={1.5} />
              12 min read
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-[-0.04em] text-primary mb-4"
          >
            Your ERP Isn&apos;t Broken.{" "}
            <span style={{ color: "var(--accent-1)" }}>
              Your Execution Layer Is.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[clamp(17px,1.4vw,22px)] leading-[1.6] text-secondary font-medium mb-10"
          >
            The Hidden Automation Gap Destroying Manufacturing Margins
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
              src="/blog-images/01-your-erp-isnt-broken.jpg"
              alt="Your ERP Isn't Broken. Your Execution Layer Is."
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
        {/* Side glow */}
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
                SECTION 1 — The ₹47 Cr Problem You're Not Seeing
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class} style={{ marginTop: 0 }}>
              The ₹47 Cr Problem You&apos;re Not Seeing
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Your ERP shows 92% order fulfilment accuracy. Your customers
                experience 78% OTIF.
              </p>

              <p className="mb-6">
                That 14% gap is not a reporting issue. It is lost revenue,
                penalties, and credibility erosion.
              </p>

              <p className="mb-6">
                Here is what makes this gap so dangerous: most manufacturers
                don&apos;t even know it exists at this scale. Industry research
                shows that true OTIF performance is often 15-20% lower than
                initially believed once comprehensive tracking is implemented —
                because internal systems report what was planned, not what was
                delivered.
              </p>

              <p className="mb-6">
                In a ₹500 Cr manufacturing business, closing even a 10%
                execution gap isn&apos;t a reporting exercise. It is a revenue
                recovery programme — quietly bleeding ₹40–50 Cr annually
                through delayed dispatches, rework, excess inventory, and
                emergency decisions.
              </p>
            </div>

            {/* Callout */}
            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                You don&apos;t have a visibility problem. You have an execution
                problem.
              </p>
              <p className="text-[15px] leading-[1.75] text-secondary mt-2">
                Most solutions try to fix this with more visibility —
                dashboards, reports, and analytics layers. But visibility does
                not change outcomes. Execution does.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 2 — The Wrong Problem Everyone Is Solving
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              The Wrong Problem Everyone Is Solving
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Most leadership teams assume ERP limitations are the bottleneck.
                So they invest in upgrades, customisations, or replacements.
              </p>

              <p className="mb-6">This is the wrong diagnosis.</p>

              <p className="mb-6">
                Most transformation efforts respond by adding more systems, more
                reports, or more layers of analysis. But none of these intervene
                at the moment execution breaks.
              </p>

              <p className="mb-6">
                Industry data shows that while most ERP systems provide
                visibility into required materials, they fail to prevent
                execution failures — and organisations struggle to get accurate
                visibility into actual execution outcomes.
              </p>
            </div>

            {/* Key insight box */}
            <div
              className="my-10 rounded-2xl border p-7"
              style={statCardStyle}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                  style={{
                    background: isLight
                      ? "rgba(220,38,38,0.08)"
                      : "rgba(252,129,129,0.06)",
                  }}
                >
                  <AlertTriangle
                    size={20}
                    strokeWidth={1.5}
                    style={{
                      color: isLight ? "#DC2626" : "#FC8181",
                    }}
                  />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-primary mb-2">
                    ERP systems are designed for transaction recording, not
                    execution control.
                  </p>
                  <p className="text-[14px] leading-[1.7] text-secondary">
                    They tell you what happened. They do not ensure what should
                    happen. The real failure sits between planning and action. In
                    most manufacturing environments, supply plan failures occur
                    at the factory execution stage — where plans meet the
                    shopfloor.
                  </p>
                </div>
              </div>
            </div>

            <div className={prose}>
              <p>
                This layer is still manual, fragmented, and dependent on people.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 3 — What This Gap Is Actually Costing You
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              What This Gap Is Actually Costing You
            </h2>

            <div className={prose}>
              <p className="mb-8">
                Execution gaps create direct, quantifiable financial
                consequences.
              </p>
            </div>

            {/* Cost cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-8">
              {/* Revenue at Risk */}
              <div
                className="rounded-2xl border p-6"
                style={statCardStyle}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: isLight
                      ? "rgba(220,38,38,0.08)"
                      : "rgba(252,129,129,0.06)",
                  }}
                >
                  <TrendingDown
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: isLight ? "#DC2626" : "#FC8181" }}
                  />
                </div>
                <p
                  className="text-[28px] font-black tracking-[-0.03em] mb-1"
                  style={{ color: isLight ? "#DC2626" : "#FC8181" }}
                >
                  ₹50 Cr
                </p>
                <p className="text-[13px] font-bold text-primary uppercase tracking-[0.05em] mb-2">
                  Revenue at Risk
                </p>
                <p className="text-[13px] leading-[1.6] text-secondary">
                  A significant proportion of manufacturers lose — or place at
                  risk — over 10% of annual revenue due to misalignment between
                  demand planning and factory-level execution.
                </p>
              </div>

              {/* Budget Absorbed */}
              <div
                className="rounded-2xl border p-6"
                style={statCardStyle}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: isLight
                      ? "rgba(234,179,8,0.08)"
                      : "rgba(250,204,21,0.06)",
                  }}
                >
                  <AlertTriangle
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: isLight ? "#D97706" : "#FBBF24" }}
                  />
                </div>
                <p
                  className="text-[28px] font-black tracking-[-0.03em] mb-1"
                  style={{ color: isLight ? "#D97706" : "#FBBF24" }}
                >
                  10%+
                </p>
                <p className="text-[13px] font-bold text-primary uppercase tracking-[0.05em] mb-2">
                  Budget Absorbed by Firefighting
                </p>
                <p className="text-[13px] leading-[1.6] text-secondary">
                  A majority of manufacturers spend over 10% of their
                  manufacturing budget reacting to disruptions they could have
                  prevented. This is not operational expenditure. It is a waste
                  with a recurring invoice.
                </p>
              </div>

              {/* EBITDA Erosion */}
              <div
                className="rounded-2xl border p-6"
                style={statCardStyle}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: isLight
                      ? "rgba(14,127,184,0.08)"
                      : "rgba(144,209,241,0.06)",
                  }}
                >
                  <TrendingDown
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: accent }}
                  />
                </div>
                <p
                  className="text-[28px] font-black tracking-[-0.03em] mb-1"
                  style={{ color: accent }}
                >
                  2–5%
                </p>
                <p className="text-[13px] font-bold text-primary uppercase tracking-[0.05em] mb-2">
                  EBITDA Erosion
                </p>
                <p className="text-[13px] leading-[1.6] text-secondary">
                  Operational inefficiencies — misaligned inventory, delayed
                  production, reactive logistics — compound quietly into margin
                  destruction. A 2–5% EBITDA improvement is consistently
                  identified as recoverable through better execution.
                </p>
              </div>

              {/* Working Capital */}
              <div
                className="rounded-2xl border p-6"
                style={statCardStyle}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: isLight
                      ? "rgba(92,166,54,0.08)"
                      : "rgba(200,248,169,0.06)",
                  }}
                >
                  <Timer
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: accent2 }}
                  />
                </div>
                <p
                  className="text-[28px] font-black tracking-[-0.03em] mb-1"
                  style={{ color: accent2 }}
                >
                  10–40%
                </p>
                <p className="text-[13px] font-bold text-primary uppercase tracking-[0.05em] mb-2">
                  Working Capital Blockage
                </p>
                <p className="text-[13px] leading-[1.6] text-secondary">
                  Misalignment between planning and execution leads to excess
                  inventory accumulation — 10–40% of inventory is slow-moving or
                  misaligned to near-term production needs, locking up tens of
                  crores in avoidable working capital.
                </p>
              </div>
            </div>

            {/* Workflow Inefficiency Tax callout */}
            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[13px] font-bold text-primary uppercase tracking-[0.08em] mb-2">
                The Workflow Inefficiency Tax
              </p>
              <p className="text-[15px] leading-[1.75] text-secondary">
                Research shows that workflow inefficiencies — re-keying data,
                duplicated effort, delayed approvals, broken handoffs — can cost
                the equivalent of 20-30% of annual revenues. Your ERP reflects
                these outcomes. It does not prevent them.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 4 — What's Really Breaking Between Plan and Dispatch
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              What&apos;s Really Breaking Between Plan and Dispatch
            </h2>

            <div className={prose}>
              <p className="mb-6">
                These failures persist not because of missing data — but because
                no system is designed to enforce action when it matters.
              </p>
              <p className="mb-8">
                We solve this using the{" "}
                <strong className="text-primary">
                  Gemba Execution Gap Model
                </strong>
                , built on four operational realities present in every plant we
                have worked in:
              </p>
            </div>

            {/* Four pillars */}
            <div className="space-y-5 my-8">
              {[
                {
                  icon: Timer,
                  label: "Decision Latency",
                  body: "The time lag between when insight is available and when action is taken. Most plants operate with 24–72 hour decision delays — long enough to miss dispatch windows, quality intervention points, and customer commitments. This is not a data problem. It is a trigger problem.",
                },
                {
                  icon: Workflow,
                  label: "Workflow Breakpoints",
                  body: "Manual approvals, Excel trackers, and handoffs where processes stall between teams. These breakpoints are invisible in the ERP. They are visible in WhatsApp threads, daily standup calls, and repeated status requests.",
                },
                {
                  icon: Users,
                  label: "Accountability Diffusion",
                  body: "No clearly assigned owner for execution outcomes at the transaction level. Every function has an owner. Almost no transaction does. When something fails, everyone is responsible — which means no one is.",
                },
                {
                  icon: Eye,
                  label: "Visibility vs. Control Gap",
                  body: "Data exists in dashboards. But data is not controlled. No system enforces action based on that data. The execution gap is not a visibility problem — it is a data-origin problem. As long as operator-entered inputs are the source of production truth, information will always lag reality and decisions built on it will always arrive too late.",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-6 flex items-start gap-4"
                  style={statCardStyle}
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
                      {item.label}
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-secondary">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className={prose}>
              <p className="mb-6">
                There is also a measurement blind spot. When automatic data
                collection is introduced, measured OEE is often 8–12 percentage
                points lower than previously estimated.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary italic">
                Your ERP isn&apos;t lying to you. It&apos;s writing down what
                people said, not what the shopfloor produced.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 5 — From 76% to 91% OTIF
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              From 76% to 91% OTIF — Without Replacing ERP
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Across multiple manufacturing transformations, a consistent
                pattern emerges: ERP accuracy is high. Execution accuracy is
                not.
              </p>

              <p className="mb-6">
                A ₹600 Cr auto-component manufacturer was experiencing 18%
                dispatch delays. ERP accuracy was above 90%. Yet execution
                accuracy — what actually happened on the shopfloor versus what
                was planned — was below 75%.
              </p>

              <p className="mb-6">
                The issue was not the plan. It was workflow fragmentation across
                production, quality, and dispatch — three functions operating on
                different timelines with no integrated trigger system connecting
                them.
              </p>

              <p className="mb-6">
                This pattern is not isolated. Across industrial manufacturers,
                delivery timelines are often significantly longer than committed
                due to lack of synchronisation across sales, procurement, and
                manufacturing — leading to order cancellations and revenue loss,
                even when internal metrics appear acceptable.
              </p>
            </div>

            <h3 className={h3Class}>
              The intervention focused on three execution points:
            </h3>

            <div className="space-y-3 my-6">
              {[
                "Automated dispatch approvals linked to quality sign-off",
                "Real-time integration between production and dispatch",
                "Exception-based escalation triggers replacing daily review calls",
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

            {/* Results cards */}
            <div
              className="my-10 rounded-2xl border p-8"
              style={{
                ...statCardStyle,
                background: isLight
                  ? "linear-gradient(135deg, rgba(14,127,184,0.03), rgba(92,166,54,0.03))"
                  : "linear-gradient(135deg, rgba(144,209,241,0.03), rgba(200,248,169,0.03))",
              }}
            >
              <p
                className="text-[12px] font-bold uppercase tracking-[0.15em] mb-5"
                style={{ color: accent }}
              >
                Results within 120 days
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { value: "76% → 91%", label: "OTIF Improvement" },
                  { value: "₹32 Cr", label: "Working Capital Reduced" },
                  { value: "2.8%", label: "EBITDA Improved" },
                  { value: "Zero", label: "ERP Replacement" },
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
              <p>
                This outcome reflects a broader trend: when execution is
                systemised and automation is integrated into operational
                workflows, significant improvements in cost, responsiveness, and
                efficiency follow.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 6 — The Layer Everyone Ignores
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>The Layer Everyone Ignores</h2>

            <div className={prose}>
              <p className="mb-6">
                Most consulting-led transformations stop at diagnosis. Most
                technology implementations stop at visibility. Neither
                intervenes where execution actually fails — in real time, on the
                shopfloor.
              </p>

              <p className="mb-6">
                A large majority of manufacturing leaders acknowledge that
                continued execution failures pose significant professional and
                operational risk. The stakes are not abstract. They are
                career-level, credibility-level, and company-level.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                Gemba operates at the point where decisions convert into action
                on the shopfloor. We don&apos;t redesign strategy decks. We
                redesign execution systems.
              </p>
            </div>

            <div className={prose}>
              <p className="mb-6">
                Until execution is systemised, every improvement remains
                dependent on people — and every outcome remains inconsistent.
              </p>

              <p className="mb-6">
                The ₹47 Cr automation gap isn&apos;t a technology budget
                problem. It is the consequence of treating an ERP — a recording
                system — as if it were an execution system.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                CTA Section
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
                Exploring automation — but want measurable ROI, not just another
                system?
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
                  href="mailto:sales@gembaconnect.in"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail size={14} strokeWidth={1.5} />
                  sales@gembaconnect.in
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
                background: isLight
                  ? "linear-gradient(90deg, transparent, var(--border), transparent)"
                  : "linear-gradient(90deg, transparent, var(--border), transparent)",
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
