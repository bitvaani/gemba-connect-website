"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/app/lib/gsap";

/**
 * Global circular custom cursor.
 * Dot + trailing ring that ease-follow the pointer; expand on interactive targets.
 * Color resolves from the current theme via `var(--accent-1)`
 * (deep blue in light mode, soft blue in dark mode).
 * Disabled on touch devices.
 */
export default function GlobalCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Skip on touch / coarse pointers
    if (window.matchMedia("(hover: none)").matches) {
      dot.style.display = "none";
      ring.style.display = "none";
      return;
    }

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
      show();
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

    const INTERACTIVE_SELECTOR =
      "a, button, [role='button'], input, textarea, select, label, .cursor-hover, [data-cursor='hover']";

    // Event delegation — survives client-side nav and dynamic mounts
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && t.closest(INTERACTIVE_SELECTOR)) onHoverStart();
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const rt = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (!t) return;
      const from = t.closest(INTERACTIVE_SELECTOR);
      const to = rt ? rt.closest?.(INTERACTIVE_SELECTOR) : null;
      if (from && from !== to) onHoverEnd();
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseout", hide);
    document.addEventListener("mouseenter", show);
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);

    // Hidden until the first real position update
    gsap.set([dot, ring], { opacity: 0 });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseout", hide);
      document.removeEventListener("mouseenter", show);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ backgroundColor: "var(--accent-1)" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ border: "1.5px solid var(--accent-1)", opacity: 0.7 }}
      />
    </>
  );
}
