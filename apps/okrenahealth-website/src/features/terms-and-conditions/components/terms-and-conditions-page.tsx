import { MarketingLegalDocument } from "@okrenahealth/ui/components/marketing-legal-document";
import { MarketingPageHeader } from "@okrenahealth/ui/components/marketing-page-header";
import { RadiantArcsGradient } from "@okrenahealth/ui/illustrations/radiant-arcs-gradient";
import {
  CONTACT_AND_LEGAL_HERO_ARCS_CENTRE_BELOW_BOTTOM,
  HERO_ARCS_STOPS,
} from "~/features/homepage/config/hero-arcs";
import { TERMS_AND_CONDITIONS_CONTENT } from "~/features/terms-and-conditions/config/terms-and-conditions-content";

export default function TermsAndConditionsPage() {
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
        heading={TERMS_AND_CONDITIONS_CONTENT.title}
        lede={<></>}
      />
      <MarketingLegalDocument
        documentHeading={TERMS_AND_CONDITIONS_CONTENT.documentHeading}
        tableOfContentsLabel="Terms and Conditions sections"
        effectiveDate={TERMS_AND_CONDITIONS_CONTENT.effectiveDate}
        lastUpdated={TERMS_AND_CONDITIONS_CONTENT.lastUpdated}
        introduction={TERMS_AND_CONDITIONS_CONTENT.introduction}
        keyPointsHeading={TERMS_AND_CONDITIONS_CONTENT.keyPointsHeading}
        keyPoints={TERMS_AND_CONDITIONS_CONTENT.keyPoints}
        sections={TERMS_AND_CONDITIONS_CONTENT.sections}
      />
    </>
  );
}
