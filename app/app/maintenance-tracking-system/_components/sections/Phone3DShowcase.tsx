"use client";

import { useRef, useEffect, useState } from "react";
import { Zap, ShieldCheck, Bot, BarChart3 } from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Phone3D from "../Phone3D";
import { cn } from "../../_lib/cn";

const SCREEN_LABELS = [
  { id: "login", label: "Login", desc: "Secure authentication with role-based access control for every team member" },
  { id: "sidebar", label: "Navigation", desc: "Intuitive sidebar navigation for quick access to all maintenance modules" },
  { id: "home", label: "Dashboard", desc: "Complete operations overview with memo tracking and system health monitoring" },
  { id: "adduser", label: "User Management", desc: "Add and manage team members with role assignments and access permissions" },
  { id: "profile", label: "Profile", desc: "Personal profile management with activity history and notification preferences" },
];

export default function Phone3DShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".phone3d-heading", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.fromTo(".phone3d-label", { opacity: 0, x: -30 }, {
        opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".phone3d-labels", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => setActiveIndex((prev) => (prev + 1) % SCREEN_LABELS.length), 4000);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="relative py-28 sm:py-40 bg-mts-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mts-accent/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-mts-accent-light/5 rounded-full blur-[80px]" />
      </div>

      <Container className="relative z-10">
        <div className="phone3d-heading text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Experience MTS</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto mb-4">
            Your maintenance hub, <span className="mts-gradient-text">reimagined</span>
          </Heading>
          <p className="text-mts-text-secondary max-w-xl mx-auto text-lg">
            Explore every screen of the MTS app, built for speed, clarity, and smart decision-making.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="phone3d-labels lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {SCREEN_LABELS.map((screen, index) => (
              <button
                key={screen.id}
                className={cn(
                  "phone3d-label flex-shrink-0 text-left px-4 py-3 rounded-xl border transition-all duration-500",
                  activeIndex === index ? "bg-mts-accent/10 border-mts-accent/40 shadow-lg shadow-mts-accent/5" : "bg-mts-surface/50 border-mts-border hover:border-mts-border-light hover:bg-mts-surface"
                )}
                onClick={() => setActiveIndex(index)}
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className={cn("w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors", activeIndex === index ? "bg-mts-accent text-white" : "bg-mts-surface-2 text-mts-text-muted")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("font-semibold text-sm transition-colors", activeIndex === index ? "text-mts-accent-light" : "text-mts-text-secondary")}>
                    {screen.label}
                  </span>
                </div>
                <p className={cn("text-xs ml-10 transition-all duration-300 overflow-hidden", activeIndex === index ? "text-mts-text-secondary max-h-20 opacity-100" : "max-h-0 opacity-0 lg:max-h-0")}>
                  {screen.desc}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full aspect-[3/4] max-w-[500px] relative">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={cn("w-64 h-64 rounded-full border transition-all duration-1000", activeIndex % 2 === 0 ? "border-mts-accent/20 scale-100" : "border-mts-accent-light/20 scale-110")} />
              </div>
              <Phone3D activeIndex={activeIndex} />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {SCREEN_LABELS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={cn("h-1.5 rounded-full transition-all duration-500", activeIndex === i ? "w-8 bg-mts-accent-light" : "w-1.5 bg-mts-text-muted/30 hover:bg-mts-text-muted/50")}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col items-center lg:items-start gap-6">
            <div className="text-center lg:text-left">
              <div className="text-4xl font-bold text-mts-accent-light mb-1">{String(activeIndex + 1).padStart(2, "0")}</div>
              <div className="text-xs text-mts-text-muted uppercase tracking-widest">of {String(SCREEN_LABELS.length).padStart(2, "0")}</div>
            </div>
            <div className="w-px h-16 bg-gradient-to-b from-mts-accent/40 to-transparent hidden lg:block" />
            <div className="space-y-3">
              {[
                { icon: Zap, text: "Real-time sync" },
                { icon: ShieldCheck, text: "Enterprise security" },
                { icon: Bot, text: "AI-powered insights" },
                { icon: BarChart3, text: "Advanced analytics" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm text-mts-text-secondary">
                  <item.icon className="w-4 h-4 text-mts-accent-light" strokeWidth={1.5} />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
