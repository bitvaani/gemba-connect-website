import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import SectionSnapper from "./components/SectionSnapper";
import GlobalCursor from "./components/GlobalCursor";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gemba Connect — Unifying People, Processes & Technology",
  description:
    "Unify people, processes & technology. Gemba Connect delivers 25–40% productivity lift, 60% faster decisions and 35% less rework across manufacturing operations.",
  keywords: [
    "operations platform",
    "manufacturing ERP",
    "lean manufacturing software",
    "digital transformation",
    "connected operations",
    "Gemba Connect",
  ],
  openGraph: {
    title: "Gemba Connect — Unifying People, Processes & Technology",
    description:
      "Unifying people, processes & technology for operational excellence.",
    type: "website",
    siteName: "Gemba Connect",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Blocking script — runs before paint so there is no flash of wrong theme.
  const themeScript = `
    (function() {
      try {
        var stored = localStorage.getItem('theme');
        var theme = (stored === 'light' || stored === 'dark')
          ? stored
          : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.dataset.theme = theme;
      } catch (e) {
        document.documentElement.dataset.theme = 'dark';
      }
    })();
  `;

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${interTight.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-bg text-primary" suppressHydrationWarning>
        <SmoothScroll />
        <SectionSnapper />
        <GlobalCursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
