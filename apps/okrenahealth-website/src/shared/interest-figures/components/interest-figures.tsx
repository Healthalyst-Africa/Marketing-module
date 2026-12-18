import { MarketingStatistics } from "@okrenahealth/ui/components/marketing-statistics";
import {
  INTEREST_FIGURE_GROUPS,
  INTEREST_FIGURES_LABEL,
} from "~/shared/interest-figures/config/interest-figures";
import { countInterestedOrganisations } from "~/shared/interest-figures/services/count-interested-organisations";
import { formatInterestFigure } from "~/shared/interest-figures/utilities/format-interest-figure";

/**
 * The headline figures, counted from the waitlist and contact enquiries.
 * A figure too small to show is left out, and the whole row when none is
 * left or the database cannot be read. Rendered on the server; the page
 * showing it is rebuilt at most once an hour.
 */
export async function InterestFigures() {
  const counts = await countInterestedOrganisations();

  if (!counts) {
    return null;
  }

  const statistics = INTEREST_FIGURE_GROUPS.flatMap((group, groupIndex) => {
    const value = formatInterestFigure(counts[groupIndex] ?? 0);
    return value ? [{ value, description: group.description }] : [];
  });

  if (statistics.length === 0) {
    return null;
  }

  return (
    <MarketingStatistics
      label={INTEREST_FIGURES_LABEL}
      statistics={statistics}
    />
  );
}
