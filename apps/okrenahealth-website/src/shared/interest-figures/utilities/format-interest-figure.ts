import {
  FIGURE_ROUNDING_STEP,
  MINIMUM_SHOWN_FIGURE,
} from "~/shared/interest-figures/config/interest-figures";

/**
 * A count as shown on the page: rounded down to a clean step with a "+",
 * such as 127 as "120+", or null when it is too small to show.
 */
export function formatInterestFigure(organisationCount: number): string | null {
  if (organisationCount < MINIMUM_SHOWN_FIGURE) {
    return null;
  }

  const roundedCount =
    Math.floor(organisationCount / FIGURE_ROUNDING_STEP) * FIGURE_ROUNDING_STEP;

  return `${roundedCount.toLocaleString("en-GB")}+`;
}
