import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "WinSignal — Trust-first Windows utility discovery",
    template: "%s · WinSignal",
  },
  description:
    "Find Windows utilities with clear trust signals, issue history, pricing, and practical comparisons.",
  keywords: ["Windows utilities", "software directory", "privacy", "open source", "Windows apps"],
  category: "technology",
  openGraph: {
    title: "WinSignal — Trust-first Windows utility discovery",
    description: "Useful Windows software, evaluated in the open.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WinSignal — Trust-first Windows utility discovery",
    description: "Useful Windows software, evaluated in the open.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <div className="site-shell">
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
