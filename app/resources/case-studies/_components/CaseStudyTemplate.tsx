"use client";

/* ════════════════════════════════════════════════════════════════════
   CASE STUDY INNER PAGE — PDF-matching template

   Layout mirrors the PDF case study format:
   - Hero: gradient bg, centered tag + title + subtitle
   - Side-by-side cards for Objective / Business Problem
   - Split framework: timeline left, solution right + features grid
   - Colored comparison table
   - Dark gradient deployment metrics
   - Side-by-side Client / Industry cards
   - Conclusion in dark gradient
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
  AlertTriangle,
  X,
  Search,
  Wrench,
  FlaskConical,
  Rocket,
  Calculator,
  BarChart3,
  Link2,
  Shuffle,
  RefreshCw,
  ClipboardList,
  Settings,
  Building2,
  Factory,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";

export interface CaseStudySection {
  heading: string;
  content: string;
  bullets?: string[];
}

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface TimelineStep {
  title: string;
  description: string;
}

export interface ComparisonRow {
  metric: string;
  before: string;
  after: string;
  improvement: string;
}

export interface DeploymentMetric {
  value: string;
  description: string;
}

export interface ContentBlock {
  type: "section" | "features" | "timeline" | "comparison" | "deployment";
  icon?: "challenge" | "solution" | "results" | "conclusion" | "objective" | "framework" | "features" | "client" | "industry";
  heading?: string;
  content?: string;
  bullets?: string[];
  features?: string[];
  steps?: TimelineStep[];
  rows?: ComparisonRow[];
  metrics?: DeploymentMetric[];
}

export interface SwotItem {
  label: string;
  points: string[];
}

export interface CaseStudyData {
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
  accentLight: string;
  image?: string;
  stats: CaseStudyStat[];
  blocks: ContentBlock[];
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  conclusion?: {
    heading: string;
    content: string;
  };
}

/* ── Lucide icon map for feature grid ── */
const FEATURE_ICONS = [Calculator, BarChart3, Link2, Shuffle, RefreshCw, ClipboardList, Settings, Zap];

/* ── Animation wrapper ── */
function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Timeline phase card ── */
function TimelineCard({
  step,
  index,
  icon: StepIcon,
  accent,
  cardBg,
  cardBorder,
  totalSteps,
}: {
  step: TimelineStep;
  index: number;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  accent: string;
  cardBg: string;
  cardBorder: string;
  totalSteps: number;
}) {
  return (
    <div
      className="relative rounded-2xl border p-6 flex flex-col"
      style={{ borderColor: cardBorder, background: cardBg }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
        >
          <StepIcon className="w-[18px] h-[18px]" style={{ color: accent }} />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
          Phase {index + 1}
        </span>
      </div>
      <h3 className="text-[15px] font-bold text-primary mb-2">{step.title}</h3>
      <p className="text-[12px] leading-[1.7] text-muted flex-1">{step.description}</p>
    </div>
  );
}

/* ── Floating background orbs ── */
function FloatingOrbs({ accent, isLight }: { accent: string; isLight: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top-right orb */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 320,
          height: 320,
          top: "10%",
          right: "-5%",
          background: `radial-gradient(circle, ${accent}${isLight ? "12" : "08"}, transparent 70%)`,
        }}
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Bottom-left orb */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 260,
          height: 260,
          bottom: "15%",
          left: "-3%",
          background: `radial-gradient(circle, ${accent}${isLight ? "10" : "06"}, transparent 70%)`,
        }}
        animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

/* ── Dot grid decoration ── */
function DotGrid({ isLight }: { isLight: boolean }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage: `radial-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
    />
  );
}

export default function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, margin: "-5%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accent = isLight ? data.accentLight : data.accent;

  /* helpers to pluck specific blocks by icon/type — returns undefined when absent */
  const findBlock = (icon: string) => data.blocks.find((b) => b.icon === icon);
  const findType = (type: string) => data.blocks.find((b) => b.type === type);
  const objective = findBlock("objective");
  const challenge = findBlock("challenge");
  const timeline = findType("timeline");
  const solution = findBlock("solution");
  const features = findType("features");
  const comparison = findType("comparison");
  const deployment = findType("deployment");
  const client = findBlock("client");
  const industry = findBlock("industry");

  /* Collect any "extra" section blocks that aren't handled by a dedicated layout.
     These render inline between Deployment and Client/Industry so they don't
     get buried below the CTA. */
  const handledIcons = new Set(["objective", "challenge", "solution", "client", "industry", "framework", "features"]);
  const handledTypes = new Set(["timeline", "features", "comparison", "deployment"]);
  const extraBlocks = data.blocks.filter(
    (b) => !handledIcons.has(b.icon || "") && !handledTypes.has(b.type)
  );

  /* card styles */
  const cardBg = isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.03)";
  const cardBorder = isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)";

  return (
    <>
      {/* ════════════════════ HERO ════════════════════ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-28 pb-20"
        style={{
          background: isLight
            ? `linear-gradient(160deg, #d0e4f7 0%, #c8ddf0 30%, #e2ecf6 60%, #f0f4f8 100%)`
            : `linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #0b1117 100%)`,
        }}
      >
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        {/* Floating orbs */}
        <FloatingOrbs accent={accent} isLight={isLight} />
        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 60% 40% at 50% 30%, ${accent}${isLight ? "14" : "0c"}, transparent)`,
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)] text-center">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="mb-8 text-left"
          >
            <Link
              href="/resources/case-studies"
              className="inline-flex items-center gap-2 text-[12px] font-medium text-muted hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Case Studies
            </Link>
          </motion.div>

          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-5"
          >
            <span
              className="inline-flex text-[10px] font-bold uppercase tracking-[0.18em] px-5 py-2 rounded-full"
              style={{
                color: accent,
                background: `color-mix(in srgb, ${accent} 12%, transparent)`,
              }}
            >
              {data.tag}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-black leading-[1.08] tracking-[-0.04em] text-[clamp(30px,5.5vw,60px)] text-primary mb-5"
          >
            Case Study: {data.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-[clamp(14px,1.15vw,17px)] leading-[1.7] text-secondary max-w-[640px] mx-auto"
          >
            {data.subtitle}
          </motion.p>

          {/* Hero image */}
          {data.image && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-10 mx-auto max-w-[800px] rounded-2xl overflow-hidden border"
              style={{
                borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
                boxShadow: isLight
                  ? `0 8px 40px rgba(10,18,32,0.10), 0 0 0 1px ${accent}15`
                  : `0 8px 40px rgba(0,0,0,0.3), 0 0 0 1px ${accent}10`,
              }}
            >
              <Image
                src={data.image}
                alt={data.title}
                width={800}
                height={450}
                className="w-full h-auto object-cover"
                priority
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* ════════════════════ OBJECTIVE + BUSINESS PROBLEM — side by side ════════════════════ */}
      {(objective || challenge) && (
        <section className="relative bg-bg py-[clamp(48px,6vw,80px)]">
          <DotGrid isLight={isLight} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Objective Card */}
              {objective && (
                <Reveal>
                  <div
                    className="rounded-2xl border p-7 h-full"
                    style={{ background: cardBg, borderColor: cardBorder }}
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                      >
                        <Target className="w-4 h-4" style={{ color: accent }} />
                      </div>
                      <h2 className="text-[18px] font-bold text-primary">
                        {objective.heading}
                      </h2>
                    </div>
                    {objective.content && (
                      <p className="text-[13px] leading-[1.7] text-secondary mb-4">
                        {objective.content}
                      </p>
                    )}
                    {objective.bullets && (
                      <ul className="space-y-3">
                        {objective.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                            <span className="text-[13px] leading-[1.65] text-secondary">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              )}

              {/* Business Problem Card */}
              {challenge && (
                <Reveal delay={0.08}>
                  <div
                    className="rounded-2xl border p-7 h-full"
                    style={{ background: cardBg, borderColor: cardBorder }}
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center bg-red-500/10">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      </div>
                      <h2 className="text-[18px] font-bold text-primary">
                        {challenge.heading}
                      </h2>
                    </div>
                    {challenge.content && (
                      <p className="text-[13px] leading-[1.7] text-secondary mb-4">
                        {challenge.content}
                      </p>
                    )}
                    {challenge.bullets && (
                      <ul className="space-y-2.5">
                        {challenge.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <X className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-400" />
                            <span className="text-[13px] leading-[1.6] text-secondary">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ STRATEGIC FRAMEWORK & SOLUTION ════════════════════ */}
      {(timeline || solution) && (
        <section
          className="relative py-[clamp(56px,7vw,100px)] overflow-hidden"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #f8fafc 0%, #fff 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%)",
          }}
        >
          <DotGrid isLight={isLight} />
          <FloatingOrbs accent={accent} isLight={isLight} />
          {/* top edge */}
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.06)" : "rgba(255,255,255,0.04)"}, transparent)` }} />

          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            {/* Section heading */}
            <Reveal>
              <h2 className="text-[clamp(24px,3.2vw,38px)] font-bold tracking-[-0.03em] text-primary text-center mb-4">
                {timeline?.heading || "Strategic Framework & Solution"}
              </h2>
            </Reveal>

            {timeline?.content && (
              <Reveal>
                <p className="text-center text-[14px] leading-[1.7] text-secondary max-w-[580px] mx-auto mb-12">
                  <span className="font-semibold text-primary">Methodology: </span>
                  {timeline.content}
                </p>
              </Reveal>
            )}

            {/* Timeline steps — horizontal on desktop */}
            {timeline?.steps && (
              <Reveal>
                <div
                  className="gap-4 mb-14"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      timeline.steps.length <= 4
                        ? `repeat(auto-fit, minmax(220px, 1fr))`
                        : undefined,
                  }}
                >
                  {/* 5-step layout: 3 on top, 2 centered below */}
                  {timeline.steps.length === 5 ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 col-span-full">
                        {timeline.steps.slice(0, 3).map((step, i) => {
                          const stepIcons = [Search, Wrench, FlaskConical, Rocket, ClipboardList];
                          const StepIcon = stepIcons[i % stepIcons.length];
                          return (
                            <TimelineCard key={i} step={step} index={i} icon={StepIcon} accent={accent} cardBg={cardBg} cardBorder={cardBorder} totalSteps={timeline.steps!.length} />
                          );
                        })}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-span-full max-w-[720px] mx-auto">
                        {timeline.steps.slice(3).map((step, i) => {
                          const stepIcons = [Search, Wrench, FlaskConical, Rocket, ClipboardList];
                          const StepIcon = stepIcons[(i + 3) % stepIcons.length];
                          return (
                            <TimelineCard key={i + 3} step={step} index={i + 3} icon={StepIcon} accent={accent} cardBg={cardBg} cardBorder={cardBorder} totalSteps={timeline.steps!.length} />
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 col-span-full">
                      {timeline.steps.map((step, i) => {
                        const stepIcons = [Search, Wrench, FlaskConical, Rocket];
                        const StepIcon = stepIcons[i % stepIcons.length];
                        return (
                          <TimelineCard key={i} step={step} index={i} icon={StepIcon} accent={accent} cardBg={cardBg} cardBorder={cardBorder} totalSteps={timeline.steps!.length} />
                        );
                      })}
                    </div>
                  )}
                </div>
              </Reveal>
            )}

            {/* Solution Overview */}
            {solution && (
              <Reveal delay={0.06}>
                <div
                  className="rounded-2xl border p-8 mb-8"
                  style={{ borderColor: cardBorder, background: cardBg }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                    >
                      <Settings className="w-[18px] h-[18px]" style={{ color: accent }} />
                    </div>
                    <h3 className="text-[18px] font-bold text-primary">
                      {solution.heading}
                    </h3>
                  </div>
                  {solution.content && (
                    <p className="text-[14px] leading-[1.8] text-secondary mb-5">
                      {solution.content}
                    </p>
                  )}
                  {solution.bullets && (
                    <ul className="space-y-3">
                      {solution.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent }} />
                          <span className="text-[13px] leading-[1.65] text-secondary">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            )}

            {/* Features grid — adapts layout based on content length */}
            {features?.features && (() => {
              const avgLen = features.features.reduce((sum, f) => sum + f.length, 0) / features.features.length;
              const hasSeparator = features.features.some((f) => f.includes(" — ") || f.includes(" - "));
              const isDescriptive = avgLen > 50 || hasSeparator;

              return (
                <Reveal delay={0.12}>
                  <h3 className="text-[17px] font-bold text-primary mb-5 text-center">
                    {features.heading || "Key Features Implemented"}
                  </h3>
                  {isDescriptive ? (
                    /* Long / descriptive features → 2-col cards with title + description */
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {features.features.map((f, i) => {
                        const FIcon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                        const sep = f.includes(" — ") ? " — " : f.includes(" - ") ? " - " : null;
                        const fTitle = sep ? f.split(sep)[0] : f;
                        const fDesc = sep ? f.substring(f.indexOf(sep) + sep.length) : "";
                        return (
                          <div
                            key={i}
                            className="flex gap-4 p-5 rounded-xl border"
                            style={{ background: cardBg, borderColor: cardBorder }}
                          >
                            <div
                              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                              style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
                            >
                              <FIcon className="w-4 h-4" style={{ color: accent }} />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-[13px] font-bold text-primary mb-1">
                                {fTitle}
                              </h4>
                              {fDesc && (
                                <p className="text-[12px] leading-[1.6] text-muted">
                                  {fDesc}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* Short feature labels → compact 3-col grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {features.features.map((f, i) => {
                        const FIcon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                        return (
                          <div
                            key={i}
                            className="flex items-center gap-3 px-5 py-4 rounded-xl border"
                            style={{ background: cardBg, borderColor: cardBorder }}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                              style={{ background: `color-mix(in srgb, ${accent} 12%, transparent)` }}
                            >
                              <FIcon className="w-4 h-4" style={{ color: accent }} />
                            </div>
                            <span className="text-[13px] leading-[1.5] text-secondary font-medium">
                              {f}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </Reveal>
              );
            })()}
          </div>
        </section>
      )}

      {/* ════════════════════ BEFORE VS AFTER COMPARISON ════════════════════ */}
      {comparison?.rows && (
        <section className="relative bg-bg py-[clamp(48px,6vw,80px)]">
          <DotGrid isLight={isLight} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            <Reveal>
              <h2 className="text-[clamp(24px,3.2vw,38px)] font-bold tracking-[-0.03em] text-primary text-center mb-10">
                {comparison.heading || "Before vs After Comparison"}
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div
                className="rounded-2xl border overflow-hidden"
                style={{ borderColor: cardBorder }}
              >
                {/* Header row */}
                <div
                  className="grid grid-cols-4 gap-1"
                  style={{
                    background: isLight ? "#f1f5f9" : "rgba(255,255,255,0.04)",
                  }}
                >
                  {["Metric", "Before", "After", "Improvement"].map((h) => (
                    <div
                      key={h}
                      className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: isLight ? "#64748b" : "rgba(255,255,255,0.4)" }}
                    >
                      {h}
                    </div>
                  ))}
                </div>

                {/* Data rows */}
                {comparison.rows.map((row, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-4 gap-1 border-t"
                    style={{
                      borderColor: isLight ? "rgba(10,18,32,0.06)" : "rgba(255,255,255,0.04)",
                      background: i % 2 === 0
                        ? (isLight ? "#fff" : "transparent")
                        : (isLight ? "#fafcff" : "rgba(255,255,255,0.01)"),
                    }}
                  >
                    <div className="px-5 py-3.5 text-[13px] font-semibold text-primary">
                      {row.metric}
                    </div>
                    <div
                      className="px-5 py-3.5 text-[13px] font-medium rounded-sm"
                      style={{
                        color: isLight ? "#dc2626" : "#fca5a5",
                        background: isLight ? "#fef2f2" : "rgba(220,38,38,0.08)",
                      }}
                    >
                      {row.before}
                    </div>
                    <div
                      className="px-5 py-3.5 text-[13px] font-medium rounded-sm"
                      style={{
                        color: isLight ? "#16a34a" : "#86efac",
                        background: isLight ? "#f0fdf4" : "rgba(22,163,74,0.08)",
                      }}
                    >
                      {row.after}
                    </div>
                    <div
                      className="px-5 py-3.5 text-[13px] font-bold"
                      style={{ color: accent }}
                    >
                      {row.improvement}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ════════════════════ DEPLOYMENT IMPACT ════════════════════ */}
      {deployment?.metrics && (
        <section
          className="relative py-[clamp(56px,7vw,90px)] overflow-hidden"
          style={{
            background: isLight
              ? `linear-gradient(135deg, ${accent}08, ${accent}04, transparent)`
              : `linear-gradient(135deg, ${accent}0a, ${accent}05, transparent)`,
          }}
        >
          <DotGrid isLight={isLight} />
          <FloatingOrbs accent={accent} isLight={isLight} />
          {/* Top/bottom edge lines */}
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)"}, transparent)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)"}, transparent)` }} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            <Reveal>
              <h2 className="text-[clamp(24px,3.2vw,38px)] font-bold tracking-[-0.03em] text-primary text-center mb-10">
                {deployment.heading || "Deployment Impact & Business Value"}
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {deployment.metrics.map((m, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div
                    className="flex flex-col items-center justify-between text-center p-6 rounded-2xl border h-full"
                    style={{
                      borderColor: cardBorder,
                      background: cardBg,
                    }}
                  >
                    <div
                      className="font-black tracking-[-0.03em] mb-3 whitespace-nowrap"
                      style={{
                        color: accent,
                        fontSize: m.value.length > 5 ? "clamp(22px,3vw,32px)" : "clamp(32px,4.5vw,48px)",
                      }}
                    >
                      {m.value}
                    </div>
                    <p className="text-[12px] leading-[1.55] text-muted">
                      {m.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ CLIENT + INDUSTRY — side by side ════════════════════ */}
      {(client || industry) && (
        <section className="relative bg-bg py-[clamp(48px,6vw,80px)]">
          <DotGrid isLight={isLight} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {client && (
                <Reveal>
                  <div
                    className="rounded-2xl border p-7 h-full"
                    style={{ background: cardBg, borderColor: cardBorder }}
                  >
                    <div className="flex items-center gap-2.5 mb-4">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                      >
                        <Building2 className="w-4 h-4" style={{ color: accent }} />
                      </div>
                      <h2 className="text-[17px] font-bold text-primary">{client.heading}</h2>
                    </div>
                    {client.content && (
                      <p className="text-[13px] leading-[1.7] text-secondary mb-4">
                        {client.content}
                      </p>
                    )}
                    {client.bullets && (
                      <ul className="space-y-2">
                        {client.bullets.map((b, i) => (
                          <li key={i} className="text-[12px] leading-[1.6] text-muted">
                            <span className="font-semibold text-secondary">{b.split(":")[0]}:</span>
                            {b.includes(":") ? b.substring(b.indexOf(":") + 1) : ""}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              )}

              {industry && (
                <Reveal delay={0.06}>
                  <div
                    className="rounded-2xl border p-7 h-full"
                    style={{ background: cardBg, borderColor: cardBorder }}
                  >
                    <div className="flex items-center gap-2.5 mb-4">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
                      >
                        <Factory className="w-4 h-4" style={{ color: accent }} />
                      </div>
                      <h2 className="text-[17px] font-bold text-primary">{industry.heading}</h2>
                    </div>
                    {industry.content && (
                      <p className="text-[13px] leading-[1.7] text-secondary mb-4">
                        {industry.content}
                      </p>
                    )}
                    {industry.bullets && (
                      <ul className="space-y-2.5">
                        {industry.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                            <span className="text-[12px] leading-[1.6] text-secondary">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ SWOT ANALYSIS ════════════════════ */}
      {data.swot && (
        <section className="relative bg-bg py-[clamp(48px,6vw,80px)]">
          <DotGrid isLight={isLight} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            <Reveal>
              <h2 className="text-[clamp(24px,3.2vw,38px)] font-bold tracking-[-0.03em] text-primary text-center mb-10">
                SWOT Analysis
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Strengths */}
              <Reveal>
                <div
                  className="rounded-2xl border p-6 h-full"
                  style={{ background: cardBg, borderColor: cardBorder }}
                >
                  <h3
                    className="text-[15px] font-bold mb-4"
                    style={{ color: isLight ? "#16a34a" : "#86efac" }}
                  >
                    Strengths
                  </h3>
                  <ul className="space-y-2">
                    {data.swot.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: isLight ? "#16a34a" : "#86efac" }} />
                        <span className="text-[12.5px] leading-[1.6] text-secondary">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Weaknesses */}
              <Reveal delay={0.06}>
                <div
                  className="rounded-2xl border p-6 h-full"
                  style={{ background: cardBg, borderColor: cardBorder }}
                >
                  <h3
                    className="text-[15px] font-bold mb-4"
                    style={{ color: isLight ? "#dc2626" : "#fca5a5" }}
                  >
                    Weaknesses
                  </h3>
                  <ul className="space-y-2">
                    {data.swot.weaknesses.map((w, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <X className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: isLight ? "#dc2626" : "#fca5a5" }} />
                        <span className="text-[12.5px] leading-[1.6] text-secondary">{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Opportunities */}
              <Reveal delay={0.1}>
                <div
                  className="rounded-2xl border p-6 h-full"
                  style={{ background: cardBg, borderColor: cardBorder }}
                >
                  <h3
                    className="text-[15px] font-bold mb-4"
                    style={{ color: accent }}
                  >
                    Opportunities
                  </h3>
                  <ul className="space-y-2">
                    {data.swot.opportunities.map((o, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <TrendingUp className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                        <span className="text-[12.5px] leading-[1.6] text-secondary">{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Threats */}
              <Reveal delay={0.14}>
                <div
                  className="rounded-2xl border p-6 h-full"
                  style={{ background: cardBg, borderColor: cardBorder }}
                >
                  <h3
                    className="text-[15px] font-bold mb-4"
                    style={{ color: isLight ? "#d97706" : "#fbbf24" }}
                  >
                    Threats
                  </h3>
                  <ul className="space-y-2">
                    {data.swot.threats.map((t, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: isLight ? "#d97706" : "#fbbf24" }} />
                        <span className="text-[12.5px] leading-[1.6] text-secondary">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ CONCLUSION ════════════════════ */}
      {data.conclusion && (
        <section
          className="relative py-[clamp(64px,8vw,110px)] overflow-hidden"
          style={{
            background: isLight
              ? `linear-gradient(135deg, ${accent}08, ${accent}04, transparent)`
              : "linear-gradient(135deg, #111827 0%, #0a0f1a 60%, #080c14 100%)",
          }}
        >
          {/* Top/bottom edge lines */}
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)"}, transparent)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)"}, transparent)` }} />
          {/* Decorative orbs */}
          <motion.div
            className="absolute rounded-full blur-[80px]"
            style={{
              width: 400, height: 400, top: "-15%", right: "-8%",
              background: `radial-gradient(circle, ${accent}18, transparent 70%)`,
            }}
            animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute rounded-full blur-[60px]"
            style={{
              width: 280, height: 280, bottom: "-10%", left: "-5%",
              background: `radial-gradient(circle, ${accent}12, transparent 70%)`,
            }}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />

          <div className="relative z-10 mx-auto max-w-[820px] px-[var(--spacing-gutter)] text-center">
            <Reveal>
              <div className="flex justify-center mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: `color-mix(in srgb, ${accent} 20%, transparent)` }}
                >
                  <Award className="w-6 h-6" style={{ color: accent }} />
                </div>
              </div>
              <h2 className="text-[clamp(26px,3.5vw,42px)] font-bold tracking-[-0.03em] text-primary mb-6">
                {data.conclusion.heading}
              </h2>
              <p className="text-[14px] leading-[1.9] text-secondary max-w-[680px] mx-auto">
                {data.conclusion.content}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ════════════════════ EXTRA / CUSTOM SECTIONS ════════════════════ */}
      {extraBlocks.length > 0 && (
        <section className="relative bg-bg py-[clamp(48px,6vw,80px)]">
          <DotGrid isLight={isLight} />
          <div className="relative z-10 mx-auto max-w-[1080px] px-[var(--spacing-gutter)]">
            {extraBlocks.map((block, i) => (
              <FallbackSection key={i} block={block} accent={accent} isLight={isLight} cardBg={cardBg} cardBorder={cardBorder} />
            ))}
          </div>
        </section>
      )}

      {/* ════════════════════ CTA ════════════════════ */}
      <section className="relative bg-bg py-[clamp(72px,9vw,120px)] overflow-hidden">
        <FloatingOrbs accent={accent} isLight={isLight} />
        <DotGrid isLight={isLight} />
        <div className="relative z-10 mx-auto max-w-[900px] px-[var(--spacing-gutter)] text-center">
          <Reveal>
            <h2 className="text-[clamp(28px,4vw,46px)] font-bold tracking-[-0.03em] text-primary mb-5">
              Want similar results?
            </h2>
            <p className="text-secondary text-[15px] leading-[1.7] mb-10 max-w-[500px] mx-auto">
              Let&apos;s talk about how Gemba Connect can deliver measurable outcomes for your operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full px-10 py-4 text-[14px] font-semibold tracking-[0.01em] transition-all duration-300 shadow-lg"
                style={{
                  background: accent,
                  color: isLight ? "#fff" : "#0a1220",
                }}
              >
                Talk to an expert
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/resources/case-studies"
                className="inline-flex items-center gap-2 rounded-full border px-8 py-4 text-[13px] font-medium text-secondary hover:text-primary transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                More case studies
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ── Fallback for any unmatched section blocks ── */
function FallbackSection({
  block,
  accent,
  isLight,
  cardBg,
  cardBorder,
}: {
  block: ContentBlock;
  accent: string;
  isLight: boolean;
  cardBg: string;
  cardBorder: string;
}) {
  return (
    <Reveal className="mb-8">
      <div
        className="rounded-2xl border p-7"
        style={{ background: cardBg, borderColor: cardBorder }}
      >
        {block.heading && (
          <div className="flex items-center gap-2.5 mb-5">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: `color-mix(in srgb, ${accent} 14%, transparent)` }}
            >
              <Zap className="w-4 h-4" style={{ color: accent }} />
            </div>
            <h2 className="text-[18px] font-bold text-primary">
              {block.heading}
            </h2>
          </div>
        )}
        {block.content && (
          <p className="text-[13px] leading-[1.7] text-secondary mb-4">
            {block.content}
          </p>
        )}
        {block.bullets && (
          <ul className="space-y-2.5">
            {block.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                <span className="text-[13px] leading-[1.6] text-secondary">{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}
