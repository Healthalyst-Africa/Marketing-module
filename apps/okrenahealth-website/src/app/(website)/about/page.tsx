import type { Metadata } from "next";
import { SITE_ROUTES } from "~/config/routes";
import AboutPage from "~/features/about/components/about-page";
import { ABOUT_PAGE_CONTENT } from "~/features/about/config/about-page-content";

/*
 * Rebuilt at most once an hour, so the headline figures follow the waitlist
 * and contact enquiries without a database read on every visit. Must be a
 * literal for Next.js; keep it equal to INTEREST_FIGURES_REFRESH_IN_SECONDS.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: ABOUT_PAGE_CONTENT.title,
  description: ABOUT_PAGE_CONTENT.metadataDescription,
  alternates: { canonical: SITE_ROUTES.about },
  openGraph: {
    title: `${ABOUT_PAGE_CONTENT.title} | Okrena Health`,
    description: ABOUT_PAGE_CONTENT.metadataDescription,
    url: SITE_ROUTES.about,
  },
};

export default function AboutRoute() {
  return <AboutPage />;
}
