"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { gsap } from "@/app/lib/gsap";
import { cn } from "../_lib/cn";

export const SCREENSHOTS = [
  { src: "/MTS-mobile-app-images/02 Login.png", label: "Login" },
  { src: "/MTS-mobile-app-images/04 Sidebar.png", label: "Navigation" },
  { src: "/MTS-mobile-app-images/05 Home.png", label: "Dashboard" },
  { src: "/MTS-mobile-app-images/10 Add User.png", label: "User Management" },
  { src: "/MTS-mobile-app-images/14 Profile.png", label: "Profile" },
];

export default function Phone3D({ activeIndex }: { activeIndex: number }) {
  const phoneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [prevIndex, setPrevIndex] = useState(activeIndex);

  useEffect(() => {
    if (activeIndex === prevIndex) return;
    if (!screenRef.current) return;
    gsap.fromTo(
      screenRef.current,
      { opacity: 0, scale: 0.95, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" }
    );
    if (phoneRef.current) {
      gsap.fromTo(
        phoneRef.current,
        { rotateY: activeIndex > prevIndex ? -4 : 4 },
        { rotateY: 0, duration: 0.8, ease: "elastic.out(1,0.6)" }
      );
    }
    setPrevIndex(activeIndex);
  }, [activeIndex, prevIndex]);

  useEffect(() => {
    if (!phoneRef.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(phoneRef.current, { y: -12, rotateX: 2, rotateZ: -0.5, duration: 3, ease: "sine.inOut" })
      .to(phoneRef.current, { y: 12, rotateX: -1, rotateZ: 0.5, duration: 3, ease: "sine.inOut" });
    return () => { tl.kill(); };
  }, []);

  useEffect(() => {
    if (!glowRef.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(glowRef.current, { opacity: 0.4, scale: 1.1, duration: 2, ease: "sine.inOut" })
      .to(glowRef.current, { opacity: 0.15, scale: 0.95, duration: 2, ease: "sine.inOut" });
    return () => { tl.kill(); };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: "1200px" }}>
      <div
        ref={glowRef}
        className="absolute w-[260px] h-[460px] rounded-[60px] opacity-20 blur-[60px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, var(--mts-accent-light) 0%, var(--mts-accent) 50%, transparent 80%)" }}
      />

      <div
        ref={phoneRef}
        className="relative w-[260px] h-[540px]"
        style={{ transformStyle: "preserve-3d" }}
      >
          <div ref={screenRef} className="relative w-full h-full">
            {SCREENSHOTS.map((shot, i) => (
              <div key={shot.label} className={cn("absolute inset-0 transition-opacity duration-300", i === activeIndex ? "opacity-100" : "opacity-0")}>
                <Image src={shot.src} alt={shot.label} fill className="object-contain" sizes="260px" priority={i === 0} />
              </div>
            ))}
          </div>
      </div>

      {[
        { t: "18%", l: "12%" }, { t: "35%", l: "78%" }, { t: "52%", l: "25%" },
        { t: "68%", l: "65%" }, { t: "22%", l: "50%" }, { t: "75%", l: "88%" },
        { t: "40%", l: "15%" }, { t: "58%", l: "42%" }, { t: "28%", l: "72%" },
        { t: "82%", l: "35%" }, { t: "45%", l: "90%" }, { t: "15%", l: "58%" },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-mts-accent-light/40 animate-pulse"
          style={{ top: pos.t, left: pos.l, animationDelay: `${i * 0.3}s`, animationDuration: `${2 + (i % 4) * 0.5}s` }}
        />
      ))}
    </div>
  );
}
