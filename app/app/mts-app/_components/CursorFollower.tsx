"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/app/lib/gsap";

/**
 * Circular custom cursor in the primary brand color (MTS teal).
 * Only active over elements inside `.mts-theme`.
 */
export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    if (window.matchMedia("(hover: none)").matches) {
      dot.style.display = "none";
      ring.style.display = "none";
      return;
    }

    const scope = document.querySelector<HTMLElement>(".mts-theme");
    if (!scope) return;

    let visible = false;
    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };
    const hide = () => {
      if (!visible) return;
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const move = (e: MouseEvent) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power2.out" });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.4, ease: "power2.out" });
    };

    const onHoverStart = () => {
      gsap.to(ring, { scale: 2, opacity: 0.5, duration: 0.3, ease: "power2.out" });
      gsap.to(dot, { scale: 0.5, duration: 0.3, ease: "power2.out" });
    };
    const onHoverEnd = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(dot, { scale: 1, duration: 0.3, ease: "power2.out" });
    };

    window.addEventListener("mousemove", move);
    scope.addEventListener("mouseenter", show);
    scope.addEventListener("mouseleave", hide);

    const interactives = scope.querySelectorAll<HTMLElement>(
      "a, button, [role='button'], input, textarea, label, .cursor-hover"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onHoverStart);
      el.addEventListener("mouseleave", onHoverEnd);
    });

    // Hide until first real position update
    gsap.set([dot, ring], { opacity: 0 });

    return () => {
      window.removeEventListener("mousemove", move);
      scope.removeEventListener("mouseenter", show);
      scope.removeEventListener("mouseleave", hide);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onHoverStart);
        el.removeEventListener("mouseleave", onHoverEnd);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ backgroundColor: "var(--mts-accent-light)", mixBlendMode: "difference" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ border: "1.5px solid var(--mts-accent-light)", opacity: 0.7 }}
      />
    </>
  );
}
