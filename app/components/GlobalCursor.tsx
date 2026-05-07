"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/app/lib/gsap";

/**
 * Global circular custom cursor.
 * Dot + trailing ring that ease-follow the pointer; expand on interactive targets.
 * Color resolves from the current theme via `var(--accent-1)`.
 * Disabled on touch / coarse-pointer devices.
 */
export default function GlobalCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Coarse-pointer / touch → don't render a custom cursor at all.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      dot.style.display = "none";
      ring.style.display = "none";
      return;
    }

    // Center each element on its own position. We use xPercent/yPercent so
    // they compose with GSAP's x/y without fighting Tailwind translate utils.
    // Start off-screen so there is no top-left flash on first paint.
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      x: -100,
      y: -100,
      opacity: 0,
    });

    // Tight follow for the dot, lagged follow for the ring.
    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });

    let visible = false;
    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
    };
    const hide = () => {
      if (!visible) return;
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    const move = (e: PointerEvent) => {
      show();
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onHoverStart = () => {
      gsap.to(ring, {
        scale: 2,
        opacity: 0.55,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(dot, {
        scale: 0.5,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    const onHoverEnd = () => {
      gsap.to(ring, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(dot, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const INTERACTIVE_SELECTOR =
      "a, button, [role='button'], input, textarea, select, label, .cursor-hover, [data-cursor='hover']";

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && t.closest(INTERACTIVE_SELECTOR)) onHoverStart();
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const rt = e.relatedTarget as HTMLElement | null;
      if (!t) return;
      const from = t.closest(INTERACTIVE_SELECTOR);
      const to = rt ? rt.closest?.(INTERACTIVE_SELECTOR) : null;
      if (from && from !== to) onHoverEnd();
    };

    const onLeaveWindow = () => hide();
    const onEnterWindow = () => show();

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("mouseenter", onEnterWindow);
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("mouseenter", onEnterWindow);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
    };
  }, []);

  return (
    <>
      {/* Dot — small, snappy follow */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full"
        style={{ backgroundColor: "var(--accent-1)", willChange: "transform" }}
      />
      {/* Ring — larger, trailing */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-9 w-9 rounded-full"
        style={{
          border: "1.5px solid var(--accent-1)",
          willChange: "transform",
        }}
      />
    </>
  );
}
