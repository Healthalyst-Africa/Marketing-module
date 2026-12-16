import type { Metadata } from "next";
import { SITE_ROUTES } from "~/config/routes";
import PrivacyPolicyPage from "~/features/privacy-policy/components/privacy-policy-page";
import { PRIVACY_POLICY_CONTENT } from "~/features/privacy-policy/config/privacy-policy-content";

export const metadata: Metadata = {
  title: PRIVACY_POLICY_CONTENT.title,
  description: PRIVACY_POLICY_CONTENT.metadataDescription,
  alternates: { canonical: SITE_ROUTES.privacyPolicy },
  openGraph: {
    title: `${PRIVACY_POLICY_CONTENT.title} | Okrena Health`,
    description: PRIVACY_POLICY_CONTENT.metadataDescription,
    url: SITE_ROUTES.privacyPolicy,
  },
};

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage />;
}
