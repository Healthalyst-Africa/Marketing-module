import type { Metadata } from "next";
import { SITE_ROUTES } from "~/config/routes";
import { HEALTHSCHEDULE_LANDING_CONTENT } from "~/features/product-landing/config/healthschedule-landing-content";
import ProductLandingPage from "~/features/product-landing/components/product-landing-page";

export const metadata: Metadata = {
  title: HEALTHSCHEDULE_LANDING_CONTENT.metadataTitle,
  description: HEALTHSCHEDULE_LANDING_CONTENT.metadataDescription,
  alternates: { canonical: SITE_ROUTES.healthSchedule },
  openGraph: {
    title: `${HEALTHSCHEDULE_LANDING_CONTENT.metadataTitle} | Okrena Health`,
    description: HEALTHSCHEDULE_LANDING_CONTENT.metadataDescription,
    url: SITE_ROUTES.healthSchedule,
  },
};

export default function HealthScheduleRoute() {
  return (
    <ProductLandingPage
      content={HEALTHSCHEDULE_LANDING_CONTENT}
      pagePath={SITE_ROUTES.healthSchedule}
    />
  );
}
