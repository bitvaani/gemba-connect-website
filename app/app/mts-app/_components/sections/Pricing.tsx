"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import { cn } from "../../_lib/cn";

const tiers = [
  {
    name: "Basic",
    description: "Essential maintenance tracking for small facilities",
    price: "Contact Sales",
    highlight: false,
    features: [
      { name: "Memo/Ticketing", included: true },
      { name: "Asset Management", included: true },
      { name: "Spare Parts", included: true },
      { name: "Maintenance", included: true },
      { name: "Basic Reports", included: true },
      { name: "User Management", included: true },
      { name: "PM Schedules", included: false },
      { name: "PM Tickets", included: false },
      { name: "Offsite Maintenance", included: false },
      { name: "Stock Alerts", included: false },
      { name: "PM Optimization", included: false },
      { name: "Custom Reports", included: false },
      { name: "AI/Predictive", included: false },
      { name: "KPI Metrics", included: false },
      { name: "Audit Logs", included: false },
    ],
  },
  {
    name: "Standard",
    description: "Advanced scheduling and monitoring for growing operations",
    price: "Contact Sales",
    highlight: true,
    features: [
      { name: "Memo/Ticketing", included: true },
      { name: "Asset Management", included: true },
      { name: "Spare Parts", included: true },
      { name: "Maintenance", included: true },
      { name: "Basic Reports", included: true },
      { name: "User Management", included: true },
      { name: "PM Schedules", included: true },
      { name: "PM Tickets", included: true },
      { name: "Offsite Maintenance", included: true },
      { name: "Stock Alerts", included: true },
      { name: "PM Optimization", included: false },
      { name: "Custom Reports", included: false },
      { name: "AI/Predictive", included: false },
      { name: "KPI Metrics", included: false },
      { name: "Audit Logs", included: false },
    ],
  },
  {
    name: "Enterprise",
    description: "Full AI-powered platform with predictive analytics",
    price: "Contact Sales",
    highlight: false,
    features: [
      { name: "Memo/Ticketing", included: true },
      { name: "Asset Management", included: true },
      { name: "Spare Parts", included: true },
      { name: "Maintenance", included: true },
      { name: "Basic Reports", included: true },
      { name: "User Management", included: true },
      { name: "PM Schedules", included: true },
      { name: "PM Tickets", included: true },
      { name: "Offsite Maintenance", included: true },
      { name: "Stock Alerts", included: true },
      { name: "PM Optimization", included: true },
      { name: "Custom Reports", included: true },
      { name: "AI/Predictive", included: true },
      { name: "KPI Metrics", included: true },
      { name: "Audit Logs", included: true },
    ],
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".pricing-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".pricing-grid", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="mts-pricing" className="relative py-32 sm:py-44 bg-mts-surface">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mts-accent/5 rounded-full blur-[120px]" />

      <Container className="relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Pricing Plans</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto">
            Choose your <span className="mts-gradient-text">tier</span>
          </Heading>
          <p className="text-mts-text-secondary mt-4 max-w-xl mx-auto">
            From basic maintenance tracking to full AI-powered predictive operations
          </p>
        </div>

        <div className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <div key={tier.name} className={cn(
              "pricing-card rounded-2xl border p-7 transition-all duration-500",
              tier.highlight ? "border-mts-accent/50 bg-mts-accent/5 shadow-xl shadow-mts-accent/10 scale-[1.02]" : "border-mts-border bg-mts-background/50 hover:border-mts-border-light"
            )}>
              {tier.highlight && (
                <div className="text-[10px] font-bold text-mts-accent-light uppercase tracking-widest mb-3">★ Most Popular</div>
              )}
              <h3 className="text-xl font-bold text-mts-text-primary">{tier.name}</h3>
              <p className="text-sm text-mts-text-secondary mt-1 mb-4">{tier.description}</p>
              <div className="text-2xl font-bold text-mts-text-primary mb-6">{tier.price}</div>

              <div className="space-y-2.5">
                {tier.features.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-2.5">
                    {feature.included ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    )}
                    <span className={cn("text-sm", feature.included ? "text-mts-text-primary" : "text-mts-text-muted")}>{feature.name}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full mt-6 py-3 rounded-full text-sm font-semibold transition-all duration-300",
                tier.highlight ? "bg-mts-accent text-white hover:bg-mts-accent-light shadow-lg shadow-mts-accent/20" : "bg-mts-surface-3 text-mts-text-primary hover:bg-mts-surface-2 border border-mts-border"
              )}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
