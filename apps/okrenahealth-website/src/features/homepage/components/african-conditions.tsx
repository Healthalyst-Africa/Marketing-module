import {
  FacilityScaleIcon,
  IntegrationIcon,
  InteroperabilityIcon,
  LocalContextIcon,
  OfflineIcon,
  SecurityIcon,
} from "@okrenahealth/icons";
import { MarketingFeatureGrid } from "@okrenahealth/ui/components/marketing-feature-grid";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import {
  HOMEPAGE_CONDITIONS,
  HOMEPAGE_CONDITIONS_CONTENT,
} from "~/features/homepage/config/homepage-content";

const HEADING_IDENTIFIER = "african-conditions-heading";

/** One icon per feature, in the order of `HOMEPAGE_CONDITIONS`. */
const FEATURE_ICONS = [
  <InteroperabilityIcon key="ecosystem" />,
  <IntegrationIcon key="workflows" />,
  <FacilityScaleIcon key="branches" />,
  <SecurityIcon key="access" />,
  <OfflineIcon key="offline" />,
  <LocalContextIcon key="africa" />,
];

/**
 * "Built around the realities of African healthcare": the split heading and
 * six features on the cream band, as in Figma. The icons keep the site's
 * ringed badge rather than Figma's tinted squares (owner's decision; see the
 * revamp specification, "Icons and illustrations (kept)").
 */
export default function AfricanConditions() {
  return (
    <MarketingSection
      id={HOMEPAGE_CONDITIONS_CONTENT.identifier}
      aria-labelledby={HEADING_IDENTIFIER}
      className="bg-accent-subtle py-12 md:py-20"
    >
      <MarketingContainer>
        <MarketingSectionHeading
          alignment="split"
          headingIdentifier={HEADING_IDENTIFIER}
          heading={HOMEPAGE_CONDITIONS_CONTENT.heading}
          introduction={HOMEPAGE_CONDITIONS_CONTENT.introduction}
        />
        <MarketingFeatureGrid
          className="mt-10 md:mt-16"
          features={HOMEPAGE_CONDITIONS.map((feature, featureIndex) => ({
            title: feature.title,
            description: feature.description,
            icon: FEATURE_ICONS[featureIndex],
          }))}
        />
      </MarketingContainer>
    </MarketingSection>
  );
}
