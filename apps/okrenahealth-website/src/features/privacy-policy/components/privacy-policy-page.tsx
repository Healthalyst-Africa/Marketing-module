import { MarketingLegalDocument } from "@okrenahealth/ui/components/marketing-legal-document";
import { MarketingPageHeader } from "@okrenahealth/ui/components/marketing-page-header";
import { RadiantArcsGradient } from "@okrenahealth/ui/illustrations/radiant-arcs-gradient";
import {
  CONTACT_AND_LEGAL_HERO_ARCS_CENTRE_BELOW_BOTTOM,
  HERO_ARCS_STOPS,
} from "~/features/homepage/config/hero-arcs";
import { PRIVACY_POLICY_CONTENT } from "~/features/privacy-policy/config/privacy-policy-content";

export default function PrivacyPolicyPage() {
  return (
    <>
      <MarketingPageHeader
        tone="brand"
        shape="card"
        overlapBelow
        alignment="center"
        decoration={
          <RadiantArcsGradient
            stops={HERO_ARCS_STOPS}
            centreBelowBottom={CONTACT_AND_LEGAL_HERO_ARCS_CENTRE_BELOW_BOTTOM}
          />
        }
        heading={PRIVACY_POLICY_CONTENT.title}
        lede={<></>}
      />
      <MarketingLegalDocument
        documentHeading={PRIVACY_POLICY_CONTENT.documentHeading}
        tableOfContentsLabel="Privacy Policy sections"
        effectiveDate={PRIVACY_POLICY_CONTENT.effectiveDate}
        lastUpdated={PRIVACY_POLICY_CONTENT.lastUpdated}
        introduction={PRIVACY_POLICY_CONTENT.introduction}
        keyPointsHeading={PRIVACY_POLICY_CONTENT.keyPointsHeading}
        keyPoints={PRIVACY_POLICY_CONTENT.keyPoints}
        sections={PRIVACY_POLICY_CONTENT.sections}
      />
    </>
  );
}
