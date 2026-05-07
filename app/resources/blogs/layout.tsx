import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Gemba Connect",
  description:
    "Insights on manufacturing operations, execution gaps, automation ROI, and digital transformation from the Gemba Connect team.",
  openGraph: {
    title: "Blog | Gemba Connect",
    description:
      "Insights on manufacturing operations, execution gaps, automation ROI, and digital transformation.",
    type: "website",
  },
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
