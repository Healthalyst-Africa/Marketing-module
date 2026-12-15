import type { ReactNode } from "react";
import { MarketingFeatureGrid } from "@okrenahealth/ui/components/marketing-feature-grid";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import {
  AccessReasonIcon,
  AfricaReasonIcon,
  BranchesReasonIcon,
  EcosystemReasonIcon,
  OfflineReasonIcon,
  WorkflowsReasonIcon,
} from "@okrenahealth/ui/illustrations/reason-icons";
import { HOMEPAGE_WHY_CHOOSE_US_CONTENT } from "~/features/homepage/config/homepage-content";

/** Figma's icon for each reason. */
const REASON_ICONS: Record<
  (typeof HOMEPAGE_WHY_CHOOSE_US_CONTENT.reasons)[number]["kind"],
  ReactNode
> = {
  ecosystem: <EcosystemReasonIcon />,
  workflows: <WorkflowsReasonIcon />,
  branches: <BranchesReasonIcon />,
  access: <AccessReasonIcon />,
  offline: <OfflineReasonIcon />,
  local: <AfricaReasonIcon />,
};

/**
 * "Why choose us": the heading split with its introduction, then the six
 * reasons in the shared feature grid with Figma's icons, on the cream band
 * as in the design.
 */
export default function WhyChooseUs() {
  const headingIdentifier = `${HOMEPAGE_WHY_CHOOSE_US_CONTENT.identifier}-heading`;

  return (
    <MarketingSection
      id={HOMEPAGE_WHY_CHOOSE_US_CONTENT.identifier}
      aria-labelledby={headingIdentifier}
      className="bg-accent-subtle"
    >
      <MarketingContainer>
        <MarketingReveal appearance="rise">
          <MarketingSectionHeading
            alignment="split"
            headingIdentifier={headingIdentifier}
            heading={HOMEPAGE_WHY_CHOOSE_US_CONTENT.heading}
            introduction={HOMEPAGE_WHY_CHOOSE_US_CONTENT.introduction}
            className="mb-section-heading"
          />
        </MarketingReveal>
        <MarketingFeatureGrid
          stagger
          features={HOMEPAGE_WHY_CHOOSE_US_CONTENT.reasons.map((reason) => ({
            title: reason.title,
            description: reason.description,
            illustration: REASON_ICONS[reason.kind],
          }))}
        />
      </MarketingContainer>
    </MarketingSection>
  );
}
