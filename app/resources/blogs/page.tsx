"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import dynamic from "next/dynamic";
import { BLOG_POSTS } from "./_data/blogPosts";

const FlowField = dynamic(() => import("@/app/components/home/FlowField"), { ssr: false });

export default function BlogsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, margin: "-5%" });
  const isGridInView = useInView(gridRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";

  const accent = isLight ? "#0E7FB8" : "#90D1F1";

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-32 pb-20"
        style={{
          background: isLight
            ? "linear-gradient(160deg, #eaf2fa 0%, #e0edf8 30%, #f0f5fa 60%, #f7f9fc 100%)"
            : "linear-gradient(160deg, #0a1628 0%, #0d1f3c 40%, #0b1117 100%)",
        }}
      >
        {/* GPU Flow Field background */}
        <FlowField isLight={isLight} />

        {/* Center fade — clears particles behind text */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background: isLight
              ? "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(234,242,250,0.85) 0%, transparent 100%)"
              : "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(10,22,40,0.7) 0%, transparent 100%)",
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 z-[0] opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? "#0a1220" : "#fff"} 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Accent orbs */}
        <div
          className="pointer-events-none absolute top-[10%] right-[5%] w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.04)" }}
        />
        <div
          className="pointer-events-none absolute bottom-[15%] left-[8%] w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: isLight ? "rgba(92,166,54,0.05)" : "rgba(200,248,169,0.03)" }}
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-[var(--spacing-gutter)] text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.2em] mb-6"
            style={{
              borderColor: `${accent}33`,
              color: accent,
              background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.06)",
            }}
          >
            Blog
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black text-[clamp(32px,5vw,56px)] leading-[1.08] tracking-[-0.04em] text-primary mb-5"
          >
            Insights for{" "}
            <span style={{ color: "var(--accent-1)" }}>Operational Leaders</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(15px,1.2vw,18px)] leading-[1.7] text-secondary max-w-[560px] mx-auto"
          >
            Deep dives into manufacturing execution, automation ROI, and the
            operational gaps that silently erode margins.
          </motion.p>
        </div>
      </section>

      {/* ── Blog Grid ── */}
      <section
        className="relative py-[clamp(60px,8vw,120px)]"
        style={{ background: "var(--bg)" }}
      >
        <div
          ref={gridRef}
          className="mx-auto max-w-[1200px] px-[var(--spacing-gutter)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOG_POSTS.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={isGridInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/resources/blogs/${post.slug}`}
                  className="group block rounded-2xl border overflow-hidden transition-all duration-500 hover:-translate-y-1"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    boxShadow: isLight
                      ? "0 4px 20px rgba(10,18,32,0.05)"
                      : "0 4px 20px rgba(0,0,0,0.25)",
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Category badge */}
                    <div
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] backdrop-blur-sm"
                      style={{
                        background: isLight
                          ? "rgba(255,255,255,0.85)"
                          : "rgba(11,17,23,0.75)",
                        color: accent,
                        border: `1px solid ${isLight ? "rgba(14,127,184,0.15)" : "rgba(144,209,241,0.15)"}`,
                      }}
                    >
                      {post.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-3 text-[12px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} strokeWidth={1.5} />
                        {formatDate(post.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} strokeWidth={1.5} />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-[18px] font-bold text-primary leading-[1.3] tracking-[-0.02em] mb-2 group-hover:text-[var(--accent-1)] transition-colors duration-300">
                      {post.title}
                    </h2>

                    <p className="text-[14px] text-secondary leading-[1.6] mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <span
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-300"
                      style={{ color: accent }}
                    >
                      Read article
                      <ArrowRight
                        size={14}
                        strokeWidth={2}
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Empty state for when only 1 post exists */}
          {BLOG_POSTS.length < 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={isGridInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-16 text-center"
            >
              <p className="text-[15px] text-muted">
                More articles coming soon. Stay tuned.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
