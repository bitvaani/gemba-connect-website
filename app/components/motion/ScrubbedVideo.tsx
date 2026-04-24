"use client";

/* ════════════════════════════════════════════════════════════════════
   ScrubbedVideo — scroll-scrubbed video with pin.

   Requirements for the MP4:
     - All-keyframe (GOP = 1):  -g 1 -keyint_min 1 -sc_threshold 0
     - +faststart flag (moov atom at file start)
     - muted, playsInline (iOS requires these for programmatic seek)

   FFmpeg recipe:
     ffmpeg -i src.mov -vcodec libx264 -pix_fmt yuv420p \
       -g 1 -keyint_min 1 -sc_threshold 0 -movflags +faststart \
       -crf 22 -preset slow out_wide.mp4
   ════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type Props = {
  wideSrc: string;
  vertSrc?: string;
  poster?: string;
  /** How far the scrub lasts, in px of scroll. Larger = slower reveal. */
  scrollLength?: number;
  /** Scrub smoothing: 0.2–0.6 feels premium. */
  scrub?: number;
  className?: string;
  children?: ReactNode;
};

export default function ScrubbedVideo({
  wideSrc,
  vertSrc,
  poster,
  scrollLength = 2400,
  scrub = 0.35,
  className = "",
  children,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(wideSrc);
  const reduced = usePrefersReducedMotion();

  /* Responsive source swap */
  useEffect(() => {
    if (!vertSrc) return;
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const sync = () => setSrc(mq.matches ? vertSrc : wideSrc);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [wideSrc, vertSrc]);

  useGSAP(
    () => {
      if (reduced || !wrap.current || !videoRef.current) return;
      const video = videoRef.current;
      video.pause();
      video.currentTime = 0;

      let tween: gsap.core.Tween | null = null;

      const attach = () => {
        tween = gsap.to(video, {
          currentTime: video.duration || 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current!,
            start: "top top",
            end: `+=${scrollLength}`,
            scrub,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      };

      if (video.readyState >= 1) attach();
      else video.addEventListener("loadedmetadata", attach, { once: true });

      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
      };
    },
    { scope: wrap, dependencies: [src, reduced, scrollLength, scrub] },
  );

  return (
    <div
      ref={wrap}
      className={`relative h-screen w-full overflow-hidden ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="absolute inset-0 h-full w-full object-cover"
      />
      {children && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}
