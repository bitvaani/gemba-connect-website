import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MTS App | Maintenance Tracking System by Gemba Concepts",
  description:
    "Simplify maintenance operations with the MTS mobile app. AI-powered predictive maintenance, real-time tracking, and smart scheduling from Gemba Concepts.",
  openGraph: {
    title: "MTS App | Maintenance Tracking System by Gemba Concepts",
    description:
      "Digital-first solution for managing asset lifecycle, scheduling preventive maintenance, and tracking repair tasks in real time.",
    type: "website",
  },
};

export default function MtsAppLayout({ children }: { children: React.ReactNode }) {
  return (
    // Wrapper enables the MTS-scoped design system. It now follows the
    // global `html[data-theme]` toggle (see globals.css bridge rule),
    // so the single site-wide toggle in the Header controls this page too.
    <div className="mts-theme">
      {children}
    </div>
  );
}
