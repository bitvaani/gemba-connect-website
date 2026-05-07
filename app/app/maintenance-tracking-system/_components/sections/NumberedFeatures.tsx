"use client";

import { useRef, useEffect } from "react";
import { FileText, Wrench, Bot, CalendarDays, AlertTriangle, BarChart2, Upload, Package, type LucideIcon } from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const features: { number: string; title: string; description: string; icon: LucideIcon; gradient: string }[] = [
  { number: "01", title: "Memo & Ticketing System", description: "Create, assign, and track maintenance memos across Electrical, Mechanical, Hydraulic, and more. Full lifecycle from creation to completion.", icon: FileText, gradient: "from-accent-1/20 to-accent-2/20" },
  { number: "02", title: "Asset Management", description: "Complete asset lifecycle tracking with QR code scanning, location mapping, and maintenance history. Monitor every machine on your floor.", icon: Wrench, gradient: "from-blue-500/20 to-indigo-500/20" },
  { number: "03", title: "AI Predictive Engine", description: "48-hour failure predictions with confidence scoring. Identify chronic machines and get actionable recommendations before breakdowns.", icon: Bot, gradient: "from-violet-500/20 to-purple-500/20" },
  { number: "04", title: "PM Scheduling & Calendar", description: "Automated preventive maintenance scheduling with visual calendar view. Track PM tickets by status: Open, Attended, Review, Completed, or Lapsed.", icon: CalendarDays, gradient: "from-amber-500/20 to-orange-500/20" },
  { number: "05", title: "Escalation Center", description: "Multi-level escalation management with real-time alerts. Track critical, high, and medium priority issues with automatic escalation from L1 to L4.", icon: AlertTriangle, gradient: "from-red-500/20 to-rose-500/20" },
  { number: "06", title: "Performance Metrics & KPIs", description: "Track MTTR, MTBF, response times by category, and chronic machine detection. Data-driven insights across Electrical, Mechanical, Hydraulic, and more.", icon: BarChart2, gradient: "from-accent-2/20 to-accent-1/20" },
  { number: "07", title: "Bulk Upload & Data Import", description: "Import assets, spare parts, root causes, and breakdown data via Excel templates. Quick setup with downloadable templates for each data type.", icon: Upload, gradient: "from-indigo-500/20 to-blue-500/20" },
  { number: "08", title: "Stock Alerts & Spare Parts", description: "Real-time inventory tracking with automatic stock alerts. Manage spare parts with minimum stock levels and automated reorder notifications.", icon: Package, gradient: "from-accent-1/20 to-accent-2/20" },
];

export default function NumberedFeatures() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".feature-card");
      cards.forEach((card) => {
        gsap.fromTo(card, { opacity: 0, y: 60, scale: 0.96 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", end: "top 40%", toggleActions: "play none none reverse" },
        });
        gsap.fromTo(card.querySelector(".feature-number"), { scale: 0, rotation: -20 }, {
          scale: 1, rotation: 0, duration: 0.6, ease: "bounce-out",
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="mts-features" className="relative py-20 sm:py-28 bg-mts-surface">
      <Container>
        <div className="text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Platform Features</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto">
            Everything you need to <span className="mts-gradient-text">transform</span> your maintenance
          </Heading>
          <p className="text-mts-text-secondary mt-4 max-w-xl mx-auto">
            From ticketing to AI predictions, MTS covers the complete maintenance operations lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="feature-card group relative p-7 sm:p-8 rounded-2xl border border-mts-border bg-mts-background/50 hover:border-mts-accent/30 transition-all duration-500"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="feature-number w-10 h-10 rounded-full bg-mts-accent/10 border border-mts-accent/20 flex items-center justify-center">
                    <span className="text-mts-accent-light font-mono text-xs font-bold mts-font-tabular">{feature.number}</span>
                  </div>
                  <feature.icon className="w-5 h-5 text-mts-accent-light" strokeWidth={1.5} />
                </div>
                <Heading variant="h3" className="mb-2">{feature.title}</Heading>
                <p className="text-mts-text-secondary text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
