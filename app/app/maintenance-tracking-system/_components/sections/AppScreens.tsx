"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import { cn } from "../../_lib/cn";

const screens = [
  { id: "home", label: "Home", title: "Complete Operations Overview", description: "Memo overview with Total, In-Progress, Completed, and Pending counts. System health status, predictive analysis, and time-filtered views, all at a glance.", image: "/MTS-mobile-app-images/05 Home.png", mockup: false },
  { id: "predictions", label: "AI Predictions", title: "48-Hour Failure Predictions", description: "AI-powered predictive engine analyzes machine patterns and flags high-risk assets with confidence scoring. Get actionable recommendations before breakdowns occur.", image: "/MTS-mobile-app-images/Screenshot_1771401733.png", mockup: true },
  { id: "memo", label: "Raise Memo", title: "Create Maintenance Memos", description: "Quickly raise maintenance memos across categories — Electrical, Mechanical, Hydraulic, and more. Assign priorities, attach photos, and track the full lifecycle.", image: "/MTS-mobile-app-images/06 Raise Memo.png", mockup: false },
  { id: "status", label: "Memo Status", title: "Track Memo Progress", description: "Monitor memo status from creation to completion. Filter by Open, In-Progress, Attended, Review, or Completed. Full audit trail for every maintenance ticket.", image: "/MTS-mobile-app-images/07 Memo Status.png", mockup: false },
  { id: "rca", label: "RCA Dashboard", title: "Root Cause Analysis Dashboard", description: "Drill into root cause analysis with visual breakdowns. Identify recurring failure patterns and chronic machines to drive continuous improvement.", image: "/MTS-mobile-app-images/08 RCA Dashboard.png", mockup: false },
  { id: "spareparts", label: "Spare Parts", title: "Spare Parts Analytics", description: "Real-time inventory tracking with automatic stock alerts. Monitor consumption trends, minimum stock levels, and automated reorder notifications.", image: "/MTS-mobile-app-images/09 Spare Parts Analytics.png", mockup: false },
  { id: "escalation", label: "Escalation", title: "Multi-Level Escalation Center", description: "Track critical issues, manage unassigned tickets, and monitor escalation levels from L1 to L4. Never miss a critical machine issue again.", image: "/MTS-mobile-app-images/Screenshot_1771401754.png", mockup: true },
  { id: "analytics", label: "Analytics", title: "Response Time & Category Analytics", description: "Breakdown time analysis across Electrical, Mechanical, Hydraulic and more. Category contribution charts with donut visualization.", image: "/MTS-mobile-app-images/Screenshot_1771401741.png", mockup: true },
  { id: "kpi", label: "Technical KPI", title: "Technical KPI Dashboard", description: "Track MTTR, MTBF, response times by category, and chronic machine detection. Data-driven insights for maintenance performance optimization.", image: "/MTS-mobile-app-images/11 Technical KPI.png", mockup: false },
  { id: "calendar", label: "PM Calendar", title: "Preventive Maintenance Scheduling", description: "Visual calendar with PM ticket tracking. Filter by Single Date or Date Range. Track metrics: Days with PM, Total Tickets, Completion rates.", image: "/MTS-mobile-app-images/PM Calendar.png", mockup: false },
  { id: "seasonal", label: "Seasonal PM", title: "Seasonal Maintenance Planning", description: "Plan and schedule seasonal preventive maintenance tasks. Organize PM activities by season, equipment type, and priority for year-round reliability.", image: "/MTS-mobile-app-images/13 Seasonal Maintenance.png", mockup: false },
  { id: "bulk", label: "Bulk Upload", title: "Bulk Data Import", description: "Import assets, spare parts, root causes, and breakdown data via Excel templates. Quick setup with downloadable templates for each data type.", image: "/MTS-mobile-app-images/12 Bulk Upload.png", mockup: false },
  { id: "signup", label: "Sign Up", title: "Quick Onboarding", description: "Simple sign-up flow with role-based access. Get your team onboarded in minutes with secure authentication and company-level configuration.", image: "/MTS-mobile-app-images/03 Signup.png", mockup: false },
  { id: "dashboard", label: "Dashboard", title: "Operations Dashboard", description: "Real-time dashboard with system health monitoring, predictive alerts, and comprehensive analytics — all your maintenance data at a glance.", image: "/MTS-mobile-app-images/Screenshot_1771401775.png", mockup: true },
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
    <section ref={sectionRef} id="mts-app-screens" className="relative py-20 sm:py-28 bg-mts-background overflow-hidden">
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
              <div className="relative w-[280px]" style={{ aspectRatio: "670 / 1354" }}>
                {screens.map((s, i) => {
                  const visible = i === activeScreen;
                  if (s.mockup) {
                    return (
                      <div key={s.id} className={cn("absolute inset-0 transition-opacity duration-500", visible ? "opacity-100" : "opacity-0")}>
                        <div className="absolute rounded-[8.5%] overflow-hidden" style={{ top: "4.5%", left: "4%", right: "4%", bottom: "1.8%" }}>
                          <Image src={s.image} alt={s.label} fill className="object-cover object-top" sizes="280px" priority={i === 0} />
                        </div>
                        <Image src="/mob01.png" alt="" fill className="relative z-10 pointer-events-none" sizes="280px" />
                      </div>
                    );
                  }
                  return (
                    <div key={s.id} className={cn("absolute inset-0 flex items-center justify-center transition-opacity duration-500", visible ? "opacity-100" : "opacity-0")}>
                      <div className="relative w-full h-full">
                        <Image src={s.image} alt={s.label} fill className="object-contain" sizes="280px" priority={i === 0} />
                      </div>
                    </div>
                  );
                })}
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
