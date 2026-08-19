import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { identity, siteUrl } from "@/lib/content";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${identity.name} — ${identity.role}`,
  description: identity.summary,
  keywords: [
    "Mohammed Albajawee",
    "Software Engineer",
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Full-Stack Developer",
  ],
  authors: [{ name: identity.name, url: siteUrl }],
  openGraph: {
    title: `${identity.name} — ${identity.role}`,
    description: identity.summary,
    url: siteUrl,
    siteName: identity.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${identity.name} — ${identity.role}`,
    description: identity.summary,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0e14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: browser extensions (dark-mode filters etc.)
    // inject attributes into <html> before React hydrates; only this
    // element's attribute mismatches are suppressed.
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
