import { MarketingStatistics } from "@okrenahealth/ui/components/marketing-statistics";
import { HOMEPAGE_STATISTICS_CONTENT } from "~/features/homepage/config/homepage-content";

/** The waitlist figures under the hero, as in Figma. */
export default function HeroStatistics() {
  return (
    <MarketingStatistics
      label={HOMEPAGE_STATISTICS_CONTENT.label}
      statistics={HOMEPAGE_STATISTICS_CONTENT.statistics}
    />
  );
}
