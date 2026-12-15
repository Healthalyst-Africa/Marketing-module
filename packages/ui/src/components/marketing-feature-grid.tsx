import type { ReactNode } from "react";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  REVEAL_CHILD_CLASSNAME,
  revealStaggerDelay,
} from "@okrenahealth/ui/components/marketing-reveal-appearance";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * One feature: a title, a sentence or two, and either a ringed icon or a
 * square icon illustration.
 */
export type MarketingFeature = {
  title: string;
  description: string;
} & (
  | {
      /** An icon from `@okrenahealth/icons`; it sits in the ringed badge. */
      icon: ReactNode;
      illustration?: never;
    }
  | {
      /**
       * A square icon from `@okrenahealth/ui/illustrations`, such as the
       * reason icons, shown as drawn in place of the ringed badge.
       */
      illustration: ReactNode;
      icon?: never;
    }
);

/**
 * Features in a grid: one column on phones, two on tablets, three from
 * laptops (or four, with `columns={4}`). Each is a ringed icon (the site's icon style) or a square icon
 * illustration, a title in the item step and its description. Titles are `h3` unless `headingLevel` says
 * otherwise. Pass layout classes only.
 */
export function MarketingFeatureGrid({
  features,
  headingLevel = 3,
  columns = 3,
  descriptionSize = "body",
  alignment = "start",
  columnGap = "default",
  illustrationSurface = "plain",
  stagger = false,
  className,
}: {
  features: readonly MarketingFeature[];
  headingLevel?: 3 | 4;
  /** Columns from laptops up. */
  columns?: 3 | 4;
  /** `body` (default) or the smaller `label` step. */
  descriptionSize?: "body" | "label";
  /** `center` centres each feature's icon, title and description. */
  alignment?: "start" | "center";
  /** `compact` narrows the gap between columns to 20 px, as Figma sets four-column rows. */
  columnGap?: "default" | "compact";
  /**
   * `soft` seats each illustration on a warm cream rounded-square tile and
   * hides the illustration's own background disc, as Figma draws the product
   * cards. `plain` (default) shows the illustration as drawn.
   */
  illustrationSurface?: "plain" | "soft";
  /** Cascade each feature in, one after another, as the grid scrolls into view. */
  stagger?: boolean;
  className?: string;
}) {
  const HeadingElement = headingLevel === 4 ? "h4" : "h3";
  const grid = (
    <ul
      className={cn(
        "grid gap-y-12 sm:grid-cols-2",
        columnGap === "compact" ? "gap-x-5" : "gap-x-10",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className
      )}
    >
      {features.map((feature, featureIndex) => (
        <li
          key={feature.title}
          style={stagger ? revealStaggerDelay(featureIndex) : undefined}
          className={cn(
            "grid content-start gap-4",
            alignment === "center" && "justify-items-center text-center",
            stagger && REVEAL_CHILD_CLASSNAME
          )}
        >
          {feature.illustration ? (
            <span
              className={cn(
                "size-[4.25rem] [&>svg]:size-full",
                illustrationSurface === "soft" &&
                  "rounded-2xl bg-[color-mix(in_srgb,hsl(var(--accent))_12%,hsl(var(--card)))] p-3.5 [--illustration-base:transparent]"
              )}
            >
              {feature.illustration}
            </span>
          ) : (
            <MarketingIconBadge icon={feature.icon} />
          )}
          <div className="grid gap-2">
            <HeadingElement className="text-item-title text-ink">
              {feature.title}
            </HeadingElement>
            <p
              className={cn(
                "max-w-[40ch] text-muted-foreground",
                alignment === "center" && "mx-auto",
                descriptionSize === "label"
                  ? "text-label font-normal"
                  : "text-body"
              )}
            >
              {feature.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );

  if (!stagger) {
    return grid;
  }

  return <MarketingReveal>{grid}</MarketingReveal>;
}
