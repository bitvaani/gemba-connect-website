"use client";

/* ════════════════════════════════════════════════════════════════════
   BLOG POST 02 — Your Inventory Exists. Your Visibility Doesn't.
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
  Package,
  MapPin,
  Activity,
  Zap,
  Search,
  CheckCircle2,
  BarChart3,
  XCircle,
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
        {/* Grid overlay */}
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
              Supply Chain &amp; Inventory
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Calendar size={12} strokeWidth={1.5} />6 May 2026
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <Clock size={12} strokeWidth={1.5} />
              10 min read
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-black text-[clamp(30px,4.5vw,52px)] leading-[1.08] tracking-[-0.04em] text-primary mb-4"
          >
            Your Inventory Exists.{" "}
            <span style={{ color: "var(--accent-1)" }}>
              Your Visibility Doesn&apos;t.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[clamp(17px,1.4vw,22px)] leading-[1.6] text-secondary font-medium mb-10"
          >
            The Hidden ₹10 Cr Working Capital Trap in Manufacturing &amp; FMCG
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
              src="/blog-images/02-your-inventory-exists.jpg"
              alt="Your Inventory Exists. Your Visibility Doesn't."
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
                SECTION 1 — The ₹10 Cr Inventory Illusion
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class} style={{ marginTop: 0 }}>
              The ₹10 Cr Inventory Illusion
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Your balance sheet shows ₹180 Cr in inventory. Your operations
                behave like you have ₹60 Cr.
              </p>
              <p className="mb-6">
                Production lines stop due to stockouts. Dispatches are delayed.
                Procurement raises emergency purchase orders at higher prices.
              </p>
              <p className="mb-6">
                This is not an inventory shortage. This is a visibility failure.
              </p>
              <p className="mb-6">
                Industry insights indicate that companies can reduce inventory
                levels by 20-30% simply by improving visibility and planning
                accuracy, without impacting service levels.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                The problem is rarely &ldquo;not enough inventory.&rdquo;
              </p>
              <p className="text-[15px] leading-[1.75] text-secondary mt-2">
                It is not knowing where it is, how it moves, or when it&apos;s
                needed.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 2 — Why Inventory Visibility Fails
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Why Inventory Visibility Fails in Most Organizations
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Most leadership teams respond to stockouts by increasing
                inventory levels. This is a misdiagnosis.
              </p>
              <p className="mb-6">
                Research from Gartner shows that lack of real-time visibility,
                not supply shortage, is one of the primary causes of inventory
                inefficiency across manufacturing supply chains.
              </p>
              <p className="mb-4">In reality, inventory is:</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              {[
                {
                  icon: MapPin,
                  text: "Mislocated across warehouses",
                },
                {
                  icon: Package,
                  text: "Misclassified across SKUs",
                },
                {
                  icon: Activity,
                  text: "Not updated in real time",
                },
                {
                  icon: Zap,
                  text: "Disconnected from production and dispatch workflows",
                },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-3 rounded-xl border p-4"
                  style={cardStyle}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: isLight
                        ? "rgba(220,38,38,0.08)"
                        : "rgba(252,129,129,0.06)",
                    }}
                  >
                    <item.icon
                      size={16}
                      strokeWidth={1.5}
                      style={{ color: isLight ? "#DC2626" : "#FC8181" }}
                    />
                  </div>
                  <p className="text-[14px] leading-[1.6] text-primary font-medium">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                The system shows stock. The shopfloor cannot use it.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 3 — Business Impact
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              The Business Impact of Poor Inventory Visibility
            </h2>

            <div className={prose}>
              <p className="mb-8">
                Inventory without visibility becomes a financial liability.
                Industry benchmarks highlight the scale of impact:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-8">
              {[
                {
                  icon: TrendingDown,
                  value: "15–30%",
                  label: "Excess Working Capital",
                  body: "Locked in inventory that cannot be effectively deployed.",
                  color: isLight ? "#DC2626" : "#FC8181",
                  bg: isLight
                    ? "rgba(220,38,38,0.08)"
                    : "rgba(252,129,129,0.06)",
                },
                {
                  icon: AlertTriangle,
                  value: "5–10%",
                  label: "Higher Procurement Costs",
                  body: "Due to emergency purchases driven by perceived shortages.",
                  color: isLight ? "#D97706" : "#FBBF24",
                  bg: isLight
                    ? "rgba(234,179,8,0.08)"
                    : "rgba(250,204,21,0.06)",
                },
                {
                  icon: BarChart3,
                  value: "10–20%",
                  label: "OTIF Decline",
                  body: "Caused by stockouts and misalignment between plan and reality.",
                  color: accent,
                  bg: isLight
                    ? "rgba(14,127,184,0.08)"
                    : "rgba(144,209,241,0.06)",
                },
                {
                  icon: XCircle,
                  value: "Year on Year",
                  label: "Obsolete Inventory Write-offs",
                  body: "Impacting margins through dead stock that was never flagged early enough.",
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

            <div className={prose}>
              <p>
                Additionally, APQC benchmarking data shows that inventory record
                accuracy gaps directly impact service levels and fulfillment
                performance. Inventory doesn&apos;t just sit — it blocks cash,
                slows operations, and reduces responsiveness.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 4 — Gemba Inventory Visibility Model
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              The Gemba Inventory Visibility Model
            </h2>

            <div className={prose}>
              <p className="mb-8">
                At Gemba, we solve this using a structured visibility framework
                built on four core pillars:
              </p>
            </div>

            <div className="space-y-5 my-8">
              {[
                {
                  icon: Package,
                  num: "1",
                  label: "SKU-Level Accuracy",
                  body: "Mismatch between system records and physical stock. Even small inaccuracies at the SKU level cascade into planning and production failures.",
                },
                {
                  icon: MapPin,
                  num: "2",
                  label: "Location Intelligence",
                  body: "Inventory exists — but is not mapped to exact storage or consumption points. Without precise location mapping, inventory becomes practically unavailable.",
                },
                {
                  icon: Activity,
                  num: "3",
                  label: "Movement Visibility",
                  body: "Delays in recording inward, putaway, and dispatch activities. Lag in updates = lag in decisions.",
                },
                {
                  icon: Zap,
                  num: "4",
                  label: "Decision Triggers",
                  body: "No automated replenishment or shortage alerts. Without triggers, teams react late rather than act proactively.",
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
                SECTION 5 — How to Diagnose
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              How to Diagnose Inventory Visibility Gaps
            </h2>

            <div className={prose}>
              <p className="mb-6">
                You can identify the problem within days. Ask:
              </p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Can your team locate any SKU within 60 seconds?",
                "How often do physical audits differ from system records?",
                "How many emergency purchases occur every month?",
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

            <h3 className={h3Class}>Common Red Flags</h3>

            <div className="space-y-3 my-6">
              {[
                "Manual stock reconciliation processes",
                "Frequent stockouts despite high inventory levels",
                "Aging or dead inventory with no corrective action",
                "Parallel tracking in Excel or informal tools",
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
              Quick Wins to Improve Inventory Visibility
            </h2>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                You don&apos;t need to increase inventory — you need to control
                it.
              </p>
            </div>

            <div className={prose}>
              <p className="mb-4">Start with:</p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Implementing a real-time Warehouse Management System (WMS)",
                "Enabling barcode or RFID-based tracking across movements",
                "Mapping inventory to exact storage and consumption locations",
                "Automating reorder and replenishment triggers",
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
                According to industry research, organizations that adopt
                real-time inventory visibility solutions can significantly
                improve fulfillment accuracy and reduce stockouts.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 7 — Real-World Impact
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Real-World Impact: Unlocking Working Capital Without Reducing
              Inventory
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Across multiple FMCG and manufacturing transformations, one
                pattern is consistent: High inventory levels. Low operational
                availability.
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
                Case: ₹400 Cr FMCG Company
              </p>

              <div className={prose}>
                <p className="mb-2">₹150 Cr inventory on books</p>
                <p className="mb-4">Frequent stockouts across key SKUs</p>
                <p className="mb-6">
                  The issue was not supply — it was a lack of visibility and
                  control.
                </p>
              </div>

              <h4 className="text-[15px] font-bold text-primary mb-3">
                What Changed
              </h4>
              <div className="space-y-2 mb-6">
                {[
                  "Real-time WMS implementation",
                  "Barcode-based tracking across all movements",
                  "Location-based inventory mapping",
                  "Automated replenishment triggers",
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
                Results in 150 Days
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { value: "₹45 Cr", label: "Working Capital Reduced" },
                  { value: "19%", label: "OTIF Improvement" },
                  { value: "10%", label: "Procurement Cost Reduction" },
                  { value: "Stable", label: "Inventory Levels" },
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
                Inventory levels remained stable. Control improved.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 8 — Why Traditional Strategies Fail
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Why Traditional Inventory Strategies Fail
            </h2>

            <div className={prose}>
              <p className="mb-6">
                Most companies try to reduce inventory. But reduction without
                visibility creates more risk.
              </p>
            </div>

            <div className="my-10 px-6 py-5" style={calloutStyle}>
              <p className="text-[16px] leading-[1.75] font-medium text-primary">
                The real solution is not less inventory — it is intelligent,
                visible, and actionable inventory.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 9 — The Gemba Approach
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>The Gemba Approach</h2>

            <div className={prose}>
              <p className="mb-6">
                At Gemba, we focus on unlocking inventory, not just reducing it.
                We ensure visibility at the point of action, not just in
                reports.
              </p>
              <p className="mb-4">We connect:</p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Warehouse reality",
                "System intelligence",
                "Real-time decision-making",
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
                Because inventory only creates value when it is visible,
                accessible, and actionable.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════════
                SECTION 10 — Unlock Your Opportunity
                ═══════════════════════════════════════════════════════ */}
            <h2 className={h2Class}>
              Unlock Your ₹10 Cr Working Capital Opportunity
            </h2>

            <div className={prose}>
              <p className="mb-6">
                If your system shows inventory, but operations still face
                stockouts — you are dealing with a visibility gap.
              </p>
              <p className="mb-6">
                The opportunity is not in buying more stock. It is in unlocking
                the stock you already have.
              </p>
            </div>

            <div className="space-y-3 my-6">
              {[
                "Identify your inventory visibility gaps",
                "Improve control without increasing inventory",
                "Unlock working capital and improve service levels",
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
                Ready to unlock your hidden working capital?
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
