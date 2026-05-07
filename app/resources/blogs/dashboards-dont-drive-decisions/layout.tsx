import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "90% of Dashboards Don't Drive Decisions | Gemba Connect Blog",
  description:
    "The ₹15 Cr Cost of Inaction in Manufacturing Operations — why dashboards fail to drive decisions and how decision velocity systems close the gap.",
  openGraph: {
    title: "90% of Dashboards Don't Drive Decisions",
    description: "The ₹15 Cr Cost of Inaction in Manufacturing Operations",
    type: "article",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
