"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { countryDropdownList } from "../data/countryDropdown";
import { useTranslation } from "../hooks/useTranslation";
import SceneWMS from "./header-illustrations/SceneWMS";
import SceneCRM from "./header-illustrations/SceneCRM";
import Scene3PL from "./header-illustrations/Scene3PL";
import SceneQCS from "./header-illustrations/SceneQCS";
import SceneMTS from "./header-illustrations/SceneMTS";
import SceneFTS from "./header-illustrations/SceneFTS";
import { CASE_STUDIES } from "../resources/case-studies/_data/caseStudies";
import { BLOG_POSTS } from "../resources/blogs/_data/blogPosts";

/* ── Data ──────────────────────────────────── */

type SceneKey = "wms" | "crm" | "3pl" | "qcs" | "mts" | "fts";
type SubItem = { name: string; href: string; description?: string; image?: string; scene?: SceneKey; features?: string[]; latestCaseStudies?: boolean; latestBlogs?: boolean };
type NavItem = { name: string; href: string; children?: SubItem[] };

const navigation: NavItem[] = [
  {
    name: "Products",
    href: "/products",
    children: [
      {
        name: "Warehouse Management System",
        href: "/products/warehouse-management",
        description:
          "AI-powered WMS that unifies inventory, picking, put-away and cycle counts across every site, bin, and SKU, in real time.",
        scene: "wms",
        features: [
          "Real-time inventory",
          "Barcode picking",
          "Wave planning",
          "Cycle counts",
        ],
      },
      {
        name: "Customer Relationship Management",
        href: "/products/customer-relationship-management",
        description:
          "Manufacturing CRM that unifies your B2B pipeline, quoting, and order lifecycle, connecting front-office deals to factory execution.",
        scene: "crm",
        features: [
          "Unified pipeline",
          "Automated quoting",
          "Order lifecycle",
          "Customer 360",
        ],
      },
      {
        name: "3PL Solutions",
        href: "/products/third-party-logistics",
        description:
          "Purpose-built 3PL platform: multi-tenant billing, SLA monitoring, branded portals, and real-time shipment visibility across every client.",
        scene: "3pl",
        features: [
          "Multi-tenant billing",
          "SLA monitoring",
          "Client portals",
          "Shipment visibility",
        ],
      },
      {
        name: "Quality Control System",
        href: "/products/quality-control",
        description:
          "Digital QMS covering inspection checklists, non-conformance tracking, CAPA workflows, and ISO 9001 compliance, from paper to predictive in weeks.",
        scene: "qcs",
        features: [
          "Inspection checklists",
          "NC tracking",
          "CAPA workflows",
          "ISO 9001 ready",
        ],
      },
      {
        name: "Maintenance Tracking System",
        href: "/products/maintenance-tracking",
        description:
          "Preventive and predictive CMMS: work orders, asset histories, spare parts, and IoT-ready condition monitoring to cut unplanned downtime.",
        scene: "mts",
        features: [
          "Predictive alerts",
          "Work orders",
          "Asset histories",
          "Spare parts",
        ],
      },
      {
        name: "Fleet Tracking System",
        href: "/products/fleet-tracking",
        description:
          "Live fleet visibility: GPS tracking, geofencing, driver behaviour, fuel analytics, and real-time ETAs to keep every vehicle, route, and delivery on the same page.",
        scene: "fts",
        features: [
          "Live GPS tracking",
          "Route optimisation",
          "Driver behaviour",
          "ETA alerts",
        ],
      },
    ],
  },
  {
    name: "App",
    href: "/app",
    children: [
      {
        name: "MTS App",
        href: "/app/maintenance-tracking-system",
        description:
          "Mobile companion for the Maintenance Tracking System (MTS). Scan assets, log work orders, capture readings, attach photos, and close out PMs directly from the shop floor, online or offline.",
        image: "/MTS-Mobile.png",
      },
    ],
  },
  {
    name: "Resources",
    href: "/resources",
    children: [
      {
        name: "Case Studies",
        href: "/resources/case-studies",
        description:
          "In-depth customer stories with measurable outcomes like OEE gains, inventory accuracy, on-time delivery, and ROI, from manufacturers, 3PLs, and distributors running Gemba Connect.",
        latestCaseStudies: true,
      },
      {
        name: "Blogs",
        href: "/resources/blogs",
        description:
          "Expert articles on manufacturing ERP, Industry 4.0, AI in operations, lean management, and the practical playbooks used by plant leaders to modernize legacy systems.",
        latestBlogs: true,
      },
    ],
  },
  { name: "Contact Us", href: "/contact" },
];

/* ── Header ───────────────────────────────────────────── */

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [hoveredChild, setHoveredChild] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>("English");
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const langRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const { translatePage, isTranslating, currentLang, userActivated } = useTranslation();

  // Reset language label on mount / HMR reload
  useEffect(() => {
    setSelectedLang("English");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      // Hide on scroll-down past threshold, show on scroll-up
      const delta = y - lastY.current;
      if (Math.abs(delta) > 4) {
        if (delta > 0 && y > 140 && !activeMenu && !mobileOpen) {
          setHidden(true);
        } else if (delta < 0) {
          setHidden(false);
        }
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeMenu, mobileOpen]);

  useEffect(() => {
    setHoveredChild(0);
  }, [activeMenu]);

  // Re-translate when mega-menu opens (its content mounts after initial translation)
  useEffect(() => {
    if (activeMenu && currentLang !== "en" && userActivated.current) {
      const timer = setTimeout(() => translatePage(currentLang), 100);
      return () => clearTimeout(timer);
    }
  }, [activeMenu, currentLang, translatePage, userActivated]);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    if (langOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [langOpen]);

  const selectLanguage = (nativeLabel: string, langCode: string) => {
    setSelectedLang(nativeLabel);
    setLangOpen(false);
    translatePage(langCode, true);
  };

  const openMenu = (name: string) => {
    clearTimeout(closeTimer.current);
    setActiveMenu(name);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 300);
  };

  const cancelClose = () => {
    clearTimeout(closeTimer.current);
  };

  const activeItem = navigation.find((n) => n.name === activeMenu);
  const activeChild = activeItem?.children?.[hoveredChild];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: hidden ? 0 : 1,
          y: hidden ? -100 : 0,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-[var(--spacing-gutter)] ${hidden ? "pointer-events-none" : ""}`}
      >
        {/* Floating compact bar + dropdown in one continuous div */}
        <div
          className={`w-full transition-all duration-500 ${
            scrolled || activeMenu
              ? "mt-2 mx-auto backdrop-blur-xl rounded-2xl shadow-2xl header-shell"
              : "mt-4 mx-auto backdrop-blur-xl rounded-2xl shadow-2xl header-shell"
          }`}
          style={{
            background: "var(--header-bg)",
            boxShadow: "var(--header-shadow)",
          }}
          onMouseLeave={scheduleClose}
          onMouseEnter={cancelClose}
        >
          {/* Nav bar row */}
          <div className="px-5 sm:px-6">
            <div className="flex h-[60px] items-center justify-between gap-2">
              {/* Logo */}
              <Link
                href="/"
                className="shrink-0 flex items-center"
                onMouseEnter={() => { cancelClose(); setActiveMenu(null); }}
              >
                <Image src="/logo-dark.svg" alt="Gemba Connect" width={180} height={46} className="h-12 w-auto logo-for-dark" priority />
                <Image src="/logo.svg" alt="Gemba Connect" width={180} height={46} className="h-12 w-auto logo-for-light" priority />
              </Link>

              {/* Desktop nav links */}
              <nav className="hidden lg:flex items-center">
                {navigation.map((item) =>
                  item.children ? (
                    <button
                      key={item.name}
                      onMouseEnter={() => openMenu(item.name)}
                      className={`relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                        activeMenu === item.name
                          ? "text-accent-1"
                          : "text-secondary hover:text-primary"
                      }`}
                    >
                      {item.name}
                      <svg
                        className={`w-3 h-3 transition-transform duration-200 ${activeMenu === item.name ? "rotate-180 opacity-80" : "opacity-35"}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                      {activeMenu === item.name && (
                        <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-1" />
                      )}
                    </button>
                  ) : (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="relative px-3.5 py-2 text-[13px] font-medium text-secondary hover:text-primary transition-colors group"
                      onMouseEnter={() => { cancelClose(); setActiveMenu(null); }}
                    >
                      {item.name}
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-px bg-accent-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </Link>
                  )
                )}
              </nav>

              {/* Phone icon + language selector + theme toggle + mobile toggle */}
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-full border text-secondary transition-all duration-300 header-icon-btn"
                  onMouseEnter={() => { cancelClose(); setActiveMenu(null); }}
                  aria-label="Contact us"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </Link>

                {/* Language selector */}
                <div
                  ref={langRef}
                  className="hidden lg:inline-flex relative notranslate"
                  onMouseEnter={() => { cancelClose(); setActiveMenu(null); }}
                >
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-full border text-secondary transition-all duration-300 header-icon-btn"
                    aria-label="Select language"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.97.633-3.794 1.706-5.276" />
                    </svg>
                    <span className="text-[11px] font-medium text-primary max-w-[80px] truncate">{isTranslating ? "Translating…" : selectedLang}</span>
                    <svg className={`w-2.5 h-2.5 transition-transform duration-200 opacity-50 ${langOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {langOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-[240px] max-h-[380px] overflow-y-auto rounded-xl border shadow-xl"
                        style={{ borderColor: "var(--border)", background: "var(--header-bg)" }}
                      >
                        <div className="p-1.5">
                          {countryDropdownList.languages.map((lang: { label: string; nativeLabel: string; lang: string }) => (
                            <button
                              key={lang.lang}
                              onClick={() => selectLanguage(lang.nativeLabel, lang.lang)}
                              className={`w-full text-left px-3 py-2 rounded-lg text-[13px] transition-colors ${
                                selectedLang === lang.nativeLabel
                                  ? "text-accent-1 font-medium bg-[color-mix(in_srgb,var(--accent-1)_8%,transparent)]"
                                  : "text-secondary hover:text-primary hover:bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)]"
                              }`}
                            >
                              <span className="flex items-center justify-between">
                                <span>{lang.nativeLabel}</span>
                                <span className="text-[11px] text-muted ml-2">{lang.label}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div
                  className="hidden lg:inline-flex"
                  onMouseEnter={() => { cancelClose(); setActiveMenu(null); }}
                >
                  <ThemeToggle />
                </div>
                <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-primary" aria-label="Toggle menu">
                  {mobileOpen ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* ── Mega-menu panel — INSIDE the same wrapper, no gap ── */}
          <AnimatePresence>
            {activeItem && (
              <motion.div
                key={activeItem.name}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="hidden lg:block overflow-hidden border-t bg-surface"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="px-5 sm:px-8">
                  <div className={`grid min-h-[200px] ${(activeChild?.image || activeChild?.scene || activeChild?.latestCaseStudies || activeChild?.latestBlogs) ? "grid-cols-[320px_1fr_1fr]" : "grid-cols-[320px_1fr]"}`}>
                    {/* Left: sub-links */}
                    <div className="py-5 pr-5 border-r" style={{ borderColor: "var(--border)" }}>
                      {activeItem.children!.map((child, i) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onMouseEnter={() => setHoveredChild(i)}
                          className={`group flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-150 ${
                            hoveredChild === i
                              ? "text-primary"
                              : "text-muted hover:text-primary"
                          }`}
                          style={hoveredChild === i ? { background: "color-mix(in srgb, var(--text-primary) 6%, transparent)" } : undefined}
                        >
                          <span className="text-[14px] font-medium">{child.name}</span>
                          <svg
                            className={`w-3.5 h-3.5 transition-all duration-150 ${hoveredChild === i ? "opacity-60 translate-x-0" : "opacity-0 -translate-x-1"}`}
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      ))}
                    </div>

                    {/* Middle: detail */}
                    <div className="py-6 pl-8 pr-4 flex flex-col justify-center">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeChild?.name}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.14 }}
                        >
                          <div
                            className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] mb-3"
                            style={{ color: "var(--accent-1)" }}
                          >
                            <span className="inline-block w-4 h-px" style={{ background: "var(--accent-1)" }} />
                            {activeItem?.name}
                          </div>
                          <h3 className="text-[22px] leading-tight font-semibold text-primary mb-2.5">
                            {activeChild?.name}
                          </h3>
                          <p className="text-[13.5px] leading-relaxed text-muted max-w-[38ch] mb-4">
                            {activeChild?.description}
                          </p>

                          {activeChild?.features && activeChild.features.length > 0 && (
                            <ul className="flex flex-wrap gap-x-4 gap-y-2 mb-5">
                              {activeChild.features.map((f) => (
                                <li
                                  key={f}
                                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-secondary"
                                >
                                  <svg
                                    className="w-3 h-3 shrink-0"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="var(--accent-1)"
                                    strokeWidth={2.8}
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                  {f}
                                </li>
                              ))}
                            </ul>
                          )}

                          <Link
                            href={activeChild?.href ?? "#"}
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-1 hover:opacity-80 transition-opacity"
                          >
                            Explore {activeChild?.name?.split(" ").slice(-1)[0] ?? "more"}
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                            </svg>
                          </Link>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Right: preview scene, image, latest case studies, or latest blogs */}
                    {(activeChild?.scene || activeChild?.image || activeChild?.latestCaseStudies || activeChild?.latestBlogs) && (
                      <div className="py-4 pl-5 border-l flex items-center justify-center" style={{ borderColor: "var(--border)" }}>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeChild?.scene ?? activeChild?.image ?? (activeChild?.latestCaseStudies ? "case-studies" : activeChild?.latestBlogs ? "blogs" : "")}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.18 }}
                            className="relative w-full h-[260px] rounded-xl overflow-hidden"
                          >
                            {activeChild?.latestBlogs ? (
                              <div className="flex flex-col gap-2.5 h-full p-1">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="inline-block w-3 h-px" style={{ background: "var(--accent-1)" }} />
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent-1)" }}>
                                    Latest
                                  </span>
                                </div>
                                {BLOG_POSTS.slice(0, 3).map((post) => (
                                  <Link
                                    key={post.slug}
                                    href={`/resources/blogs/${post.slug}`}
                                    className="group flex items-center gap-3 p-2 rounded-lg transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)]"
                                  >
                                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border" style={{ borderColor: "var(--border)" }}>
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={post.image}
                                        alt={post.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-[10px] font-semibold uppercase tracking-[0.1em] mb-0.5" style={{ color: "var(--accent-1)" }}>
                                        {post.category}
                                      </div>
                                      <div className="text-[12.5px] font-semibold text-primary leading-tight truncate group-hover:text-accent-1 transition-colors">
                                        {post.title}
                                      </div>
                                      <div className="flex gap-3 mt-1">
                                        <span className="text-[10px] text-muted">{post.readTime}</span>
                                        <span className="text-[10px] text-muted">{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                                      </div>
                                    </div>
                                    <svg
                                      className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-60 transition-opacity shrink-0"
                                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                  </Link>
                                ))}
                              </div>
                            ) : activeChild?.latestCaseStudies ? (
                              <div className="flex flex-col gap-2.5 h-full p-1">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="inline-block w-3 h-px" style={{ background: "var(--accent-1)" }} />
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent-1)" }}>
                                    Latest
                                  </span>
                                </div>
                                {CASE_STUDIES.slice(0, 3).map((cs) => (
                                  <Link
                                    key={cs.slug}
                                    href={`/resources/case-studies/${cs.slug}`}
                                    className="group flex items-center gap-3 p-2 rounded-lg transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--text-primary)_5%,transparent)]"
                                  >
                                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border" style={{ borderColor: "var(--border)" }}>
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={cs.image}
                                        alt={cs.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-[10px] font-semibold uppercase tracking-[0.1em] mb-0.5" style={{ color: "var(--accent-1)" }}>
                                        {cs.tag}
                                      </div>
                                      <div className="text-[12.5px] font-semibold text-primary leading-tight truncate group-hover:text-accent-1 transition-colors">
                                        {cs.title}
                                      </div>
                                      <div className="flex gap-3 mt-1">
                                        {cs.stats.slice(0, 2).map((s) => (
                                          <span key={s.label} className="text-[10px] text-muted">
                                            <span className="font-bold" style={{ color: "var(--accent-1)" }}>{s.value}</span>{" "}
                                            {s.label}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                    <svg
                                      className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-60 transition-opacity shrink-0"
                                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                  </Link>
                                ))}
                              </div>
                            ) : activeChild?.scene === "wms" ? (
                              <SceneWMS />
                            ) : activeChild?.scene === "crm" ? (
                              <SceneCRM />
                            ) : activeChild?.scene === "3pl" ? (
                              <Scene3PL />
                            ) : activeChild?.scene === "qcs" ? (
                              <SceneQCS />
                            ) : activeChild?.scene === "mts" ? (
                              <SceneMTS />
                            ) : activeChild?.scene === "fts" ? (
                              <SceneFTS />
                            ) : activeChild?.image ? (
                              <Image
                                src={activeChild.image}
                                alt={activeChild.name}
                                fill
                                className="object-contain object-center drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                              />
                            ) : null}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-2xl lg:hidden flex flex-col"
          >
            <div className="pt-6 px-6 flex items-center justify-between">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <Image src="/logo-dark.svg" alt="Gemba Connect" width={160} height={40} className="h-10 w-auto logo-for-dark" />
                <Image src="/logo.svg" alt="Gemba Connect" width={160} height={40} className="h-10 w-auto logo-for-light" />
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-primary" aria-label="Close">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="pt-4 px-6 flex-1 flex flex-col overflow-y-auto">
              {navigation.map((item, i) => (
                <motion.div key={item.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setMobileExpanded(mobileExpanded === item.name ? null : item.name)}
                        className={`flex items-center justify-between w-full text-lg font-semibold py-4 border-b transition-colors ${mobileExpanded === item.name ? "text-accent-1" : "text-primary"}`}
                        style={{ borderColor: "var(--border)" }}
                      >
                        {item.name}
                        <svg className={`w-4 h-4 opacity-50 transition-transform duration-300 ${mobileExpanded === item.name ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === item.name && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                            <div className="pl-4 pb-2">
                              {item.children.map((child) => (
                                <Link key={child.name} href={child.href} className="flex items-center justify-between py-3 text-base text-muted hover:text-accent-1 transition-colors" onClick={() => setMobileOpen(false)}>
                                  {child.name}
                                  <svg className="w-3.5 h-3.5 opacity-25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className="block text-lg font-semibold text-primary py-4 border-b hover:text-accent-1 transition-colors" style={{ borderColor: "var(--border)" }} onClick={() => setMobileOpen(false)}>
                      {item.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
            <div className="p-6">
              {/* Mobile language selector */}
              <div className="mb-4 notranslate">
                <span className="text-xs uppercase tracking-[0.22em] text-muted px-1 mb-2 block">Language</span>
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-[13px] font-medium text-secondary"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.97.633-3.794 1.706-5.276" />
                    </svg>
                    {selectedLang}
                  </span>
                  <svg className={`w-3.5 h-3.5 opacity-40 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 max-h-[200px] overflow-y-auto rounded-xl border p-1.5" style={{ borderColor: "var(--border)" }}>
                        {countryDropdownList.languages.map((lang: { label: string; nativeLabel: string; lang: string }) => (
                          <button
                            key={lang.lang}
                            onClick={() => selectLanguage(lang.nativeLabel, lang.lang)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-[13px] transition-colors ${
                              selectedLang === lang.nativeLabel
                                ? "text-accent-1 font-medium"
                                : "text-secondary hover:text-primary"
                            }`}
                          >
                            <span className="flex items-center justify-between">
                              <span>{lang.nativeLabel}</span>
                              <span className="text-[11px] text-muted ml-2">{lang.label}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-xs uppercase tracking-[0.22em] text-muted">Appearance</span>
                <ThemeToggle />
              </div>
              <Link
                href="/contact"
                className="block text-center font-semibold px-8 py-3.5 rounded-full border text-accent-1"
                style={{
                  background: "color-mix(in srgb, var(--accent-1) 12%, transparent)",
                  borderColor: "color-mix(in srgb, var(--accent-1) 35%, transparent)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
