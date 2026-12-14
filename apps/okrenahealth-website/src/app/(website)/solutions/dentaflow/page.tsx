import type { Metadata } from "next";
import { SITE_ROUTES } from "~/config/routes";
import { DENTAFLOW_LANDING_CONTENT } from "~/features/product-landing/config/dentaflow-landing-content";
import ProductLandingPage from "~/features/product-landing/components/product-landing-page";

export const metadata: Metadata = {
  title: DENTAFLOW_LANDING_CONTENT.metadataTitle,
  description: DENTAFLOW_LANDING_CONTENT.metadataDescription,
  alternates: { canonical: SITE_ROUTES.dentaFlow },
  openGraph: {
    title: `${DENTAFLOW_LANDING_CONTENT.metadataTitle} | Okrena Health`,
    description: DENTAFLOW_LANDING_CONTENT.metadataDescription,
    url: SITE_ROUTES.dentaFlow,
  },
};

export default function DentaFlowRoute() {
  return (
    <ProductLandingPage
      content={DENTAFLOW_LANDING_CONTENT}
      pagePath={SITE_ROUTES.dentaFlow}
    />
  );
}
