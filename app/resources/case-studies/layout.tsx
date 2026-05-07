import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | Gemba Connect",
  description:
    "Real-world results from manufacturers, warehouses, and distributors who transformed their operations with Gemba Connect. See measurable ROI, timelines, and outcomes.",
  openGraph: {
    title: "Case Studies | Gemba Connect",
    description:
      "Explore how leading manufacturers achieved operational excellence with Gemba Connect.",
    type: "website",
  },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
