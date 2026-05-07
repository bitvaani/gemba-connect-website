"use client";

/* ════════════════════════════════════════════════════════════════════
   WHO WE SERVE — 3-D rotating logo globe + CTA
   
   Left:  A sphere of client brand logos orbiting in 3-D space with
          animated network mesh lines connecting them.
   Right: Section title, tagline, and "Explore Case Studies" CTA.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";

/* ── Logo manifest — curated top brands for visual clarity ── */
const LOGOS: { src: string; alt: string }[] = [
  { src: "/Client-Brands-Logo/TCS.png", alt: "TCS" },
  { src: "/Client-Brands-Logo/Godrej-&-Boyce.png", alt: "Godrej & Boyce" },
  { src: "/Client-Brands-Logo/Ashok_Leyland_logo.svg", alt: "Ashok Leyland" },
  { src: "/Client-Brands-Logo/kajaria.svg", alt: "Kajaria" },
  { src: "/Client-Brands-Logo/Cello.svg", alt: "Cello" },
  { src: "/Client-Brands-Logo/safari.svg", alt: "Safari" },
  { src: "/Client-Brands-Logo/happilo.png", alt: "Happilo" },
  { src: "/Client-Brands-Logo/giva.png", alt: "Giva" },
  { src: "/Client-Brands-Logo/Joyalukkas.png", alt: "Joyalukkas" },
  { src: "/Client-Brands-Logo/Veedol.png", alt: "Veedol" },
  { src: "/Client-Brands-Logo/Kenstar.png", alt: "Kenstar" },
  { src: "/Client-Brands-Logo/asian.png", alt: "Asian Paints" },
  { src: "/Client-Brands-Logo/rupa.svg", alt: "Rupa" },
  { src: "/Client-Brands-Logo/snitch.svg", alt: "Snitch" },
  { src: "/Client-Brands-Logo/pyramid.png", alt: "Pyramid" },
  { src: "/Client-Brands-Logo/Arvind.svg", alt: "Arvind" },
  { src: "/Client-Brands-Logo/Kamyen.svg", alt: "Kamyen" },
  { src: "/Client-Brands-Logo/Kreatica Packaging.png", alt: "Kreatica" },
  { src: "/Client-Brands-Logo/syenergy.png", alt: "Syenergy" },
  { src: "/Client-Brands-Logo/rs-brothers.png", alt: "RS Brothers" },
];

/* ── Fibonacci-sphere point distribution ── */
function fibSphere(n: number): { theta: number; phi: number }[] {
  const pts: { theta: number; phi: number }[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2; // -1 → 1
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const phi = Math.asin(y);
    pts.push({ theta, phi });
  }
  return pts;
}

/* ── Network line pairs (random subset for aesthetics) ── */
function buildEdges(count: number, maxEdges: number): [number, number][] {
  const edges: [number, number][] = [];
  const used = new Set<string>();
  let attempts = 0;
  while (edges.length < maxEdges && attempts < maxEdges * 4) {
    const a = Math.floor(Math.random() * count);
    let b = Math.floor(Math.random() * count);
    if (a === b) { attempts++; continue; }
    const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
    if (used.has(key)) { attempts++; continue; }
    used.add(key);
    edges.push([a, b]);
    attempts++;
  }
  return edges;
}

/* ════════════════════════════════════════════════════════════════════ */

export default function WhoWeServe() {
  const sectionRef = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);
  const rafRef = useRef(0);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const theme = useTheme();
  const isLight = theme === "light";

  const N = LOGOS.length;
  const points = useMemo(() => fibSphere(N), [N]);
  const edges = useMemo(() => buildEdges(N, Math.floor(N * 1.3)), [N]);

  const globeSize = 680;
  const R = globeSize * 0.40;
  const CARD_SIZE = 76;
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* ── Canvas: draw network mesh lines + dots ── */
  const drawMesh = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, rotY: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.40;

      // Project each point
      const projected = points.map(({ theta, phi }) => {
        const cosP = Math.cos(phi);
        const x3 = R * cosP * Math.cos(theta + rotY);
        const z3 = R * cosP * Math.sin(theta + rotY);
        const y3 = R * Math.sin(phi);
        const perspective = 600;
        const scale = perspective / (perspective + z3);
        return {
          x: cx + x3 * scale,
          y: cy - y3 * scale,
          z: z3,
          scale,
          depthNorm: (z3 + R) / (2 * R),
        };
      });

      const lineColor = isLight ? "14,127,184" : "144,209,241";
      const dotColor = isLight ? "92,166,54" : "200,248,169";

      // Draw edges — only front-facing ones
      edges.forEach(([a, b]) => {
        const pa = projected[a];
        const pb = projected[b];
        if (!pa || !pb) return;
        // Skip edges where both points are behind
        if (pa.depthNorm < 0.25 && pb.depthNorm < 0.25) return;
        const avgDepth = (pa.depthNorm + pb.depthNorm) / 2;
        const alpha = isLight
          ? Math.max(0.03, 0.25 * avgDepth)
          : Math.max(0.06, 0.45 * avgDepth);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
        ctx.lineWidth = isLight ? 1 : 1.5;
        ctx.stroke();
      });

      // Draw dots — only front-facing
      projected.forEach((p) => {
        if (p.depthNorm < 0.2) return;
        const alpha = isLight
          ? Math.max(0.2, 0.8 * p.depthNorm)
          : Math.max(0.3, 0.9 * p.depthNorm);
        const r = 3 * p.scale;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotColor}, ${alpha})`;
        ctx.fill();
      });
    },
    [points, edges, isLight]
  );

  /* ── Animation loop ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      angleRef.current += 0.003;
      const rect = canvas.parentElement!.getBoundingClientRect();
      drawMesh(ctx, rect.width, rect.height, angleRef.current);

      // Update logo positions directly via DOM (no React re-render)
      const rotY = angleRef.current;
      const half = globeSize / 2;
      const cardHalf = CARD_SIZE / 2;
      points.forEach(({ theta, phi }, i) => {
        const el = logoRefs.current[i];
        if (!el) return;
        const cosP = Math.cos(phi);
        const x3 = R * cosP * Math.cos(theta + rotY);
        const z3 = R * cosP * Math.sin(theta + rotY);
        const y3 = R * Math.sin(phi);
        const perspective = 800;
        const scale = perspective / (perspective + z3);
        const tx = half + x3 * scale - cardHalf;
        const ty = half - y3 * scale - cardHalf;
        const zIndex = Math.round(scale * 100);
        // Sharp cutoff: fully visible or fully hidden — no semi-transparent grey
        const depthNorm = (z3 + R) / (2 * R); // 0 = back, 1 = front
        const visible = depthNorm > 0.4;

        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        el.style.zIndex = `${zIndex}`;
        el.style.opacity = visible ? "1" : "0";
        el.style.pointerEvents = visible ? "auto" : "none";
      });

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [drawMesh, points, R, globeSize, CARD_SIZE]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40"
      style={{ background: "var(--bg)" }}
    >
      {/* Subtle top divider */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent-1), transparent)", opacity: 0.2 }}
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:gap-20 xl:gap-28">
        {/* ── LEFT: 3-D Logo Globe ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative flex-shrink-0"
          style={{ width: globeSize, height: globeSize }}
        >
          {/* Canvas mesh behind logos */}
          <div ref={globeRef} className="absolute inset-0">
            <canvas ref={canvasRef} className="absolute inset-0" />
          </div>

          {/* Visible globe circle */}
          <div
            className="pointer-events-none absolute inset-[4%] rounded-full"
            style={{
              border: isLight ? "1.5px solid rgba(14,127,184,0.15)" : "1.5px solid rgba(144,209,241,0.12)",
              boxShadow: isLight
                ? "0 0 40px rgba(14,127,184,0.06), inset 0 0 40px rgba(14,127,184,0.03)"
                : "0 0 40px rgba(144,209,241,0.06), inset 0 0 40px rgba(144,209,241,0.03)",
            }}
          />
          {/* Orbit ring decorations */}
          <div
            className="pointer-events-none absolute inset-[8%] rounded-full border"
            style={{
              borderColor: isLight ? "rgba(14,127,184,0.12)" : "rgba(144,209,241,0.10)",
              transform: "rotateX(65deg)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-[16%] rounded-full border"
            style={{
              borderColor: isLight ? "rgba(14,127,184,0.08)" : "rgba(144,209,241,0.07)",
              transform: "rotateX(65deg) rotateZ(30deg)",
            }}
          />

          {/* Logos orbiting — positioned via refs, no React re-renders */}
          {points.map((_, i) => (
            <div
              key={LOGOS[i].alt}
              ref={(el) => { logoRefs.current[i] = el; }}
              className="absolute left-0 top-0 flex items-center justify-center rounded-xl"
              style={{
                width: CARD_SIZE,
                height: CARD_SIZE,
                background: "#ffffff",
                boxShadow: "0 4px 20px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.06)",
                willChange: "transform, opacity",
                transition: "opacity 0.3s ease",
                padding: 12,
              }}
            >
              <Image
                src={LOGOS[i].src}
                alt={LOGOS[i].alt}
                width={60}
                height={60}
                className="object-contain"
                style={{ maxWidth: "100%", maxHeight: "100%" }}
                unoptimized
              />
            </div>
          ))}

          {/* Glow behind globe */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background: isLight
                ? "radial-gradient(circle, rgba(14,127,184,0.06) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(144,209,241,0.06) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        {/* ── RIGHT: Content ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-lg text-center lg:text-left"
        >
          {/* Corner deco */}
          <div className="mb-6 inline-block">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-40">
              <path
                d="M46 2 L46 14 M46 2 L34 2"
                stroke="var(--text-muted)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="4 3"
              />
              <circle cx="46" cy="2" r="2" fill="var(--accent-1)" opacity="0.6" />
            </svg>
          </div>

          <h2
            className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,52px)] text-primary"
          >
            Who We{" "}
            <span className="italic" style={{ color: "var(--accent-1)" }}>
              Serve
            </span>
          </h2>

          {/* Accent underline */}
          <div className="mt-4 flex items-center gap-2 max-lg:justify-center">
            <div
              className="h-[3px] w-20 rounded-full"
              style={{
                background: "linear-gradient(90deg, var(--accent-2), var(--accent-1))",
              }}
            />
            <div
              className="h-[3px] w-8 rounded-full opacity-30"
              style={{ background: "var(--accent-1)" }}
            />
          </div>

          <p
            className="mt-6 text-base leading-relaxed md:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Trusted by leading manufacturing companies globally to take them to
            Zero-Defect at a fraction of the cost.
          </p>

          {/* Stats mini-strip */}
          <div className="mt-8 flex items-center gap-8 max-lg:justify-center">
            <div>
              <p
                className="text-2xl font-bold md:text-3xl"
                style={{ color: "var(--accent-1)" }}
              >
                500+
              </p>
              <p
                className="mt-1 text-xs uppercase tracking-widest"
                style={{ color: "var(--text-muted)" }}
              >
                Clients
              </p>
            </div>
            <div
              className="h-10 w-px"
              style={{ background: "var(--text-muted)", opacity: 0.3 }}
            />
            <div>
              <p
                className="text-2xl font-bold md:text-3xl"
                style={{ color: "var(--accent-2)" }}
              >
                12+
              </p>
              <p
                className="mt-1 text-xs uppercase tracking-widest"
                style={{ color: "var(--text-muted)" }}
              >
                Industries
              </p>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/resources/case-studies"
            className="group mt-10 inline-flex items-center gap-2 rounded-full border px-7 py-3 text-sm font-semibold transition-all duration-300 hover:gap-3"
            style={{
              borderColor: "var(--accent-1)",
              color: "var(--accent-1)",
              background: isLight
                ? "rgba(14,127,184,0.06)"
                : "rgba(144,209,241,0.06)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isLight
                ? "rgba(14,127,184,0.14)"
                : "rgba(144,209,241,0.14)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isLight
                ? "rgba(14,127,184,0.06)"
                : "rgba(144,209,241,0.06)";
            }}
          >
            Explore Case Studies
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent-1), transparent)", opacity: 0.2 }}
      />
    </section>
  );
}
