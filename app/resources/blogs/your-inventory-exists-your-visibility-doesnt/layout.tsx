import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Your Inventory Exists. Your Visibility Doesn't. | Gemba Connect Blog",
  description:
    "The Hidden ₹10 Cr Working Capital Trap in Manufacturing & FMCG — discover how inventory visibility gaps silently lock up working capital and erode service levels.",
  openGraph: {
    title: "Your Inventory Exists. Your Visibility Doesn't.",
    description:
      "The Hidden ₹10 Cr Working Capital Trap in Manufacturing & FMCG",
    type: "article",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
