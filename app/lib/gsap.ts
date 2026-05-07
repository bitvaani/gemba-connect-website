"use client";

/* ════════════════════════════════════════════════════════════════════
   Central GSAP registration — client-only.
   All plugins are registered once here so they tree-shake correctly
   and never execute during server rendering.
   ════════════════════════════════════════════════════════════════════ */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

  // Branded ease — industrial precision feel
  if (!CustomEase.get("brand")) {
    CustomEase.create("brand", "0.2, 0.8, 0.2, 1");
  }
  if (!CustomEase.get("brand-in")) {
    CustomEase.create("brand-in", "0.76, 0, 0.24, 1");
  }
  // back.out equivalents — avoids Framer Motion 12 easing validator collision
  if (!CustomEase.get("bounce-out")) {
    CustomEase.create("bounce-out", "M0,0 C0.34,1.56 0.64,1 1,1");
  }
}

export { gsap, ScrollTrigger, SplitText, CustomEase };
