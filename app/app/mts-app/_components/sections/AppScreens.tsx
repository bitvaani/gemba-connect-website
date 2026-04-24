"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import { cn } from "../../_lib/cn";

const screens = [
  { id: "dashboard", label: "Dashboard", title: "Complete Operations Overview", description: "Memo overview with Total, In-Progress, Completed, and Pending counts. System health status, predictive analysis, and time-filtered views, all at a glance.", image: "/mts-images/Screenshot_1771401728.png" },
  { id: "predictions", label: "AI Predictions", title: "48-Hour Failure Predictions", description: "AI-powered predictive engine analyzes machine patterns and flags high-risk assets with confidence scoring. Get actionable recommendations before breakdowns occur.", image: "/mts-images/Screenshot_1771401733.png" },
  { id: "escalation", label: "Escalation", title: "Multi-Level Escalation Center", description: "Track 127 critical issues, manage unassigned tickets, and monitor escalation levels from L1 to L4. Never miss a critical machine issue again.", image: "/mts-images/Screenshot_1771401754.png" },
  { id: "analytics", label: "Analytics", title: "Response Time & Category Analytics", description: "Breakdown time analysis across Electrical (445 min), Mechanical (882 min), Hydraulic (523 min) and more. Category contribution charts with donut visualization.", image: "/mts-images/Screenshot_1771401741.png" },
  { id: "calendar", label: "PM Calendar", title: "Preventive Maintenance Scheduling", description: "Visual calendar with PM ticket tracking. Filter by Single Date or Date Range. Track metrics: Days with PM, Total Tickets, Completion rates. MTTR: 1,387 minutes.", image: "/mts-images/Screenshot_1771401771.png" },
];

export default function AppScreens() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [activeScreen, setActiveScreen] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".screens-heading", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.fromTo(".screen-tab", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: "power3.out",
        scrollTrigger: { trigger: ".screen-tabs", start: "top 85%" },
      });
      gsap.fromTo(phoneRef.current, { opacity: 0, rotateY: -15, scale: 0.9, x: -40 }, {
        opacity: 1, rotateY: 0, scale: 1, x: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: phoneRef.current, start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setActiveScreen((prev) => (prev + 1) % screens.length), 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!phoneRef.current) return;
    gsap.fromTo(phoneRef.current, { scale: 0.97, rotateY: 3 }, { scale: 1, rotateY: 0, duration: 0.6, ease: "power3.out" });
  }, [activeScreen]);

  return (
    <section ref={sectionRef} id="mts-app-screens" className="relative py-32 sm:py-44 bg-mts-background overflow-hidden">
      <Container>
        <div className="screens-heading text-center mb-12">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">App Screens</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto">See MTS in action</Heading>
        </div>

        <div className="screen-tabs flex flex-wrap justify-center gap-2 mb-16">
          {screens.map((s, index) => (
            <button
              key={s.id}
              className={cn(
                "screen-tab px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeScreen === index ? "bg-mts-accent text-white shadow-lg shadow-mts-accent/20" : "bg-mts-surface border border-mts-border text-mts-text-secondary hover:text-mts-text-primary hover:border-mts-border-light"
              )}
              onClick={() => setActiveScreen(index)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          <div className="flex justify-center order-2 lg:order-1" style={{ perspective: "1200px" }}>
            <div ref={phoneRef} style={{ transformStyle: "preserve-3d" }}>
              <div className="relative w-[280px] h-[580px] rounded-[44px] bg-mts-phone-body p-[4px] shadow-2xl shadow-mts-accent/20">
                <div className="absolute -inset-[2px] rounded-[46px] bg-gradient-to-b from-mts-accent-light/40 via-mts-accent/20 to-mts-accent-deep/40 -z-10" />
                <div className="relative w-full h-full rounded-[40px] bg-mts-phone-body overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[30px] bg-mts-phone-body rounded-b-2xl z-30 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-mts-phone-button" />
                    <div className="w-12 h-[3px] rounded-full bg-mts-phone-button" />
                  </div>
                  {screens.map((s, i) => (
                    <div key={s.id} className={cn("absolute inset-0 transition-opacity duration-500", i === activeScreen ? "opacity-100" : "opacity-0")}>
                      <Image src={s.image} alt={s.label} fill className="object-cover object-top" sizes="280px" priority={i === 0} />
                    </div>
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-20 rounded-[40px]" />
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[100px] h-[4px] rounded-full bg-white/20 z-30" />
                </div>
                <div className="absolute -left-[3px] top-[130px] w-[3px] h-[30px] bg-mts-phone-button rounded-l-sm" />
                <div className="absolute -left-[3px] top-[170px] w-[3px] h-[30px] bg-mts-phone-button rounded-l-sm" />
                <div className="absolute -right-[3px] top-[150px] w-[3px] h-[40px] bg-mts-phone-button rounded-r-sm" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mts-accent/10 text-mts-accent-light text-xs font-medium mb-4">
              Screen {activeScreen + 1} of {screens.length}
            </div>
            <Heading variant="h2" className="mb-4">{screens[activeScreen].title}</Heading>
            <p className="text-mts-text-secondary leading-relaxed text-lg mb-8">{screens[activeScreen].description}</p>
            <div className="flex items-center gap-2">
              {screens.map((_, index) => (
                <button
                  key={index}
                  className={cn("w-2 h-2 rounded-full transition-all duration-300", activeScreen === index ? "w-8 bg-mts-accent" : "bg-mts-border-light hover:bg-mts-text-muted")}
                  onClick={() => setActiveScreen(index)}
                  aria-label={`View screen ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
