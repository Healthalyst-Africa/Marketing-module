import type { Metadata } from "next";
import Homepage from "~/features/homepage/components/homepage";

/*
 * Rebuilt at most once an hour, so the headline figures follow the waitlist
 * and contact enquiries without a database read on every visit. Must be a
 * literal for Next.js; keep it equal to INTEREST_FIGURES_REFRESH_IN_SECONDS.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  description:
    "Okrena Health builds purpose-built digital products for healthcare institutions across the African continent: hospital scheduling, laboratory diagnostics, pharmacy management, dental practice software, diagnostic imaging and medical equipment supply.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Okrena Health",
    description: "Building the digital infrastructure of African healthcare.",
    url: "/",
  },
};

export default function HomeRoute() {
  return <Homepage />;
}
