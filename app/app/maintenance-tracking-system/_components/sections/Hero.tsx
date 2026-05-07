"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Clock, Layers } from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const Scene3D = dynamic(() => import("../Scene3D"), { ssr: false });

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.gemba.mtsapp";
const APP_STORE_URL = "https://apps.apple.com/in/app/mts-by-gemba-concepts/id6759188550";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(headingRef.current, { opacity: 0, y: 80, clipPath: "inset(100% 0 0 0)" }, { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.out" })
        .fromTo(subRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .fromTo(ctaRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mts-background">
      <Scene3D />

      <div className="absolute inset-0 z-[1]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 50% at 50% -20%, var(--mts-glow), transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-mts-background to-transparent" />
      </div>

      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--mts-border) 1px, transparent 1px), linear-gradient(90deg, var(--mts-border) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 w-full px-[var(--spacing-gutter)] pt-24 pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <Heading ref={headingRef} variant="display" className="mb-6" style={{ opacity: 0 }}>
              Smart <span className="text-[color:var(--accent-1)]">Maintenance</span>
              <br />
              Tracking System
            </Heading>

            <p ref={subRef} className="max-w-xl text-lg sm:text-xl text-mts-text-secondary leading-relaxed mb-8" style={{ opacity: 0 }}>
              Simplify maintenance operations with Gemba Concepts&apos; MTS. Drive asset efficiency with AI-powered predictive maintenance, real-time tracking, and smart scheduling.
            </p>

            <div ref={ctaRef} style={{ opacity: 0 }}>
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3 mb-8">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-mts-surface text-mts-text-primary rounded-xl hover:bg-mts-surface-2 transition-all duration-300 hover:scale-105 shadow-lg border border-mts-border"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="#4285F4" />
                    <path d="M17.556 8.235L5.132.87a1.005 1.005 0 00-.523-.056L14.792 11l2.764-2.765z" fill="#34A853" />
                    <path d="M20.165 10.74l-2.609-1.505L14.792 12l2.764 2.764 2.609-1.504c.776-.448.776-1.572 0-2.02z" fill="#FBBC04" />
                    <path d="M4.609 23.186a1.005 1.005 0 00.523-.056l12.424-7.366L14.792 13 4.609 23.186z" fill="#EA4335" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] leading-none opacity-60">GET IT ON</div>
                    <div className="text-sm font-semibold leading-tight">Google Play</div>
                  </div>
                </a>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-mts-surface text-mts-text-primary rounded-xl hover:bg-mts-surface-2 transition-all duration-300 hover:scale-105 shadow-lg border border-mts-border"
                >
                  <svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor">
                    <path d="M18.128 12.764c-.032-3.186 2.6-4.716 2.718-4.79-1.48-2.164-3.782-2.46-4.604-2.494-1.96-.198-3.826 1.154-4.822 1.154-.996 0-2.536-1.126-4.166-1.096-2.144.032-4.12 1.248-5.224 3.168-2.228 3.864-.57 9.59 1.6 12.726 1.062 1.534 2.326 3.258 3.988 3.196 1.6-.064 2.204-1.034 4.138-1.034 1.934 0 2.474 1.034 4.166.998 1.722-.032 2.812-1.566 3.87-3.102 1.22-1.78 1.722-3.504 1.752-3.592-.038-.018-3.362-1.29-3.396-5.118z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] leading-none opacity-60">Download on the</div>
                    <div className="text-sm font-semibold leading-tight">App Store</div>
                  </div>
                </a>
              </div>
            </div>

              <div className="flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-xs text-mts-text-muted">
                <Shield size={14} strokeWidth={2} className="text-mts-accent-light" />
                Enterprise Security
              </div>
              <div className="flex items-center gap-2 text-xs text-mts-text-muted">
                <Clock size={14} strokeWidth={2} className="text-mts-accent-light" />
                Real-time Tracking
              </div>
              <div className="flex items-center gap-2 text-xs text-mts-text-muted">
                <Layers size={14} strokeWidth={2} className="text-mts-accent-light" />
                AI Predictive
              </div>
            </div>
          </div>

          <div className="flex-1 relative flex justify-center items-center min-h-[500px] sm:min-h-[600px]">
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: -10 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="z-20 mts-animate-float"
              style={{ perspective: "1200px" }}
            >
              <div className="relative w-[260px] h-[540px]">
                  <Image src="/MTS-mobile-app-images/01.png" alt="MTS Dashboard" fill className="object-contain" sizes="260px" priority />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute right-0 sm:right-4 top-16 z-10 hidden sm:block"
            >
              <div className="relative w-[200px] mts-animate-float-delayed" style={{ aspectRatio: "670 / 1354" }}>
                <div className="absolute rounded-[8.5%] overflow-hidden" style={{ top: "4.5%", left: "4%", right: "4%", bottom: "1.8%" }}>
                  <Image src="/MTS-mobile-app-images/Screenshot_1771401748.png" alt="AI Predictions" fill className="object-cover object-top" sizes="200px" />
                </div>
                <Image src="/mob01.png" alt="" fill className="relative z-10 pointer-events-none" sizes="200px" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="absolute left-0 sm:left-4 bottom-4 z-10 hidden sm:block"
            >
              <div className="relative w-[180px] mts-animate-float-slow" style={{ aspectRatio: "670 / 1354" }}>
                <div className="absolute rounded-[8.5%] overflow-hidden" style={{ top: "4.5%", left: "4%", right: "4%", bottom: "1.8%" }}>
                  <Image src="/MTS-mobile-app-images/Screenshot_1771401760.png" alt="PM Calendar" fill className="object-cover object-top" sizes="180px" />
                </div>
                <Image src="/mob01.png" alt="" fill className="relative z-10 pointer-events-none" sizes="180px" />
              </div>
            </motion.div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,115,119,0.15),transparent_60%)] blur-xl" />
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="mt-8 flex flex-col items-center gap-2">
          <span className="text-xs text-mts-text-muted uppercase tracking-widest">Scroll to explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-8 rounded-full border border-mts-border-light flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-mts-accent-light" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
