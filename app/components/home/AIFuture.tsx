"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export default function AIFuture() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-28 xl:py-[140px] relative overflow-hidden bg-bg">
      {/* Background visual */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[rgba(144,209,241,0.04)] rounded-full blur-[200px]" />

        {/* Network mesh — precomputed positions to avoid hydration mismatches */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 1200 600" fill="none">
          {[
            [100,140],[235,83],[320,180],[455,96],[540,167],[675,110],[760,195],[895,72],[980,188],[1115,128],
            [100,300],[235,243],[320,340],[455,256],[540,327],[675,270],[760,355],[895,232],[980,348],[1115,288],
            [100,460],[235,403],[320,500],[455,416],[540,487],[675,430],[760,515],[895,392],[980,508],[1115,448],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2" fill="var(--accent-1)" />
          ))}
          {[
            [[100,140],[455,96]], [[235,83],[540,167]], [[320,180],[675,110]], [[455,96],[760,195]],
            [[540,167],[895,72]], [[675,110],[980,188]], [[760,195],[1115,128]], [[895,72],[100,300]],
            [[980,188],[235,243]], [[1115,128],[320,340]], [[100,300],[455,256]], [[235,243],[540,327]],
            [[320,340],[675,270]], [[455,256],[760,355]], [[540,327],[895,232]], [[675,270],[980,348]],
          ].map(([[x1,y1],[x2,y2]], i) => (
            <line key={`l-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent-1)" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <div className="mx-auto max-w-[1240px] px-6 lg:px-12 relative">
        <div className="max-w-[720px] mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-[26px] sm:text-[34px] md:text-[40px] lg:text-[48px] font-bold tracking-tight text-primary leading-[1.1]"
          >
            The next wave of operations is{" "}
            <span className="text-[#90D1F1]">autonomous.</span>
            <br />
            Are you positioned for it?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-lg lg:text-xl text-secondary leading-relaxed"
          >
            AI-accelerated operations are already reshaping how leading enterprises plan, respond, and compete. Gemba Connect is built to grow with that future, from execution digitization today to insight-driven, increasingly autonomous operations tomorrow.
          </motion.p>

          {/* Floating insight card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 inline-flex items-center gap-4 glass-card rounded-xl px-6 py-4"
          >
            <div className="w-2 h-2 rounded-full bg-[#C8F8A9] animate-pulse" />
            <div className="text-left">
              <p className="text-xs text-muted uppercase tracking-wider">Insight</p>
              <p className="text-sm text-[#C8F8A9] font-medium">Anomaly detected → Action suggested → Decision accelerated</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#90D1F1]/10 hover:bg-[#90D1F1]/20 text-[#90D1F1] font-semibold px-8 py-4 rounded-full border border-[#90D1F1]/20 hover:border-[#90D1F1]/40 transition-all duration-300 text-sm hover:shadow-[0_0_30px_rgba(144,209,241,0.15)]"
            >
              Talk to an operations expert
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
