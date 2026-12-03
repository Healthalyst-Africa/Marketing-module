"use client";

import {
  FacilityScaleIcon,
  LowBandwidthIcon,
  MultilingualIcon,
  OfflineIcon,
  TextMessageIcon,
} from "@okrenahealth/icons";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { ContourPatternIllustration } from "@okrenahealth/ui/illustrations/contour-pattern-illustration";
import { FacilityScaleIllustration } from "@okrenahealth/ui/illustrations/facility-scale-illustration";
import { LowBandwidthIllustration } from "@okrenahealth/ui/illustrations/low-bandwidth-illustration";
import { MultilingualIllustration } from "@okrenahealth/ui/illustrations/multilingual-illustration";
import { OfflineIllustration } from "@okrenahealth/ui/illustrations/offline-illustration";
import { TextMessageIllustration } from "@okrenahealth/ui/illustrations/text-message-illustration";
import { MarketingFeatureCarousel } from "@okrenahealth/ui/components/marketing-feature-carousel";
import {
  HOMEPAGE_CONDITIONS,
  HOMEPAGE_CONDITIONS_CONTENT,
} from "~/features/homepage/config/homepage-content";

/** One icon per condition, in order. */
const CONDITION_ICONS = [
  <OfflineIcon key="offline" />,
  <LowBandwidthIcon key="low-bandwidth" />,
  <TextMessageIcon key="text-message" />,
  <MultilingualIcon key="multilingual" />,
  <FacilityScaleIcon key="scale" />,
];

/** One illustration per condition, in order. */
const CONDITION_ILLUSTRATIONS = [
  <OfflineIllustration key="offline" />,
  <LowBandwidthIllustration key="low-bandwidth" />,
  <TextMessageIllustration key="text-message" />,
  <MultilingualIllustration key="multilingual" />,
  <FacilityScaleIllustration key="scale" />,
];

export default function AfricanConditions() {
  return (
    <MarketingContentSection
      identifier={HOMEPAGE_CONDITIONS_CONTENT.identifier}
      tone="subtle"
      alignment="center"
      decoration={<ContourPatternIllustration className="text-accent" />}
      heading={HOMEPAGE_CONDITIONS_CONTENT.heading}
      introduction={<p>{HOMEPAGE_CONDITIONS_CONTENT.introduction}</p>}
    >
      <MarketingFeatureCarousel
        carouselLabel={HOMEPAGE_CONDITIONS_CONTENT.carouselLabel}
        features={HOMEPAGE_CONDITIONS.map((condition, conditionIndex) => ({
          title: condition.title,
          description: condition.description,
          icon: CONDITION_ICONS[conditionIndex],
          illustration: CONDITION_ILLUSTRATIONS[conditionIndex],
        }))}
      />
    </MarketingContentSection>
  );
}
