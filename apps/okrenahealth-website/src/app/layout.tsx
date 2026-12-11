import type { Metadata } from "next";
import type React from "react";
import { Roboto } from "next/font/google";
import { WEBSITE_THEME_STYLES } from "~/config/design-palettes";
import "@okrenahealth/ui/styles.css";
import "./globals.css";

// Roboto sets every text, as in the Figma design: regular for body text,
// medium for labels and figures, bold for headings.
const robotoFont = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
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
      className={robotoFont.variable}
    >
      <head>
        <style id="website-palette-tokens">{WEBSITE_THEME_STYLES}</style>
      </head>
      <body className={robotoFont.className}>{children}</body>
    </html>
  );
}
