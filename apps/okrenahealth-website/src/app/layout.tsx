import type { Metadata } from "next";
import type React from "react";
import { Inter, JetBrains_Mono, Young_Serif } from "next/font/google";
import { WEBSITE_THEME_STYLES } from "~/config/design-palettes";
import "@okrenahealth/ui/styles.css";
import "./globals.css";

// Inter sets body text, controls and labels. Its optical-size axis gives
// larger text the tighter display cut automatically.
const interFont = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
  display: "swap",
});

// JetBrains Mono sets phone numbers: a monospaced, terminal-style face whose
// figures are clear and even, so a number reads digit by digit.
const numericFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-numeric",
  display: "swap",
});

// Young Serif sets page and section headings. It has one weight, already
// heavy, so headings use `font-normal` to avoid synthesised bold.
const headingFont = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const siteAddress = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteAddress),
  title: {
    default: "Okrena Health | Health Technology Company",
    template: "%s | Okrena Health",
  },
  description:
    "Okrena Health builds purpose-built digital products for healthcare institutions across the African continent, from hospital scheduling to laboratory diagnostics, pharmacy management, and medical equipment supply.",
  keywords: [
    "Okrena Health",
    "health technology Africa",
    "hospital scheduling software",
    "laboratory management platform",
    "pharmacy management software",
    "dental practice management",
    "radiology imaging platform",
    "medical supply procurement",
  ],
  // The icons and the social image are drawn from the logo's mark
  // (`components/ui/okrena-health-brand.tsx`).
  icons: {
    icon: "/brand/okrena-health-icon.png",
    apple: "/brand/okrena-health-apple-icon.png",
  },
  openGraph: {
    title: "Okrena Health",
    description: "Building the digital infrastructure of African healthcare.",
    url: "/",
    siteName: "Okrena Health",
    images: [
      {
        url: "/brand/okrena-health-social.png",
        width: 1200,
        height: 630,
        alt: "Okrena Health: building the digital infrastructure of African healthcare",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Okrena Health",
    description: "Building the digital infrastructure of African healthcare.",
    images: ["/brand/okrena-health-social.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${interFont.variable} ${headingFont.variable} ${numericFont.variable}`}
    >
      <head>
        <style id="website-palette-tokens">{WEBSITE_THEME_STYLES}</style>
      </head>
      <body className={interFont.className}>{children}</body>
    </html>
  );
}
