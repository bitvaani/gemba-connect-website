"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import { cn } from "../../_lib/cn";

const steps = [
  { number: "01", label: "Setup", title: "Deploy in Your Facility", description: "Quick installation with bulk data upload via Excel. Import assets, spare parts, root causes, and breakdown data using downloadable templates. Get running in days, not months.", color: "text-teal-400", bg: "bg-teal-500/10" },
  { number: "02", label: "Configure", title: "Configure Your Workflows", description: "Set up PM schedules, escalation levels (L1–L4), stock alerts, and user roles. Configure for Basic, Standard, or Enterprise tier based on your needs.", color: "text-blue-400", bg: "bg-blue-500/10" },
  { number: "03", label: "Monitor", title: "Real-Time Monitoring", description: "Track all assets, memos, and tickets in real-time. AI engine starts learning machine patterns and builds predictive models for failure forecasting.", color: "text-violet-400", bg: "bg-violet-500/10" },
  { number: "04", label: "Optimize", title: "AI-Driven Optimization", description: "48-hour failure predictions go live. Chronic machine detection identifies repeat offenders. MTTR and MTBF metrics drive continuous improvement.", color: "text-amber-400", bg: "bg-amber-500/10" },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hiw-heading", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.fromTo(".step-item", { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, stagger: 0.15, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".steps-container", start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="mts-how-it-works" className="relative py-32 sm:py-44 bg-mts-background">
      <Container>
        <div className="hiw-heading text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">How It Works</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto">
            From setup to <span className="mts-gradient-text">optimization</span><br />in four phases
          </Heading>
        </div>

        <div className="steps-container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          <div className="flex flex-col gap-2">
            {steps.map((step, index) => (
              <button
                key={step.number}
                className={cn("step-item text-left p-6 rounded-xl border transition-all duration-500",
                  activeStep === index ? "border-mts-accent/30 bg-mts-surface" : "border-transparent hover:bg-mts-surface/50")}
                onClick={() => setActiveStep(index)}
              >
                <div className="flex items-start gap-4">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-mono text-sm font-bold transition-all duration-500",
                    activeStep === index ? `${step.bg} ${step.color}` : "bg-mts-surface-2 text-mts-text-muted")}>
                    {step.number}
                  </div>
                  <div>
                    <span className={cn("text-xs uppercase tracking-wider font-medium transition-colors duration-300",
                      activeStep === index ? step.color : "text-mts-text-muted")}>{step.label}</span>
                    <h3 className="text-lg font-semibold text-mts-text-primary mt-1">{step.title}</h3>
                    {activeStep === index && <p className="text-mts-text-secondary mt-2 leading-relaxed text-sm">{step.description}</p>}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="relative flex items-center justify-center">
            <div className="w-full aspect-square max-w-md rounded-2xl border border-mts-border bg-mts-surface overflow-hidden relative">
              {steps.map((step, index) => (
                <div key={step.number} className={cn("absolute inset-0 flex items-center justify-center transition-all duration-700",
                  activeStep === index ? "opacity-100 scale-100" : "opacity-0 scale-95")}>
                  <div className="text-center p-8">
                    <div className={cn("w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl font-bold font-mono", step.bg, step.color)}>
                      {step.number}
                    </div>
                    <h4 className="text-xl font-semibold text-mts-text-primary mb-2">{step.title}</h4>
                    <p className="text-mts-text-secondary text-sm max-w-xs">{step.description}</p>
                  </div>
                </div>
              ))}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,115,119,0.08),transparent_70%)]" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
