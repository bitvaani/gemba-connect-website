"use client";

import { useRef, useEffect } from "react";
import { Wrench, Bot, CalendarDays, ArrowRight, type LucideIcon } from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

type Pillar = {
  icon: LucideIcon;
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  tag: string;
  accentColor: string;
  iconBgColor: string;
  barColor: string;
  hoverBorderColor: string;
};

const pillars: Pillar[] = [
  {
    icon: Wrench,
    title: "Asset Management",
    desc: "Complete lifecycle visibility from acquisition to disposal — with QR scanning, location mapping, and full maintenance history per machine.",
    stat: "100%",
    statLabel: "asset visibility",
    tag: "Lifecycle Tracking",
    accentColor: "var(--accent-1)",
    iconBgColor: "rgba(144,209,241,0.12)",
    barColor: "var(--accent-1)",
    hoverBorderColor: "rgba(144,209,241,0.35)",
  },
  {
    icon: Bot,
    title: "Predictive AI",
    desc: "Proprietary ML engine delivers 48-hour failure forecasts with confidence scoring, chronic machine detection, and root-cause insights.",
    stat: "48h",
    statLabel: "ahead of failure",
    tag: "AI Engine",
    accentColor: "#a78bfa",
    iconBgColor: "rgba(167,139,250,0.12)",
    barColor: "#a78bfa",
    hoverBorderColor: "rgba(167,139,250,0.35)",
  },
  {
    icon: CalendarDays,
    title: "PM Scheduling",
    desc: "Automated preventive maintenance calendar with visual status tracking — Open, Attended, Review, Completed, Lapsed — and smart ticket generation.",
    stat: "0",
    statLabel: "missed PM tasks",
    tag: "Automation",
    accentColor: "#fbbf24",
    iconBgColor: "rgba(251,191,36,0.10)",
    barColor: "#fbbf24",
    hoverBorderColor: "rgba(251,191,36,0.30)",
  },
];

export default function ProductIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll(".word");
      if (words) {
        gsap.fromTo(words, { opacity: 0.08, y: 4 }, {
          opacity: 1, y: 0, stagger: 0.03,
          scrollTrigger: { trigger: sectionRef.current, start: "top 50%", end: "center center", scrub: 0.8 },
        });
      }
      const pillarEls = pillarsRef.current?.querySelectorAll(".pillar-card");
      if (pillarEls) {
        gsap.fromTo(pillarEls,
          { opacity: 0, y: 50, scale: 0.96 },
          {
            opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.75, ease: "power3.out",
            scrollTrigger: { trigger: pillarsRef.current, start: "top 80%" },
          });
      }
      gsap.fromTo(".intro-label",
        { opacity: 0, width: 0 },
        { opacity: 1, width: "auto", duration: 0.8, ease: "power3.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const text = "MTS is a digital-first solution for managing your entire asset lifecycle. Schedule preventive maintenance, track repair tasks in real time, predict failures before they happen, and drive operational excellence across every facility.";

  return (
    <section ref={sectionRef} id="mts-product" className="relative py-20 sm:py-28 bg-mts-background overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-mts-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-mts-accent-light/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Label */}
        <div className="flex justify-center mb-8">
          <div className="intro-label overflow-hidden">
            <span className="inline-block text-sm text-mts-accent-light font-medium tracking-widest uppercase px-4 py-1.5 rounded-full border border-mts-accent/20 bg-mts-accent/5">
              About MTS
            </span>
          </div>
        </div>

        {/* Scroll-driven text */}
        <div ref={textRef} className="max-w-5xl mx-auto text-center mb-24" style={{ perspective: "1000px" }}>
          <Heading variant="h1" as="h2" className="leading-[1.25]" style={{ color: "color-mix(in srgb, var(--mts-text-primary) 90%, transparent)" }}>
            {text.split(" ").map((word, i) => (
              <span key={i} className="word inline-block mr-[0.3em] transition-transform duration-300">
                {word}
              </span>
            ))}
          </Heading>
        </div>

        {/* Pillar cards */}
        <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full" style={{ perspective: "800px" }}>
          {pillars.map((item) => (
            <div
              key={item.title}
              className="pillar-card group relative flex flex-col p-7 rounded-2xl border border-mts-border bg-mts-surface/40 backdrop-blur-sm transition-all duration-500 overflow-hidden"
              style={
                {
                  "--card-accent": item.accentColor,
                  "--card-icon-bg": item.iconBgColor,
                  "--card-hover-border": item.hoverBorderColor,
                  "--card-bar": item.barColor,
                } as React.CSSProperties
              }
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = item.hoverBorderColor;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "";
              }}
            >
              {/* Top accent bar — always visible, reinforces card identity */}
              <div
                className="absolute top-0 left-6 right-6 h-px"
                style={{ background: `linear-gradient(to right, transparent, ${item.barColor}60, transparent)` }}
              />

              {/* Subtle hover glow overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${item.accentColor}08, transparent 70%)` }}
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon + Stat row */}
                <div className="flex items-start justify-between mb-6">
                  {/* Icon container */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ background: item.iconBgColor, border: `1px solid ${item.accentColor}25` }}
                  >
                    <item.icon className="w-5 h-5" strokeWidth={1.75} style={{ color: item.accentColor }} />
                  </div>

                  {/* Stat callout */}
                  <div className="text-right">
                    <div
                      className="text-3xl font-bold leading-none tabular-nums"
                      style={{ color: item.accentColor }}
                    >
                      {item.stat}
                    </div>
                    <div className="text-[11px] text-mts-text-muted mt-1 leading-tight">{item.statLabel}</div>
                  </div>
                </div>

                {/* Tag pill */}
                <div className="mb-3">
                  <span
                    className="inline-block text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
                    style={{ background: `${item.accentColor}12`, color: item.accentColor }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-mts-text-primary font-semibold text-lg mb-3 leading-snug">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-mts-text-secondary leading-relaxed flex-1">
                  {item.desc}
                </p>

                {/* Bottom CTA */}
                <div
                  className="mt-6 flex items-center gap-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: item.accentColor }}
                >
                  <span>Explore feature</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Bottom edge line */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-2/3 h-px transition-all duration-700"
                style={{ background: `linear-gradient(to right, transparent, ${item.barColor}80, transparent)` }}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
