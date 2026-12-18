import { MarketingStatistics } from "@okrenahealth/ui/components/marketing-statistics";
import {
  INTEREST_FIGURE_GROUPS,
  INTEREST_FIGURES_LABEL,
  PLACEHOLDER_FIGURES,
  PLACEHOLDER_FIGURES_LABEL,
} from "~/shared/interest-figures/config/interest-figures";
import { countInterestedOrganisations } from "~/shared/interest-figures/services/count-interested-organisations";
import { formatInterestFigure } from "~/shared/interest-figures/utilities/format-interest-figure";

/**
 * The headline figures, counted from the waitlist and contact enquiries.
 * A figure too small to show is left out. Until any live figure can be
 * shown, or when the database cannot be read, the placeholder figures from
 * Figma stand in, at the owner's request. Rendered on the server; the page
 * showing it is rebuilt at most once an hour.
 */
export async function InterestFigures() {
  const counts = await countInterestedOrganisations();

  const statistics = counts
    ? INTEREST_FIGURE_GROUPS.flatMap((group, groupIndex) => {
        const value = formatInterestFigure(counts[groupIndex] ?? 0);
        return value ? [{ value, description: group.description }] : [];
      })
    : [];

  if (statistics.length === 0) {
    return (
      <MarketingStatistics
        label={PLACEHOLDER_FIGURES_LABEL}
        statistics={PLACEHOLDER_FIGURES}
      />
    );
  }

  return (
    <MarketingStatistics
      label={INTEREST_FIGURES_LABEL}
      statistics={statistics}
    />
  );
}
