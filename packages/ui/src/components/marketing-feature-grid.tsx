import type { ReactNode } from "react";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";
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
  className,
}: {
  features: readonly MarketingFeature[];
  headingLevel?: 3 | 4;
  /** Columns from laptops up. */
  columns?: 3 | 4;
  /** `body` (default) or the smaller `label` step. */
  descriptionSize?: "body" | "label";
  className?: string;
}) {
  const HeadingElement = headingLevel === 4 ? "h4" : "h3";
  return (
    <ul
      className={cn(
        "grid gap-x-10 gap-y-12 sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className
      )}
    >
      {features.map((feature) => (
        <li key={feature.title} className="grid content-start gap-4">
          {feature.illustration ? (
            <span className="size-[4.25rem] [&>svg]:size-full">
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
}
