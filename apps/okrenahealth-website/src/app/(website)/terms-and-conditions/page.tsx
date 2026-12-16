import type { Metadata } from "next";
import { SITE_ROUTES } from "~/config/routes";
import TermsAndConditionsPage from "~/features/terms-and-conditions/components/terms-and-conditions-page";
import { TERMS_AND_CONDITIONS_CONTENT } from "~/features/terms-and-conditions/config/terms-and-conditions-content";

export const metadata: Metadata = {
  title: TERMS_AND_CONDITIONS_CONTENT.title,
  description: TERMS_AND_CONDITIONS_CONTENT.metadataDescription,
  alternates: { canonical: SITE_ROUTES.termsAndConditions },
  openGraph: {
    title: `${TERMS_AND_CONDITIONS_CONTENT.title} | Okrena Health`,
    description: TERMS_AND_CONDITIONS_CONTENT.metadataDescription,
    url: SITE_ROUTES.termsAndConditions,
  },
};

export default function TermsAndConditionsRoute() {
  return <TermsAndConditionsPage />;
}
