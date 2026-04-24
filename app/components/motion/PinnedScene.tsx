"use client";

/* ════════════════════════════════════════════════════════════════════
   PinnedScene — pinned chapter-progression scene with optional
   scrubbed background video. Chapters cross-fade as you scroll.

   Pass either `videoSrc` (to scrub) or render any custom background
   via the `background` prop.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type Chapter = {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
};

type Props = {
  chapters: Chapter[];
  videoSrc?: string;
  background?: ReactNode;
  /** Scroll px per chapter. */
  perChapter?: number;
  scrub?: number;
  className?: string;
};

export default function PinnedScene({
  chapters,
  videoSrc,
  background,
  perChapter = 600,
  scrub = 0.4,
  className = "",
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!root.current || reduced) return;
      const total = chapters.length;

      const build = () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current!,
            start: "top top",
            end: `+=${total * perChapter}`,
            scrub,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (videoRef.current) {
          tl.to(videoRef.current, { currentTime: videoRef.current.duration || 1, ease: "none" }, 0);
        }

        // Chapter cross-fades across the timeline
        chapters.forEach((_, i) => {
          const slot = i / total;
          const end = (i + 1) / total;
          tl.fromTo(
            `.pinned-chapter-${i}`,
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.12, ease: "brand" },
            slot,
          );
          if (i < total - 1) {
            tl.to(
              `.pinned-chapter-${i}`,
              { autoAlpha: 0, y: -28, duration: 0.12, ease: "brand" },
              end - 0.05,
            );
          }
        });
      };

      const video = videoRef.current;
      if (video && videoSrc) {
        if (video.readyState >= 1) build();
        else video.addEventListener("loadedmetadata", build, { once: true });
      } else {
        build();
      }
    },
    { scope: root, dependencies: [chapters.length, perChapter, reduced] },
  );

  return (
    <section
      ref={root}
      className={`relative h-screen w-full overflow-hidden ${className}`}
    >
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
      ) : (
        background && <div className="absolute inset-0">{background}</div>
      )}

      {/* Readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06080B]/30 via-transparent to-[#06080B]/80" />

      <div className="relative z-10 grid h-full place-items-center px-[var(--spacing-gutter)]">
        <div className="relative mx-auto w-full max-w-5xl text-center">
          {chapters.map((c, i) => (
            <div
              key={i}
              className={`pinned-chapter-${i} absolute inset-0 grid place-items-center opacity-0`}
            >
              <div>
                {c.eyebrow !== undefined && (
                  <div className="mb-6 font-[var(--font-mono)] text-[var(--text-eyebrow)] uppercase tracking-[0.28em] text-[#C8F8A9]">
                    {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                    {c.eyebrow && <span className="ml-3 text-[rgba(245,247,250,0.55)]">{c.eyebrow}</span>}
                  </div>
                )}
                <div className="text-[var(--text-display)] font-medium leading-[var(--text-display--line-height)] tracking-[var(--text-display--letter-spacing)]">
                  {c.title}
                </div>
                {c.body && (
                  <div className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.6] text-[rgba(245,247,250,0.62)]">
                    {c.body}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
